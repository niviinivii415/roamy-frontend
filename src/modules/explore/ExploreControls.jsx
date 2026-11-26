import React from "react";
import { Plus, Minus, RotateCcw, Globe, Info } from "lucide-react";

export default function ExploreControls({ onResetWorld, onZoomIn, onZoomOut, onResetTilt, onOpenCredits }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 25,
      }}
    >
      {/* Back to World */}
      <button
        type="button"
        onClick={onResetWorld}
        className="btn-pill-cta"
        style={{
          padding: "8px 16px",
          fontSize: "0.8rem",
          letterSpacing: "0.08em",
          background: "rgba(10, 26, 58, 0.9)",
          color: "var(--cream)",
          borderColor: "rgba(250, 246, 238, 0.2)",
        }}
        title="Reset camera to world aerial view"
      >
        <Globe size={15} style={{ color: "var(--champagne-gold)" }} />
        <span>World View</span>
      </button>

      {/* Camera Controls Floating Pillar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "rgba(10, 26, 58, 0.85)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(250, 246, 238, 0.2)",
          borderRadius: "var(--radius-card)",
          overflow: "hidden",
          boxShadow: "var(--shadow-md)",
          width: 44,
          alignSelf: "flex-end",
        }}
      >
        <button
          type="button"
          onClick={onZoomIn}
          style={{ width: 44, height: 44, background: "none", border: "none", color: "var(--cream)", cursor: "pointer", display: "grid", placeItems: "center" }}
          aria-label="Zoom in"
          title="Zoom in"
        >
          <Plus size={18} />
        </button>

        <div style={{ height: 1, background: "rgba(250, 246, 238, 0.15)" }} />

        <button
          type="button"
          onClick={onZoomOut}
          style={{ width: 44, height: 44, background: "none", border: "none", color: "var(--cream)", cursor: "pointer", display: "grid", placeItems: "center" }}
          aria-label="Zoom out"
          title="Zoom out"
        >
          <Minus size={18} />
        </button>

        <div style={{ height: 1, background: "rgba(250, 246, 238, 0.15)" }} />

        <button
          type="button"
          onClick={onResetTilt}
          style={{ width: 44, height: 44, background: "none", border: "none", color: "var(--cream)", cursor: "pointer", display: "grid", placeItems: "center" }}
          aria-label="Reset orientation and 60° aerial tilt"
          title="Reset tilt & North"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Data Credits trigger */}
      <button
        type="button"
        onClick={onOpenCredits}
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "rgba(10, 26, 58, 0.75)",
          border: "1px solid rgba(250, 246, 238, 0.2)",
          color: "rgba(250, 246, 238, 0.75)",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
          alignSelf: "flex-end",
        }}
        title="View Map & Geographic Data Credits"
      >
        <Info size={16} />
      </button>
    </div>
  );
}
