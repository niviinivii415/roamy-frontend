// Single place where the backend base URL is read from .env
const raw = import.meta.env.VITE_API_BASE_URL;

if (!raw) {
  // eslint-disable-next-line no-console
  console.error("VITE_API_BASE_URL is missing. Copy .env.example to .env and set it.");
}

export const API_BASE_URL = (raw || "").replace(/\/+$/, "");
export const APP_NAME = import.meta.env.VITE_APP_NAME || "Roamy Vibes";
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "";
