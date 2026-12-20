"use client";

import type { Course } from "@/lib/data/courses";
import type { LandingData } from "@/lib/data/landing-types";
import { useLandingTracking } from "@/hooks/use-landing-tracking";
import JsonLd from "@/components/json-ld";
import { AcademyShell, Headline, Magnetic, Reveal } from "@/components/academy/kit";
import {
  Accordion,
  Band,
  BuyButton,
  Cards,
  FinalCta,
  Hero,
  People,
  PhonePlayer,
  Section,
  Shots,
  SiteFoot,
  StickyCta,
  Swatches,
  Ticket,
  TopBar,
  sentence,
  themeVars,
} from "@/components/academy/landing-kit";

interface Props {
  course: Course;
  data: LandingData;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";
const STANDARD_BANNER = "Últimos cupos disponibles para esta edición · Cierre de inscripciones pronto";
const SPIN = "ACADEMIA UVA • FORMACIÓN PROFESIONAL • ";

/**
 * Landing de curso única: la estructura y el movimiento viven aquí y en
 * src/components/academy/; lo que cambia entre cursos (color, textos, video, FAQ…)
 * viene de src/lib/data/landings.tsx.
 */
export default function CourseLanding({ course, data }: Props) {
  const { onCheckout, onVideoPlay } = useLandingTracking(course);
  const link = course.whatsappLink;
  const buyHref = link ?? "/contacto";
  const buy = link ? onCheckout : undefined;
  const saving = data.pricing.anchor - course.price;
  const heroCta = sentence(data.heroCta ?? "Sí, quiero acceder ahora");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Academia", item: `${BASE_URL}/cursos` },
        { "@type": "ListItem", position: 3, name: course.title, item: `${BASE_URL}/cursos/${course.id}` },
      ],
    },
    ...(data.faq
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: data.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <AcademyShell style={themeVars(data.theme)}>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <TopBar ticker={data.bannerText ?? STANDARD_BANNER} ctaLabel="Inscribirme" ctaHref="#pricing" />

      <div className="ac-page">
        <Hero
          badge={data.badge ?? "Certificación Profesional UVA"}
          lines={data.headline}
          lead={data.hero}
          cta={
            <Magnetic>
              <a href="#pricing" className="ac-btn ac-btn--lg">
                <span>{heroCta}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </a>
            </Magnetic>
          }
          trust={["Pago 100% seguro", "Acceso inmediato"]}
          image={course.cover}
          imageAlt={course.title}
          stickers={data.proof.stats.slice(0, 2)}
          spinText={SPIN}
          spinMid="✱"
        />

        <Band word={data.bandWord ?? course.title} />

        {/* Prueba social + video */}
        <Section tone="paper">
          <div className="ac-split">
            <div className="ac-stack">
              <Reveal v="left">
                <span className="ac-eyebrow">{data.proof.eyebrow}</span>
              </Reveal>
              <Reveal v="up" d={80}>
                <h2 className="ac-h2">{data.proof.heading}</h2>
              </Reveal>
              <Reveal v="up" d={160}>
                {data.proof.body ?? <p className="ac-body">{data.proof.text}</p>}
              </Reveal>
              <Swatches stats={data.proof.stats} />
            </div>
            <Reveal v="scale" d={120}>
              <PhonePlayer
                video={data.video}
                image={data.image}
                alt={course.title}
                onPlay={onVideoPlay}
                spinText="MIRA EL AVANCE • MIRA EL AVANCE • "
                spinMid="▶"
              />
            </Reveal>
          </div>
        </Section>

        {/* Qué vas a lograr */}
        <Section aurora>
          <Headline lines={[data.pain.heading]} size="lg" />
          <Cards items={data.pain.cards} />
        </Section>

        {data.testimonials && (
          <section className="ac-sec ac-sec--ink2" style={{ overflow: "hidden" }}>
            <div className="ac-wrap">
              <Reveal v="left">
                <span className="ac-eyebrow">{data.testimonials.eyebrow}</span>
              </Reveal>
              <Reveal v="up" d={80}>
                <h2 className="ac-h2" style={{ marginTop: "1rem" }}>
                  {data.testimonials.heading}
                </h2>
              </Reveal>
              <Reveal v="up" d={160}>
                <p className="ac-body" style={{ marginTop: "1rem" }}>
                  {data.testimonials.text}
                </p>
              </Reveal>
            </div>
            <Shots images={data.testimonials.images} />
          </section>
        )}

        {/* Temario */}
        <Section tone="paper">
          <Reveal v="left">
            <span className="ac-eyebrow">{sentence(data.syllabus.eyebrow)}</span>
          </Reveal>
          <div style={{ marginTop: "1.2rem" }}>
            <Headline lines={[data.syllabus.title]} size="lg" />
          </div>
          <Accordion
            numbered
            items={(course.syllabus ?? []).map((s) => ({ t: s.title, list: s.items }))}
          />
        </Section>

        {data.instructors && (
          <Section tone="ink2">
            <Headline lines={[data.instructors.title]} size="md" />
            <People people={data.instructors.people} />
          </Section>
        )}

        {/* Precio */}
        <Section id="pricing" aurora>
          <div className="ac-price">
            <div className="ac-stack" style={{ gap: "1.6rem" }}>
              <Headline lines={data.pricing.heading} size="lg" />
              <Reveal v="up" d={100}>
                <p className="ac-lead">{data.pricing.text}</p>
              </Reveal>
              <Reveal v="up" d={180}>
                <div>
                  <h3 className="ac-h3" style={{ marginBottom: "1rem" }}>
                    {sentence(data.pricing.includesTitle ?? "¿Qué incluye?")}
                  </h3>
                  <ul className="ac-checks">
                    {data.pricing.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Ticket
              anchorLabel={`Precio Normal: $${data.pricing.anchor} USD`}
              price={`$${course.price}`}
              saveLabel={`Ahorras $${saving} USD hoy`}
              action={
                <BuyButton href={buyHref} onClick={buy} block size="lg">
                  {link ? sentence(data.pricing.buttonLabel) : "Más información"}
                </BuyButton>
              }
              note={
                <div className="ac-fine">
                  {(data.pricing.note ?? ["*Acceso inmediato enviado a tu correo electrónico."]).map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </div>
              }
            />
          </div>
        </Section>

        {data.faq && (
          <Section tone="paper">
            <Headline lines={["Preguntas frecuentes"]} size="lg" />
            <Accordion items={data.faq.map((f) => ({ t: f.q, text: f.a }))} />
          </Section>
        )}

        <FinalCta lines={["Tu siguiente nivel", "empieza hoy"]} text={`${course.title}: $${course.price} USD, con acceso inmediato.`}>
          <BuyButton href={buyHref} onClick={buy} size="lg" tone="ink">
            {link ? sentence(data.pricing.buttonLabel) : "Más información"}
          </BuyButton>
        </FinalCta>
      </div>

      <SiteFoot whatsapp={link} />

      <StickyCta small="Oferta por tiempo limitado" price={`$${course.price} USD`}>
        <a
          href={data.stickyTo === "pricing" ? "#pricing" : (link ?? "#pricing")}
          {...(link && data.stickyTo !== "pricing" ? { target: "_blank", rel: "noopener noreferrer", onClick: onCheckout } : {})}
          className="ac-btn"
        >
          {sentence(data.stickyLabel ?? "Inscribirme")}
        </a>
      </StickyCta>
    </AcademyShell>
  );
}
