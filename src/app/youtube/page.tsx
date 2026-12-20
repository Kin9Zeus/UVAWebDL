import Image from "next/image";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import YouTubeLatest from "@/components/youtube-latest";
import SiteShell from "@/components/site/shell";
import { Aurora, Headline, Magnetic, Reveal } from "@/components/academy/kit";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Canal de YouTube UVA — Arquitectura y Diseño",
  description:
    "Descubre los videos de UVA Arquitectura en YouTube: tutoriales, vlogs, análisis de proyectos y herramientas de diseño para arquitectos.",
  openGraph: {
    title: "Canal de YouTube UVA | Arquitectura",
    description:
      "Tutoriales, reflexiones y recursos sobre arquitectura, diseño y emprendimiento en formato audiovisual.",
    url: `${BASE_URL}/youtube`,
    type: "website",
    images: [{ url: "/Humanizar/Seb.jpg", alt: "YouTube UVA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Canal de YouTube UVA",
    description: "Arquitectura, diseño y emprendimiento en video.",
    images: ["/Humanizar/Seb.jpg"],
  },
  alternates: { canonical: `${BASE_URL}/youtube` },
};


/** Acento de la página: rojo de YouTube con texto negro encima (contraste alto). */
const YT_THEME = {
  "--accent": "#ff2d2d",
  "--accent-rgb": "255, 45, 45",
  "--accent-dark": "#e01515",
  "--accent-light": "#ff7a7a",
  "--on-accent": "#0b0b0c",
} as CSSProperties;

const TOPICS = [
  { title: "Tutoriales y Software", desc: "Aprende a dominar Revit, D5 Render, IA y herramientas clave para tu flujo de trabajo." },
  { title: "Emprendimiento", desc: "Cómo vender, conseguir clientes y gestionar un estudio de arquitectura rentable." },
  { title: "Reflexiones", desc: "Análisis de proyectos, vlogs de obra y pensamiento crítico sobre el diseño." },
];

export default function YouTubePage() {
  return (
    <SiteShell style={YT_THEME}>
      {/* ════════ Hero ════════ */}
      <section className="ac-sec st-hero st-hero--aurora">
        <Aurora />
        <div className="ac-wrap st-duo">
          <div className="st-hero__copy">
            <p className="ac-pill">
              <span className="ac-dot" />
              Canal Oficial
            </p>
            <Headline as="h1" size="xxl" lines={["UVA", { t: "Arquitectura", k: "hot" }]} />
            <p className="ac-lead">Tutoriales, herramientas y reflexiones. Aprende nuevas técnicas y descubre cómo gestionamos nuestros proyectos.</p>
            <div className="ac-cta-row">
              <Magnetic>
                <a href="https://youtube.com/@uvarq" target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
                  <span>Suscribirse al canal</span>
                </a>
              </Magnetic>
            </div>
          </div>
          <Reveal v="right" className="st-duo__vis">
            <div className="st-stk" style={{ "--r": "2.4deg" } as CSSProperties}>
              <div className="st-sticker" style={{ aspectRatio: "4 / 5", maxWidth: "26rem", marginInline: "auto" }}>
                <Image src="/Humanizar/Seb.jpg" alt="Sebastián Arias Duque, de UVA Arquitectura" fill priority sizes="(max-width: 960px) 80vw, 30vw" />
              </div>
              <span className="st-tag" style={{ left: "6%", top: "-0.9rem", "--tr": "-4deg" } as CSSProperties}>@uvarq</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════ Video destacado ════════ */}
      <section className="ac-sec ac-sec--ink2">
        <div className="ac-wrap">
          <div className="st-head">
            <Headline size="lg" lines={["Video", { t: "destacado", k: "hot" }]} />
          </div>
          <Reveal v="up" className="st-embed st-embed--video">
            <iframe
              title="Video Destacado UVA"
              src="https://www.youtube.com/embed/QuLbxdf6ty4?autoplay=0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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

      {/* ════════ Últimos videos ════════ */}
      <section className="ac-sec">
        <div className="ac-wrap">
          <div className="st-head">
            <Headline size="lg" lines={["Últimos", { t: "videos", k: "hot" }]} />
          </div>
          <YouTubeLatest max={8} />
        </div>
      </section>
    </SiteShell>
  );
}
