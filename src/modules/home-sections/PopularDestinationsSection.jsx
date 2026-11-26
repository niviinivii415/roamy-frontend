import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Compass } from "lucide-react";
import destinations from "../../data/destinationsData.json";

export default function PopularDestinationsSection() {
  return (
    <section style={{ padding: "clamp(60px, 8vw, 100px) 0", background: "#FAF6EE" }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 44 }}>
          <div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.85rem",
                letterSpacing: "0.2em",
                color: "var(--royal-blue)",
                textTransform: "uppercase",
              }}
            >
              Curated World Portfolios
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 300,
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "var(--navy)",
                margin: "8px 0 0",
              }}
            >
              Travel Inspiration & Popular Destinations
            </h2>
          </div>

          <Link to="/explore" className="btn-pill-cta" style={{ fontSize: "0.85rem" }}>
            <span>Explore 3D World Map</span>
            <span className="btn-icon-circle" style={{ width: 34, height: 34 }}>
              <Compass size={16} />
            </span>
          </Link>
        </div>

        {/* 9 Destinations Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 28 }}>
          {destinations.map((d) => (
            <Link
              key={d.id}
              to={`/explore?destination=${encodeURIComponent(d.name)}`}
              className="card"
              style={{
                borderRadius: "var(--radius-card)",
                overflow: "hidden",
                textDecoration: "none",
                color: "inherit",
                background: "#FFFFFF",
                boxShadow: "var(--shadow-sm)",
                transition: "transform 0.3s var(--ease-power3-out), box-shadow 0.3s var(--ease-power3-out)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ position: "relative", height: 230, overflow: "hidden" }}>
                <img
                  src={d.hero_image}
                  alt={d.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s var(--ease-power3-out)" }}
                  className="dest-card-img"
                />
                <span
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    background: "rgba(10, 26, 58, 0.75)",
                    backdropFilter: "blur(8px)",
                    color: "var(--champagne-gold)",
                    padding: "4px 12px",
                    borderRadius: 9999,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                  }}
                >
                  {d.country}
                </span>
              </div>

              <div style={{ padding: "20px 22px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: "1.4rem",
                      color: "var(--navy)",
                      margin: "0 0 6px",
                    }}
                  >
                    {d.name}
                  </h3>
                  <p style={{ color: "var(--royal-blue)", fontSize: "0.85rem", fontWeight: 500, margin: "0 0 10px" }}>
                    {d.tagline}
                  </p>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.5, margin: 0 }}>
                    {d.overview.slice(0, 105)}...
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 18,
                    paddingTop: 14,
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                    Best: <strong style={{ color: "var(--navy)" }}>{d.best_season.split("(")[0]}</strong>
                  </span>
                  <span
                    style={{
                      color: "var(--royal-blue)",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    Fly on Map <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
