import React from "react";
import { Link } from "react-router-dom";
/* ArrowUpRight removed — EXPLORE NOW button was removed per navbar redesign task */

export default function FinalCtaSection() {
  return (
    <section
      style={{
        padding: "clamp(80px, 10vw, 130px) 0",
        background: "linear-gradient(135deg, #1F4FD8 0%, #0A1A3A 65%, #061126 100%)",
        color: "#FFFFFF",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle atmospheric glow behind */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245, 201, 168, 0.15) 0%, rgba(31, 79, 216, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "0.85rem",
            letterSpacing: "0.22em",
            color: "var(--champagne-gold)",
            textTransform: "uppercase",
            display: "inline-block",
            marginBottom: 16,
          }}
        >
          Begin The Journey
        </span>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 200,
            fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
            letterSpacing: "0.12em",
            color: "#FAF6EE",
            textTransform: "uppercase",
            margin: "0 auto 24px",
            maxWidth: 820,
            lineHeight: 1.15,
          }}
        >
          YOUR NEXT ADVENTURE STARTS HERE.
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1rem, 1.3vw, 1.2rem)",
            color: "rgba(250, 246, 238, 0.8)",
            maxWidth: 580,
            margin: "0 auto 36px",
            lineHeight: 1.6,
          }}
        >
          Let our bespoke destination curators design an extraordinary worldwide escape tailored exclusively to your vision.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <Link to="/contact" className="btn-pill-navy" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)" }}>
            Plan Custom Trip
          </Link>
        </div>
      </div>
    </section>
  );
}
