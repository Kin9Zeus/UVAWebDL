import Image from "next/image";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import SiteShell from "@/components/site/shell";
import { Arrow } from "@/components/site/tile";
import { Aurora, Headline, Magnetic, Reveal } from "@/components/academy/kit";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Podcast Píldora UVA — Arquitectura y Diseño",
  description:
    "Escucha el podcast de UVA Arquitectura: conversaciones sobre arquitectura, diseño, productividad y emprendimiento para arquitectos.",
  openGraph: {
    title: "Podcast Píldora UVA | Arquitectura",
    description:
      "Podcast sobre arquitectura, diseño y emprendimiento. Disponible en YouTube y Spotify.",
    url: `${BASE_URL}/podcast`,
    type: "website",
    images: [{ url: "/Humanizar/OficialPodcast.jpg", alt: "Podcast UVA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Podcast Píldora UVA",
    description: "Arquitectura, diseño y emprendimiento en audio.",
    images: ["/Humanizar/OficialPodcast.jpg"],
  },
  alternates: { canonical: `${BASE_URL}/podcast` },
};


/** Acento de la página: el verde de Spotify, con texto negro encima (contraste alto). */
const SPOTIFY_THEME = {
  "--accent": "#1DB954",
  "--accent-rgb": "29, 185, 84",
  "--accent-dark": "#17a047",
  "--accent-light": "#4ade80",
  "--on-accent": "#0b0b0c",
} as CSSProperties;

const SPOTIFY_ICON = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.54.659.3 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.841.241 1.2zM19.08 9.3C14.759 6.721 8.52 6.541 4.92 7.621c-.6.18-1.2-.181-1.38-.781-.18-.6.18-1.2.78-1.381 4.2-1.2 11.04-1.02 15.96 1.98.54.3.72 1.02.42 1.56-.3.541-1.02.72-1.62.3z" />
  </svg>
);

const TOPICS = [
  { title: "Arquitectura y oficio", desc: "El día a día del arquitecto, diseño, obra y trato con clientes." },
  { title: "Estrategia y negocio", desc: "Ventas, marketing, posicionamiento y gestión de estudios de arquitectura." },
  { title: "Bienestar y hábitos", desc: "Productividad, salud mental y equilibrio entre vida y profesión." },
];

const EPISODES = [
  { img: "/Humanizar/Pod1.jpg", title: "Píldora UVA", desc: "Episodios cortos para activar tu práctica profesional.", link: "https://open.spotify.com/show/0JGnY0rLz1CJHhQ4gYeRva" },
  { img: "/Humanizar/Pod2.jpg", title: "Historias de proceso", desc: "Aprendizajes reales: diseño, obra, clientes y equipo.", link: "https://open.spotify.com/episode/2eYmhjvHH9VsaOTpPD6fps?si=9a99b930a1e448b5" },
  { img: "/Humanizar/Seb.jpg", title: "Reflexiones y bienestar", desc: "Arquitectura con sentido humano, hábitos y mentalidad.", link: "https://open.spotify.com/episode/1gPq42iMlvdGT06PytRL9v?si=dcf59b8a21d74433" },
  { img: "/Humanizar/Seb2.jpg", title: "Detrás del micrófono", desc: "Conoce al arquitecto detrás del podcast y su visión.", link: "https://open.spotify.com/episode/5sn5DL7nx1uYJu2z2pZpOE?si=a0e796fe9281491c" },
];

export default function PodcastPage() {
  return (
    <SiteShell style={SPOTIFY_THEME}>
      {/* ════════ Hero ════════ */}
      <section className="ac-sec st-hero st-hero--aurora">
        <Aurora />
        <div className="ac-wrap st-duo">
          <div className="st-hero__copy">
            <p className="ac-pill">
              <span className="ac-dot" />
              Podcast Oficial
            </p>
            <Headline as="h1" size="xxl" lines={["Píldora", { t: "UVA", k: "hot" }]} />
            <p className="ac-lead">Arquitectura, bienestar y estrategia. Conversaciones y reflexiones para arquitectos, diseñadores y constructores.</p>
            <div className="ac-cta-row">
              <Magnetic>
                <a href="https://open.spotify.com/show/0JGnY0rLz1CJHhQ4gYeRva" target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                  {SPOTIFY_ICON}
                  <span>Escuchar en Spotify</span>
                </a>
              </Magnetic>
            </div>
          </div>
          <Reveal v="right" className="st-duo__vis">
            <div className="st-stk" style={{ "--r": "2.4deg" } as CSSProperties}>
              <div className="st-sticker" style={{ aspectRatio: "3 / 2" }}>
                <Image src="/Humanizar/OficialPodcast.jpg" alt="Podcast Píldora UVA" fill priority sizes="(max-width: 960px) 100vw, 45vw" />
              </div>
              <span className="st-tag" style={{ left: "-0.5rem", top: "-0.9rem", "--tr": "-4deg" } as CSSProperties}>En Spotify</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════ Episodio destacado ════════ */}
      <section className="ac-sec ac-sec--ink2">
        <div className="ac-wrap">
          <div className="st-head">
            <Headline size="lg" lines={["Episodio", { t: "destacado", k: "hot" }]} />
          </div>
          <Reveal v="up" className="st-embed">
            <iframe
              title="Píldora UVA (Video del show)"
              src="https://open.spotify.com/embed/show/0JGnY0rLz1CJHhQ4gYeRva/video?utm_source=generator&theme=0"
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* ════════ Temáticas ════════ */}
      <section className="ac-sec ac-sec--cream">
        <div className="ac-wrap">
          <div className="st-head">
            <Headline size="lg" lines={["De qué", { t: "hablamos", k: "red" }]} />
          </div>
          <div className="ac-cards ac-cards--3">
            {TOPICS.map((t, i) => (
              <Reveal key={t.title} v="up" d={i * 100}>
                <article className="ac-card">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ Galería de episodios ════════ */}
      <section className="ac-sec">
        <div className="ac-wrap">
          <div className="st-head">
            <Headline size="lg" lines={["Galería de", { t: "episodios", k: "hot" }]} />
          </div>
          <div className="st-eps">
            {EPISODES.map((ep, i) => (
              <Reveal key={ep.title} v="up" d={i * 90}>
                <a href={ep.link} target="_blank" rel="noopener noreferrer" className="st-ep">
                  <Image src={ep.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw" className="st-ep__img" />
                  <span className="st-ep__body">
                    <span className="st-ep__t">{ep.title}</span>
                    <span className="st-ep__d">{ep.desc}</span>
                  </span>
                  <span className="st-ep__go" aria-hidden="true">
                    <Arrow />
                  </span>
                  <span className="ac-sr">(se abre en Spotify)</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
