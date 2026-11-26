import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { chat } from "../../services/ai.service";
import { errorMessage } from "../../services/api";
import { formatINR } from "../../utils/formatter";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! I am the Roamy Vibes AI assistant. Tell me where you want to go, your budget and days." }]);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = async (e) => {
    e.preventDefault();
    const message = text.trim();
    if (!message || busy) return;
    setText("");
    setMsgs((m) => [...m, { from: "user", text: message }]);
    setBusy(true);
    try {
      const r = await chat(message);
      setMsgs((m) => [...m, { from: "bot", text: r.reply, packages: r.packages, handoff: r.handoff }]);
    } catch (err) {
      setMsgs((m) => [...m, { from: "bot", text: errorMessage(err) }]);
    } finally { setBusy(false); }
  };

  return (
    <>
      {open && (
        <div className="card chat-window">
          <div className="row spread card-body" style={{ background: "var(--navy)", color: "#fff", padding: 12 }}>
            <strong>Roamy Vibes Assistant</strong>
            <button className="btn ghost sm" style={{ color: "#fff" }} onClick={() => setOpen(false)}>Close</button>
          </div>
          <div className="chat-messages">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.from === "user" ? "user" : ""}`}>
                {m.text}
                {m.packages?.map((p) => (
                  <div key={p.package_id} style={{ marginTop: 6 }}>
                    <Link to={`/packages/${p.slug}`}>{p.title}</Link> · {p.days}d · {formatINR(p.price_from)}
                  </div>
                ))}
                {m.handoff && <div style={{ marginTop: 6 }}><Link to="/contact">Talk to a human planner</Link></div>}
              </div>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="row" style={{ padding: 10, flexWrap: "nowrap" }}>
            <input style={{ flex: 1, minHeight: 40, padding: "0 10px", borderRadius: 8, border: "1px solid var(--border)" }} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message" maxLength={1000} />
            <button className="btn primary sm" disabled={busy}>Send</button>
          </form>
        </div>
      )}
      <button className="fab chat" onClick={() => setOpen((o) => !o)}>{open ? "Hide chat" : "Chat with us"}</button>
    </>
  );
}
