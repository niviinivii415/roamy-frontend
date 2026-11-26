import { createContext, useMemo } from "react";
import { useAuthStore } from "../store/authStore";
import * as authService from "../services/auth.service";
import { ROLES } from "../utils/constants";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { token, user, setAuth, logout } = useAuthStore();

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(token),
    isStaff: Boolean(user && user.role !== ROLES.CUSTOMER),
    async login(email, password) {
      const data = await authService.login(email, password);
      setAuth(data.access_token, data.user);
      return data.user;
    },
    async register(payload) {
      const data = await authService.register(payload);
      setAuth(data.access_token, data.user);
      return data.user;
    },
    logout,
  }), [token, user, setAuth, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
