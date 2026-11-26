import React, { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import LoginModal from "../../components/common/LoginModal";

/* ─────────────────────────────────────────────────────────────────────
 * GlassNavbar — Floating centred glassmorphism navigation bar
 *
 * Layout: 3-column grid (1fr auto 1fr)
 *   Left:   empty (reserved for mini-logo after scroll)
 *   Centre: glass pill with page links
 *   Right:  Login button (glass style)
 *
 * Desktop (≥1024): full 5-link bar
 * Tablet (768–1023): tighter padding, slightly smaller text
 * Mobile (<768): "Menu ▾" compact pill → glass dropdown sheet
 * ───────────────────────────────────────────────────────────────────── */

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Explore" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function GlassNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const menuBtnRef = useRef(null);
  const loginBtnRef = useRef(null);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  /* Close login modal on route change */
  useEffect(() => {
    setLoginOpen(false);
  }, [location.pathname]);

  /* Close on Escape (mobile menu) */
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  /* Close on outside click */
  useEffect(() => {
    if (!mobileOpen) return;
    const handleClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleClick);
    return () => document.removeEventListener("pointerdown", handleClick);
  }, [mobileOpen]);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const hideLoginOn = ["/packages", "/about", "/explore"];
  const shouldHideLogin = hideLoginOn.some(
    (route) => location.pathname === route || location.pathname.startsWith(`${route}/`)
  );

  return (
    <>
      <header
        ref={navRef}
        className="glass-header"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 45,
          padding: "clamp(12px, 2vw, 20px) clamp(16px, 3vw, 40px)",
          paddingTop: "max(clamp(12px, 2vw, 20px), env(safe-area-inset-top, 0px))",
          pointerEvents: "none",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: "clamp(12px, 2vw, 24px)",
        }}
      >
        {/* Left column — empty (mini-logo lives in CloudHeroScene) */}
        <div />

        {/* Centre — Glass navbar pill (desktop) / Menu pill (mobile) */}
        <nav
          aria-label="Primary"
          className="glass-nav-pill"
          style={{ pointerEvents: "auto", position: "relative" }}
        >
          {/* Desktop / Tablet links (≥768px) */}
          <div className="glass-nav-links">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `glass-nav-link${isActive ? " active" : ""}`
                }
                aria-current={
                  (link.end
                    ? location.pathname === link.to
                    : location.pathname.startsWith(link.to))
                    ? "page"
                    : undefined
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu pill (<768px) */}
          <button
            ref={menuBtnRef}
            type="button"
            className="glass-nav-mobile-btn"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="glass-mobile-dropdown"
            aria-label="Site navigation"
          >
            <span>Menu</span>
            <ChevronDown
              size={16}
              style={{
                transform: mobileOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.25s ease-out",
              }}
            />
          </button>

          {/* Mobile dropdown sheet */}
          {mobileOpen && (
            <div
              id="glass-mobile-dropdown"
              className="glass-mobile-dropdown"
              role="menu"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `glass-mobile-link${isActive ? " active" : ""}`
                  }
                  role="menuitem"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          )}
        </nav>

        {/* Right — Login button (hidden on Packages, About, and Explore pages) */}
        {!shouldHideLogin && (
          <div style={{ justifySelf: "end", pointerEvents: "auto" }}>
            <button
              ref={loginBtnRef}
              type="button"
              className="glass-login-btn"
              onClick={() => setLoginOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={loginOpen}
            >
              {/* User circle SVG icon */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5.5 21a7.5 7.5 0 0 1 13 0" />
              </svg>
              <span className="glass-login-label">Login</span>
            </button>
          </div>
        )}
      </header>

      {/* Login modal via portal */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        triggerRef={loginBtnRef}
      />
    </>
  );
}
