import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../services/api";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const { state } = useLocation();
  const [f, setF] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const user = await login(f.email, f.password);
      nav(state?.from || (user.role === "CUSTOMER" ? "/portal" : "/admin"), { replace: true });
    } catch (ex) { setError(errorMessage(ex)); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      {error && <div className="alert">{error}</div>}
      <Input label="Email" type="email" required autoFocus value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <Input label="Password" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <Button loading={busy} style={{ width: "100%" }}>Login</Button>
      <p className="muted" style={{ marginTop: 12 }}>New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
