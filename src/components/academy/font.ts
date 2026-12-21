import { Plus_Jakarta_Sans } from "next/font/google";

/**
 * Tipografía de display de la Academia (titulares, precios, etiquetas).
 * Se carga solo en las rutas de Academia (layouts de /cursos y /comunidad) y se
 * autoaloja con next/font, así que la CSP `font-src 'self'` la admite.
 */
export const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});
