import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";

/* ─────────────────────────────────────────────────────────────────────
 * LoginModal — Glass-style login dialog rendered via portal.
 *
 * Views: "login" | "signup" | "reset"
 * UI-only: does NOT authenticate, store, or transmit credentials.
 * Focus trap, scroll lock, Escape / backdrop close, route-change close.
 * ───────────────────────────────────────────────────────────────────── */

const VIEWS = {
  login: { heading: "Welcome back", submitLabel: "Login" },
  signup: { heading: "Create your account", submitLabel: "Sign Up" },
  reset: { heading: "Reset your password", submitLabel: "Send Reset Link" },
};

export default function LoginModal({ open, onClose, triggerRef }) {
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef(null);
  const firstInputRef = useRef(null);

  /* Reset form when opening */
  useEffect(() => {
    if (open) {
      setView("login");
      setEmail("");
      setPassword("");
      setShowPw(false);
      setErrors({});
      setSubmitted(false);
    }
  }, [open]);

  /* Focus first input on open */
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => firstInputRef.current?.focus());
    }
  }, [open, view]);

  /* Scroll lock — no layout shift, doesn't break GSAP ScrollTrigger pin */
  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPosition = body.style.position;
    const prevTop = body.style.top;
    const prevWidth = body.style.width;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    return () => {
      body.style.overflow = prevOverflow;
      body.style.position = prevPosition;
      body.style.top = prevTop;
      body.style.width = prevWidth;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  /* Escape to close */
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  /* Focus trap */
  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const handleTab = (e) => {
      if (e.key !== "Tab") return;
      const focusable = dialog.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleTab);
    return () => window.removeEventListener("keydown", handleTab);
  }, [open]);

  /* Return focus on close */
  useEffect(() => {
    if (!open) {
      triggerRef?.current?.focus();
    }
  }, [open, triggerRef]);

  const validate = useCallback(() => {
    const errs = {};
    if (!email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email.";
    if (view !== "reset") {
      if (!password) errs.password = "Password is required.";
      else if (password.length < 6) errs.password = "At least 6 characters.";
    }
    return errs;
  }, [email, password, view]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitted(true);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!open) return null;

  const { heading, submitLabel } = VIEWS[view];

  return createPortal(
    <div
      className="login-backdrop"
      onClick={handleBackdropClick}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(10, 26, 58, 0.35)",
        WebkitBackdropFilter: "blur(6px)",
        backdropFilter: "blur(6px)",
        padding: 16,
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-heading"
        className="login-glass-card"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 420,
          maxHeight: "calc(100 * var(--dvh, 1vh) - 32px)",
          overflowY: "auto",
          background: "var(--glass-bg)",
          WebkitBackdropFilter: "var(--glass-blur)",
          backdropFilter: "var(--glass-blur)",
          border: "var(--glass-border)",
          boxShadow: "var(--glass-shadow-inset), 0 24px 60px rgba(10, 26, 58, 0.28)",
          borderRadius: 26,
          padding: "clamp(24px, 5vw, 36px)",
          color: "var(--navy)",
          fontFamily: "var(--font-body)",
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login dialog"
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            width: 36,
            height: 36,
            border: "none",
            background: "rgba(10, 26, 58, 0.06)",
            borderRadius: "50%",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            color: "var(--navy)",
          }}
        >
          ✕
        </button>

        <h2
          id="login-modal-heading"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            fontSize: "clamp(1.4rem, 3vw, 1.75rem)",
            letterSpacing: "0.06em",
            margin: "0 0 24px",
            color: "var(--navy)",
          }}
        >
          {heading}
        </h2>

        {submitted ? (
          <div
            style={{
              textAlign: "center",
              padding: "24px 0",
              fontSize: "0.95rem",
              lineHeight: 1.6,
              color: "var(--navy)",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(31, 79, 216, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 24,
              }}
            >
              ℹ️
            </div>
            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Preview mode</p>
            <p style={{ margin: 0, color: "rgba(10, 26, 58, 0.7)" }}>
              {view === "reset"
                ? "Password reset isn't connected yet. This is a preview of the interface."
                : "Login isn't connected yet. This is a preview of the interface."}
            </p>
            <button
              type="button"
              onClick={() => { setSubmitted(false); setView("login"); }}
              style={{
                marginTop: 20,
                padding: "10px 24px",
                borderRadius: "var(--radius-pill)",
                border: "1px solid rgba(10, 26, 58, 0.15)",
                background: "transparent",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.88rem",
                color: "var(--navy)",
              }}
            >
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Email field */}
            <div style={{ marginBottom: 16 }}>
              <label
                htmlFor="login-email"
                style={{
                  display: "block",
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "0.82rem",
                  letterSpacing: "0.04em",
                  marginBottom: 6,
                  color: "var(--navy)",
                }}
              >
                Email Address
              </label>
              <input
                ref={firstInputRef}
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "login-email-err" : undefined}
                placeholder="you@example.com"
                style={{
                  width: "100%",
                  minHeight: 48,
                  padding: "0 14px",
                  border: errors.email ? "1.5px solid #c0392b" : "1px solid rgba(10, 26, 58, 0.15)",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.65)",
                  fontSize: 16,
                  fontFamily: "var(--font-body)",
                  color: "var(--navy)",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              {errors.email && (
                <span id="login-email-err" role="alert" style={{ color: "#c0392b", fontSize: 12, marginTop: 4, display: "block" }}>
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password field (not shown in reset view) */}
            {view !== "reset" && (
              <div style={{ marginBottom: 16 }}>
                <label
                  htmlFor="login-password"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "0.82rem",
                    letterSpacing: "0.04em",
                    marginBottom: 6,
                    color: "var(--navy)",
                  }}
                >
                  Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="login-password"
                    type={showPw ? "text" : "password"}
                    autoComplete={view === "login" ? "current-password" : "new-password"}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                    aria-required="true"
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? "login-pw-err" : undefined}
                    placeholder="••••••••"
                    style={{
                      width: "100%",
                      minHeight: 48,
                      padding: "0 44px 0 14px",
                      border: errors.password ? "1.5px solid #c0392b" : "1px solid rgba(10, 26, 58, 0.15)",
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.65)",
                      fontSize: 16,
                      fontFamily: "var(--font-body)",
                      color: "var(--navy)",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((p) => !p)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    tabIndex={0}
                    style={{
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 4,
                      fontSize: 14,
                      color: "var(--navy)",
                      opacity: 0.6,
                    }}
                  >
                    {showPw ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <span id="login-pw-err" role="alert" style={{ color: "#c0392b", fontSize: 12, marginTop: 4, display: "block" }}>
                    {errors.password}
                  </span>
                )}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              style={{
                width: "100%",
                minHeight: 50,
                border: "none",
                borderRadius: "var(--radius-pill)",
                background: "var(--navy)",
                color: "#FFFFFF",
                fontFamily: "var(--font-display)",
                fontWeight: 500,
                fontSize: "0.95rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
                marginTop: 4,
                transition: "opacity 0.2s ease-out",
              }}
            >
              {submitLabel}
            </button>

            {/* Switch links */}
            <div
              style={{
                marginTop: 20,
                textAlign: "center",
                fontSize: "0.85rem",
                color: "rgba(10, 26, 58, 0.65)",
              }}
            >
              {view === "login" && (
                <>
                  <button
                    type="button"
                    onClick={() => { setView("reset"); setErrors({}); setSubmitted(false); }}
                    style={linkBtnStyle}
                  >
                    Forgot password?
                  </button>
                  <span style={{ display: "block", marginTop: 10 }}>
                    Don't have an account?{" "}
                    <button type="button" onClick={() => { setView("signup"); setErrors({}); setSubmitted(false); }} style={linkBtnStyle}>
                      Sign Up
                    </button>
                  </span>
                </>
              )}
              {view === "signup" && (
                <span>
                  Already have an account?{" "}
                  <button type="button" onClick={() => { setView("login"); setErrors({}); setSubmitted(false); }} style={linkBtnStyle}>
                    Login
                  </button>
                </span>
              )}
              {view === "reset" && (
                <button type="button" onClick={() => { setView("login"); setErrors({}); setSubmitted(false); }} style={linkBtnStyle}>
                  ← Back to Login
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}

const linkBtnStyle = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "var(--royal-blue)",
  fontWeight: 500,
  fontFamily: "var(--font-display)",
  fontSize: "0.85rem",
  textDecoration: "underline",
  textUnderlineOffset: 3,
  padding: 0,
};
