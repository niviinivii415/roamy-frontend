import { WHATSAPP_NUMBER } from "../../config/api";
import { whatsappLink } from "../../utils/helper";

export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null;
  const href = whatsappLink(WHATSAPP_NUMBER, `Hi Roamy Vibes, I need help planning a trip. (${window.location.pathname})`);
  return <a className="fab wa" href={href} target="_blank" rel="noreferrer">WhatsApp</a>;
}
