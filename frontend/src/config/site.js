// Demo store contact. Orders and custom requests open WhatsApp with SIA Technologies.
export const WHATSAPP_NUMBER = "923223396443";
export const WHATSAPP_DISPLAY = "+92 322 3396443";
export const SIA_URL = "https://siatechpk.vercel.app";

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
