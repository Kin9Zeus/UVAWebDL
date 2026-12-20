"use client";

import Image from "next/image";
import Link from "next/link";
import { resetConsent } from "@/lib/analytics/consent";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  Aurora,
  CountUp,
  Headline,
  Magnetic,
  Marquee,
  MotionToggle,
  Parallax,
  Reveal,
  SpinBadge,
  Squiggle,
  Tilt,
  type HeadlineLine,
} from "./kit";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

/* ───────────── tema por programa ───────────── */

export type Theme = { accent: string; dark: string; light: string };

export function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(", ");
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Texto sobre el color de acento (también se usa en texto pequeño): blanco si llega a 4.5:1; si no, el que dé más contraste. */
export function onColor(hex: string): string {
  const L = luminance(hex) + 0.05;
  const white = 1.05 / L;
  const ink = L / (luminance("#0b0b0c") + 0.05);
  return white >= 4.5 || white >= ink ? "#ffffff" : "#0b0b0c";
}

export function themeVars(t: Theme): CSSVars {
  return {
    "--accent": t.accent,
    "--accent-rgb": hexToRgb(t.accent),
    "--accent-dark": t.dark,
    "--accent-light": t.light,
    "--on-accent": onColor(t.accent),
  };
}

/* ───────────── iconos ───────────── */

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

/* ───────────── barra superior + cinta ───────────── */

export function TopBar({ ticker, ctaLabel, ctaHref = "#pricing", onCta }: { ticker: string; ctaLabel: string; ctaHref?: string; onCta?: () => void }) {
  const external = ctaHref.startsWith("http");
  return (
    <header className="ac-bar">
      <div className="ac-wrap ac-bar__row">
        <Link href="/" aria-label="UVA — ir al inicio" className="ac-bar__logo">
          <Image src="/logo-uva.png" alt="UVA" width={120} height={120} priority />
        </Link>
        <Link href="/cursos" className="ac-bar__back">
          <ArrowLeft />
          <span>Academia</span>
        </Link>
        <span className="ac-bar__sp" />
        <MotionToggle />
        <a
          className="ac-btn"
          href={ctaHref}
          onClick={onCta}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {ctaLabel}
        </a>
      </div>
      <div className="ac-ticker">
        <Marquee
          vel={false}
          speed={34}
          label="Aviso"
          items={[
            <span key="a">{ticker}</span>,
            <span key="s" className="ac-mq__star" aria-hidden="true">✱</span>,
            <span key="b" aria-hidden="true">{ticker}</span>,
            <span key="s2" className="ac-mq__star" aria-hidden="true">✱</span>,
          ]}
        />
      </div>
    </header>
  );
}

/* ───────────── hero ───────────── */

