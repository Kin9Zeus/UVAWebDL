import { projects } from "@/lib/data/projects";
import ProjectCard from "@/components/project-card";
import Image from "next/image";
import type { CSSProperties } from "react";
import SiteShell from "@/components/site/shell";
import { CountUp, Headline, Marquee, Reveal } from "@/components/academy/kit";
import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/seo";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Portafolio de Proyectos Arquitectónicos",
  description:
    "Galería profesional de proyectos de arquitectura por UVA: diseño residencial, comercial, glamping, salud y urbanismo en Colombia.",
  openGraph: {
    title: "Proyectos de Arquitectura | UVA",
    description:
      "Explora nuestro portafolio de +50 proyectos de arquitectura residencial, comercial y urbana.",
    url: `${BASE_URL}/proyectos`,
    type: "website",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Portafolio de Arquitectura | UVA",
    description: "Galería profesional de proyectos arquitectónicos.",
    images: OG_IMAGES,
  },
  alternates: { canonical: `${BASE_URL}/proyectos` },
};

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

export default function ProyectosPage() {
  const order = [
    "maracay-ciudad-campestre",
    "selva-negra",
    "casa-de-las-arenas",
    "la-mahaus",
  ];
  const ordered = order
    .map((id) => projects.find((p) => p.id === id))
    .filter((p) => !!p) as typeof projects;
  const rest = projects.filter((p) => !order.includes(p.id));
  const sorted = [...ordered, ...rest];

  const totalImages = projects.reduce((acc, p) => acc + p.images.length, 0);

  return (
    <SiteShell>
      {/* ════════ Hero ════════ */}
      <section className="ac-sec st-hero st-hero--page">
        <div className="st-hero__bg">
          <Image
            src="/projects/La-Mahaus/5.jpg"
            alt="Proyectos UVA — Arquitectura premium"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="st-hero__shade" aria-hidden="true" />
        <div className="ac-wrap st-hero__grid">
          <div className="st-hero__copy">
            <p className="ac-pill">
              <span className="ac-dot" />
              Portafolio
            </p>
            <Headline as="h1" size="xl" lines={["Proyectos", { t: "UVA", k: "hot" }]} />
            <p className="ac-lead">
              Galería profesional de arquitectura, diseño y urbanismo. Cada proyecto refleja nuestra pasión por crear espacios que transforman vidas.
            </p>
          </div>
          <div className="st-stats">
            {[
              { v: String(projects.length), l: "Proyectos", c: "var(--accent)", on: "var(--on-accent)" },
              { v: String(totalImages), l: "Fotografías", c: "var(--cobalt)", on: "#fff" },
            ].map((s, i) => (
              <Reveal key={s.l} v="scale" d={i * 110}>
                <div className="ac-sw" style={{ "--r": `${i % 2 ? 1.8 : -1.8}deg`, "--c": s.c, "--on-c": s.on } as CSSVars}>
                  <div className="ac-sw__c">
                    <CountUp value={s.v} />
                  </div>
                  <p className="ac-sw__l">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ Cinta de categorías ════════ */}
      <div className="ac-sec ac-band st-band">
        <p className="ac-sr">Residencial, Comercial, Glamping, Salud y Urbanismo</p>
        <div aria-hidden="true">
          <Marquee
            speed={50}
            items={["Residencial", "Comercial", "Glamping", "Salud", "Urbanismo"].flatMap((w, i) => [
              <span key={`w${i}`}>{w}</span>,
              <span key={`s${i}`} className="ac-mq__star" style={{ fontSize: "clamp(1.6rem,4vw,3rem)" }}>
                ✱
              </span>,
            ])}
          />
        </div>
      </div>

      {/* ════════ Lista de proyectos: un campo de color por proyecto ════════ */}
      {sorted.map((p, idx) => (
        <section key={p.id} className={`ac-sec st-projsec ${idx % 2 ? "ac-sec--cream" : "ac-sec--white"}`}>
          <div className="ac-wrap">
            <ProjectCard project={p} index={idx} />
          </div>
        </section>
      ))}
    </SiteShell>
  );
}
