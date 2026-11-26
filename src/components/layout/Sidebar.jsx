import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const items = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/leads", label: "Leads" },
  { to: "/admin/packages", label: "Packages" },
  { to: "/admin/bookings", label: "Bookings" },
  { to: "/admin/users", label: "Employees", roles: ["SUPER_ADMIN", "ADMIN"] },
];

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="sidebar">
      <div className="brand" style={{ marginBottom: 16 }}>Roamy Vibes</div>
      {items.filter((i) => !i.roles || i.roles.includes(user?.role)).map((i) => (
        <NavLink key={i.to} to={i.to} end={i.end}>{i.label}</NavLink>
      ))}
      <NavLink to="/">← Website</NavLink>
    </aside>
  );
}
