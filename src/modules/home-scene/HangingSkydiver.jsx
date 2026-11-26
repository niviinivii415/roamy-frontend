import React, { useEffect, useRef, useState } from "react";

/**
 * Hanging Skydiver — a small 2D cutout on a thin rope from the top edge.
 * reacts to scroll velocity via the scrollProgress prop.
 *
 * Uses /skydiver.png when available, otherwise renders an SVG placeholder.
 */
export default function HangingSkydiver({ scrollProgress = 0 }) {
  const [ropeLength, setRopeLength] = useState(90);
  const [usePng, setUsePng] = useState(false);
  const lastProgressRef = useRef(0);
  const targetRopeRef = useRef(90);
  const rafRef = useRef(null);

  /* Check if the real skydiver cutout exists */
  useEffect(() => {
    const img = new Image();
    img.src = "/skydiver.png";
    img.onload = () => setUsePng(true);
    // If 404, we keep the SVG fallback — no error noise
  }, []);

  /* Rope length reacts to scroll velocity with smooth spring return */
  useEffect(() => {
    const delta = Math.abs(scrollProgress - lastProgressRef.current);
    lastProgressRef.current = scrollProgress;

    // Map velocity to rope stretch: 90 px base, up to ~135 px at fast scroll
    targetRopeRef.current = Math.min(135, Math.max(80, 90 + delta * 3500));

    const animate = () => {
      setRopeLength((prev) => {
        const diff = targetRopeRef.current - prev;
        if (Math.abs(diff) < 0.4) return targetRopeRef.current;
        rafRef.current = requestAnimationFrame(animate);
        return prev + diff * 0.1; // gentle spring
      });
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrollProgress]);

  return (
    <div className="skydiver-anchor" aria-hidden="true">
      {/* Thin suspension rope (passes in front of the pill CTA via z-index) */}
      <div
        className="skydiver-line"
        style={{
          height: `${ropeLength}px`,
          width: "1.2px",
          background:
            "linear-gradient(to bottom, rgba(10, 26, 58, 0.55), rgba(10, 26, 58, 0.2))",
        }}
      />

      {/* 2D cutout figure with CSS idle sway (prefers-reduced-motion disables it) */}
      <div className="skydiver-figure">
        {usePng ? (
          <img
            src="/skydiver.png"
            alt=""
            draggable="false"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              pointerEvents: "none",
            }}
          />
        ) : (
          /* SVG placeholder — replace with /skydiver.png for production */
          <svg
            viewBox="0 0 40 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "100%", height: "100%" }}
          >
            {/* Parachute canopy */}
            <path
              d="M4 14 C10 2, 30 2, 36 14 C28 10, 12 10, 4 14 Z"
              fill="#D9B76E"
              opacity="0.95"
            />
            <path
              d="M12 10 C16 4, 24 4, 28 10"
              stroke="#1F4FD8"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Suspension cords */}
            <line x1="6" y1="13" x2="20" y2="30" stroke="#FAF6EE" strokeWidth="0.8" opacity="0.8" />
            <line x1="16" y1="10" x2="20" y2="30" stroke="#FAF6EE" strokeWidth="0.8" opacity="0.8" />
            <line x1="24" y1="10" x2="20" y2="30" stroke="#FAF6EE" strokeWidth="0.8" opacity="0.8" />
            <line x1="34" y1="13" x2="20" y2="30" stroke="#FAF6EE" strokeWidth="0.8" opacity="0.8" />
            {/* Body */}
            <circle cx="20" cy="33" r="3.5" fill="#FAF6EE" />
            <path d="M18 36 L22 36 L21 44 L19 44 Z" fill="#0A1A3A" />
            {/* Arms trailing */}
            <path d="M14 38 L18 36 L16 43" stroke="#FAF6EE" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M26 38 L22 36 L24 43" stroke="#FAF6EE" strokeWidth="1.4" strokeLinecap="round" />
            {/* Legs trailing */}
            <path d="M19 44 L17 52" stroke="#0A1A3A" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M21 44 L23 52" stroke="#0A1A3A" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
}
