import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../services/api";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", mobile: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try { await register({ ...f, mobile: f.mobile || null }); nav("/portal", { replace: true }); }
    catch (ex) { setError(errorMessage(ex)); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit}>
      <h2>Create account</h2>
      {error && <div className="alert">{error}</div>}
      <Input label="Full name" required value={f.name} onChange={set("name")} />
      <Input label="Email" type="email" required value={f.email} onChange={set("email")} />
      <Input label="Mobile" type="tel" value={f.mobile} onChange={set("mobile")} />
      <Input label="Password (min 8 characters)" type="password" required minLength={8} value={f.password} onChange={set("password")} />
      <Button loading={busy} style={{ width: "100%" }}>Sign up</Button>
      <p className="muted" style={{ marginTop: 12 }}>Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}
