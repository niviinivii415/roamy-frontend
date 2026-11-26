import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HangingSkydiver from "./HangingSkydiver";
import styles from "./CloudHeroScene.module.css";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────
 * CloudHeroScene — LAYERED IMAGE MODE
 *
 * Uses a real photographic cloud image (/clouds/hero-clouds.jpg) with
 * GSAP ScrollTrigger parallax zoom to simulate a camera push-through.
 *
 * Timeline by scroll progress (scrub ≈ 0.8):
 *   0–15 %  Hero at rest.  Cloud photo at scale 1.08. Text visible.
 *  15–55 %  Camera pushes forward: photo scales 1.08 → 1.7 with upward
 *           drift. Hero text fades out and drifts up.
 *  40–70 %  Mist overlay rises from 0 → 0.85, as if passing through cloud.
 *  70–100%  Mist becomes cream (#FAF6EE), stage fades to cream, pin
 *           releases, mini-logo appears top-left.
 *
 * Reverse scrolling replays backwards exactly. No autoplay, no jumps.
 * prefers-reduced-motion: static cloud image, no scrub, no sway.
 * Cleanup: kills ScrollTriggers + timelines on unmount; no leaks.
 * ───────────────────────────────────────────────────────────────────── */

/** Cloud image path — swap for a higher-res version when available. */
const CLOUD_IMG = "/clouds/hero-clouds.jpg";

export default function CloudHeroScene() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const cloudRef = useRef(null);
  const mistRef = useRef(null);
  const wordmarkRef = useRef(null);
  const taglineColRef = useRef(null);
  const miniLogoRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    const cloud = cloudRef.current;
    const mist = mistRef.current;
    const wm = wordmarkRef.current;
    const tg = taglineColRef.current;
    const ml = miniLogoRef.current;
    if (!container || !stage || !cloud || !mist) return;

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Reduced-motion: static cloud image, no animations */
    if (reducedMotion) return;

    /* ── GSAP Timeline ───────────────────────────────────── */
    const tl = gsap.timeline({ paused: true });

    /* 0–15%: rest state (small buffer at start) */
    tl.to({}, { duration: 0.15 });

    /* 15–55%: cloud zooms in (1.08 → 1.7) with upward drift */
    tl.to(
      cloud,
      {
        scale: 1.4,
        y: "-8%",
        ease: "none",
        duration: 0.4,
      },
      0.15
    );

    /* 15–55%: wordmark fades, blurs, scales slightly */
    if (wm) {
      tl.to(
        wm,
        {
          opacity: 0,
          filter: "blur(18px)",
          scale: 1.06,
          ease: "power2.in",
          duration: 0.35,
        },
        0.15
      );
    }

    /* 15–55%: tagline column fades out and drifts up */
    if (tg) {
      tl.to(
        tg,
        {
          opacity: 0,
          y: -50,
          ease: "power2.in",
          duration: 0.35,
        },
        0.15
      );
    }

    /* 40–70%: mist overlay rises to 0.85 */
    tl.to(
      mist,
      {
        opacity: 0.85,
        ease: "none",
        duration: 0.3,
      },
      0.4
    );

    /* 70–100%: mist goes to full cream */
    tl.to(
      mist,
      {
        opacity: 1,
        ease: "power2.inOut",
        duration: 0.3,
      },
      0.7
    );

    /* 78–100%: mini-logo appears */
    if (ml) {
      tl.fromTo(
        ml,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          ease: "power3.out",
          duration: 0.22,
        },
        0.78
      );
    }

    /* ── ScrollTrigger — pin + scrub ─────────────────────── */
    const scrollEnd = isMobile ? "+=300%" : "+=400%";

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: scrollEnd,
      pin: true,
      scrub: 0.8,
      onUpdate: (self) => {
        tl.progress(self.progress);
        setScrollProgress(self.progress);
      },
    });

    /* ── Resize handler ──────────────────────────────────── */
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    /* ── Cleanup ─────────────────────────────────────────── */
    return () => {
      window.removeEventListener("resize", onResize);
      st.kill();
      tl.kill();
    };
  }, []);

  /* ─── JSX ────────────────────────────────────────────────────────── */

  return (
    <section
      ref={containerRef}
      className="cloud-hero-pinned-scene"
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        overflow: "hidden",
      }}
    >
      {/* Stage — thin cream frame with rounded corners, overflow hidden */}
      <div
        ref={stageRef}
        className="cloud-hero-stage"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        {/* Layer 1: Real photographic cloud image */}
        <img
          ref={cloudRef}
          src={CLOUD_IMG}
          alt="Sunlit cumulus clouds above the horizon"
          loading="lazy"
          className={styles.cloudImage}
          decoding="async"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 60%",
            transform: "scale(1.08)",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        />

        {/* Mist overlay — fades from transparent → white/cream as we "enter" the cloud */}
        <div
          ref={mistRef}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(250,246,238,0.08) 0%, rgba(255,255,255,0.65) 50%, #FAF6EE 100%)",
            opacity: 0,
            pointerEvents: "none",
            willChange: "opacity",
          }}
        />

        {/* Bottom gradient scrim for text contrast (WCAG AA) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(0deg, rgba(10,26,58,0.46) 0%, rgba(10,26,58,0.18) 40%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Hanging skydiver near the top-right */}
      <HangingSkydiver scrollProgress={scrollProgress} />

      {/* Mini logo — appears at top-left as pin releases (78–100%) */}
      <div
        ref={miniLogoRef}
        style={{
          position: "absolute",
          top: "clamp(24px, 4vw, 44px)",
          left: "clamp(28px, 4.5vw, 60px)",
          zIndex: 32,
          opacity: 0,
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            letterSpacing: "0.2em",
            fontSize: "1.1rem",
            color: "var(--navy)",
            textDecoration: "none",
            textTransform: "uppercase",
            lineHeight: 1.15,
          }}
        >
          Roamy Vibes
        </Link>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            letterSpacing: "0.28em",
            fontSize: "0.48rem",
            color: "var(--champagne-gold, #D9B76E)",
            textTransform: "uppercase",
          }}
        >
          THE WORLD IS YOURS
        </span>
      </div>

      {/* Hero typography: left wordmark + right tagline / support / CTA.
          Bottom padding clears the fixed Chat/WhatsApp FABs. */}
      <div
        className="hero-content-wrapper"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 20,
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding:
            "clamp(24px, 5vw, 72px) clamp(28px, 6vw, 84px) clamp(110px, 14vw, 140px)",
          pointerEvents: "none",
        }}
      >
        {/* Left — huge thin-weight, wide-tracked wordmark */}
        <div
          ref={wordmarkRef}
          style={{
            flex: "1 1 55%",
            willChange: "opacity, filter, transform",
            pointerEvents: "auto",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 200,
              fontSize: "clamp(3.2rem, 9.5vw, 8.5rem)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#FAF6EE",
              margin: 0,
              lineHeight: 0.95,
              textShadow: "0 4px 24px rgba(10, 26, 58, 0.5)",
            }}
          >
            Roamy
            <br />
            Vibes
          </h1>
        </div>

        {/* Right — tagline, support line */}
        <div
          ref={taglineColRef}
          style={{
            flex: "0 1 420px",
            textAlign: "right",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 16,
            pointerEvents: "auto",
            willChange: "opacity, transform",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(1.1rem, 1.8vw, 1.45rem)",
              letterSpacing: "0.14em",
              color: "#FAF6EE",
              textTransform: "uppercase",
              margin: 0,
              textShadow: "0 3px 18px rgba(10, 26, 58, 0.45)",
            }}
          >
            THE WORLD IS YOURS TO EXPLORE.
          </p>

          <p
            style={{
              fontFamily: "var(--font-body, 'Inter', sans-serif)",
              fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
              lineHeight: 1.6,
              color: "rgba(250, 246, 238, 0.95)",
              margin: 0,
              maxWidth: 360,
              textShadow: "0 2px 12px rgba(10, 26, 58, 0.4)",
            }}
          >
            Discover the beauty of the world, one unforgettable journey at a
            time.
          </p>
        </div>
      </div>
    </section>
  );
}
