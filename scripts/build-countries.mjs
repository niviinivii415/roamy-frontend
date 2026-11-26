// Builds frontend/public/geo/countries.json from Natural Earth 50m admin-0 countries.
// Run from anywhere:  node scripts/build-countries.mjs
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND = path.resolve(__dirname, "..");
const OUT_FILE = path.join(FRONTEND, "public", "geo", "countries.json");
// Optional manual fallback: put the downloaded file next to this script.
const LOCAL_FILE = path.join(__dirname, "ne_50m_admin_0_countries.geojson");
const SOURCE_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";

const round3 = (n) => Math.round(n * 1000) / 1000;

function getProp(props, name) {
  if (!props) return undefined;
  if (name in props) return props[name];
  const lower = name.toLowerCase();
  for (const key of Object.keys(props)) {
    if (key.toLowerCase() === lower) return props[key];
  }
  return undefined;
}

function cleanCode(v) {
  if (typeof v !== "string") return "";
  const s = v.trim();
  return s === "" || s === "-99" || s === "-1" ? "" : s;
}

function slugId(name) {
  const s = String(name || "unknown")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 24);
  return s || "UNKNOWN";
}

function roundRing(ring) {
  const out = [];
  for (const pt of ring) {
    const x = round3(pt[0]);
    const y = round3(pt[1]);
    const last = out[out.length - 1];
    if (!last || last[0] !== x || last[1] !== y) out.push([x, y]);
  }
  if (out.length < 4) return ring.map((p) => [round3(p[0]), round3(p[1])]);
  return out;
}

function roundGeometry(g) {
  if (!g) return null;
  if (g.type === "Polygon") {
    return { type: "Polygon", coordinates: g.coordinates.map(roundRing) };
  }
  if (g.type === "MultiPolygon") {
    return {
      type: "MultiPolygon",
      coordinates: g.coordinates.map((poly) => poly.map(roundRing)),
    };
  }
  return null;
}

function computeBbox(g) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      for (const [x, y] of ring) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  return [minX, minY, maxX, maxY];
}

async function loadSource() {
  if (existsSync(LOCAL_FILE)) {
    console.log("Using local file:", LOCAL_FILE);
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
  }
  console.log("Downloading:", SOURCE_URL);
  const res = await fetch(SOURCE_URL);
  if (!res.ok) throw new Error(`Download failed: HTTP ${res.status}`);
  return await res.json();
}

async function main() {
  const src = await loadSource();
  if (!src || !Array.isArray(src.features)) {
    throw new Error("Source is not a GeoJSON FeatureCollection");
  }
  console.log(`Source contains ${src.features.length} features`);

  const records = src.features.map((f, index) => {
    const p = f.properties || {};
    return {
      index,
      f,
      p,
      nameEn: String(getProp(p, "NAME_EN") || getProp(p, "NAME") || "").trim(),
      popEst: Number(getProp(p, "POP_EST")) || 0,
      candidates: [
        cleanCode(getProp(p, "ISO_A3_EH")),
        cleanCode(getProp(p, "ADM0_A3")),
        cleanCode(getProp(p, "ISO_A3")),
      ].filter(Boolean),
    };
  });

  // Assign unique ids. The most populous feature keeps a contested code (Australia keeps AUS).
  const used = new Set();
  const idByIndex = new Map();
  const reassigned = [];
  const order = [...records].sort(
    (a, b) => b.popEst - a.popEst || a.index - b.index
  );
  for (const r of order) {
    let id = r.candidates.find((c) => !used.has(c));
    if (!id) {
      const base = slugId(r.nameEn);
      id = base;
      let n = 2;
      while (used.has(id)) id = `${base}_${n++}`;
    }
    if (r.candidates.length && id !== r.candidates[0]) {
      reassigned.push(`${r.nameEn}: ${r.candidates[0]} -> ${id}`);
    }
    used.add(id);
    idByIndex.set(r.index, id);
  }

  const issues = [];
  const features = [];
  for (const r of records) {
    const geom = roundGeometry(r.f.geometry);
    if (!geom) {
      issues.push(`Unsupported or null geometry (NOT written): ${r.nameEn}`);
      continue;
    }
    const lx = Number(getProp(r.p, "LABEL_X"));
    const ly = Number(getProp(r.p, "LABEL_Y"));
    if (!r.nameEn) issues.push(`Empty English name at source index ${r.index}`);
    if (!Number.isFinite(lx) || !Number.isFinite(ly) || Math.abs(lx) > 180 || Math.abs(ly) > 90) {
      issues.push(`Bad label coordinates: ${r.nameEn} (${lx}, ${ly})`);
    }
    features.push({
      type: "Feature",
      properties: {
        id: idByIndex.get(r.index),
        iso2: cleanCode(getProp(r.p, "ISO_A2_EH")) || cleanCode(getProp(r.p, "ISO_A2")),
        name_en: r.nameEn,
        wikidataid: getProp(r.p, "WIKIDATAID") || null,
        labelX: round3(lx),
        labelY: round3(ly),
        labelrank: Number(getProp(r.p, "LABELRANK")),
        minLabel: Number(getProp(r.p, "MIN_LABEL")),
        maxLabel: Number(getProp(r.p, "MAX_LABEL")),
        popEst: r.popEst,
        bbox: computeBbox(geom),
      },
      geometry: geom,
    });
  }

  const ids = features.map((f) => f.properties.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) issues.push(`Duplicate ids remain: ${[...new Set(dupes)].join(", ")}`);

  const out = JSON.stringify({ type: "FeatureCollection", features });
  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, out, "utf8");

  const rawKB = (Buffer.byteLength(out) / 1024).toFixed(0);
  const gzKB = (zlib.gzipSync(out).length / 1024).toFixed(0);

  console.log("\n=== SUMMARY ===");
  console.log(`Features written: ${features.length} of ${src.features.length}`);
  console.log(`Output: ${OUT_FILE}`);
  console.log(`Size: ${rawKB} KB raw, ${gzKB} KB gzipped`);
  if (reassigned.length) {
    console.log("\nIds reassigned to keep them unique:");
    reassigned.forEach((l) => console.log("  - " + l));
  }
  console.log("\nSamples:");
  for (const name of [
    "France", "Norway", "India", "Japan", "Singapore",
    "Maldives", "United States of America", "Australia",
  ]) {
    const f = features.find((x) => x.properties.name_en === name);
    if (f) {
      const p = f.properties;
      console.log(`  ${p.id} | ${p.iso2} | ${p.name_en} | label ${p.labelX},${p.labelY} | rank ${p.labelrank} | minLabel ${p.minLabel}`);
    } else {
      console.log(`  (not found by exact name: ${name})`);
    }
  }
  if (issues.length) {
    console.log("\nVALIDATION ISSUES:");
    issues.forEach((l) => console.log("  - " + l));
    process.exitCode = 1;
  } else {
    console.log("\nValidation: no issues.");
  }
}

main().catch((err) => {
  console.error("Script failed:", err);
  process.exit(1);
});