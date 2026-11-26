import React from "react";
import { X, ExternalLink } from "lucide-react";

export default function ExploreDataCreditsModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Map and geographic data credits"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "rgba(10, 26, 58, 0.85)",
        backdropFilter: "blur(12px)",
        display: "grid",
        placeItems: "center",
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{
          width: "min(560px, 94vw)",
          maxHeight: "85vh",
          overflowY: "auto",
          background: "var(--navy)",
          color: "var(--cream)",
          border: "1px solid rgba(250, 246, 238, 0.2)",
          borderRadius: "var(--radius-card)",
          padding: 28,
          boxShadow: "var(--shadow-lg)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, color: "#FFFFFF", fontFamily: "var(--font-display)", fontWeight: 400 }}>
            Geographic Data & Cartography Credits
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close data credits"
            style={{ background: "none", border: "none", color: "#FFFFFF", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: "0.9rem", lineHeight: 1.6, color: "rgba(250, 246, 238, 0.82)" }}>
          <p style={{ margin: 0 }}>
            Roamy Vibes 3D Aerial Explore engine is constructed using open-source, ethical geographic and cartographic sources:
          </p>

          <div>
            <strong style={{ color: "var(--champagne-gold)" }}>Cartography Engine:</strong>
            <p style={{ margin: "4px 0 0" }}>
              MapLibre GL JS — open-source WebGL/WebGPU vector map library derived from Mapbox GL.
            </p>
          </div>

          <div>
            <strong style={{ color: "var(--sky-accent)" }}>Boundaries & Topography:</strong>
            <p style={{ margin: "4px 0 0" }}>
              Natural Earth public domain map dataset for global national and first-order administrative division geometries.
            </p>
          </div>

          <div>
            <strong style={{ color: "var(--champagne-gold)" }}>OpenStreetMap Contributors:</strong>
            <p style={{ margin: "4px 0 0" }}>
              Urban street networks and geographic place names provided under Open Database License (ODbL) by OpenStreetMap contributors.
            </p>
          </div>

          <div>
            <strong style={{ color: "var(--peach-glow)" }}>Photography & Imagery:</strong>
            <p style={{ margin: "4px 0 0" }}>
              Visual assets provided via Wikimedia Commons (Creative Commons Attribution licenses) and Unsplash photographers (Unsplash License).
            </p>
          </div>

          <div style={{ paddingTop: 12, borderTop: "1px solid rgba(250, 246, 238, 0.15)" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              No invented data or synthetic bookings are ever utilized. Data is updated in real-time.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
