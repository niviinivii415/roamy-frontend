import React from "react";
import { Link } from "react-router-dom";
import { X, ArrowUpRight, Compass, MapPin, Calendar, Clock, DollarSign, BedDouble, Navigation } from "lucide-react";

import FlagIcon from "../../components/common/FlagIcon";
export default function ExploreDetailPanel({ selected, onClose, onSelectChild, onPlaceSelect }) {
  if (!selected) return null;

  const { type, data } = selected;
  // data contains country, region, city, or attraction details

  return (
    <aside
      aria-label="Destination details and administrative divisions"
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        bottom: 20,
        width: "min(440px, 92vw)",
        zIndex: 35,
        background: "rgba(10, 26, 58, 0.94)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(250, 246, 238, 0.25)",
        borderRadius: "var(--radius-card)",
        boxShadow: "var(--shadow-lg)",
        color: "var(--cream)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Top Header with Close */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid rgba(250, 246, 238, 0.12)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(10, 26, 58, 0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {data.iso && <FlagIcon iso={data.iso2 || data.iso.slice(0,2)} size={24} style={{ marginRight: 8 }} />}
          <div>
            <span style={{ fontSize: "0.72rem", color: "var(--champagne-gold)", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600 }}>
              {type} Level
            </span>
            <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.3rem", color: "#FFFFFF" }}>
              {data.name}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close destination details"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
            border: "none",
            color: "#FFFFFF",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable Content Body */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        {/* Cover Photography */}
        {data.coverImage && !data.places && (
          <div style={{ borderRadius: "var(--radius-card)", overflow: "hidden", marginBottom: 18, position: "relative" }}>
            <img src={data.coverImage} alt={data.name} style={{ width: "100%", height: 200, objectFit: "cover", objectPosition: data.objectPosition || "center" }} />
            {data.attribution && (
              <span style={{ position: "absolute", bottom: 6, right: 8, background: "rgba(0,0,0,0.65)", color: "#FFFFFF", fontSize: "0.65rem", padding: "2px 6px", borderRadius: 4 }}>
                {data.attribution}
              </span>
            )}
          </div>
        )}

        {/* Overview Statement */}
        <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "rgba(250, 246, 238, 0.88)", margin: "0 0 20px" }}>
          {data.summary || data.overview}
        </p>

        {/* Quick Facts Meta (for City or Attraction) */}
        {(data.bestSeason || data.duration || data.bestTime) && (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(250, 246, 238, 0.1)",
              borderRadius: "var(--radius-card)",
              padding: "12px 16px",
              marginBottom: 20,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              fontSize: "0.82rem",
            }}
          >
            {data.bestSeason && (
              <div>
                <span style={{ color: "var(--sky-accent)", display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <Calendar size={13} /> Best Season
                </span>
                <span style={{ color: "#FFFFFF", fontWeight: 500 }}>{data.bestSeason}</span>
              </div>
            )}
            {data.duration && (
              <div>
                <span style={{ color: "var(--champagne-gold)", display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <Clock size={13} /> Recommended
                </span>
                <span style={{ color: "#FFFFFF", fontWeight: 500 }}>{data.duration}</span>
              </div>
            )}
            {data.bestTime && (
              <div>
                <span style={{ color: "var(--peach-glow)", display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <Clock size={13} /> Ideal Hours
                </span>
                <span style={{ color: "#FFFFFF", fontWeight: 500 }}>{data.bestTime}</span>
              </div>
            )}
            {data.budget && (
              <div>
                <span style={{ color: "var(--champagne-gold)", display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                  <DollarSign size={13} /> Budget / Entry
                </span>
                <span style={{ color: "#FFFFFF", fontWeight: 500 }}>{data.budget}</span>
              </div>
            )}
          </div>
        )}

        {/* How to Reach (for attractions) */}
        {data.howToReach && (
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ color: "var(--champagne-gold)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 6px", display: "flex", alignItems: "center", gap: 6 }}>
              <Navigation size={14} /> How to Reach
            </h4>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "rgba(250, 246, 238, 0.8)", lineHeight: 1.5 }}>
              {data.howToReach}
            </p>
          </div>
        )}

        {/* Activities List */}
        {data.activities && (
          <div style={{ marginBottom: 22 }}>
            <h4 style={{ color: "#FFFFFF", fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px" }}>
              Highlights & Experiences
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
              {data.activities.map((act) => (
                <li key={act} style={{ fontSize: "0.85rem", color: "rgba(250, 246, 238, 0.85)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--royal-blue)" }} />
                  {act}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Administrative Divisions (e.g., States of India, Cantons of Switzerland, Prefectures of Japan) */}
        {data.regions && !data.places && (
          <div style={{ marginBottom: 24 }}>
            <h4 style={{ color: "var(--champagne-gold)", fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 10px" }}>
              {data.adminType || "Administrative Divisions"} ({data.regions.length})
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {data.regions.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => onSelectChild("Region", reg)}
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(250, 246, 238, 0.2)",
                    borderRadius: "var(--radius-pill)",
                    color: "var(--cream)",
                    padding: "6px 14px",
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "background 0.2s, border-color 0.2s",
                  }}
                  className="explore-chip-btn"
                >
                  <Compass size={13} style={{ color: "var(--sky-accent)" }} />
                  <span>{reg.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Major tourist places for countries without region data (zooms the map to the place) */}
        {data.places && (
          <div style={{ marginBottom: 24 }}>
            <h4 style={{ color: "var(--champagne-gold)", fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 10px" }}>
              Major Cities & Tourist Hubs ({data.places.length})
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {data.places.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onPlaceSelect && onPlaceSelect(p)}
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(250, 246, 238, 0.18)",
                    borderRadius: "var(--radius-card)",
                    color: "var(--cream)",
                    padding: "10px 14px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    textAlign: "left",
                  }}
                  className="explore-chip-btn"
                >
                  <MapPin size={14} style={{ color: "var(--champagne-gold)", flexShrink: 0 }} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", color: "#FFFFFF", fontSize: "0.9rem" }}>{p.name}</span>
                    <span style={{ display: "block", color: "rgba(250, 246, 238, 0.65)", fontSize: "0.75rem" }}>{p.type}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cities / Districts under Region */}
        {data.cities && (
          <div style={{ marginBottom: 24 }}>
            <h4 style={{ color: "var(--champagne-gold)", fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 10px" }}>
              Major Cities & Tourist Hubs ({data.cities.length})
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {data.cities.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectChild("City", city)}
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(250, 246, 238, 0.2)",
                    borderRadius: "var(--radius-pill)",
                    color: "var(--cream)",
                    padding: "6px 14px",
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                  className="explore-chip-btn"
                >
                  <MapPin size={13} style={{ color: "var(--champagne-gold)" }} />
                  <span>{city.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Attractions under City */}
        {data.attractions && (
          <div style={{ marginBottom: 24 }}>
            <h4 style={{ color: "var(--champagne-gold)", fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 10px" }}>
              Best Places to Visit ({data.attractions.length})
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {data.attractions.map((att) => (
                <div
                  key={att.id}
                  onClick={() => onSelectChild("Attraction", att)}
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(250, 246, 238, 0.14)",
                    borderRadius: "var(--radius-card)",
                    padding: 12,
                    cursor: "pointer",
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    transition: "background 0.2s",
                  }}
                  className="explore-attraction-card"
                >
                  {att.coverImage && (
                    <img src={att.coverImage} alt={att.name} style={{ width: 68, height: 68, borderRadius: 10, objectFit: "cover", objectPosition: att.objectPosition || "center", flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ margin: "0 0 4px", color: "#FFFFFF", fontSize: "0.95rem", fontWeight: 500 }}>{att.name}</h5>
                    <span style={{ fontSize: "0.75rem", color: "var(--sky-accent)", display: "block", marginBottom: 4 }}>{att.category}</span>
                    <p style={{ margin: 0, fontSize: "0.78rem", color: "rgba(250, 246, 238, 0.7)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {att.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hotel & Concierge Enquiry Notice (for City level) */}
        {type === "City" && (
          <div style={{ background: "rgba(31, 79, 216, 0.2)", border: "1px solid rgba(79, 168, 216, 0.35)", borderRadius: "var(--radius-card)", padding: 14, marginBottom: 20 }}>
            <span style={{ color: "var(--champagne-gold)", fontWeight: 600, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <BedDouble size={16} /> Luxury Hotels & Lodges
            </span>
            <p style={{ margin: 0, fontSize: "0.82rem", color: "rgba(250, 246, 238, 0.8)", lineHeight: 1.5 }}>
              Handpicked boutique stays and heritage resorts are arranged through our personal concierge for verified guests.
            </p>
          </div>
        )}
      </div>

      {/* Fixed Bottom Action: Plan Trip / Enquire */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid rgba(250, 246, 238, 0.12)",
          background: "rgba(10, 26, 58, 0.95)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Link
          to={`/contact?destination=${encodeURIComponent(data.name)}`}
          className="btn-pill-cta"
          style={{ width: "100%", justifyContent: "center" }}
        >
          <span>Plan Custom Journey Here</span>
          <span className="btn-icon-circle" style={{ width: 32, height: 32 }}>
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </aside>
  );
}
