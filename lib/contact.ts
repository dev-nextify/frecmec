import { PHONE } from "@/constants";

/** Número en formato internacional de Perú (51), sin espacios ni signos. */
export const PHONE_INTL = PHONE.startsWith("51") ? PHONE : `51${PHONE}`;

/** 947674163 -> 947 674 163 */
export const PHONE_DISPLAY = PHONE.replace(/(\d{3})(?=\d)/g, "$1 ");

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${PHONE_INTL}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
