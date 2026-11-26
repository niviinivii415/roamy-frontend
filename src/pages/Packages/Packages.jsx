import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, Calendar, Users, ArrowUpRight } from "lucide-react";
import sampleData from "../../data/samplePackages.json";
import { formatINR } from "../../utils/formatter";

export default function Packages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get("category") || "All";
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("popular");

  const categories = sampleData.categories;
  const rawPackages = sampleData.packages;

  const filtered = useMemo(() => {
    return rawPackages.filter((p) => {
      const matchCat = currentCategory === "All" || p.categories.includes(currentCategory);
      const matchSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.summary.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    }).sort((a, b) => {
      if (sortBy === "price_asc") return (a.price_from || 0) - (b.price_from || 0);
      if (sortBy === "price_desc") return (b.price_from || 0) - (a.price_from || 0);
      if (sortBy === "duration") return a.duration_days - b.duration_days;
      return 0;
    });
  }, [currentCategory, searchTerm, sortBy, rawPackages]);

  const setCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") next.delete("category");
    else next.set("category", cat);
    setSearchParams(next);
  };

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <main style={{ flex: 1, padding: "clamp(40px, 6vw, 70px) 0" }}>
        <div className="container">
          {/* Heading (Section 6) */}
          <div style={{ marginBottom: 36 }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.85rem",
                letterSpacing: "0.22em",
                color: "var(--royal-blue)",
                textTransform: "uppercase",
              }}
            >
              Curated Expeditions & Escapes
            </span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 200,
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                letterSpacing: "0.08em",
                color: "var(--navy)",
                textTransform: "uppercase",
                margin: "8px 0 0",
              }}
            >
              FIND YOUR PERFECT JOURNEY.
            </h1>
          </div>

          {/* Search & Sort Controls */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <div style={{ position: "relative", width: "min(360px, 100%)" }}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search packages or destinations..."
                aria-label="Filter packages"
                style={{
                  width: "100%",
                  minHeight: 44,
                  borderRadius: "var(--radius-pill)",
                  padding: "0 18px 0 42px",
                  border: "1px solid var(--border)",
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  background: "#FFFFFF",
                }}
              />
              <Search size={16} style={{ position: "absolute", left: 16, top: 14, color: "var(--muted)" }} />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  minHeight: 40,
                  borderRadius: "var(--radius-pill)",
                  padding: "0 14px",
                  border: "1px solid var(--border)",
                  background: "#FFFFFF",
                  fontFamily: "inherit",
                  fontSize: "0.85rem",
                  color: "var(--navy)",
                }}
              >
                <option value="popular">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="duration">Duration: Short to Long</option>
              </select>
            </div>
          </div>

          {/* 12 Filter Category Pills (Section 6) */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 36,
            }}
          >
            {categories.map((cat) => {
              const active = cat === currentCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "var(--radius-pill)",
                    fontSize: "0.82rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    cursor: "pointer",
                    border: active ? "1px solid var(--royal-blue)" : "1px solid var(--border)",
                    background: active ? "var(--royal-blue)" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "var(--navy)",
                    boxShadow: active ? "0 2px 10px rgba(31, 79, 216, 0.25)" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Packages Grid */}
          {filtered.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 32 }}>
              {filtered.map((pkg) => (
                <div
                  key={pkg.id}
                  className="card"
                  style={{
                    borderRadius: "var(--radius-card)",
                    overflow: "hidden",
                    background: "#FFFFFF",
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.3s var(--ease-power3-out), box-shadow 0.3s",
                  }}
                >
                  {/* Photo & Category Badge */}
                  <div style={{ height: 240, position: "relative", overflow: "hidden" }}>
                    <img
                      src={pkg.cover_image}
                      alt={pkg.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {pkg.isGroupTour && (
                        <span style={{ background: "rgba(10, 26, 58, 0.85)", backdropFilter: "blur(6px)", color: "var(--champagne-gold)", padding: "3px 10px", borderRadius: 999, fontSize: "0.72rem", fontWeight: 600 }}>
                          Group Tour
                        </span>
                      )}
                      {pkg.isPrivateTour && (
                        <span style={{ background: "rgba(31, 79, 216, 0.85)", backdropFilter: "blur(6px)", color: "#FFFFFF", padding: "3px 10px", borderRadius: 999, fontSize: "0.72rem", fontWeight: 600 }}>
                          Private Tour
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div style={{ padding: "24px 22px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--royal-blue)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          {pkg.destination}
                        </span>
                        <span style={{ fontSize: "0.82rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>
                          <Calendar size={13} /> {pkg.duration_days} Days / {pkg.duration_nights} Nights
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 500,
                          fontSize: "1.35rem",
                          color: "var(--navy)",
                          margin: "0 0 10px",
                          lineHeight: 1.3,
                        }}
                      >
                        {pkg.title}
                      </h3>

                      <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: "0 0 16px" }}>
                        {pkg.summary}
                      </p>
                    </div>

                    {/* Footer Row: Pricing & View Details CTA */}
                    <div
                      style={{
                        paddingTop: 16,
                        borderTop: "1px solid var(--border)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <span style={{ fontSize: "0.72rem", color: "var(--muted)", display: "block" }}>Starting from</span>
                        <strong style={{ fontSize: "1.15rem", color: "var(--navy)", fontFamily: "var(--font-display)" }}>
                          {pkg.price_from ? `${formatINR(pkg.price_from)}` : "Price on request"}
                        </strong>
                        <span style={{ fontSize: "0.72rem", color: "var(--muted)" }}> / person</span>
                      </div>

                      <Link
                        to={`/packages/${pkg.slug}`}
                        className="btn-pill-navy"
                        style={{ padding: "8px 18px", fontSize: "0.82rem" }}
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 0", background: "#FFFFFF", borderRadius: "var(--radius-card)" }}>
              <h3>No packages match your search filters</h3>
              <p style={{ color: "var(--muted)" }}>Try selecting "All" or clearing the keyword search.</p>
              <button type="button" onClick={() => { setSearchTerm(""); setCategory("All"); }} className="btn-pill-navy" style={{ marginTop: 12 }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

    </div>
  );
}
