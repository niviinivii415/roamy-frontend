import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// roles = optional list of allowed roles; staffOnly = any staff role
export default function PrivateRoute({ roles, staffOnly = false }) {
  const { isAuthenticated, user, isStaff } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (staffOnly && !isStaff) return <Navigate to="/portal" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
