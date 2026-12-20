"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { Course } from "@/lib/data/courses";
import { ACADEMIA_FAQ } from "@/lib/data/academia-faq";
import { WHATSAPP_GENERAL } from "@/lib/contact";
import { useAnalytics } from "@/hooks/use-analytics";
import { AcademyShell, Aurora, CountUp, Headline, Magnetic, Marquee, MotionToggle, Reveal, SpinBadge, Squiggle } from "./kit";
import { Accordion, ArrowRight, Section } from "./landing-kit";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

type Group = {
  id: string;
  label: string;
  one: string;
  blurb: string;
  c: string;
  on: string;
  match: (c: Course) => boolean;
};

/** Orden de las secciones; el primero que coincide gana (la comunidad y las asesorías antes que "curso"). */
const GROUPS: Group[] = [
  { id: "diplomados", label: "Diplomados", one: "Diplomado", blurb: "Programas largos con mentoría, plantillas y certificación.", c: "#2b3bff", on: "#ffffff", match: (c) => c.id.startsWith("diplomado") },
  { id: "cursos", label: "Cursos", one: "Curso", blurb: "Herramientas y oficios concretos, en vivo y con grabaciones.", c: "#ff4b2b", on: "#0b0b0c", match: () => true },
  { id: "libros", label: "Libros", one: "Libro", blurb: "Guías digitales para vender mejor tu arquitectura.", c: "#ff3da5", on: "#0b0b0c", match: (c) => c.id.includes("libro") },
  { id: "asesorias", label: "Asesorías", one: "Asesoría", blurb: "Sesiones 1 a 1 sobre tu proyecto o tu empresa.", c: "#c6ff3d", on: "#0b0b0c", match: (c) => c.id.includes("asesoria") },
  { id: "comunidad", label: "Comunidad", one: "Comunidad", blurb: "Una red de arquitectos en Discord.", c: "#14d1ff", on: "#0b0b0c", match: (c) => c.id.includes("comunidad") },
];

function groupOf(c: Course): Group {
  if (c.id.includes("comunidad")) return GROUPS[4];
  if (c.id.includes("asesoria")) return GROUPS[3];
  if (c.id.includes("libro")) return GROUPS[2];
  if (c.id.startsWith("diplomado")) return GROUPS[0];
  return GROUPS[1];
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const subscribeUrl = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};
const readUrlQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";

const TOPICS = ["Revit", "SketchUp", "D5 Render", "Render con IA", "Claude IA", "Gerencia de proyectos", "Diseño interior", "Instagram Ads", "Vivienda", "Clínicas odontológicas"];

