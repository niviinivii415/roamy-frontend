import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutTeaser() {
  const sectionRef = useRef(null);
  const leftPhotoRef = useRef(null);
  const rightPhotoRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Parallax photo fly-ins from sides
    const ctx = gsap.context(() => {
      if (leftPhotoRef.current) {
        gsap.fromTo(
          leftPhotoRef.current,
          { x: -90, opacity: 0.6 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 30%",
              scrub: 1,
            },
          }
        );
      }

      if (rightPhotoRef.current) {
        gsap.fromTo(
          rightPhotoRef.current,
          { x: 90, opacity: 0.6 },
          {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 75%",
              end: "bottom 25%",
              scrub: 1.4,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ padding: "clamp(60px, 8vw, 120px) 0", background: "var(--cream)", overflow: "hidden" }}>
      <div className="container" style={{ position: "relative" }}>
        {/* Centered Accent Heading */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "0.88rem",
              letterSpacing: "0.22em",
              color: "var(--royal-blue)",
              textTransform: "uppercase",
            }}
          >
            A New Standard In World Travel
          </span>
        </div>

        {/* Large Statement Text with Accent-Colored Phrases */}
        <div style={{ maxWidth: 880, margin: "0 auto 60px", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
              lineHeight: 1.25,
              color: "var(--navy)",
              letterSpacing: "0.02em",
            }}
          >
            We curate journeys where <span style={{ color: "var(--royal-blue)", fontWeight: 400 }}>effortless elegance</span> meets{" "}
            <span style={{ color: "var(--champagne-gold)", fontWeight: 400 }}>rare authenticity</span> — unlocking the world’s most{" "}
            <span style={{ color: "var(--sky-accent)", fontWeight: 400 }}>mesmerizing horizons</span> with intimate care.
          </h2>
        </div>

        {/* Parallax Photo Display Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, alignItems: "center", marginBottom: 70 }}>
          {/* Left Parallax Image */}
          <div ref={leftPhotoRef} className="card" style={{ borderRadius: "var(--radius-card)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
            <img
              src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80"
              alt="Swiss Alpine peak and reflection"
              style={{ width: "100%", height: 320, objectFit: "cover" }}
            />
            <div style={{ padding: 18, background: "#FFFFFF" }}>
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--royal-blue)", fontWeight: 600 }}>Alpine Solitude</span>
              <p style={{ margin: "4px 0 0", color: "var(--navy)", fontWeight: 500 }}>Matterhorn, Zermatt</p>
            </div>
          </div>

          {/* Center Text Pitch */}
          <div style={{ padding: "0 16px", textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "1.05rem", lineHeight: 1.7, color: "var(--muted)", margin: "0 0 24px" }}>
              No standardized templates. Whether traversing the silk waters of the Malabar coast or gazing across Kyoto’s autumn bamboo groves, every itinerary is tailored around your personal rhythm.
            </p>
            <Link to="/about" className="btn-pill-navy">
              <span>Read Our Story</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Right Parallax Image */}
          <div ref={rightPhotoRef} className="card" style={{ borderRadius: "var(--radius-card)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
            <img
              src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80"
              alt="Maldives overwater villas at sunset"
              style={{ width: "100%", height: 320, objectFit: "cover" }}
            />
            <div style={{ padding: 18, background: "#FFFFFF" }}>
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--champagne-gold)", fontWeight: 600 }}>Island Sanctuary</span>
              <p style={{ margin: "4px 0 0", color: "var(--navy)", fontWeight: 500 }}>Baa Atoll, Maldives</p>
            </div>
          </div>
        </div>

        {/* Stats Band with Blue Gradient Strip & Editable Placeholders */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "var(--radius-card)",
            boxShadow: "var(--shadow-md)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Blue gradient accent strip on top */}
          <div
            style={{
              height: 6,
              background: "linear-gradient(90deg, var(--royal-blue) 0%, var(--sky-accent) 50%, var(--champagne-gold) 100%)",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              padding: "clamp(24px, 4vw, 44px) 24px",
              gap: 24,
              textAlign: "center",
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(2.4rem, 4vw, 3.6rem)", color: "var(--royal-blue)" }}>
                50+
              </div>
              <p style={{ margin: "4px 0 2px", fontWeight: 600, color: "var(--navy)" }}>Countries Explored</p>
              <span style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Editable placeholder</span>
            </div>

            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(2.4rem, 4vw, 3.6rem)", color: "var(--navy)" }}>
                12,000+
              </div>
              <p style={{ margin: "4px 0 2px", fontWeight: 600, color: "var(--navy)" }}>Happy Travellers</p>
              <span style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Editable placeholder</span>
            </div>

            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(2.4rem, 4vw, 3.6rem)", color: "var(--champagne-gold)" }}>
                99.4%
              </div>
              <p style={{ margin: "4px 0 2px", fontWeight: 600, color: "var(--navy)" }}>Journey Satisfaction</p>
              <span style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Editable placeholder</span>
            </div>

            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(2.4rem, 4vw, 3.6rem)", color: "var(--sky-accent)" }}>
                24/7
              </div>
              <p style={{ margin: "4px 0 2px", fontWeight: 600, color: "var(--navy)" }}>Private Concierge</p>
              <span style={{ fontSize: "0.72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Active on trip</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
