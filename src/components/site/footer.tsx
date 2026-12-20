"use client";

import Image from "next/image";
import Link from "next/link";
import { useAnalytics } from "@/hooks/use-analytics";
import { resetConsent } from "@/lib/analytics/consent";
import { Headline, Reveal } from "@/components/academy/kit";

const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/";
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/";
const youtube = process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@uvarq?si=DK8V8qn2uPUYFZpQ";
const spotify = process.env.NEXT_PUBLIC_SPOTIFY_URL || "https://open.spotify.com/";

const FOOTER_LINKS = [
  { href: "/cursos", label: "Academia" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/podcast", label: "Podcast" },
  { href: "/youtube", label: "YouTube" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/contacto", label: "Contacto" },
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    url: instagram,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M6 2h8a4 4 0 014 4v8a4 4 0 01-4 4H6a4 4 0 01-4-4V6a4 4 0 014-4zm0 2a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2H6zm9 1a1 1 0 110 2 1 1 0 010-2zM10 7a3 3 0 110 6 3 3 0 010-6z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: youtube,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M19.3 6.4a2 2 0 00-1.4-1.4C16.6 4.5 10 4.5 10 4.5s-6.6 0-7.9.5A2 2 0 00.7 6.4C.5 7.7.5 10 .5 10s0 2.3.2 3.6a2 2 0 001.4 1.4c1.3.5 7.9.5 7.9.5s6.6 0 7.9-.5a2 2 0 001.4-1.4c.2-1.3.2-3.6.2-3.6s0-2.3-.2-3.6zM8 13.5v-7l5 3.5-5 3.5z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    url: whatsapp,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2a8 8 0 00-6.9 12.3L2 18l3.8-1A8 8 0 1010 2zm0 2a6 6 0 016 6 6 6 0 01-8.4 5.4l-.3-.1-.2.1-.9.2.2-.9v-.2l-.1-.2A6 6 0 0110 4zm-3 3c.2-.5.4-.6.8-.6h.3c.2 0 .4.1.5.5l.3.7c.2.4.1.5-.1.8l-.3.3c-.2.2-.2.4 0 .7.3.5.8 1.2 1.4 1.6.3.3.5.3.7.1l.4-.4c.2-.2.5-.3.8 0l.7.3c.3.1.5.3.5.5 0 .3-.1.6-.4.8-.3.3-.7.5-1.2.5-.8 0-1.7-.4-2.6-1.2a7.7 7.7 0 01-1.6-2.1c-.2-.6-.2-1 .1-1.4L7 9l.1-.1c.2-.1.4-.4.6-.9z" />
      </svg>
    ),
  },
  {
    name: "Spotify",
    url: spotify,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.7 11.6a.7.7 0 01-.9.4c-2.4-1.5-5.5-1.8-9.1-.8a.7.7 0 11-.4-1.3c4-.9 7.5-.6 10.2 1.1.3.2.4.6.2.9zm1.2-2.5a.8.8 0 01-1 .4c-2.8-1.7-6.9-2.2-10.2-1a.8.8 0 11-.5-1.5c3.7-1.3 8.3-.7 11.4 1.2.4.3.6.8.3 1.2zm.2-2.8a1 1 0 01-1.2.4c-3.2-1.9-8.1-2.2-11.5-.9a1 1 0 11-.7-1.8c3.9-1.4 9.2-1 12.9 1.1.5.2.7.8.5 1.2z" />
      </svg>
    ),
  },
];

export default function SiteFooter() {
  const { trackEvent } = useAnalytics();

  const handleSocialClick = (platform: string, url: string) => {
    trackEvent("SocialClick", { platform, url });
  };

  return (
    <footer className="st-foot">
      <div className="ac-wrap">
        <div className="st-foot__grid">
          <div className="st-foot__brand">
            <Reveal v="up">
              <Headline as="h2" size="sm" lines={["Arquitectura con alma.", { t: "Diseño con carácter.", k: "red" }, "Construcción con visión."]} />
            </Reveal>
            <p className="st-foot__tx">Plataforma profesional para aprender, crear y transformar.</p>
            <div className="st-foot__social">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  onClick={() => handleSocialClick(social.name, social.url)}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Navegación del pie" className="st-foot__col">
            <h3 className="st-foot__h">Navegación</h3>
            <ul>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="st-foot__col">
            <h3 className="st-foot__h">Oficina</h3>
            <address>
              <p>Calle 14 #23-71, Oficina 501</p>
              <p>Edificio Alturia</p>
              <p>Pereira, Risaralda, Colombia</p>
            </address>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="st-foot__wa">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M10 2a8 8 0 00-6.9 12.3L2 18l3.8-1A8 8 0 1010 2z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="st-foot__legal">
          <Image src="/logo-uva.png" alt="" width={120} height={120} className="st-foot__logo" />
          <p>© {new Date().getFullYear()} UVA — Unidad Vectorial de Arquitectura. Todos los derechos reservados.</p>
          <div className="st-foot__links">
            <Link href="/privacidad">Política de privacidad</Link>
            <Link href="/terminos">Términos de uso</Link>
            <button type="button" onClick={resetConsent}>
              Gestionar cookies
            </button>
          </div>
          <p className="st-foot__dev">
            Developed by{" "}
            <a href="https://www.devleck.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit Devleck website">
              Devleck
            </a>
          </p>
        </div>
      </div>
      <p className="st-foot__word" aria-hidden="true">
        Arquitectura
      </p>
    </footer>
  );
}
