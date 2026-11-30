/**
 * WhatsApp general de UVA (consultas, servicios y fallback del chatbot).
 * Se lee de NEXT_PUBLIC_WHATSAPP_URL para que cambiar el número sea un cambio
 * de variable de entorno y no de código. El fallback es el número actual.
 */
export const WHATSAPP_GENERAL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/573118552276";
