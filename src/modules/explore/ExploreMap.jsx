import React, { useEffect, useRef, useState, useCallback } from "react";
import * as maplibregl from "maplibre-gl";
import { createMapboxRasterSource } from "../../utils/mapbox";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import "maplibre-gl/dist/maplibre-gl.css";
import { COUNTRIES, WORLD_CENTER, WORLD_ZOOM, WORLD_PITCH, WORLD_BEARING, POPULAR_TOURIST_ISO3 } from "../../data/exploreGeoData";

const POPULAR_SET = new Set(POPULAR_TOURIST_ISO3);

export default function ExploreMap({
  selected,
  onSelectNode,
  onWebGlFailed,
  mapInstanceRef,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState(null);
  const [worldLabels, setWorldLabels] = useState([]);
  // Keep the latest selection handler so map click handlers never go stale
  const onSelectRef = useRef(onSelectNode);
  onSelectRef.current = onSelectNode;
  // Same for the WebGL fallback callback, so the map is created once and not rebuilt on every parent render
  const onWebGlFailedRef = useRef(onWebGlFailed);
  onWebGlFailedRef.current = onWebGlFailed;
  // Load country boundaries GeoJSON
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    const loadCountries = async () => {
      setGeoLoading(true);
      try {
        const resp = await fetch('/geo/countries.json');
        if (!resp.ok) throw new Error(`Failed to fetch countries data: ${resp.status}`);
        const data = await resp.json();
        // Add source
        if (!map.getSource('countries')) {
          map.addSource('countries', { type: 'geojson', data });
        }
        // Fill layer
        if (!map.getLayer('countries-fill')) {
          map.addLayer({
            id: 'countries-fill',
            type: 'fill',
            source: 'countries',
            paint: { 'fill-color': '#0A1A3A', 'fill-opacity': 0 },
          });
        }

        // Label points: one per country, at Natural Earth's own label position
        if (!map.getSource('country-labels')) {
          map.addSource('country-labels', {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: data.features
                .filter((f) => POPULAR_SET.has(f.properties.id))
                .filter((f) => Number.isFinite(f.properties.labelX) && Number.isFinite(f.properties.labelY))
                .map((f) => ({
                  type: 'Feature',
                  properties: {
                    id: f.properties.id,
                    iso2: f.properties.iso2 || '',
                    name_en: f.properties.name_en,
                    labelrank: Number.isFinite(f.properties.labelrank) ? f.properties.labelrank : 10,
                    minLabel: Number.isFinite(f.properties.minLabel) ? f.properties.minLabel : 5,
                  },
                  geometry: {
                    type: 'Point',
                    coordinates: [f.properties.labelX, f.properties.labelY],
                  },
                })),
            },
          });
        }

        // Navy pill with a thin gold border, matching the country pins (9-slice so it stretches to fit any name)
        if (!map.hasImage('country-pill')) {
          const ratio = 2;
          const w = 64 * ratio;
          const h = 32 * ratio;
          const p = 2; // inset so the border is not clipped
          const r = h / 2;
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.beginPath();
          ctx.moveTo(r, p);
          ctx.lineTo(w - r, p);
          ctx.arc(w - r, r, r - p, -Math.PI / 2, Math.PI / 2);
          ctx.lineTo(r, h - p);
          ctx.arc(r, r, r - p, Math.PI / 2, (3 * Math.PI) / 2);
          ctx.closePath();
          ctx.fillStyle = 'rgba(10, 26, 58, 0.92)';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#D9B76E';
          ctx.stroke();
          map.addImage('country-pill', ctx.getImageData(0, 0, w, h), {
            pixelRatio: ratio,
            stretchX: [[r, w - r]],
            stretchY: [[r - 1, r + 1]],
            content: [r, 8, w - r, h - 8],
          });
        }

        // Every popular country name is shown at world zoom (the source only holds popular countries)
        // Country names are drawn as DOM pills below (text-layer glyphs were not rendering), so no symbol tiers
        const tiers = [];
        setWorldLabels(
          data.features
            .filter((f) => POPULAR_SET.has(f.properties.id) && Number.isFinite(f.properties.labelX) && Number.isFinite(f.properties.labelY))
            .map((f) => ({ id: f.properties.id, iso2: f.properties.iso2 || "", name: f.properties.name_en, lng: f.properties.labelX, lat: f.properties.labelY }))
        );
        tiers.forEach((t) => {
          if (map.getLayer(t.id)) return;
          map.addLayer({
            id: t.id,
            type: 'symbol',
            source: 'country-labels',
            minzoom: t.minzoom,
            filter: t.range,
            layout: {
              'text-field': ['format', ['upcase', ['get', 'iso2']], { 'font-scale': 0.8 }, '  ', {}, ['get', 'name_en'], {}],
              'text-font': ['Open Sans Regular', 'Arial Unicode MS Regular'],
              'text-size': ['interpolate', ['linear'], ['zoom'], 1, 11, 6, 15],
              'icon-image': 'country-pill',
              'icon-text-fit': 'both',
              'icon-text-fit-padding': [3, 8, 3, 8],
              'symbol-sort-key': ['get', 'labelrank'],
              'text-allow-overlap': true,
              'icon-allow-overlap': false,
              'text-pitch-alignment': 'viewport',
              'icon-pitch-alignment': 'viewport',
              'text-rotation-alignment': 'viewport',
            },
            paint: { 'text-color': '#FFFFFF' },
          });
        });

        // Click / hover on a popular country label: open that country, or fly to it if no detail data yet
        if (!map.__countryClickBound) {
          map.__countryClickBound = true;
          const layerIds = tiers.map((t) => t.id);
          map.on('mouseenter', layerIds, () => { map.getCanvas().style.cursor = 'pointer'; });
          map.on('mouseleave', layerIds, () => { map.getCanvas().style.cursor = ''; });
          map.on('click', layerIds, (e) => {
            const f = e.features && e.features[0];
            if (!f) return;
            const country = COUNTRIES.find((c) => c.iso === f.properties.id);
            if (country) {
              onSelectRef.current('Country', country);
              return;
            }
            map.flyTo({ center: f.geometry.coordinates, zoom: 4.5, pitch: 50, bearing: 0, speed: 0.9, essential: true });
          });
        }
        setGeoError(null);
      } catch (e) {
        console.error(e);
        setGeoError(e.message);
      } finally {
        setGeoLoading(false);
      }
    };
    loadCountries();
  }, [mapLoaded]);

  const retryGeo = useCallback(() => {
    if (mapRef.current) {
      // Remove existing layers/sources if present
      const map = mapRef.current;
      ['countries-fill', 'countries-outline', 'countries-label'].forEach((id) => {
        if (map.getLayer(id)) map.removeLayer(id);
      });
      if (map.getSource('countries')) map.removeSource('countries');
      // Re-trigger load via setting mapLoaded false then true
      setMapLoaded(false);
      setTimeout(() => setMapLoaded(true), 0);
    }
  }, []);


  // Check WebGL support
  const checkWebGL = () => {
    try {
      const canvas = document.createElement("canvas");
      return Boolean(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (!checkWebGL()) {
      if (onWebGlFailedRef.current) onWebGlFailedRef.current();
      return;
    }

    if (!mapContainerRef.current || mapRef.current) return;

    // Built-in resilient, dark ocean aerial style with Mapbox satellite raster imagery and country boundaries
    // Satellite imagery is optional: it is only added when VITE_MAPBOX_TOKEN is set.
    // A null source makes the style invalid, so the map never loads and no pins appear.
    const satelliteSource = createMapboxRasterSource();
    const styleSources = {};
    const styleLayers = [
      {
        id: "background",
        type: "background",
        paint: {
          "background-color": "#0A1A3A",
        },
      },
    ];
    if (satelliteSource) {
      styleSources["mapbox-satellite"] = satelliteSource;
      styleLayers.push({
        id: "satellite-layer",
        type: "raster",
        source: "mapbox-satellite",
        minzoom: 0,
        maxzoom: 22,
        paint: {
          "raster-opacity": 1,
          "raster-contrast": 0.1,
          "raster-saturation": 0.12,
        },
      });
    }
    const aerialStyle = {
      version: 8,
      name: "RoamyVibesAerial",
      glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
      sources: styleSources,
      layers: styleLayers,
    };

    try {
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: aerialStyle,
        center: WORLD_CENTER,
        zoom: WORLD_ZOOM,
        pitch: WORLD_PITCH,
        bearing: WORLD_BEARING,
        maxPitch: 75,
        attributionControl: false,
      });

      map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

      map.on("load", () => {
        mapRef.current = map;
        if (mapInstanceRef) mapInstanceRef.current = map;
        setMapLoaded(true);
      });

      map.on("error", (e) => {
        // Fallback to basic Carto style if imagery server is unavailable
        console.warn("MapLibre tile notice:", e);
      });

      return () => {
        markersRef.current.forEach((m) => m.remove());
        map.remove();
        mapRef.current = null;
      };
    } catch (err) {
      console.error("Failed to initialize MapLibre GL:", err);
      if (onWebGlFailedRef.current) onWebGlFailedRef.current();
    }
  }, [mapInstanceRef]);

  // Sync Markers with Map state
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    // Country names only on the world view; once a country is open, show only its tourist places
    const showWorldLabels = !selected || selected.type === "World";
    ["country-labels-t1", "country-labels-t2", "country-labels-t3"].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", showWorldLabels ? "visible" : "none");
    });

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // World level: navy pills for popular tourist countries only
    if (!selected || selected.type === "World") {
      worldLabels.forEach((c) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker country-marker";
        el.innerHTML = `
          <div style="
            background: rgba(10, 26, 58, 0.92);
            color: #FFFFFF;
            border: 1px solid #D9B76E;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            white-space: nowrap;
            box-shadow: 0 4px 18px rgba(0,0,0,0.4);
            font-family: var(--font-display);
          ">
            <span style="font-size:10px;opacity:.85">${c.iso2}</span>
            <span>${c.name}</span>
          </div>
        `;
        el.onclick = () => {
          const country = COUNTRIES.find((x) => x.iso === c.id);
          if (country) onSelectRef.current("Country", country);
          else map.flyTo({ center: [c.lng, c.lat], zoom: 4.5, pitch: 50, bearing: 0, speed: 0.9, essential: true });
        };
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([c.lng, c.lat])
          .addTo(map);
        markersRef.current.push(marker);
      });
    }


    // If Country level: show Region pins
    if (selected && selected.type === "Country" && selected.data?.regions && !selected.data?.places) {
      selected.data.regions.forEach((r) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker region-marker";
        el.innerHTML = `
          <div style="
            background: rgba(31, 79, 216, 0.9);
            color: #FFFFFF;
            border: 1px solid #4FA8D8;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 4px 18px rgba(0,0,0,0.35);
          ">
            <span>🧭</span>
            <span>${r.name}</span>
          </div>
        `;
        el.onclick = () => onSelectNode("Region", r);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(r.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If Country level without region data: show its major tourist places (click flies to the place)
    if (selected && selected.type === "Country" && selected.data?.places) {
      selected.data.places.forEach((p) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker city-marker";
        el.innerHTML = `
          <div style="
            background: rgba(217, 183, 110, 0.95);
            color: #0A1A3A;
            border: 1px solid #FFFFFF;
            padding: 5px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            white-space: nowrap;
            box-shadow: 0 4px 14px rgba(0,0,0,0.3);
          ">
            <span>📍</span>
            <span>${p.name}</span>
          </div>
        `;
        el.onclick = () => {
          if (p.city) onSelectRef.current("City", p.city);
          else map.flyTo({ center: p.center, zoom: p.zoom || 9.5, pitch: 55, bearing: 0, speed: 0.9, essential: true });
        };
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(p.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If Region level: show City pins
    if (selected && selected.type === "Region" && selected.data?.cities) {
      selected.data.cities.forEach((city) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker city-marker";
        el.innerHTML = `
          <div style="
            background: rgba(217, 183, 110, 0.95);
            color: #0A1A3A;
            border: 1px solid #FFFFFF;
            padding: 5px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
            box-shadow: 0 4px 14px rgba(0,0,0,0.3);
          ">
            <span>📍</span>
            <span>${city.name}</span>
          </div>
        `;
        el.onclick = () => onSelectNode("City", city);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(city.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }

    // If City level: show Attraction pins
    if (selected && selected.type === "City" && selected.data?.attractions) {
      selected.data.attractions.forEach((att) => {
        const el = document.createElement("div");
        el.className = "maplibre-custom-marker attraction-marker";
        el.innerHTML = `
          <div style="
            background: #FFFFFF;
            color: #1F4FD8;
            border: 2px solid #1F4FD8;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(0,0,0,0.35);
          ">
            ★ ${att.name}
          </div>
        `;
        el.onclick = () => onSelectNode("Attraction", att);
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat(att.center)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }
  }, [selected, mapLoaded, worldLabels, onSelectNode]);

  // Fly to target when selected changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || !selected) return;

    const { center, zoom, pitch, bearing } = selected.data || {};
    if (center) {
      map.flyTo({
        center,
        zoom: zoom || 6,
        pitch: pitch || 60,
        bearing: bearing || 0,
        speed: 0.9,
        curve: 1.4,
        essential: true,
      });
    }
  }, [selected, mapLoaded]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      {/* Map container */}
      <div ref={mapContainerRef} style={{ position: "absolute", inset: 0 }} />
      {/* Loading overlay for GeoJSON */}
      <LoadingOverlay loading={geoLoading} error={geoError} onRetry={retryGeo} />

      {/* Cloud border overlay at viewport edges for aerial depth (Section 5) */}
      <div
        className="cloud-edge-vignette"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          boxShadow: "inset 0 0 110px 40px rgba(250, 246, 238, 0.45)",
          zIndex: 10,
        }}
      />
    </div>
  );
}
