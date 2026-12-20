"use client";

import type { ReactNode } from "react";
import type { Course } from "@/lib/data/courses";
import { useLandingTracking } from "@/hooks/use-landing-tracking";
import { AcademyShell, Headline, Magnetic, Reveal, type HeadlineLine } from "./kit";
import {
  Band,
  BuyButton,
  Cards,
  FinalCta,
  Hero,
  PhonePlayer,
  Section,
  SiteFoot,
  StickyCta,
  Swatches,
  Ticket,
  TopBar,
  themeVars,
  type Theme,
} from "./landing-kit";

export type BookContent = {
  theme: Theme;
  ticker: string;
  badge: string;
  headline: HeadlineLine[];
  hero: string;
  heroCta: string;
  trust: [string, string];
  proof: { eyebrow: string; heading: ReactNode; text: string; stats: { value: string; label: string }[] };
  video: { poster: string; src: string };
  learn: { title: string; desc: string; icon: string }[];
  indexEyebrow: string;
  indexTitle: string;
  /** Precio de lista tachado (el precio real sale de courses.ts). */
  regular: number;
  pricingNote: string;
  social: string;
};

/** Landing de libro digital: la comparten "Vendiendo arquitectura" y "Del CAD al Feed". */
export default function BookLanding({ course, c }: { course: Course; c: BookContent }) {
  const { onCheckout, onVideoPlay } = useLandingTracking(course);
  const link = course.whatsappLink;
  const href = link ?? "/contacto";
  const saving = c.regular - course.price;
  const pct = Math.round((saving / c.regular) * 100);

  return (
    <AcademyShell style={themeVars(c.theme)}>
      <TopBar ticker={c.ticker} ctaLabel="Obtener libro" ctaHref="#pricing" />
      <div className="ac-page">
        <Hero
          badge={c.badge}
          lines={c.headline}
          lead={c.hero}
          cta={
            <Magnetic>
              <a href="#pricing" className="ac-btn ac-btn--lg">
                <span>{c.heroCta}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                </svg>
              </a>
            </Magnetic>
          }
          trust={[c.trust[0], c.trust[1]]}
          image={course.cover}
          imageAlt={course.title}
          stickers={c.proof.stats.slice(0, 2)}
          spinText="LIBRO DIGITAL • ACADEMIA UVA • "
          spinMid="✱"
        />
        <Band word={course.title} />

        <Section tone="paper">
          <div className="ac-split">
            <div className="ac-stack">
              <Reveal v="left">
                <span className="ac-eyebrow">{c.proof.eyebrow}</span>
              </Reveal>
              <Reveal v="up" d={80}>
                <h2 className="ac-h2">{c.proof.heading}</h2>
              </Reveal>
              <Reveal v="up" d={160}>
                <p className="ac-body">{c.proof.text}</p>
              </Reveal>
              <Swatches stats={c.proof.stats} />
            </div>
            <Reveal v="scale" d={120}>
              <PhonePlayer video={c.video} alt={course.title} onPlay={onVideoPlay} spinText="MIRA EL AVANCE • MIRA EL AVANCE • " spinMid="▶" />
            </Reveal>
          </div>
        </Section>

        <Section aurora>
          <Headline lines={["¿Qué aprenderás?"]} size="lg" />
          <Cards items={c.learn} cols="n" />
        </Section>

        <Section tone="paper">
          <Reveal v="left">
            <span className="ac-eyebrow">{c.indexEyebrow}</span>
          </Reveal>
          <div style={{ marginTop: "1.2rem" }}>
            <Headline lines={[c.indexTitle]} size="lg" />
          </div>
          <Reveal v="up" d={100}>
            <ul className="ac-checks ac-checks--2" style={{ marginTop: "clamp(2rem,4vw,3rem)" }}>
              {(course.syllabus?.[0]?.items ?? []).map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>
        </Section>

        <Section id="pricing" aurora>
          <div className="ac-price">
            <div className="ac-stack" style={{ gap: "1.6rem" }}>
              <Headline lines={["Obtén tu", { t: "copia hoy", k: "hot" }]} size="lg" />
              <Reveal v="up" d={100}>
                <p className="ac-lead">{c.pricingNote}</p>
              </Reveal>
              <Reveal v="up" d={180}>
                <p className="ac-pill" style={{ transform: "rotate(1.2deg)" }}>
                  <span className="ac-dot" />
                  {c.social}
                </p>
              </Reveal>
            </div>
            <Ticket
              stamp={`-${pct}% OFF`}
              anchorLabel={`Precio Regular: $${c.regular} USD`}
              price={`$${course.price}`}
              saveLabel={`¡Ahorras $${saving} USD!`}
              action={
                <BuyButton href={href} onClick={link ? onCheckout : undefined} block size="lg">
                  {link ? "Comprar ahora" : "Más información"}
                </BuyButton>
              }
              guarantee={false}
            />
          </div>
        </Section>

        <FinalCta lines={["Tu próximo cliente", "empieza en estas páginas"]} text={`${course.title}: $${course.price} USD, entrega digital inmediata.`}>
          <BuyButton href={href} onClick={link ? onCheckout : undefined} size="lg" tone="ink">
            {link ? "Comprar ahora" : "Más información"}
          </BuyButton>
        </FinalCta>
      </div>
      <SiteFoot whatsapp={link} />
      <StickyCta small="Precio promocional" price={`$${course.price} USD`}>
        <a href="#pricing" className="ac-btn">
          Descargar
        </a>
      </StickyCta>
    </AcademyShell>
  );
}
