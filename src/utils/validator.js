export const isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v || "");
export const isMobile = (v) => /^[+]?[0-9\s-]{8,15}$/.test(v || "");
