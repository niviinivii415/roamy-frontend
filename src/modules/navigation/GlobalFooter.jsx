import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function GlobalFooter() {
  return (
    <footer style={{ background: "var(--navy)", color: "var(--cream)", padding: "72px 0 36px", marginTop: 64 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 40, marginBottom: 54 }}>
          {/* Brand Col */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 200,
                letterSpacing: "0.2em",
                fontSize: "1.75rem",
                color: "#FFFFFF",
                textTransform: "uppercase",
                margin: "0 0 12px",
              }}
            >
              Roamy Vibes
            </h3>
            <p style={{ color: "var(--champagne-gold)", fontFamily: "var(--font-display)", letterSpacing: "0.08em", fontSize: "0.95rem", margin: "0 0 16px" }}>
              THE WORLD IS YOURS TO EXPLORE.
            </p>
            <p style={{ color: "rgba(250, 246, 238, 0.7)", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: 300 }}>
              Bespoke expeditions, small-group cultural journeys, and high-touch private travel planned with world experts.
            </p>
          </div>

          {/* Quick Pages */}
          <div>
            <h4 style={{ color: "#FFFFFF", fontFamily: "var(--font-display)", letterSpacing: "0.1em", fontSize: "1rem", margin: "0 0 18px", textTransform: "uppercase" }}>
              Pages
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <li><Link to="/" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Home</Link></li>
              <li><Link to="/explore" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Explore 3D Aerial Map</Link></li>
              <li><Link to="/packages" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Curated Tour Packages</Link></li>
              <li><Link to="/about" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>About Us & Philosophy</Link></li>
              <li><Link to="/contact" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Contact & Custom Plan</Link></li>
            </ul>
          </div>

          {/* Inspiration Destinations */}
          <div>
            <h4 style={{ color: "#FFFFFF", fontFamily: "var(--font-display)", letterSpacing: "0.1em", fontSize: "1rem", margin: "0 0 18px", textTransform: "uppercase" }}>
              Inspirations
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <li><Link to="/explore?destination=Switzerland" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Switzerland Alps</Link></li>
              <li><Link to="/explore?destination=Maldives" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Maldives Atolls</Link></li>
              <li><Link to="/explore?destination=Japan" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Japan Golden Route</Link></li>
              <li><Link to="/explore?destination=Kerala" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Kerala Backwaters & Munnar</Link></li>
              <li><Link to="/explore?destination=France" style={{ color: "rgba(250, 246, 238, 0.8)", textDecoration: "none" }}>Paris & Riviera</Link></li>
            </ul>
          </div>

          {/* Contact / Portal Placeholders */}
          <div>
            <h4 style={{ color: "#FFFFFF", fontFamily: "var(--font-display)", letterSpacing: "0.1em", fontSize: "1rem", margin: "0 0 18px", textTransform: "uppercase" }}>
              Connect
            </h4>
            <p style={{ color: "rgba(250, 246, 238, 0.75)", fontSize: "0.9rem", margin: "0 0 8px" }}>
              concierge@roamyvibes.com
            </p>
            <p style={{ color: "rgba(250, 246, 238, 0.75)", fontSize: "0.9rem", margin: "0 0 16px" }}>
              +91 (0) 80 4900 1200 (Editable placeholder)
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <Link to="/portal" style={{ color: "var(--champagne-gold)", textDecoration: "none", fontSize: "0.88rem" }}>
                Guest Portal →
              </Link>
              <Link to="/admin" style={{ color: "rgba(250,246,238,0.6)", textDecoration: "none", fontSize: "0.88rem" }}>
                Staff CRM →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Data Credits and Copyright */}
        <div
          style={{
            borderTop: "1px solid rgba(250, 246, 238, 0.15)",
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            fontSize: "0.82rem",
            color: "rgba(250, 246, 238, 0.6)",
          }}
        >
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} ROAMY VIBES. All rights reserved. English edition.
          </p>
          <p style={{ margin: 0 }}>
            Cartography by MapLibre GL JS & Natural Earth. Photography via Wikimedia Commons & Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
