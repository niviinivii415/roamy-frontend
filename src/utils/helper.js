export const classNames = (...parts) => parts.filter(Boolean).join(" ");
export const whatsappLink = (number, text = "") =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
