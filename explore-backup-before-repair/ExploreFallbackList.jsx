import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronDown, ChevronRight, Globe, ArrowUpRight } from "lucide-react";
import { COUNTRIES } from "../../data/exploreGeoData";

export default function ExploreFallbackList({ onSelectDestination }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCountry, setExpandedCountry] = useState("india");

  const filtered = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.regions.some((r) => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div style={{ padding: "40px 20px", background: "var(--cream)", minHeight: "80vh" }}>
      <div className="container" style={{ maxWidth: 840 }}>
        {/* Notice for Accessible Fallback */}
        <div style={{ background: "rgba(31, 79, 216, 0.08)", border: "1px solid rgba(31, 79, 216, 0.2)", borderRadius: "var(--radius-card)", padding: 20, marginBottom: 32 }}>
          <span style={{ color: "var(--royal-blue)", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Accessible Worldwide Directory
          </span>
          <p style={{ margin: "6px 0 0", color: "var(--navy)", fontSize: "0.95rem", lineHeight: 1.5 }}>
            This text-optimized directory provides complete keyboard and screen-reader access to all Roamy Vibes countries, administrative divisions, cities, and attractions.
          </p>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 28, position: "relative" }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search countries, states, prefectures, or attractions..."
            aria-label="Filter geographic directory"
            style={{
              width: "100%",
              minHeight: 48,
              borderRadius: "var(--radius-pill)",
              padding: "0 20px 0 46px",
              border: "1px solid var(--border)",
              fontFamily: "inherit",
              fontSize: "0.95rem",
              background: "#FFFFFF",
            }}
          />
          <Search size={18} style={{ position: "absolute", left: 18, top: 15, color: "var(--muted)" }} />
        </div>

        {/* Hierarchical Accordion List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {filtered.map((country) => {
            const isExpanded = expandedCountry === country.id;
            return (
              <div
                key={country.id}
                className="card"
                style={{
                  borderRadius: "var(--radius-card)",
                  overflow: "hidden",
                  background: "#FFFFFF",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {/* Country Header */}
                <button
                  type="button"
                  onClick={() => setExpandedCountry(isExpanded ? null : country.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "20px 24px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  aria-expanded={isExpanded}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: "1.6rem" }}>{country.flag}</span>
                    <div>
                      <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.3rem", color: "var(--navy)" }}>
                        {country.name}
                      </h3>
                      <span style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase" }}>
                        {country.continent} · {country.adminType}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronDown size={20} color="var(--navy)" /> : <ChevronRight size={20} color="var(--navy)" />}
                </button>

                {/* Country Details & Regions */}
                {isExpanded && (
                  <div style={{ padding: "0 24px 24px", borderTop: "1px solid var(--border)" }}>
                    <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--muted)", margin: "16px 0 20px" }}>
                      {country.summary}
                    </p>

                    <h4 style={{ fontSize: "0.9rem", color: "var(--royal-blue)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 12px" }}>
                      {country.adminType}
                    </h4>

                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      {country.regions.map((region) => (
                        <div key={region.id} style={{ background: "var(--surface-alt)", borderRadius: 12, padding: 16 }}>
                          <h5 style={{ margin: "0 0 6px", fontSize: "1.05rem", color: "var(--navy)" }}>
                            {region.name} <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 400 }}>({region.adminName})</span>
                          </h5>
                          <p style={{ margin: "0 0 12px", fontSize: "0.85rem", color: "var(--muted)" }}>{region.summary}</p>

                          {/* Cities / Attractions */}
                          {region.cities?.map((city) => (
                            <div key={city.id} style={{ marginTop: 10, paddingLeft: 12, borderLeft: "2px solid var(--sky-accent)" }}>
                              <strong style={{ fontSize: "0.9rem", color: "var(--navy)" }}>{city.name}</strong>
                              <p style={{ margin: "2px 0 8px", fontSize: "0.82rem", color: "var(--muted)" }}>{city.summary}</p>

                              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                {city.attractions?.map((att) => (
                                  <Link
                                    key={att.id}
                                    to={`/contact?destination=${encodeURIComponent(att.name)}`}
                                    style={{
                                      fontSize: "0.8rem",
                                      background: "#FFFFFF",
                                      border: "1px solid var(--border)",
                                      padding: "4px 10px",
                                      borderRadius: 6,
                                      color: "var(--royal-blue)",
                                      textDecoration: "none",
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 4,
                                    }}
                                  >
                                    <span>{att.name}</span>
                                    <ArrowUpRight size={12} />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
