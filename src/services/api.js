import axios from "axios";
import { API_BASE_URL } from "../config/api";
import { useAuthStore } from "../store/authStore";

// The ONE shared API client. All services must use it.
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && useAuthStore.getState().token) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export const errorMessage = (error) =>
  error?.response?.data?.error?.message ||
  (Array.isArray(error?.response?.data?.detail) ? error.response.data.detail.map((d) => d.msg).join(", ") : null) ||
  error?.message ||
  "Something went wrong";

export default api;
