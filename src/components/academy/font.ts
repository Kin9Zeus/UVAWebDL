import { Inter_Tight } from "next/font/google";

/**
 * Tipografía de display de todo el sitio (titulares, precios, etiquetas): una neo-grotesca
 * apretada de peso alto, como la de los carteles de referencia. Se autoaloja con next/font,
 * así que la CSP `font-src 'self'` la admite, y su variable `--font-display` se declara en el
 * <body> del layout raíz para que llegue a todas las rutas.
 */
export const displayFont = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
