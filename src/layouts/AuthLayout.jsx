import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--surface-alt)", padding: 16 }}>
      <div style={{ width: "min(420px, 100%)" }}>
        <p style={{ textAlign: "center" }}><Link to="/" className="brand">Roamy Vibes</Link></p>
        <div className="card card-body"><Outlet /></div>
      </div>
    </div>
  );
}
