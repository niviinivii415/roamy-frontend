import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { WHATSAPP_NUMBER } from "../../config/api";
import { whatsappLink } from "../../utils/helper";

/* ─────────────────────────────────────────────────────────────────────
 * TravelAssistant — Single floating travel-assistant button + chat.
 *
 * Replaces both ChatWidget and WhatsAppButton with one unified component.
 * Rendered via portal to document.body so GSAP pin transforms don't
 * break position:fixed.
 *
 * Mode: GUIDED PREVIEW — uses chip-based navigation to real project
 * content. If a backend chat endpoint responds, it uses that too.
 * WhatsApp is available inside the chat window.
 *
 * States: closed → open → minimized → open (expand) | closed (reset)
 *
 * Z-index: 100 (button/chat), login modal at 200 (above).
 * ───────────────────────────────────────────────────────────────────── */

/* Quick-reply chips */
const QUICK_CHIPS = [
  { id: "explore", label: "Explore destinations", response: "Here are some amazing destinations you can explore:", link: "/explore", linkLabel: "Open 3D Aerial Map →" },
  { id: "packages", label: "Discover packages", response: "Browse our curated tour packages:", link: "/packages", linkLabel: "View All Packages →" },
  { id: "details", label: "Package details", response: "Some of our popular packages:\n\n• Swiss Alpine Grandeur — 8 days\n• Kerala Backwaters — 6 days\n• Japan Golden Route — 10 days\n• Maldives Overwater — 5 days\n\nVisit our packages page for full details, itineraries, and pricing.", link: "/packages", linkLabel: "Browse Packages →" },
  { id: "plan", label: "Plan my trip", response: "We'd love to help plan your dream trip! Our travel planners can design a bespoke itinerary just for you.", link: "/contact", linkLabel: "Contact Our Planners →" },
  { id: "enquiry", label: "General enquiry", response: "For general enquiries, you can reach our concierge team:", link: "/contact", linkLabel: "Send an Enquiry →" },
];

const WELCOME_MSG = {
  from: "bot",
  text: "Hello! Welcome to Roamy Vibes. Where would you like to travel today?",
  showChips: true,
};

