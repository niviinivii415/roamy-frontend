import { useState } from "react";
import Button from "../ui/Button";
import PackageCard from "../common/PackageCard";
import ErrorState from "../common/ErrorState";
import { wizardRecommend } from "../../services/package.service";
import { createLead } from "../../services/lead.service";
import { errorMessage } from "../../services/api";
import { THEMES, TRAVELLER_TYPES } from "../../utils/constants";

const BUDGETS = [{ l: "Under 25k", v: 25000 }, { l: "25k - 50k", v: 50000 }, { l: "50k - 1 lakh", v: 100000 }, { l: "1 lakh+", v: 300000 }];
const DAYS = [{ l: "3-5 days", v: 4 }, { l: "6-8 days", v: 7 }, { l: "9-12 days", v: 10 }, { l: "13+ days", v: 14 }];
const STEPS = 6;

export default function PerfectHolidayWizard({ initialTraveller }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ destination: "", kind: "", traveller_type: initialTraveller || "", budget_per_person: null, days: null, experiences: [] });
  const [results, setResults] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [lead, setLead] = useState({ name: "", mobile: "" });
  const [sent, setSent] = useState(false);

  const pick = (patch, advance = true) => { setA({ ...a, ...patch }); if (advance) setStep((s) => s + 1); };
  const toggleTheme = (t) => setA({ ...a, experiences: a.experiences.includes(t) ? a.experiences.filter((x) => x !== t) : [...a.experiences, t] });

  const find = async () => {
    setBusy(true); setError("");
    try {
      setResults(await wizardRecommend({ ...a, destination: a.destination || null, kind: a.kind || null, traveller_type: a.traveller_type || null }));
      setStep(STEPS);
    } catch (e) { setError(errorMessage(e)); } finally { setBusy(false); }
  };
  const sendLead = async (e) => {
    e.preventDefault();
    try {
      await createLead({ name: lead.name, mobile: lead.mobile, destination: a.destination || null, source: "WIZARD", consent: true, extra: { wizard: a } });
      setSent(true);
    } catch (ex) { setError(errorMessage(ex)); }
  };
  const reset = () => { setStep(0); setResults(null); setSent(false); setA({ destination: "", kind: "", traveller_type: "", budget_per_person: null, days: null, experiences: [] }); };

  const Chips = ({ items, active, onPick }) => (
    <div className="chips">{items.map((i) => <button key={i.l} className={`chip ${active === i.v ? "active" : ""}`} onClick={() => onPick(i.v)}>{i.l}</button>)}</div>
  );

  return (
    <div className="card card-body">
      <h2>Find Your Perfect Holiday</h2>
      {step < STEPS && <div className="progress"><div style={{ width: `${(step / STEPS) * 100}%` }} /></div>}
      {error && <ErrorState message={error} />}

      {step === 0 && (<>
        <h3>Where do you want to go?</h3>
        <input style={{ minHeight: 44, width: "100%", padding: "0 12px", borderRadius: 10, border: "1px solid var(--border)", marginBottom: 10 }} placeholder="Bali, Kerala, Europe..." value={a.destination} onChange={(e) => setA({ ...a, destination: e.target.value })} />
        <div className="chips" style={{ marginBottom: 12 }}>{["Bali", "Kerala", "Dubai", "Europe", "Maldives"].map((d) => <button key={d} className="chip" onClick={() => pick({ destination: d })}>{d}</button>)}</div>
        <div className="row"><Button onClick={() => setStep(1)}>Next</Button><Button variant="ghost" onClick={() => pick({ destination: "" })}>Surprise me</Button></div>
      </>)}
      {step === 1 && (<>
        <h3>Domestic or international?</h3>
        <Chips items={[{ l: "Domestic (India)", v: "domestic" }, { l: "International", v: "international" }]} active={a.kind} onPick={(v) => pick({ kind: v })} />
      </>)}
      {step === 2 && (<>
        <h3>Who is travelling?</h3>
        <Chips items={TRAVELLER_TYPES.map((t) => ({ l: t.label, v: t.value }))} active={a.traveller_type} onPick={(v) => pick({ traveller_type: v })} />
      </>)}
      {step === 3 && (<>
        <h3>What is your approximate budget per person?</h3>
        <Chips items={BUDGETS} active={a.budget_per_person} onPick={(v) => pick({ budget_per_person: v })} />
      </>)}
      {step === 4 && (<>
        <h3>How many days?</h3>
        <Chips items={DAYS} active={a.days} onPick={(v) => pick({ days: v })} />
      </>)}
      {step === 5 && (<>
        <h3>What type of experience do you prefer?</h3>
        <div className="chips" style={{ marginBottom: 12 }}>{THEMES.map((t) => <button key={t} className={`chip ${a.experiences.includes(t) ? "active" : ""}`} onClick={() => toggleTheme(t)}>{t}</button>)}</div>
        <Button loading={busy} onClick={find}>Show my holidays</Button>
      </>)}
      {step === STEPS && results && (<>
        <h3>{results.length ? "Top matches for you" : "No exact matches yet"}</h3>
        {results.length === 0 && <p className="muted">Tell us your plan and our experts will craft a custom trip.</p>}
        <div className="grid cols-3">{results.map((r) => <PackageCard key={r.package_id} pkg={r} reasons={r.reasons} />)}</div>
        <hr style={{ margin: "20px 0", border: 0, borderTop: "1px solid var(--border)" }} />
        {sent ? <div className="alert success">Thanks! We will send these options on WhatsApp.</div> : (
          <form onSubmit={sendLead} className="row">
            <input required placeholder="Your name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} style={{ minHeight: 44, padding: "0 12px", borderRadius: 10, border: "1px solid var(--border)" }} />
            <input required placeholder="Mobile number" value={lead.mobile} onChange={(e) => setLead({ ...lead, mobile: e.target.value })} style={{ minHeight: 44, padding: "0 12px", borderRadius: 10, border: "1px solid var(--border)" }} />
            <Button>Send me these on WhatsApp</Button>
          </form>
        )}
        <div className="row" style={{ marginTop: 12 }}><Button variant="secondary" onClick={reset}>Start over</Button></div>
      </>)}
      {step > 0 && step < STEPS && <div style={{ marginTop: 12 }}><Button variant="ghost" size="sm" onClick={() => setStep(step - 1)}>Back</Button></div>}
    </div>
  );
}
