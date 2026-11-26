import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Login / register pages: logged-in users are sent to their own area.
export default function PublicRoute() {
  const { isAuthenticated, isStaff } = useAuth();
  if (isAuthenticated) return <Navigate to={isStaff ? "/admin" : "/portal"} replace />;
  return <Outlet />;
}