export default function TravelAssistant() {
  const [state, setState] = useState("closed"); // closed | open | minimized
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [notifDot, setNotifDot] = useState(true);
  const [animClass, setAnimClass] = useState("");

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const buttonRef = useRef(null);

  /* Auto-scroll */
  useEffect(() => {
    if (state === "open") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, state, typing]);

  /* Focus input on open */
  useEffect(() => {
    if (state === "open") {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [state]);

  /* Escape closes */
  useEffect(() => {
    if (state !== "open") return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [state]);

  const openChat = useCallback(() => {
    setNotifDot(false);
    setAnimClass("ta-anim-enter");
    setState("open");
    setTimeout(() => setAnimClass(""), 260);
  }, []);

  const minimizeChat = useCallback(() => {
    setAnimClass("ta-anim-exit");
    setTimeout(() => { setState("minimized"); setAnimClass(""); }, 220);
  }, []);

  const expandChat = useCallback(() => {
    setAnimClass("ta-anim-enter");
    setState("open");
    setTimeout(() => setAnimClass(""), 260);
  }, []);

  const closeChat = useCallback(() => {
    setAnimClass("ta-anim-exit");
    setTimeout(() => {
      setState("closed");
      setAnimClass("");
      setMessages([WELCOME_MSG]);
      setInput("");
      buttonRef.current?.focus();
    }, 220);
  }, []);

  /* Handle chip click */
  const handleChip = useCallback((chip) => {
    setMessages((m) => [...m, { from: "user", text: chip.label }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { from: "bot", text: chip.response, link: chip.link, linkLabel: chip.linkLabel, showChips: true },
      ]);
    }, 600 + Math.random() * 400);
  }, []);

  /* Handle free-text send */
  const handleSend = useCallback((e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    setInput("");
    setMessages((m) => [...m, { from: "user", text }]);
    setTyping(true);

    /* Try to match a chip keyword */
    const lc = text.toLowerCase();
    const matched = QUICK_CHIPS.find((c) =>
      lc.includes(c.id) || lc.includes(c.label.toLowerCase().split(" ")[0])
    );

    setTimeout(() => {
      setTyping(false);
      if (matched) {
        setMessages((m) => [
          ...m,
          { from: "bot", text: matched.response, link: matched.link, linkLabel: matched.linkLabel, showChips: true },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          {
            from: "bot",
            text: "I can't answer open questions yet. Try the options above, or message our travel team on WhatsApp.",
            showChips: true,
          },
        ]);
      }
    }, 700 + Math.random() * 500);
  }, [input, typing]);

  /* Compass/Globe SVG icon */
  const CompassIcon = ({ size = 28 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Globe circle */}
      <circle cx="16" cy="16" r="13" stroke="#0A1A3A" strokeWidth="1.5" fill="none" />
      {/* Equator */}
      <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#0A1A3A" strokeWidth="0.8" fill="none" />
      {/* Meridian */}
      <ellipse cx="16" cy="16" rx="5" ry="13" stroke="#0A1A3A" strokeWidth="0.8" fill="none" />
      {/* Compass needle N */}
      <path d="M16 4 L17.5 10 L16 8.5 L14.5 10 Z" fill="#4FA8D8" />
      {/* Small airplane */}
      <g transform="translate(22, 7) rotate(30)">
        <path d="M0 4 L2 0 L4 4 L2 3 Z" fill="#0A1A3A" />
        <path d="M-1 3 L2 2.5 L5 3 L2 3.5 Z" fill="#4FA8D8" />
      </g>
    </svg>
  );

  const whatsAppHref = WHATSAPP_NUMBER
    ? whatsappLink(WHATSAPP_NUMBER, "Hi Roamy Vibes, I need help planning a trip.")
    : null;

  /* ── Portal content ─────────────────────────────────── */

  return createPortal(
    <div
      className="ta-portal-root"
      style={{
        position: "fixed",
        bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
        right: "calc(20px + env(safe-area-inset-right, 0px))",
        zIndex: 100,
        fontFamily: "var(--font-body)",
      }}
    >
      {/* ── Chat Window ──────────────────────────────── */}
      {state === "open" && (
        <div
          role="dialog"
          aria-labelledby="ta-chat-title"
          className={`ta-chat-window ${animClass}`}
          style={{
            position: "absolute",
            bottom: 72,
            right: 0,
            width: "min(380px, calc(100vw - 24px))",
            maxHeight: "min(560px, calc(100 * var(--dvh, 1vh) - 100px))",
            display: "flex",
            flexDirection: "column",
            background: "var(--glass-bg)",
            WebkitBackdropFilter: "var(--glass-blur)",
            backdropFilter: "var(--glass-blur)",
            border: "var(--glass-border)",
            boxShadow: "var(--glass-shadow-inset), 0 20px 50px rgba(10, 26, 58, 0.22)",
            borderRadius: 24,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 14px 12px 16px",
              borderBottom: "1px solid rgba(255,255,255,0.3)",
              background: "rgba(255,255,255,0.12)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "rgba(79, 168, 216, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <CompassIcon size={22} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                id="ta-chat-title"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "0.88rem",
                  color: "var(--navy)",
                  letterSpacing: "0.02em",
                }}
              >
                Roamy Vibes Travel Assistant
              </div>
              <div style={{ fontSize: "0.68rem", color: "rgba(10, 26, 58, 0.5)", marginTop: 1 }}>
                Preview assistant
              </div>
            </div>
            <button
              type="button"
              onClick={minimizeChat}
              aria-label="Minimize chat"
              style={headerBtnStyle}
            >
              ─
            </button>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              style={headerBtnStyle}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {messages.map((msg, i) => (
              <div key={i}>
                <div
                  style={{
                    maxWidth: "88%",
                    padding: "10px 14px",
                    borderRadius: msg.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    background: msg.from === "user" ? "var(--navy)" : "rgba(255,255,255,0.65)",
                    color: msg.from === "user" ? "#FFFFFF" : "var(--navy)",
                    fontSize: "0.88rem",
                    lineHeight: 1.5,
                    marginLeft: msg.from === "user" ? "auto" : 0,
                    whiteSpace: "pre-line",
                  }}
                >
                  {msg.text}
                  {msg.link && (
                    <div style={{ marginTop: 8 }}>
                      <Link
                        to={msg.link}
                        style={{
                          color: msg.from === "user" ? "#FFFFFF" : "var(--royal-blue)",
                          fontWeight: 500,
                          fontSize: "0.84rem",
                          textDecoration: "underline",
                          textUnderlineOffset: 3,
                        }}
                      >
                        {msg.linkLabel}
                      </Link>
                    </div>
                  )}
                </div>
                {/* Chips after bot message */}
                {msg.showChips && msg.from === "bot" && i === messages.length - 1 && !typing && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 6,
                      marginTop: 8,
                    }}
                  >
                    {QUICK_CHIPS.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => handleChip(chip)}
                        style={{
                          padding: "7px 14px",
                          borderRadius: "var(--radius-pill)",
                          border: "1px solid rgba(10, 26, 58, 0.12)",
                          background: "rgba(255,255,255,0.7)",
                          cursor: "pointer",
                          fontSize: "0.78rem",
                          fontFamily: "var(--font-display)",
                          fontWeight: 500,
                          color: "var(--navy)",
                          transition: "background 0.15s ease-out",
                        }}
                        onMouseEnter={(e) => (e.target.style.background = "rgba(31, 79, 216, 0.08)")}
                        onMouseLeave={(e) => (e.target.style.background = "rgba(255,255,255,0.7)")}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div style={{ display: "flex", gap: 4, padding: "8px 14px", maxWidth: 60 }}>
                <span className="ta-typing-dot" style={{ animationDelay: "0s" }} />
                <span className="ta-typing-dot" style={{ animationDelay: "0.15s" }} />
                <span className="ta-typing-dot" style={{ animationDelay: "0.3s" }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* WhatsApp card */}
          {whatsAppHref && (
            <div
              style={{
                padding: "8px 14px",
                borderTop: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.08)",
                flexShrink: 0,
              }}
            >
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  borderRadius: 14,
                  background: "rgba(37, 211, 102, 0.08)",
                  border: "1px solid rgba(37, 211, 102, 0.2)",
                  textDecoration: "none",
                  color: "var(--navy)",
                  fontSize: "0.82rem",
                  transition: "background 0.15s ease-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(37, 211, 102, 0.15)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(37, 211, 102, 0.08)")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.564a.5.5 0 00.609.61l4.53-1.496A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.252 0-4.344-.67-6.096-1.82l-.427-.278-2.957.976.993-2.957-.289-.442A9.962 9.962 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                </svg>
                <span>Prefer WhatsApp? Chat with our travel team.</span>
              </a>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSend}
            style={{
              display: "flex",
              gap: 8,
              padding: "10px 14px",
              borderTop: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.1)",
              flexShrink: 0,
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              maxLength={500}
              style={{
                flex: 1,
                minHeight: 44,
                padding: "0 14px",
                border: "1px solid rgba(10, 26, 58, 0.1)",
                borderRadius: 14,
                background: "rgba(255,255,255,0.65)",
                fontSize: 16,
                fontFamily: "var(--font-body)",
                color: "var(--navy)",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "none",
                background: !input.trim() || typing ? "rgba(10, 26, 58, 0.1)" : "var(--navy)",
                color: !input.trim() || typing ? "rgba(10, 26, 58, 0.3)" : "#FFFFFF",
                cursor: !input.trim() || typing ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "background 0.2s ease-out, color 0.2s ease-out",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* ── Minimized bar ───────────────────────────────── */}
      {state === "minimized" && (
        <button
          type="button"
          onClick={expandChat}
          className="ta-minimized-bar"
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 18px 10px 14px",
            background: "var(--glass-bg)",
            WebkitBackdropFilter: "var(--glass-blur)",
            backdropFilter: "var(--glass-blur)",
            border: "var(--glass-border)",
            boxShadow: "var(--glass-shadow-inset), var(--glass-shadow-outer)",
            borderRadius: "var(--glass-radius)",
            cursor: "pointer",
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "0.82rem",
            color: "var(--navy)",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "rgba(79, 168, 216, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <CompassIcon size={18} />
          </div>
          <span>Travel Assistant</span>
          <span style={{ marginLeft: "auto", opacity: 0.5, fontSize: "0.75rem" }}>▲</span>
        </button>
      )}

      {/* ── Circular button (shown when closed) ─────────── */}
      {state === "closed" && (
        <button
          ref={buttonRef}
          type="button"
          onClick={openChat}
          className="ta-circle-btn"
          aria-label="Open Roamy Vibes Travel Assistant"
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "var(--glass-bg)",
            WebkitBackdropFilter: "var(--glass-blur)",
            backdropFilter: "var(--glass-blur)",
            border: "var(--glass-border)",
            boxShadow:
              "var(--glass-shadow-inset), var(--glass-shadow-outer), 0 0 20px rgba(79, 168, 216, 0.18)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            transition: "transform 0.2s ease-out, box-shadow 0.2s ease-out",
          }}
        >
          <CompassIcon size={28} />
          {/* Notification dot */}
          {notifDot && (
            <span
              style={{
                position: "absolute",
                top: 2,
                right: 2,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "var(--royal-blue)",
                border: "2px solid rgba(255,255,255,0.9)",
              }}
            />
          )}
        </button>
      )}
    </div>,
    document.body
  );
}

const headerBtnStyle = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  border: "none",
  background: "rgba(10, 26, 58, 0.06)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14,
  color: "var(--navy)",
  flexShrink: 0,
  transition: "background 0.15s ease-out",
};
