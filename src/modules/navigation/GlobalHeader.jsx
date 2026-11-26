import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import FullScreenMenu from "./FullScreenMenu";

export default function GlobalHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/packages", label: "Packages" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="roamy-nav-header">
        <div className="container roamy-nav-container">
          {/* Brand Wordmark */}
          <Link
            to="/"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              letterSpacing: "0.18em",
              fontSize: "1.35rem",
              color: "var(--navy)",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Roamy Vibes
          </Link>

          {/* Desktop 5 Links */}
          <nav className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `roamy-nav-link ${isActive ? "active" : ""}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Book Your Trip & Hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Link to="/contact" className="btn-pill-cta" style={{ padding: "6px 6px 6px 18px", fontSize: "0.82rem" }}>
              <span>Book Your Trip</span>
              <span className="btn-icon-circle" style={{ width: 32, height: 32 }}>
                <ArrowUpRight size={15} />
              </span>
            </Link>

            <button
              type="button"
              className="btn-circle-hamburger mobile-only-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Fullscreen Menu"
              style={{ width: 44, height: 44 }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Menu overlay available globally */}
      <FullScreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
