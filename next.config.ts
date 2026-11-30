import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Política de seguridad de contenido (CSP).
 *
 * Limitación conocida: script-src admite 'unsafe-inline' porque GTM, GA4 y el Pixel de Meta
 * se inyectan con scripts en línea y Next.js necesita los suyos para hidratar. Quitarlo exige
 * nonces, y los nonces obligan a renderizar cada página en el servidor (se perdería el
 * prerenderizado estático). Aun así la política restringe orígenes de scripts, conexiones,
 * iframes, formularios y objetos, y prohíbe que otros sitios incrusten el nuestro.
 */
const csp = [
  "default-src 'self'",
  // 'unsafe-eval' solo en desarrollo (recarga en caliente de React)
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://www.googletagmanager.com",
    "https://*.doubleclick.net",
    "https://www.google.com",
    "https://www.facebook.com",
    "https://connect.facebook.net",
  ].join(" "),
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://open.spotify.com https://www.google.com https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  /* ─── SEO & Performance ─── */
  async headers() {
    return [
      {
        // Security & SEO headers for all pages
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value: csp,
          },
          {
            // Fuerza HTTPS durante un año (el navegador ignora esta cabecera sobre http)
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            // El sitio no usa estas funciones del dispositivo
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      {
        // Cache static assets aggressively
        source: "/:path*.(jpg|jpeg|png|webp|svg|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
