import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { createLead } from "../../services/lead.service";
import { errorMessage } from "../../services/api";
import { isMobile } from "../../utils/validator";
import { VACATION_TYPES } from "../../utils/constants";
import { WHATSAPP_NUMBER } from "../../config/api";
import { whatsappLink } from "../../utils/helper";

const empty = { name: "", city: "", email: "", mobile: "", whatsapp: "", destination: "", travel_date: "", people_count: "", vacation_type: "", consent: false };

export default function EnquiryForm({ source = "HOME_FORM", defaultDestination = "" }) {
  const [f, setF] = useState({ ...empty, destination: defaultDestination });
  const [sameWa, setSameWa] = useState(true);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [apiError, setApiError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (f.name.trim().length < 2) err.name = "Please enter your name";
    if (!isMobile(f.mobile)) err.mobile = "Enter a valid mobile number";
    if (!f.consent) err.consent = "Please accept to be contacted";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true); setApiError("");
    try {
      await createLead({
        ...f, whatsapp: sameWa ? f.mobile : f.whatsapp, email: f.email || null,
        people_count: f.people_count ? Number(f.people_count) : null, source,
        utm: Object.fromEntries(new URLSearchParams(window.location.search)),
      });
      setDone(true); setF(empty);
    } catch (ex) { setApiError(errorMessage(ex)); } finally { setBusy(false); }
  };

  if (done) {
    return (
      <div className="alert success">
        Thank you! Our travel expert will contact you shortly.
        <div className="row" style={{ marginTop: 8 }}>
          {WHATSAPP_NUMBER && <a className="btn secondary sm" href={whatsappLink(WHATSAPP_NUMBER, "Hi, I just sent an enquiry.")} target="_blank" rel="noreferrer">Chat on WhatsApp</a>}
          <Button size="sm" variant="ghost" onClick={() => setDone(false)}>Send another enquiry</Button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate>
      {apiError && <div className="alert">{apiError}</div>}
      <div className="grid cols-2">
        <Input label="Name" required value={f.name} onChange={set("name")} error={errors.name} />
        <Input label="City of residence" value={f.city} onChange={set("city")} />
        <Input label="Email" type="email" value={f.email} onChange={set("email")} />
        <Input label="Phone number" required type="tel" placeholder="+91" value={f.mobile} onChange={set("mobile")} error={errors.mobile} />
        <Input label="WhatsApp number" type="tel" value={sameWa ? f.mobile : f.whatsapp} onChange={set("whatsapp")} disabled={sameWa} />
        <Input label="Travel destination" value={f.destination} onChange={set("destination")} />
        <Input label="Date of travel" type="month" value={f.travel_date} onChange={set("travel_date")} />
        <Input label="Number of people" type="number" min="1" value={f.people_count} onChange={set("people_count")} />
        <Input label="Vacation type" as="select" value={f.vacation_type} onChange={set("vacation_type")}>
          <option value="">Select</option>
          {VACATION_TYPES.map((v) => <option key={v}>{v}</option>)}
        </Input>
      </div>
      <label className="row" style={{ fontSize: 14, marginBottom: 8 }}><input type="checkbox" checked={sameWa} onChange={(e) => setSameWa(e.target.checked)} /> WhatsApp number is the same as phone</label>
      <label className="row" style={{ fontSize: 14, marginBottom: 12 }}><input type="checkbox" checked={f.consent} onChange={set("consent")} /> I agree to be contacted about my enquiry (privacy policy applies)</label>
      {errors.consent && <div className="alert">{errors.consent}</div>}
      <Button loading={busy}>Submit</Button>
    </form>
  );
}
