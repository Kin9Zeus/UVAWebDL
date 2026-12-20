"use client";

import type { Course } from "@/lib/data/courses";
import { useLandingTracking } from "@/hooks/use-landing-tracking";
import { AcademyShell, Headline, Magnetic, Reveal } from "@/components/academy/kit";
import { Mark } from "@/components/academy/marks";
import { ArrowRight, Band, BuyButton, FinalCta, Hero, PhonePlayer, Section, SiteFoot, StickyCta, Swatches, TopBar, themeVars } from "@/components/academy/landing-kit";

interface Props {
  course: Course;
}

const PACKS = [
  {
    flag: "Paquete 1",
    name: "Sesión estratégica",
    desc: "Ideal para destrabar un problema puntual o validar decisiones clave.",
    price: "$80",
    time: "Duración: 1 hora",
    cta: "Agendar sesión",
    items: [
      "Revisión rápida de tu proyecto o empresa",
      "Diagnóstico presupuestal y económico",
      "Análisis de viabilidad arquitectónica",
      "Recomendaciones claras y accionables",
      "Sesión 100% personalizada (1 a 1)",
    ],
  },
  {
    flag: "Paquete 2",
    name: "Acompañamiento profesional",
    desc: "Pensado para estructurar correctamente un proyecto o mejorar rentabilidad.",
    price: "$490",
    time: "Duración: 5 horas",
    cta: "Agendar acompañamiento",
    best: true,
    items: [
      "Análisis profundo de presupuestos y costos",
      "Optimización de diseño y decisiones",
      "Estrategia de control financiero",
      "Ajustes en honorarios y cobro",
      "Acompañamiento personalizado paso a paso",
    ],
  },
  {
    flag: "Paquete 3",
    name: "Mentoría estratégica UVA",
    desc: "Para quienes quieren orden, claridad y crecimiento real a largo plazo.",
    price: "$870",
    time: "Duración: 10 horas",
    cta: "Agendar mentoría",
    items: [
      "Diagnóstico completo de empresa/proyecto",
      "Estructuración total de presupuestos",
      "Estrategia alineada con rentabilidad",
      "Corrección de errores (pérdidas)",
      "Acompañamiento estratégico continuo",
      "Visión clara para escalar",
    ],
  },
];

export default function LandingPageAsesoriaClient({ course }: Props) {
  const { onCheckout, onVideoPlay } = useLandingTracking(course);
  const link = course.whatsappLink ?? "https://wa.link/zqb5rk";

  return (
    <AcademyShell style={themeVars({ accent: "#f3c609", dark: "#d4ac00", light: "#ffe570" })}>
      <TopBar ticker="Agenda tu sesión estratégica · Cupos limitados por mes" ctaLabel="Ver planes" ctaHref="#pricing" />
      <div className="ac-page">
        <Hero
          badge="Método UVA 1 a 1"
          lines={["Asesoría", { t: "personalizada", k: "hot" }, "para tu empresa"]}
          lead="Acompañamiento estratégico para proyectos y empresas de arquitectura, diseño y construcción. Enfocado en presupuesto, estructura arquitectónica y control económico."
          cta={
            <Magnetic>
              <a href={link} onClick={onCheckout} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                <span>Comprar ahora</span>
                <ArrowRight />
              </a>
            </Magnetic>
          }
          trust={["100% personalizado", "Resultados medibles"]}
          image={course.cover}
          imageAlt={course.title}
          stickers={[
            { value: "1 a 1", label: "Sesiones privadas" },
            { value: "ROI", label: "Retorno de inversión" },
          ]}
          spinText="MÉTODO UVA • 1 A 1 • ACADEMIA UVA • "
          spinMid="✱"
        />
        <Band word="Asesoría 1 a 1" />

        <Section tone="paper">
          <div className="ac-split">
            <div className="ac-stack">
              <Reveal v="left">
                <span className="ac-eyebrow">Método probado</span>
              </Reveal>
              <Reveal v="up" d={80}>
                <h2 className="ac-h2">
                  Decisiones con <Mark>Números Claros</Mark>
                </h2>
              </Reveal>
              <Reveal v="up" d={160}>
                <p className="ac-body">
                  No tomes decisiones basadas en la intuición. Te ayudamos a estructurar tu empresa con criterio profesional para asegurar la rentabilidad de cada proyecto.
                </p>
              </Reveal>
              <Swatches
                stats={[
                  { value: "1 a 1", label: "Sesiones privadas", valueClass: "sm" },
                  { value: "ROI", label: "Retorno de inversión", valueClass: "sm" },
                ]}
              />
            </div>
            <Reveal v="scale" d={120}>
              <PhonePlayer
                video={{ poster: "/Humanizar/asesoria_1a1.jpeg", src: "/Humanizar/asesoria_1a1.mov" }}
                alt={course.title}
                onPlay={onVideoPlay}
                spinText="MIRA EL AVANCE • MIRA EL AVANCE • "
                spinMid="▶"
              />
            </Reveal>
          </div>
        </Section>

        <Section id="pricing" aurora>
          <Headline lines={["Elige tu", { t: "plan de acción", k: "hot" }]} size="lg" />
          <div className="ac-packs">
            {PACKS.map((p, i) => (
              <Reveal key={p.name} v="up" d={i * 120}>
                <article className={`ac-pack ${p.best ? "ac-pack--best" : ""}`}>
                  {p.best && <span className="ac-pack__flag">Más popular</span>}
                  <div>
                    <p className="ac-eyebrow" style={{ transform: "rotate(-1deg)", background: p.best ? "var(--ink)" : undefined, color: p.best ? "#fff" : undefined }}>
                      {p.flag}
                    </p>
                    <h3 className="ac-h3" style={{ marginTop: "0.9rem", fontSize: "1.55rem" }}>
                      {p.name}
                    </h3>
                    <p style={{ marginTop: "0.5rem", opacity: 0.8, fontSize: "0.95rem" }}>{p.desc}</p>
                  </div>
                  <div>
                    <p className="ac-pack__price">
                      <b>{p.price}</b>
                      <span>USD</span>
                    </p>
                    <p style={{ opacity: 0.75, fontSize: "0.9rem" }}>{p.time}</p>
                  </div>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <BuyButton href={link} onClick={onCheckout} block>
                    {p.cta}
                  </BuyButton>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <FinalCta lines={["Decide con", "números claros"]} text="Agenda tu sesión 1 a 1 y estructura tu proyecto o tu empresa con criterio profesional.">
          <BuyButton href={link} onClick={onCheckout} size="lg" tone="ink">
            Agendar ahora
          </BuyButton>
        </FinalCta>
      </div>
      <SiteFoot whatsapp={link} />
      <StickyCta small="Desde" price="$80 USD">
        <a href={link} onClick={onCheckout} target="_blank" rel="noopener noreferrer" className="ac-btn">
          Comprar ahora
        </a>
      </StickyCta>
    </AcademyShell>
  );
}
