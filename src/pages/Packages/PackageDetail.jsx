import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, MapPin, Check, X, ArrowUpRight, BedDouble, Users, Shield } from "lucide-react";
import sampleData from "../../data/samplePackages.json";
import { formatINR } from "../../utils/formatter";

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = sampleData.packages.find((p) => p.slug === slug) || sampleData.packages[0];

  const [modalMode, setModalMode] = useState(null); // 'group' | 'custom' | null
  const [formSent, setFormSent] = useState(false);

  // Form states
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [travellerCount, setTravellerCount] = useState(2);
  const [selectedDeparture, setSelectedDeparture] = useState(pkg.departures?.[0]?.id || "");
  const [customDates, setCustomDates] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <main style={{ flex: 1, padding: "clamp(30px, 5vw, 60px) 0" }}>
        <div className="container">
          {/* Breadcrumb path */}
          <div style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: 20 }}>
            <Link to="/" style={{ color: "var(--royal-blue)", textDecoration: "none" }}>Home</Link> /{" "}
            <Link to="/packages" style={{ color: "var(--royal-blue)", textDecoration: "none" }}>Packages</Link> /{" "}
            <span style={{ color: "var(--navy)" }}>{pkg.title}</span>
          </div>

          {/* Hero Banner */}
          <div
            style={{
              borderRadius: "var(--radius-card)",
              overflow: "hidden",
              height: "clamp(300px, 45vh, 480px)",
              position: "relative",
              marginBottom: 40,
              boxShadow: "var(--shadow-md)",
            }}
          >
            <img src={pkg.cover_image} alt={pkg.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(10, 26, 58, 0.9) 0%, rgba(10, 26, 58, 0.2) 60%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "clamp(20px, 4vw, 44px)",
                color: "#FFFFFF",
              }}
            >
              <div style={{ display: "flex", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                <span style={{ background: "var(--royal-blue)", color: "#FFFFFF", padding: "4px 12px", borderRadius: 999, fontSize: "0.75rem", fontWeight: 600 }}>
                  {pkg.destination}
                </span>
                <span style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)", padding: "4px 12px", borderRadius: 999, fontSize: "0.75rem" }}>
                  {pkg.duration_days} Days / {pkg.duration_nights} Nights
                </span>
              </div>
              <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "0 0 10px", lineHeight: 1.2 }}>
                {pkg.title}
              </h1>
              <p style={{ fontSize: "0.95rem", color: "rgba(250, 246, 238, 0.85)", maxWidth: 700, margin: 0 }}>
                {pkg.summary}
              </p>
            </div>
          </div>

          {/* Main Grid: Content (Left) & Booking/Enquiry Card (Right) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 40, alignItems: "start" }}>
            {/* Left Column: Itinerary, Hotels, Inclusions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
              {/* Day-by-Day Itinerary (Section 6) */}
              <section style={{ background: "#FFFFFF", borderRadius: "var(--radius-card)", padding: "clamp(24px, 4vw, 36px)", boxShadow: "var(--shadow-sm)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.6rem", color: "var(--navy)", margin: "0 0 24px" }}>
                  Day-by-Day Itinerary
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {pkg.itinerary?.map((item) => (
                    <div key={item.day} style={{ display: "flex", gap: 16 }}>
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: "50%",
                          background: "var(--cream)",
                          border: "1px solid var(--champagne-gold)",
                          color: "var(--navy)",
                          fontWeight: 700,
                          fontSize: "0.85rem",
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        {item.day}
                      </div>
                      <div>
                        <h4 style={{ margin: "0 0 6px", color: "var(--navy)", fontSize: "1.05rem", fontWeight: 600 }}>
                          {item.title}
                        </h4>
                        <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Handpicked Hotels */}
              {pkg.hotels && (
                <section style={{ background: "#FFFFFF", borderRadius: "var(--radius-card)", padding: "clamp(24px, 4vw, 32px)", boxShadow: "var(--shadow-sm)" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.35rem", color: "var(--navy)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
                    <BedDouble size={20} style={{ color: "var(--royal-blue)" }} /> Handpicked Stays & Accommodations
                  </h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {pkg.hotels.map((h) => (
                      <li key={h} style={{ fontSize: "0.95rem", color: "var(--navy)", display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--champagne-gold)" }} />
                        <strong>{h}</strong> (or equivalent premier boutique property)
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Inclusions & Exclusions */}
              <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
                <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-card)", padding: 24, boxShadow: "var(--shadow-sm)" }}>
                  <h4 style={{ color: "var(--royal-blue)", fontSize: "1.05rem", margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}>
                    <Check size={18} /> What's Included
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                    {pkg.inclusions?.map((inc) => (
                      <li key={inc} style={{ fontSize: "0.88rem", color: "var(--navy)", display: "flex", gap: 8 }}>
                        <Check size={15} style={{ color: "var(--royal-blue)", flexShrink: 0, marginTop: 2 }} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: "#FFFFFF", borderRadius: "var(--radius-card)", padding: 24, boxShadow: "var(--shadow-sm)" }}>
                  <h4 style={{ color: "var(--muted)", fontSize: "1.05rem", margin: "0 0 14px", display: "flex", alignItems: "center", gap: 8 }}>
                    <X size={18} /> Exclusions
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                    {pkg.exclusions?.map((exc) => (
                      <li key={exc} style={{ fontSize: "0.88rem", color: "var(--muted)", display: "flex", gap: 8 }}>
                        <X size={15} style={{ color: "var(--muted)", flexShrink: 0, marginTop: 2 }} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Right Sticky Column: Action Cards & Forms (Section 6) */}
            <aside style={{ position: "sticky", top: 96, display: "flex", flexDirection: "column", gap: 24 }}>
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "var(--radius-card)",
                  padding: "28px 24px",
                  boxShadow: "var(--shadow-md)",
                  border: "1px solid var(--border)",
                }}
              >
                <span style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Transparent Pricing
                </span>
                <div style={{ margin: "6px 0 16px" }}>
                  <strong style={{ fontSize: "1.85rem", color: "var(--navy)", fontFamily: "var(--font-display)" }}>
                    {pkg.price_from ? formatINR(pkg.price_from) : "Price on request"}
                  </strong>
                  <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}> / person</span>
                </div>

                <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: "0 0 20px", lineHeight: 1.5 }}>
                  Includes all scheduled 1st-class transit, boutique stays, excursions, and dedicated 24/7 concierge assistance.
                </p>

                {/* Group Tour Departure Selection if applicable */}
                {pkg.isGroupTour && pkg.departures && (
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 6 }}>
                      Upcoming Fixed Departures
                    </label>
                    <select
                      value={selectedDeparture}
                      onChange={(e) => setSelectedDeparture(e.target.value)}
                      style={{ width: "100%", minHeight: 44, borderRadius: 10, padding: "0 12px", border: "1px solid var(--border)", background: "var(--surface-alt)", color: "var(--navy)", fontSize: "0.88rem" }}
                    >
                      {pkg.departures.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.start_date} ({d.departure_city}) — {d.seats_left} seats left
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Primary CTA Buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {pkg.isGroupTour ? (
                    <button
                      type="button"
                      onClick={() => setModalMode("group")}
                      className="btn-pill-cta"
                      style={{ width: "100%", justifyContent: "center", background: "var(--royal-blue)", color: "#FFFFFF" }}
                    >
                      <span>Join This Group Tour</span>
                      <span className="btn-icon-circle" style={{ background: "#FFFFFF", color: "var(--royal-blue)" }}>
                        <Users size={16} />
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalMode("custom")}
                      className="btn-pill-cta"
                      style={{ width: "100%", justifyContent: "center", background: "var(--royal-blue)", color: "#FFFFFF" }}
                    >
                      <span>Customize Private Tour</span>
                      <span className="btn-icon-circle" style={{ background: "#FFFFFF", color: "var(--royal-blue)" }}>
                        <ArrowUpRight size={16} />
                      </span>
                    </button>
                  )}

                  <Link
                    to={`/contact?destination=${encodeURIComponent(pkg.destination)}`}
                    className="btn-pill-navy"
                    style={{ justifyContent: "center", textAlign: "center", background: "#FFFFFF", color: "var(--navy)", border: "1px solid var(--border)" }}
                  >
                    Ask a Travel Specialist
                  </Link>
                </div>

                <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8, fontSize: "0.78rem", color: "var(--muted)" }}>
                  <Shield size={16} style={{ color: "var(--champagne-gold)" }} />
                  <span>Guaranteed private quotation. No automated synthetic confirmations.</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Modal for Group or Private Tour Enquiry Form */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enquire about this journey"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "rgba(10, 26, 58, 0.8)",
            backdropFilter: "blur(12px)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
          onClick={() => { setModalMode(null); setFormSent(false); }}
        >
          <div
            className="card"
            style={{
              width: "min(520px, 94vw)",
              background: "#FFFFFF",
              borderRadius: "var(--radius-card)",
              padding: "clamp(24px, 4vw, 36px)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {formSent ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <h3 style={{ color: "var(--navy)", fontFamily: "var(--font-display)", fontSize: "1.6rem" }}>
                  Enquiry Received
                </h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.6, margin: "12px 0 24px" }}>
                  Thank you! Our dedicated destination curator will contact you via WhatsApp or email with confirmed itinerary availability.
                </p>
                <button type="button" onClick={() => { setModalMode(null); setFormSent(false); }} className="btn-pill-navy">
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ margin: 0, color: "var(--navy)", fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "1.4rem" }}>
                    {modalMode === "group" ? "Join Group Tour" : "Customize Private Journey"}
                  </h3>
                  <button type="button" onClick={() => setModalMode(null)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <X size={20} />
                  </button>
                </div>

                <div className="field">
                  <label>Full Name *</label>
                  <input required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g. Maya Chen" />
                </div>

                <div className="field">
                  <label>Email Address *</label>
                  <input type="email" required value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="maya@example.com" />
                </div>

                <div className="field">
                  <label>Phone / WhatsApp Number *</label>
                  <input type="tel" required value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="+91 98765 43210" />
                </div>

                <div className="grid cols-2">
                  <div className="field">
                    <label>Travellers Count</label>
                    <input type="number" min="1" value={travellerCount} onChange={(e) => setTravellerCount(Number(e.target.value))} />
                  </div>
                  {modalMode === "custom" ? (
                    <div className="field">
                      <label>Preferred Travel Month</label>
                      <input type="month" value={customDates} onChange={(e) => setCustomDates(e.target.value)} />
                    </div>
                  ) : (
                    <div className="field">
                      <label>Departure Date</label>
                      <input readOnly value={pkg.departures?.find((d) => d.id === selectedDeparture)?.start_date || "First available"} />
                    </div>
                  )}
                </div>

                <div className="field">
                  <label>Special Requests or Hotel Preferences</label>
                  <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Room preferences, dietary requirements, or celebratory occasions..." />
                </div>

                <button type="submit" className="btn-pill-cta" style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
                  <span>Submit Journey Enquiry</span>
                  <span className="btn-icon-circle">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