export function Hero({
  badge,
  lines,
  lead,
  cta,
  trust,
  image,
  imageAlt,
  stickers,
  spinText,
  spinMid,
}: {
  badge: string;
  lines: HeadlineLine[];
  lead: ReactNode;
  cta: ReactNode;
  trust: string[];
  image: string;
  imageAlt: string;
  stickers: { value: string; label: string }[];
  spinText: string;
  spinMid: string;
}) {
  return (
    <section className="ac-sec ac-hero">
      <Aurora />
      <div className="ac-wrap ac-hero__grid">
        <div className="ac-hero__copy">
          <p className="ac-pill">
            <span className="ac-dot" />
            {badge}
          </p>
          <Headline as="h1" lines={lines} size="xl" />
          <Squiggle />
          <div className="ac-lead">{lead}</div>
          <div className="ac-cta-row">
            {cta}
            <ul className="ac-trust">
              {trust.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ac-hero__vis">
          <Parallax speed={0.05}>
            <div className="ac-sway ac-loop">
              <Tilt className="ac-poster ac-poster--wide">
                <Image src={image} alt={imageAlt} fill sizes="(min-width: 960px) 34rem, 92vw" priority style={{ objectFit: "cover" }} />
              </Tilt>
            </div>
          </Parallax>
          {stickers[0] && (
            <Parallax speed={-0.09} className="ac-stk-wrap ac-stk-wrap--1">
              <div className="ac-stk ac-stk--hot ac-loop" style={{ "--r": "-6deg" } as CSSVars}>
                <b>{stickers[0].value}</b>
                <small>{stickers[0].label}</small>
              </div>
            </Parallax>
          )}
          {stickers[1] && (
            <Parallax speed={0.1} className="ac-stk-wrap ac-stk-wrap--2">
              <div className="ac-stk ac-loop" style={{ "--r": "4deg", animationDelay: "-1.6s" } as CSSVars}>
                <b>{stickers[1].value}</b>
                <small>{stickers[1].label}</small>
              </div>
            </Parallax>
          )}
          <SpinBadge text={spinText}>{spinMid}</SpinBadge>
        </div>
      </div>
      <span className="ac-cue" aria-hidden="true" />
    </section>
  );
}

/* ───────────── banda gigante ───────────── */

export function Band({ word }: { word: string }) {
  const solid = [0, 1, 2].flatMap((i) => [
    <span key={`t${i}`}>{word}</span>,
    <span key={`s${i}`} className="ac-mq__star" aria-hidden="true">✱</span>,
  ]);
  const outline = [0, 1, 2].flatMap((i) => [
    <span key={`t${i}`} className="ac-mq__it--o">{word}</span>,
    <span key={`s${i}`} className="ac-mq__star" aria-hidden="true">✱</span>,
  ]);
  return (
    <div className="ac-sec ac-band" aria-hidden="true">
      <Marquee items={solid} speed={46} />
      <Marquee items={outline} speed={58} reverse />
    </div>
  );
}

/* ───────────── prueba social + vídeo ───────────── */

export type Stat = { value: string; label: string; valueClass?: string };

export function Swatches({ stats }: { stats: Stat[] }) {
  return (
    <div className="ac-swatches">
      {stats.map((s, i) => (
        <Reveal key={i} v="scale" d={i * 90}>
          <div className="ac-sw" style={{ "--r": `${i % 2 ? 1.6 : -1.6}deg` } as CSSVars}>
            <div className={`ac-sw__c ${s.valueClass ? "ac-sw__c--sm" : ""}`}>
              <CountUp value={s.value} />
            </div>
            <p className="ac-sw__l">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function PhonePlayer({
  video,
  image,
  alt,
  onPlay,
  spinText,
  spinMid,
}: {
  video?: { poster: string; src: string };
  image?: { src: string; alt: string };
  alt: string;
  onPlay?: () => void;
  spinText: string;
  spinMid: string;
}) {
  return (
    <div className="ac-phone-wrap">
      <Parallax speed={0.04}>
        <div className="ac-sway ac-loop">
          <Tilt className="ac-poster" max={7}>
            {image ? (
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 900px) 21rem, 72vw" style={{ objectFit: "cover" }} />
            ) : (
              video && (
                <video controls preload="none" poster={video.poster} onPlay={onPlay} aria-label={`Video de presentación: ${alt}`}>
                  <source src={video.src} type="video/quicktime" />
                  <source src={video.src} type="video/mp4" />
                </video>
              )
            )}
          </Tilt>
        </div>
      </Parallax>
      <SpinBadge text={spinText}>{spinMid}</SpinBadge>
    </div>
  );
}

/* ───────────── tarjetas ───────────── */

export function Cards({ items, cols = 3 }: { items: { title: string; desc: string; icon: string }[]; cols?: 2 | 3 | "n" }) {
  return (
    <div className={`ac-cards ${cols === "n" ? "ac-cards--n" : cols === 2 ? "ac-cards--2" : "ac-cards--3"}`}>
      {items.map((c, i) => (
        <Reveal key={i} v="rotate" d={(i % 3) * 110}>
          <div className="ac-card">
            <span className="ac-card__stk" aria-hidden="true" style={{ "--k": i } as CSSVars}>
              {c.icon}
            </span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ───────────── capturas de testimonios ───────────── */

export function Shots({ images }: { images: string[] }) {
  const mk = (offset: number) =>
    images.map((src, i) => (
      <figure key={`${offset}-${i}`} className="ac-shot" style={{ "--r": `${(i + offset) % 2 ? 2.2 : -2.2}deg` } as CSSVars}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`Mensaje de un estudiante de UVA ${i + 1}`} loading="lazy" decoding="async" />
        <figcaption>Mensaje recibido</figcaption>
      </figure>
    ));
  return (
    <div className="ac-shots">
      <Marquee items={mk(0)} speed={70} />
      <Marquee items={mk(1).reverse()} speed={84} reverse />
    </div>
  );
}

/* ───────────── acordeón (temario y FAQ) ───────────── */

export type AccItem = { t: string; list?: string[]; text?: string };

export function Accordion({ items, numbered = false }: { items: AccItem[]; numbered?: boolean }) {
  return (
    <div className={`ac-acc ${numbered ? "" : "ac-acc--plain"}`}>
      {items.map((it, i) => (
        <Reveal key={i} v="up" d={Math.min(i, 5) * 60}>
          <details>
            <summary>
              {numbered && (
                <span className="ac-acc__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <h3 className="ac-acc__t">{it.t}</h3>
              <span className="ac-acc__pm" aria-hidden="true" />
            </summary>
            <div className="ac-acc__body">
              {it.list && (
                <ul>
                  {it.list.map((li, k) => (
                    <li key={k} style={{ "--i": k } as CSSVars}>
                      {li}
                    </li>
                  ))}
                </ul>
              )}
              {it.text && <p>{it.text}</p>}
            </div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

/* ───────────── quién imparte ───────────── */

export type Person = { name: string; role: string; bio?: string };

export function People({ people }: { people: Person[] }) {
  const initials = (n: string) =>
    n
      .replace(/^Arq\.\s*/i, "")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  return (
    <div className={`ac-people ${people.length > 1 ? "ac-people--2" : ""}`}>
      {people.map((p, i) => (
        <Reveal key={p.name} v={i % 2 ? "right" : "left"} d={i * 120}>
          <div className="ac-person">
            <span className="ac-person__av" aria-hidden="true">
              {initials(p.name)}
            </span>
            <h3>{p.name}</h3>
            <p className="ac-person__role">{p.role}</p>
            {p.bio && <p>{p.bio}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ───────────── precio ───────────── */

export function Ticket({
  anchorLabel,
  price,
  priceSuffix = "USD",
  saveLabel,
  stamp = "Oferta especial",
  action,
  note,
  guarantee = true,
}: {
  /** Texto completo del precio tachado, p. ej. "Precio Normal: $250 USD". */
  anchorLabel: string;
  price: ReactNode;
  priceSuffix?: ReactNode;
  saveLabel: string;
  stamp?: string;
  action: ReactNode;
  note?: ReactNode;
  guarantee?: boolean;
}) {
  return (
    <Reveal v="rotate">
      <div className="ac-ticket">
        <span className="ac-stamp">{stamp}</span>
        <div className="ac-ticket__top">
          <p className="ac-was">{anchorLabel}</p>
          <div className="ac-amount">
            <b>{price}</b>
            <span>{priceSuffix}</span>
          </div>
          <p className="ac-save">{saveLabel}</p>
        </div>
        <div className="ac-ticket__bot">
          {action}
          {note}
          {guarantee && (
            <div className="ac-guar">
              <span className="ac-guar__i" aria-hidden="true">🛡️</span>
              <span>
                <strong>Garantía de calidad.</strong>
                <br />
                Contenido profesional verificado.
              </span>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function BuyButton({
  href,
  onClick,
  children,
  block = false,
  size,
  tone,
}: {
  href: string;
  onClick?: () => void;
  children: ReactNode;
  block?: boolean;
  size?: "lg";
  tone?: "ink" | "paper";
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={onClick}
      className={`ac-btn ${size === "lg" ? "ac-btn--lg" : ""} ${block ? "ac-btn--block" : ""} ${tone ? `ac-btn--${tone}` : ""}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <ArrowRight />
    </a>
  );
}

/* ───────────── cierre, pie y barra pegajosa móvil ───────────── */

export function FinalCta({ lines, text, children }: { lines: HeadlineLine[]; text: string; children: ReactNode }) {
  return (
    <section className="ac-sec ac-sec--accent ac-final">
      <div className="ac-wrap ac-final__in">
        <Headline lines={lines} size="lg" align="center" />
        <Reveal v="up" d={150}>
          <p className="ac-lead">{text}</p>
        </Reveal>
        <Reveal v="scale" d={250}>
          <Magnetic>{children}</Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFoot({ whatsapp }: { whatsapp?: string }) {
  return (
    <footer className="ac-sec ac-foot">
      <div className="ac-wrap ac-foot__row">
        <Link href="/" aria-label="UVA — ir al inicio">
          <Image src="/logo-uva.png" alt="UVA" width={120} height={120} />
        </Link>
        <nav aria-label="Enlaces del sitio">
          <Link href="/cursos">Academia</Link>
          <Link href="/contacto">Contacto</Link>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          )}
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <button type="button" className="ac-foot__lnk" onClick={resetConsent}>
            Gestionar cookies
          </button>
        </nav>
        <small>
          © {new Date().getFullYear()} UVA — Unidad Vectorial de Arquitectura. Todos los derechos reservados. Developed by{" "}
          <a href="https://www.devleck.com/" target="_blank" rel="noopener noreferrer" aria-label="Visitar el sitio de Devleck">
            Devleck
          </a>
        </small>
      </div>
    </footer>
  );
}

export function StickyCta({ small, price, children }: { small: string; price: string; children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const check = () => setOn(window.scrollY > 600);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <div className={`ac-sticky ${on ? "is-on" : ""}`} aria-hidden={!on}>
      <div>
        <small>{small}</small>
        <b>{price}</b>
      </div>
      <div {...(!on ? { inert: true } : {})}>{children}</div>
    </div>
  );
}

/* ───────────── sección genérica con titular ───────────── */

export function Section({
  tone = "ink",
  id,
  children,
  className = "",
  aurora = false,
}: {
  tone?: "ink" | "ink2" | "paper" | "accent";
  id?: string;
  children: ReactNode;
  className?: string;
  aurora?: boolean;
}) {
  return (
    <section id={id} className={`ac-sec ${tone === "ink" ? "" : `ac-sec--${tone}`} ${className}`}>
      {aurora && <Aurora />}
      <div className="ac-wrap">{children}</div>
    </section>
  );
}

/** "COMPRAR AHORA" → "Comprar ahora" (los textos de botón y etiquetas van en minúsculas con inicial mayúscula). */
export function sentence(t: string): string {
  const low = t.toLowerCase();
  return low.replace(/[a-záéíóúñ]/i, (c) => c.toUpperCase());
}
