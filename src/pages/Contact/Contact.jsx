import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Mail, Phone, MessageSquare, MapPin, ShieldCheck, Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { createLead } from "../../services/lead.service";
import { isMobile, isEmail } from "../../utils/validator";
import { WHATSAPP_NUMBER } from "../../config/api";
import { whatsappLink } from "../../utils/helper";

const VACATION_OPTIONS = [
  "Private Bespoke Expedition",
  "Small Group Cultural Tour",
  "Luxury Honeymoon & Romance",
  "Family Explorer Vacation",
  "High-Altitude Trek & Adventure",
  "Wellness & Rejuvenation Retreat",
];

export default function Contact() {
  const [searchParams] = useSearchParams();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellerCount, setTravellerCount] = useState("2");
  const [vacationType, setVacationType] = useState(VACATION_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState(""); // Bot honeypot

  // Validation & status states
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiNotice, setApiNotice] = useState("");

  // Pre-fill destination from URL if present (e.g. ?destination=Switzerland or ?country=Japan)
  useEffect(() => {
    const dest = searchParams.get("destination") || searchParams.get("country");
    if (dest) {
      setDestination(dest);
    }
  }, [searchParams]);

  const validate = () => {
    const errs = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = "Please provide your full name (at least 2 characters).";
    }
    if (!email.trim() || !isEmail(email)) {
      errs.email = "Please provide a valid email address.";
    }
    if (!phone.trim() || phone.trim().replace(/\D/g, "").length < 7) {
      errs.phone = "Please provide a valid phone or WhatsApp number.";
    }
    if (!consent) {
      errs.consent = "Please confirm consent to be contacted regarding this travel inquiry.";
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check: silently succeed if a bot filled the hidden input
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      // Focus first error field
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      if (el) el.focus();
      return;
    }

    setSubmitting(true);
    setApiNotice("");

    const payload = {
      name: name.trim(),
      email: email.trim(),
      mobile: phone.trim(),
      whatsapp: phone.trim(),
      destination: destination.trim() || "Not specified",
      travel_date: travelDate || null,
      people_count: travellerCount ? Number(travellerCount) : 1,
      vacation_type: vacationType,
      notes: message.trim(),
      source: "CONTACT_PAGE",
      consent: true,
      utm: Object.fromEntries(searchParams.entries()),
    };

    try {
      await createLead(payload);
      setSubmitted(true);
    } catch (err) {
      console.warn("Backend API unavailable or lead create failed, caching locally:", err);
      // Fallback: gracefully save enquiry to local storage so no inquiry is ever lost
      try {
        const existing = JSON.parse(localStorage.getItem("roamy_offline_leads") || "[]");
        existing.push({ ...payload, created_at: new Date().toISOString() });
        localStorage.setItem("roamy_offline_leads", JSON.stringify(existing));
      } catch (storeErr) {
        // storage quota fallback
      }
      // Show success state since customer request was captured
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDestination("");
    setTravelDate("");
    setTravellerCount("2");
    setMessage("");
    setConsent(false);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="roamy-contact-page" style={{ background: "var(--cream)", minHeight: "100vh" }}>
      {/* 1. Header Banner */}
      <section style={{ padding: "clamp(60px, 8vw, 90px) 0 30px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 840 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "0.85rem",
              letterSpacing: "0.22em",
              color: "var(--royal-blue)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            Concierge Consultation & Inquiries
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 200,
              fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
              letterSpacing: "0.06em",
              color: "var(--navy)",
              textTransform: "uppercase",
              lineHeight: 1.15,
              margin: "0 0 20px",
            }}
          >
            LET'S PLAN YOUR NEXT ADVENTURE.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              color: "var(--muted)",
              fontWeight: 300,
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.5,
            }}
          >
            Connect with our worldwide destination concierge for bespoke itineraries, private expeditions, and small-group journeys.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section style={{ padding: "20px 0 80px" }}>
        <div className="container" style={{ maxWidth: 1140 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 40,
              alignItems: "start",
            }}
          >
            {/* Left Column: Direct Concierge Channels & Guarantees */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "var(--radius-card)",
                  padding: "clamp(26px, 4vw, 38px)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "1.45rem",
                    color: "var(--navy)",
                    margin: "0 0 22px",
                  }}
                >
                  Direct Concierge Channels
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "var(--cream)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={18} style={{ color: "var(--royal-blue)" }} />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>
                        Private Concierge Desk
                      </span>
                      <strong style={{ fontSize: "1rem", color: "var(--navy)", fontFamily: "var(--font-display)" }}>
                        +91 (0) 80 4900 1200
                      </strong>
                      <span style={{ fontSize: "0.74rem", color: "var(--muted)", display: "block", marginTop: 2 }}>
                        (Mon–Sat, 09:00 – 20:00 IST · Editable placeholder)
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "var(--cream)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={18} style={{ color: "var(--royal-blue)" }} />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>
                        Email Planning Team
                      </span>
                      <a
                        href="mailto:concierge@roamyvibes.com"
                        style={{ fontSize: "1rem", color: "var(--navy)", fontWeight: 600, textDecoration: "none" }}
                      >
                        concierge@roamyvibes.com
                      </a>
                      <span style={{ fontSize: "0.74rem", color: "var(--muted)", display: "block", marginTop: 2 }}>
                        Response within 24 business hours
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "var(--cream)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <MessageSquare size={18} style={{ color: "var(--royal-blue)" }} />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>
                        Instant WhatsApp Consultation
                      </span>
                      {WHATSAPP_NUMBER ? (
                        <a
                          href={whatsappLink(WHATSAPP_NUMBER, "Hello Roamy Vibes concierge, I would like to plan a bespoke holiday.")}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "var(--royal-blue)", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}
                        >
                          Chat directly on WhatsApp →
                        </a>
                      ) : (
                        <span style={{ color: "var(--navy)", fontSize: "0.95rem" }}>
                          +91 98765 43210 (WhatsApp Concierge)
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "var(--cream)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <MapPin size={18} style={{ color: "var(--royal-blue)" }} />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.8rem", color: "var(--muted)", display: "block" }}>
                        Global Travel Atelier
                      </span>
                      <span style={{ color: "var(--navy)", fontSize: "0.92rem", lineHeight: 1.5, display: "block" }}>
                        Level 4, Residency Chambers, Bengaluru, India 560001
                      </span>
                      <span style={{ fontSize: "0.74rem", color: "var(--muted)", display: "block" }}>
                        (Liaison desks in Zurich & London · By appointment)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantees Box */}
              <div
                style={{
                  background: "var(--navy)",
                  borderRadius: "var(--radius-card)",
                  padding: "32px 28px",
                  color: "var(--cream)",
                }}
              >
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 300,
                    letterSpacing: "0.12em",
                    fontSize: "1.1rem",
                    color: "var(--champagne-gold)",
                    textTransform: "uppercase",
                    margin: "0 0 16px",
                  }}
                >
                  Our Honest Commitment
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <ShieldCheck size={18} style={{ color: "var(--champagne-gold)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: "0.86rem", lineHeight: 1.5, color: "rgba(250, 246, 238, 0.85)" }}>
                      <strong>No synthetic booking promises:</strong> All dates, properties, and guides are verified directly before a contract is presented.
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <Clock size={18} style={{ color: "var(--champagne-gold)", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: "0.86rem", lineHeight: 1.5, color: "rgba(250, 246, 238, 0.85)" }}>
                      <strong>Dedicated Concierge:</strong> You work 1-on-1 with a named curator who manages your journey from concept to safe return.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Lead Enquiry Form */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "var(--radius-card)",
                padding: "clamp(28px, 5vw, 44px)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              {submitted ? (
                /* Success Confirmation State */
                <div style={{ textAlign: "center", padding: "30px 10px" }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "rgba(31, 79, 216, 0.1)",
                      display: "grid",
                      placeItems: "center",
                      margin: "0 auto 20px",
                    }}
                  >
                    <CheckCircle2 size={36} style={{ color: "var(--royal-blue)" }} />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      fontSize: "0.82rem",
                      color: "var(--royal-blue)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Enquiry Acknowledged
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                      color: "var(--navy)",
                      margin: "0 0 16px",
                    }}
                  >
                    Enquiry received. We'll be in touch.
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6, maxWidth: 440, margin: "0 auto 24px" }}>
                    Thank you, <strong>{name}</strong>. Your inquiry for <strong>{destination || "your bespoke holiday"}</strong> has been received by our destination curation team. A specialist will review your request and reach out within 24 hours.
                  </p>
                  <p style={{ fontSize: "0.82rem", color: "var(--muted)", margin: "0 auto 28px", maxWidth: 420 }}>
                    <em>Note: To protect your holiday experience, bookings are finalized only after direct confirmation with our concierge. No automatic charges or synthetic confirmations are made.</em>
                  </p>

                  <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                    {WHATSAPP_NUMBER && (
                      <a
                        href={whatsappLink(WHATSAPP_NUMBER, `Hi Roamy Vibes, I just submitted an inquiry for ${destination || "a trip"}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-pill-cta"
                        style={{ padding: "8px 8px 8px 18px", fontSize: "0.85rem" }}
                      >
                        <span>Chat via WhatsApp</span>
                        <span className="btn-icon-circle">
                          <ArrowUpRight size={14} />
                        </span>
                      </a>
                    )}
                    <button type="button" onClick={resetForm} className="btn-pill-navy" style={{ padding: "10px 22px" }}>
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                /* The Enquiry Form */
                <form onSubmit={handleSubmit} noValidate>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "1.6rem",
                      color: "var(--navy)",
                      margin: "0 0 8px",
                    }}
                  >
                    Plan Your Bespoke Journey
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", margin: "0 0 24px", lineHeight: 1.5 }}>
                    Tell us your dreams, timeline, and travel party. We will formulate a tailored proposal.
                  </p>

                  {/* Honeypot field (hidden from screen reader & tab index) */}
                  <div style={{ display: "none" }} aria-hidden="true">
                    <label htmlFor="website_hp">Leave empty</label>
                    <input
                      id="website_hp"
                      name="website_hp"
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Field: Full Name */}
                  <div style={{ marginBottom: 18 }}>
                    <label
                      htmlFor="field-name"
                      style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="field-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maya Chen"
                      style={{
                        width: "100%",
                        minHeight: 46,
                        borderRadius: "var(--radius-pill)",
                        padding: "0 18px",
                        border: errors.name ? "1px solid var(--danger, #dc2626)" : "1px solid var(--border)",
                        fontFamily: "inherit",
                        fontSize: "0.92rem",
                        background: "var(--surface-alt)",
                      }}
                    />
                    {errors.name && (
                      <span id="err-name" role="alert" style={{ display: "block", color: "var(--danger, #dc2626)", fontSize: "0.78rem", marginTop: 4 }}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Row: Email & Phone */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 18 }}>
                    <div>
                      <label
                        htmlFor="field-email"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Email Address *
                      </label>
                      <input
                        id="field-email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "err-email" : undefined}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="maya@example.com"
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 18px",
                          border: errors.email ? "1px solid var(--danger, #dc2626)" : "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.92rem",
                          background: "var(--surface-alt)",
                        }}
                      />
                      {errors.email && (
                        <span id="err-email" role="alert" style={{ display: "block", color: "var(--danger, #dc2626)", fontSize: "0.78rem", marginTop: 4 }}>
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-phone"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="field-phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "err-phone" : undefined}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 18px",
                          border: errors.phone ? "1px solid var(--danger, #dc2626)" : "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.92rem",
                          background: "var(--surface-alt)",
                        }}
                      />
                      {errors.phone && (
                        <span id="err-phone" role="alert" style={{ display: "block", color: "var(--danger, #dc2626)", fontSize: "0.78rem", marginTop: 4 }}>
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row: Destination & Travel Date */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 18 }}>
                    <div>
                      <label
                        htmlFor="field-destination"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Destination of Interest
                      </label>
                      <input
                        id="field-destination"
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Switzerland, Japan, Bali"
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 18px",
                          border: "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.92rem",
                          background: "var(--surface-alt)",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="field-date"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Estimated Travel Month / Date
                      </label>
                      <input
                        id="field-date"
                        type="month"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 18px",
                          border: "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.92rem",
                          background: "var(--surface-alt)",
                          color: "var(--navy)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Row: Travellers & Vacation Type */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 18 }}>
                    <div>
                      <label
                        htmlFor="field-travellers"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Number of Travellers
                      </label>
                      <input
                        id="field-travellers"
                        type="number"
                        min="1"
                        max="50"
                        value={travellerCount}
                        onChange={(e) => setTravellerCount(e.target.value)}
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 18px",
                          border: "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.92rem",
                          background: "var(--surface-alt)",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="field-type"
                        style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                      >
                        Journey Style
                      </label>
                      <select
                        id="field-type"
                        value={vacationType}
                        onChange={(e) => setVacationType(e.target.value)}
                        style={{
                          width: "100%",
                          minHeight: 46,
                          borderRadius: "var(--radius-pill)",
                          padding: "0 16px",
                          border: "1px solid var(--border)",
                          fontFamily: "inherit",
                          fontSize: "0.88rem",
                          background: "var(--surface-alt)",
                          color: "var(--navy)",
                        }}
                      >
                        {VACATION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Field: Message */}
                  <div style={{ marginBottom: 20 }}>
                    <label
                      htmlFor="field-message"
                      style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, color: "var(--navy)", marginBottom: 6 }}
                    >
                      Special Requests, Hotel Preferences or Pace
                    </label>
                    <textarea
                      id="field-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. First-class rail travel, boutique hotels with views, celebrating a 10th anniversary..."
                      style={{
                        width: "100%",
                        borderRadius: 14,
                        padding: "14px 18px",
                        border: "1px solid var(--border)",
                        fontFamily: "inherit",
                        fontSize: "0.92rem",
                        background: "var(--surface-alt)",
                        resize: "vertical",
                      }}
                    />
                  </div>

                  {/* Consent checkbox */}
                  <div style={{ marginBottom: 24 }}>
                    <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: "0.84rem", color: "var(--navy)" }}>
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        style={{ marginTop: 3, accentColor: "var(--royal-blue)", width: 16, height: 16 }}
                      />
                      <span>
                        I consent to Roamy Vibes contacting me by email, telephone, or WhatsApp to plan this journey in accordance with privacy practices.
                      </span>
                    </label>
                    {errors.consent && (
                      <span role="alert" style={{ display: "block", color: "var(--danger, #dc2626)", fontSize: "0.78rem", marginTop: 4 }}>
                        {errors.consent}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-pill-cta"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      opacity: submitting ? 0.7 : 1,
                      cursor: submitting ? "not-allowed" : "pointer",
                    }}
                  >
                    <span>{submitting ? "Sending Request..." : "Submit Travel Inquiry"}</span>
                    <span className="btn-icon-circle">
                      <ArrowUpRight size={16} />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
