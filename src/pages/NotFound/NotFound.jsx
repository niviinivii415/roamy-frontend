import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div><h1>404</h1><p className="muted">This page could not be found.</p><Link className="btn primary" to="/">Back to home</Link></div>
    </div>
  );
}
