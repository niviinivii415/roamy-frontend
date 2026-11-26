import React from "react";
import { Sparkles, Globe2, ShieldCheck, Users, Headphones } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Personalized Journeys",
    description: "Tailor-made itineraries shaped around your personal passions, travel pace, and preferred level of boutique luxury.",
  },
  {
    icon: Globe2,
    title: "Domestic & International Tours",
    description: "From the untouched tranquil valleys of Kashmir and Kerala to the iconic peaks of Switzerland and cultural avenues of Japan.",
  },
  {
    icon: ShieldCheck,
    title: "Private Bespoke Experiences",
    description: "Exclusive access to private mountain guides, after-hours museum entries, and intimate family retreats.",
  },
  {
    icon: Users,
    title: "Small-Group Adventures",
    description: "Carefully sized small-group journeys with fixed departure dates, guaranteed seat counts, and like-minded companions.",
  },
  {
    icon: Headphones,
    title: "Dedicated 24/7 Assistance",
    description: "A continuous human concierge connection to assist with flight changes, local tips, and on-trip requests across all timezones.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section style={{ padding: "clamp(60px, 8vw, 100px) 0", background: "var(--navy)", color: "var(--cream)" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 54px" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "0.85rem",
              letterSpacing: "0.22em",
              color: "var(--champagne-gold)",
              textTransform: "uppercase",
            }}
          >
            The Roamy Vibes Difference
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 200,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "#FFFFFF",
              margin: "12px 0 0",
            }}
          >
            Why Discerning Explorers Travel With Us
          </h2>
        </div>

        {/* 5 Pillars Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28 }}>
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(250, 246, 238, 0.12)",
                  borderRadius: "var(--radius-card)",
                  padding: "32px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transition: "transform 0.3s var(--ease-power3-out), background 0.3s",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(31, 79, 216, 0.25)",
                    border: "1px solid rgba(79, 168, 216, 0.4)",
                    color: "var(--champagne-gold)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={24} />
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "1.3rem",
                    color: "#FFFFFF",
                    margin: 0,
                  }}
                >
                  {p.title}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.92rem",
                    lineHeight: 1.6,
                    color: "rgba(250, 246, 238, 0.72)",
                    margin: 0,
                  }}
                >
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
