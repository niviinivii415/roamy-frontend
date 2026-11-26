import React from "react";
import { ChevronRight, Globe } from "lucide-react";

export default function ExploreBreadcrumbs({ hierarchy, onNavigate }) {
  // hierarchy is an array: [{ level: 'world', label: 'World' }, { level: 'country', ... }, ...]
  return (
    <nav
      aria-label="Geographic hierarchy breadcrumb"
      style={{
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 6,
        background: "rgba(10, 26, 58, 0.85)",
        backdropFilter: "blur(14px)",
        padding: "8px 16px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid rgba(250, 246, 238, 0.2)",
        boxShadow: "var(--shadow-md)",
        fontSize: "0.82rem",
        color: "var(--cream)",
      }}
    >
      <button
        type="button"
        onClick={() => onNavigate("world")}
        style={{
          background: "none",
          border: "none",
          color: hierarchy.length === 1 ? "var(--champagne-gold)" : "#FFFFFF",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          cursor: "pointer",
          fontWeight: 600,
          fontFamily: "var(--font-display)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: 0,
        }}
      >
        <Globe size={14} />
        <span>World</span>
      </button>

      {hierarchy.slice(1).map((item, idx) => (
        <React.Fragment key={item.id || idx}>
          <ChevronRight size={14} style={{ color: "var(--sky-accent)", opacity: 0.8 }} />
          <button
            type="button"
            onClick={() => onNavigate(item.level, item)}
            style={{
              background: "none",
              border: "none",
              color: idx === hierarchy.length - 2 ? "var(--champagne-gold)" : "rgba(250, 246, 238, 0.85)",
              cursor: "pointer",
              fontWeight: 500,
              fontFamily: "var(--font-display)",
              letterSpacing: "0.05em",
              padding: 0,
              textTransform: "capitalize",
            }}
          >
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}
