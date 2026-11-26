import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import useAuth from "../hooks/useAuth";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="admin-shell">
      <Sidebar />
      <div className="admin-main">
        <div className="row spread" style={{ marginBottom: 16 }}>
          <span className="muted">{user?.name} · <span className="badge">{user?.role}</span></span>
          <button className="btn secondary sm" onClick={logout}>Logout</button>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
