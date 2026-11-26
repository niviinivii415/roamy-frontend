import React from "react";
import { Link } from "react-router-dom";
import { Compass, ShieldCheck, HeartHandshake, Leaf, ArrowUpRight, Award, Users, Globe2, Sparkles } from "lucide-react";
import aboutData from "../../data/aboutData.json";

export default function About() {
  const { story, pillars, team, stats } = aboutData;

  const PILLAR_ICONS = [
    <Compass key="compass" size={24} style={{ color: "var(--royal-blue)" }} />,
    <ShieldCheck key="shield" size={24} style={{ color: "var(--champagne-gold)" }} />,
    <HeartHandshake key="heart" size={24} style={{ color: "var(--royal-blue)" }} />,
    <Leaf key="leaf" size={24} style={{ color: "var(--champagne-gold)" }} />,
  ];

  return (
    <div className="roamy-about-page" style={{ background: "var(--cream)", minHeight: "100vh" }}>
      {/* 1. Hero Header */}
      <section style={{ padding: "clamp(60px, 8vw, 100px) 0 40px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "0.88rem",
              letterSpacing: "0.24em",
              color: "var(--royal-blue)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            Our Story & Philosophy
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 200,
              fontSize: "clamp(2.4rem, 6vw, 4.4rem)",
              letterSpacing: "0.06em",
              color: "var(--navy)",
              textTransform: "uppercase",
              lineHeight: 1.15,
              margin: "0 0 24px",
            }}
          >
            {story.title}
          </h1>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              color: "var(--navy)",
              fontWeight: 300,
              letterSpacing: "0.03em",
              margin: "0 auto 20px",
              maxWidth: 720,
              lineHeight: 1.5,
            }}
          >
            {story.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Story Narrative & Visual Accent */}
      <section style={{ padding: "20px 0 60px" }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 48,
              alignItems: "center",
              background: "#FFFFFF",
              borderRadius: "var(--radius-card)",
              padding: "clamp(30px, 5vw, 60px)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div>
              <span style={{ fontSize: "0.82rem", color: "var(--champagne-gold)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", display: "block", marginBottom: 12 }}>
                Who We Are
              </span>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "var(--navy)", margin: "0 0 20px", lineHeight: 1.3 }}>
                Intelligent Curation Meets Genuine Human Care.
              </h2>
              {story.paragraphs.map((p, idx) => (
                <p key={idx} style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.8, marginBottom: 16 }}>
                  {p}
                </p>
              ))}
              <div style={{ marginTop: 28, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link to="/explore" className="btn-pill-navy" style={{ padding: "10px 22px" }}>
                  <span>Explore Our World Map</span>
                  <ArrowUpRight size={15} />
                </Link>
                <Link to="/packages" className="btn-pill-cta" style={{ padding: "8px 8px 8px 20px", fontSize: "0.85rem" }}>
                  <span>View Curated Journeys</span>
                  <span className="btn-icon-circle">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "var(--radius-card)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                  position: "relative",
                  aspectRatio: "4/3",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80"
                  alt="Roamy Vibes travel curator surveying panoramic mountain vistas"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    insetInline: 0,
                    padding: "16px 20px",
                    background: "linear-gradient(to top, rgba(10, 26, 58, 0.85) 0%, transparent 100%)",
                    color: "rgba(250, 246, 238, 0.9)",
                    fontSize: "0.78rem",
                  }}
                >
                  Authentic connection with local communities across 50+ countries. (Photo via Unsplash)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Four Core Pillars */}
      <section style={{ padding: "40px 0 70px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <span style={{ fontSize: "0.82rem", color: "var(--royal-blue)", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Our Foundations
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 200, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--navy)", margin: "8px 0 0", textTransform: "uppercase" }}>
              The Four Pillars of Roamy Vibes
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="card"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "var(--radius-card)",
                  padding: "32px 26px",
                  boxShadow: "var(--shadow-sm)",
                  borderTop: "3px solid var(--champagne-gold)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "var(--cream)",
                    display: "grid",
                    placeItems: "center",
                    border: "1px solid rgba(217, 183, 110, 0.3)",
                  }}
                >
                  {PILLAR_ICONS[idx % PILLAR_ICONS.length]}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.25rem", color: "var(--navy)", margin: 0 }}>
                  {pillar.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Stats Band (Labeled Placeholder Stats) */}
      <section style={{ background: "var(--navy)", color: "var(--cream)", padding: "64px 0" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 36,
              textAlign: "center",
            }}
          >
            {stats.map((item) => (
              <div key={item.label} style={{ padding: "0 12px" }}>
                <strong
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontWeight: 200,
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    color: "var(--champagne-gold)",
                    lineHeight: 1,
                    marginBottom: 10,
                  }}
                >
                  {item.value}
                </strong>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fontSize: "0.85rem",
                    color: "#FFFFFF",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </span>
                <span style={{ fontSize: "0.72rem", color: "rgba(250, 246, 238, 0.4)", display: "block" }}>
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team & Leadership (Section 7) */}
      <section style={{ padding: "clamp(60px, 8vw, 90px) 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <span style={{ fontSize: "0.82rem", color: "var(--royal-blue)", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              The Curators
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 200, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--navy)", margin: "8px 0 12px", textTransform: "uppercase" }}>
              Leadership & Destination Specialists
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: 640, margin: "0 auto", fontSize: "0.92rem", lineHeight: 1.6 }}>
              A collective of seasoned navigators, local historians, and operations leaders dedicated to crafting journeys of distinction.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            {team.map((member) => (
              <div
                key={member.name}
                className="card"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "var(--radius-card)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ height: 260, position: "relative", overflow: "hidden" }}>
                  <img
                    src={member.photo}
                    alt={member.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span style={{ position: "absolute", bottom: 8, right: 10, fontSize: "0.68rem", color: "rgba(255,255,255,0.7)", background: "rgba(0,0,0,0.5)", padding: "2px 6px", borderRadius: 4 }}>
                    {member.attribution}
                  </span>
                </div>
                <div style={{ padding: "24px 22px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.25rem", color: "var(--navy)", margin: "0 0 4px" }}>
                    {member.name}
                  </h3>
                  <span style={{ fontSize: "0.82rem", color: "var(--royal-blue)", fontWeight: 600, marginBottom: 12 }}>
                    {member.role}
                  </span>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--muted)", marginTop: 24 }}>
            <em>Notice: {aboutData._notice}</em>
          </p>
        </div>
      </section>

      {/* 6. Guest Experiences & Testimonials Placeholder Notice */}
      <section style={{ padding: "0 0 70px" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div
            style={{
              background: "rgba(217, 183, 110, 0.12)",
              border: "1px dashed var(--champagne-gold)",
              borderRadius: "var(--radius-card)",
              padding: "36px 32px",
              textAlign: "center",
            }}
          >
            <Sparkles size={28} style={{ color: "var(--champagne-gold)", margin: "0 auto 12px" }} />
            <h3 style={{ fontFamily: "var(--font-display)", color: "var(--navy)", fontSize: "1.3rem", margin: "0 0 10px" }}>
              Verified Guest Experiences
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: 600, margin: "0 auto 18px" }}>
              In adherence to our strict verification policy, guest testimonials and certified trip journals will be published here upon official release of verified client consent records.
            </p>
            <Link to="/contact" className="btn-pill-navy" style={{ display: "inline-flex", padding: "8px 20px" }}>
              Speak with a Concierge Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section style={{ background: "var(--navy)", color: "var(--cream)", padding: "70px 0", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <span style={{ color: "var(--champagne-gold)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.82rem", display: "block", marginBottom: 12 }}>
            Start Your Chapter
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 200, fontSize: "clamp(2rem, 5vw, 3.2rem)", color: "#FFFFFF", margin: "0 0 18px", textTransform: "uppercase" }}>
            The World Is Waiting.
          </h2>
          <p style={{ color: "rgba(250, 246, 238, 0.8)", fontSize: "0.95rem", lineHeight: 1.6, margin: "0 0 32px" }}>
            Reach out to our private travel planners to begin designing an itinerary uniquely tuned to your cadence.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <Link to="/contact" className="btn-pill-cta" style={{ padding: "10px 10px 10px 24px" }}>
              <span>Contact Us</span>
              <span className="btn-icon-circle">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link to="/packages" className="btn-pill-navy" style={{ background: "transparent", border: "1px solid rgba(250, 246, 238, 0.4)", color: "#FFFFFF", padding: "10px 24px" }}>
              Browse Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
