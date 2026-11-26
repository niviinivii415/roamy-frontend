import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { X, ArrowUpRight } from "lucide-react";

const MENU_ITEMS = [
  { to: "/", label: "Home", num: "01" },
  { to: "/explore", label: "Explore", num: "02" },
  { to: "/packages", label: "Packages", num: "03" },
  { to: "/about", label: "About Us", num: "04" },
  { to: "/contact", label: "Contact", num: "05" },
];

export default function FullScreenMenu({ open, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && open) onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fullscreen-menu-overlay ${open ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen site navigation"
    >
      {/* Top bar with close button */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "0.2em",
            fontSize: "1rem",
            color: "var(--champagne-gold)",
            textTransform: "uppercase",
          }}
        >
          Roamy Vibes Navigation
        </span>
        <button
          type="button"
          onClick={onClose}
          className="btn-circle-hamburger"
          aria-label="Close navigation menu"
          style={{ width: 48, height: 48, background: "rgba(255,255,255,0.12)", color: "#FFFFFF", borderColor: "rgba(255,255,255,0.2)" }}
        >
          <X size={24} />
        </button>
      </div>

      {/* Main navigation list with large numbers */}
      <nav style={{ margin: "40px 0" }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "clamp(16px, 3vh, 32px)" }}>
          {MENU_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={onClose}
                style={({ isActive }) => ({
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: 24,
                  textDecoration: "none",
                  fontFamily: "var(--font-display)",
                  fontWeight: 200,
                  fontSize: "clamp(2rem, 5.5vw, 4.2rem)",
                  letterSpacing: "0.08em",
                  color: isActive ? "var(--champagne-gold)" : "#FFFFFF",
                  transition: "color 0.25s, transform 0.25s",
                })}
                className="fullscreen-nav-link"
              >
                <span style={{ fontSize: "0.35em", letterSpacing: "0.15em", color: "var(--sky-accent)", fontFamily: "var(--font-body)", fontWeight: 500 }}>
                  {item.num}
                </span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer row inside menu */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.14)",
          paddingTop: 24,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          fontSize: "0.9rem",
          color: "rgba(250, 246, 238, 0.75)",
        }}
      >
        <div>
          <p style={{ margin: "0 0 4px", color: "#FFFFFF", fontWeight: 600 }}>ROAMY VIBES</p>
          <p style={{ margin: 0 }}>THE WORLD IS YOURS TO EXPLORE.</p>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <NavLink to="/portal" onClick={onClose} style={{ color: "#FFFFFF", textDecoration: "none" }}>
            Customer Portal
          </NavLink>
          <NavLink to="/admin" onClick={onClose} style={{ color: "#FFFFFF", textDecoration: "none" }}>
            Staff CRM
          </NavLink>
          <NavLink to="/contact" onClick={onClose} style={{ color: "var(--champagne-gold)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span>Plan Journey</span>
            <ArrowUpRight size={14} />
          </NavLink>
        </div>
      </div>
    </div>
  );
}