export default function AcademyHub({ courses }: { courses: Course[] }) {
  const { trackEvent } = useAnalytics();
  const urlQ = useSyncExternalStore(subscribeUrl, readUrlQuery, () => "");
  const [typed, setTyped] = useState<string | null>(null);
  const [active, setActive] = useState<string>("all");
  const [touched, setTouched] = useState(false);
  const query = typed ?? urlQ;

  const filtered = useMemo(() => {
    const q = norm(query).trim();
    const tokens = q ? q.split(/\s+/) : [];
    return courses.filter((c) => {
      if (active !== "all" && groupOf(c).id !== active) return false;
      if (!tokens.length) return true;
      const hay = norm(`${c.title} ${c.description} ${c.category} ${c.level} ${c.priceDisplay ?? ""} ${groupOf(c).label}`);
      return tokens.every((t) => hay.includes(t));
    });
  }, [courses, query, active]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: courses.length };
    for (const c of courses) m[groupOf(c).id] = (m[groupOf(c).id] ?? 0) + 1;
    return m;
  }, [courses]);

  const sections = GROUPS.map((g) => ({ g, items: filtered.filter((c) => groupOf(c).id === g.id) })).filter((s) => s.items.length);

  const covers = courses.map((c) => c);
  const half = Math.ceil(covers.length / 2);
  const coverItem = (c: Course, i: number) => (
    <div key={c.id} className="ach-cov" style={{ "--r": `${i % 2 ? 2.2 : -2.2}deg` } as CSSVars}>
      <Image src={c.cover} alt="" fill sizes="(min-width: 1024px) 21rem, 14rem" />
      <span>{c.title}</span>
    </div>
  );

  const searchBox = (id: string, cls: string) => (
    <div className={`ach-search ${cls}`}>
      <label className="ac-sr" htmlFor={id}>
        Buscar programas
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => {
          setTyped(e.target.value);
          setTouched(true);
        }}
        placeholder="Buscar cursos, libros, asesorías…"
        autoComplete="off"
        enterKeyHint="search"
      />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M21 21l-5.2-5.2M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
  );

  const cta = (label: string) => trackEvent("Click", { category: "Academia CTA", label });

  return (
    <AcademyShell>
      {/* Hero */}
      <section className="ac-sec ach-hero">
        <Aurora />
        <div className="ac-wrap">
          <div className="ach-hero__top">
            <div className="ach-hero__copy">
              <p className="ac-pill">
                <span className="ac-dot" />
                Formación profesional
              </p>
              <Headline as="h1" size="xl" lines={["Academia UVA:", { t: "aprende a vivir", k: "hot" }, "de tu arquitectura"]} />
              <Squiggle />
              <p className="ac-lead">
                Contenido de alto impacto diseñado para arquitectos y diseñadores que quieren escalar su carrera y su negocio: {courses.length} programas entre diplomados, cursos, libros, asesorías y comunidad.
              </p>
              <div className="ac-cta-row">
                <Magnetic>
                  <a href="#programas" className="ac-btn ac-btn--lg">
                    <span>Ver los programas</span>
                    <ArrowRight />
                  </a>
                </Magnetic>
                <MotionToggle />
              </div>
            </div>
            <div className="ach-stats">
              {[
                { v: "+10.000", l: "estudiantes formados" },
                { v: "+13", l: "años de experiencia" },
                { v: String(courses.length), l: "programas en la Academia" },
              ].map((s, i) => (
                <Reveal key={s.l} v="scale" d={i * 110}>
                  <div className="ac-sw" style={{ "--r": `${i % 2 ? 1.8 : -1.8}deg` } as CSSVars}>
                    <div className="ac-sw__c">
                      <CountUp value={s.v} />
                    </div>
                    <p className="ac-sw__l">{s.l}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div className="ach-rows" aria-hidden="true">
          <Marquee items={covers.slice(0, half).map(coverItem)} speed={70} />
          <Marquee items={covers.slice(half).map((c, i) => coverItem(c, i + 1))} speed={84} reverse />
        </div>
        <SpinBadge text="ACADEMIA UVA • APRENDE HOY • " className="ach-spin">
          ✱
        </SpinBadge>
      </section>

      {/* Buscador para móvil: fuera de la barra fija para no ocupar media pantalla */}
      <div className="ac-wrap ach-sr">
        {searchBox("ach-q2", "ach-search--top")}
      </div>

      {/* Filtros */}
      <div className="ach-bar" id="programas">
        <div className="ac-wrap ach-bar__row">
          <div className="ach-chips" role="group" aria-label="Filtrar por tipo de programa">
            {[{ id: "all", label: "Todo" }, ...GROUPS.map((g) => ({ id: g.id, label: g.label }))].map((g) => (
              <button
                key={g.id}
                type="button"
                className="ach-chip"
                aria-pressed={active === g.id}
                onClick={() => {
                  setActive(g.id);
                  setTouched(true);
                }}
              >
                {g.label}
                <i>{counts[g.id] ?? 0}</i>
              </button>
            ))}
          </div>
          {searchBox("ach-q", "ach-search--bar")}
        </div>
      </div>

      {/* Catálogo (se renderiza completo en el servidor) */}
      <section className="ac-sec" aria-live="polite" style={{ paddingBlock: 0 }}>
        <div className="ac-wrap">
          {sections.length === 0 ? (
            <div className="ach-empty">
              <Headline lines={["No hay resultados"]} size="md" align="center" />
              <p>
                No encontramos programas para «{query}». Prueba con otra palabra o pregúntanos por WhatsApp y te recomendamos uno.
              </p>
              <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="ac-btn" onClick={() => cta("Sin resultados")}>
                <span>Escribir por WhatsApp</span>
                <ArrowRight />
              </a>
            </div>
          ) : (
            sections.map(({ g, items }) => (
              <div key={g.id} className="ach-cat">
                <div className="ach-cat__head">
                  <Headline lines={[g.label]} size="md" />
                  <p>{g.blurb}</p>
                </div>
                <div className="ach-grid">
                  {items.map((c, i) => (
                    <Reveal key={c.id} v="up" d={(i % 4) * 80}>
                      <article
                        className={`ach-card ${touched ? "ach-card--pop" : ""}`}
                        style={{ "--c": g.c, "--on-c": g.on, "--i": i % 6 } as CSSVars}
                      >
                        <div className="ach-card__img">
                          <Image src={c.cover} alt={c.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 25vw" />
                          <span className="ach-card__tag">{g.one}</span>
                        </div>
                        <div className="ach-card__body">
                          <h3>{c.title}</h3>
                          <p className="ach-card__desc">{c.description}</p>
                          <div className="ach-card__foot">
                            <div className="ach-card__price">
                              <small>Inversión</small>
                              <b>{c.priceDisplay ?? `$${c.price} USD`}</b>
                            </div>
                            <Link
                              href={c.href || `/cursos/${c.id}`}
                              className="ach-card__link ach-card__go"
                              aria-label={`Ver detalles de ${c.title}`}
                              onClick={() => trackEvent("Click", { category: "Course Card", label: c.title })}
                            >
                              <ArrowRight />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Palabras en movimiento */}
      <div className="ac-sec ac-band" style={{ marginTop: "clamp(3rem,6vw,5rem)", background: "var(--paper)", color: "var(--ink)" }} aria-hidden="true">
        <Marquee
          speed={60}
          items={TOPICS.flatMap((t, i) => [
            <span key={`t${i}`} className={`ach-word ${i % 2 ? "" : ""}`} style={{ color: "var(--ink)" }}>
              {t}
            </span>,
            <span key={`s${i}`} className="ac-mq__star" style={{ fontSize: "clamp(1.6rem,4vw,3rem)" }}>
              ✱
            </span>,
          ])}
        />
      </div>

      {/* ¿Por dónde empiezo? */}
      <Section aurora>
        <div className="ach-help">
          <Headline lines={["¿No sabes", "por dónde", { t: "empezar?", k: "hot" }]} size="lg" />
          <Reveal v="up" d={120}>
            <p className="ach-intro">
              Cuéntanos tu punto de partida y te recomendamos el programa que encaja con tu momento, o agenda una asesoría 1 a 1 para revisar tu proyecto o tu empresa.
            </p>
          </Reveal>
          <Reveal v="scale" d={220}>
            <div className="ach-help__btns">
              <Magnetic>
                <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg" onClick={() => cta("Hablar con un asesor")}>
                  <span>Hablar con un asesor</span>
                  <ArrowRight />
                </a>
              </Magnetic>
              <Magnetic>
                <Link href="/cursos/asesoria-personalizada" className="ac-btn ac-btn--lg ac-btn--ghost" onClick={() => cta("Asesoría 1 a 1")}>
                  <span>Asesoría 1 a 1</span>
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="paper">
        <Headline lines={["Preguntas frecuentes"]} size="lg" />
        <Accordion items={ACADEMIA_FAQ.map((f) => ({ t: f.q, text: f.a }))} />
      </Section>
    </AcademyShell>
  );
}
