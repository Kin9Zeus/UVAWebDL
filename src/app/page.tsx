import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import JsonLd from "@/components/json-ld";
import SiteShell from "@/components/site/shell";
import PostTile, { Arrow } from "@/components/site/tile";
import Lasso from "@/components/site/lasso";
import { Headline, Magnetic, Marquee, Reveal, SpinBadge } from "@/components/academy/kit";
import { WHATSAPP_GENERAL } from "@/lib/contact";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

const WORDS = ["Arquitectura", "Diseño", "Educación", "Proyectos", "Servicios", "Podcast", "Comunidad"];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "UVA — Unidad Vectorial de Arquitectura",
          url: BASE_URL,
          description:
            "Plataforma profesional de arquitectura, diseño y educación en Colombia.",
          publisher: {
            "@type": "EducationalOrganization",
            name: "UVA Arquitectura",
          },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${BASE_URL}/cursos?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <SiteShell>
        {/* ════════ HERO: cartel sobre foto ════════ */}
        <section className="ac-sec st-hero">
          <div className="st-hero__bg">
            <Image src="/Portada-Arenas_v2.jpg" alt="UVA Arquitectura — Proyecto destacado" fill priority sizes="100vw" />
          </div>
          <div className="st-hero__shade" aria-hidden="true" />
          <div className="ac-wrap st-hero__grid">
            <div className="st-hero__copy">
              <p className="ac-pill">
                <span className="ac-dot" />
                Arquitectura · Diseño · Educación
              </p>
              <Headline as="h1" size="xxl" lines={[{ t: "UVA", k: "hot" }, "Unidad Vectorial", { t: "de", s: true }, { t: "Arquitectura", k: "red" }]} />
              <p className="ac-lead">
                Plataforma profesional para aprender arquitectura, explorar proyectos y acceder a servicios de diseño de alto nivel.
              </p>
              <div className="ac-cta-row">
                <Magnetic>
                  <Link href="/cursos" className="ac-btn ac-btn--lg">
                    <span>Ver diplomados</span>
                    <Arrow />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link href="/servicios" className="ac-btn ac-btn--lg ac-btn--cream">
                    <span>Servicios de arquitectura</span>
                  </Link>
                </Magnetic>
              </div>
            </div>
            <div className="st-stats">
              {[
                { v: "+50", l: "Proyectos", c: "var(--accent)", on: "var(--on-accent)" },
                { v: "+10K", l: "Estudiantes", c: "var(--cobalt)", on: "#fff" },
                { v: "+13", l: "Años", c: "var(--tomato-bg)", on: "#fff" },
              ].map((s, i) => (
                <Reveal key={s.l} v="scale" d={i * 110}>
                  <div className="ac-sw" style={{ "--r": `${i % 2 ? 1.8 : -1.8}deg`, "--c": s.c, "--on-c": s.on } as CSSVars}>
                    <div className="ac-sw__c">{s.v}</div>
                    <p className="ac-sw__l">{s.l}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <SpinBadge text="ARQUITECTURA • DISEÑO • EDUCACIÓN • " className="st-hero__spin">
            ✱
          </SpinBadge>
        </section>

        {/* ════════ Cinta de palabras ════════ */}
        <div className="ac-sec ac-band st-band" aria-hidden="true">
          <Marquee
            speed={55}
            items={WORDS.flatMap((w, i) => [
              <span key={`w${i}`}>{w}</span>,
              <span key={`s${i}`} className="ac-mq__star" style={{ fontSize: "clamp(1.6rem,4vw,3rem)" }}>
                ✱
              </span>,
            ])}
          />
        </div>

        {/* ════════ FEED: seis carteles, seis puertas de entrada ════════ */}
        <section className="ac-sec ac-sec--white">
          <div className="ac-wrap">
            <div className="st-head">
              <Headline size="lg" lines={["Explora", { t: "todo", s: true }, { t: "UVA", k: "hot" }]} />
              <Reveal v="up" d={120}>
                <p className="ac-lead">Aprende con nuestros diplomados, recorre los proyectos, pide un servicio o escucha el podcast.</p>
              </Reveal>
            </div>
            <div className="st-feed">
              <PostTile
                href="/cursos"
                tone="cobalt"
                tag="Academia"
                lines={["Diplomados"]}
                note="Formación profesional en arquitectura y gestión de proyectos."
                list={["Revit", "SketchUp", "D5 Render", "Claude IA"]}
              />
              <PostTile
                href="/proyectos"
                tone="photo"
                tag="Proyectos UVA"
                lines={["Obra", { t: "construida", k: "red" }]}
                note="Galería profesional de arquitectura, diseño y urbanismo."
                img="/projects/La-Mahaus/5.jpg"
                alt="Proyecto La Mahaus de UVA Arquitectura"
                delay={90}
              />
              <PostTile
                href="/servicios"
                tone="tomato"
                tag="Servicios"
                lines={["Servicios", { t: "UVA", k: "sun" }]}
                note="Diseño arquitectónico, urbano e interior con excelencia."
                list={["Diseño arquitectónico", "Diseño interior", "Diseño urbano", "Consultoría"]}
                delay={180}
              />
              <PostTile
                href="/podcast"
                tone="mesh"
                tag="Podcast"
                lines={["Píldora", { t: "UVA", k: "hot" }]}
                note="Conversaciones sobre arquitectura, estrategia y práctica."
                delay={90}
              />
              <PostTile
                href="/youtube"
                tone="paper"
                tag="YouTube"
                lines={["Arquitectura", { t: "en video", k: "red" }]}
                note="Tutoriales, reflexiones y recursos sobre arquitectura, diseño y emprendimiento."
                lasso="loop"
                delay={180}
              />
              <PostTile
                href="/comunidad"
                tone="lime"
                tag="Comunidad"
                lines={["Red de", "arquitectos"]}
                note="Una comunidad de arquitectos y diseñadores en Discord."
                list={["Networking", "Recursos", "Mentorías"]}
                delay={270}
              />
            </div>
          </div>
        </section>

        {/* ════════ QUIÉNES SOMOS ════════ */}
        <section className="ac-sec ac-sec--green">
          <div className="ac-wrap">
            <div className="st-head">
              <Headline size="xl" lines={["Quiénes", { t: "somos", k: "hot" }]} />
              <Reveal v="up" d={120}>
                <p className="ac-lead">
                  Un estudio creativo y multidisciplinar con más de una década de trayectoria en arquitectura, diseño y educación.
                </p>
              </Reveal>
            </div>

            <div className="st-about">
              <Reveal v="left" className="st-about__vis">
                <div className="st-stk" style={{ "--r": "-2.4deg" } as CSSVars}>
                  <div className="st-sticker" style={{ aspectRatio: "4 / 3" }}>
                    <Image src="/projects/La-Mahaus/5.jpg" alt="UVA Arquitectura — Proyecto La Mahaus" fill sizes="(max-width: 900px) 100vw, 40vw" />
                  </div>
                  <span className="st-tag" style={{ left: "-0.4rem", top: "-0.9rem", "--tr": "-4deg" } as CSSVars}>
                    Estudio
                  </span>
                </div>
              </Reveal>

              <Reveal v="up" d={80} className="st-prose">
                <h3 className="ac-h3">UVA Arquitectura — Diseño, innovación y construcción con propósito</h3>
                <p>
                  UVA Arquitectura es un estudio creativo y multidisciplinar fundado y dirigido por el Arquitecto, Magister en Arquitectura y Urbanismo, Sebastián Arias Duque, especializado en arquitectura residencial, comercial y urbana con enfoque estratégico. Nuestro propósito es transformar espacios en experiencias memorables que potencien el estilo de vida, la productividad y el valor patrimonial.
                </p>
                <p>
                  Desde el diseño conceptual hasta la entrega final, trabajamos con una visión integral: arquitectura, diseño interior, construcción, gestión de costos, marketing inmobiliario y desarrollo de marca. Cada proyecto es una oportunidad para generar soluciones reales, eficientes y emocionalmente conectadas con la esencia del usuario.
                </p>

                <h4 className="st-sub">Qué nos hace distintos</h4>
                <ul className="ac-checks">
                  <li>Arquitectura estratégica: no solo diseñamos espacios; diseñamos experiencias rentables que funcionan en el tiempo.</li>
                  <li>Metodología UVA: procesos claros, asesoría honesta, acompañamiento completo y comunicación constante.</li>
                  <li>Ejecución profesional: control técnico, presupuestos detallados, APUs, dirección de obra y garantías reales.</li>
                  <li>Diseño con identidad: estética contemporánea, materiales nobles, innovación y carácter.</li>
                </ul>

                <h4 className="st-sub">Servicios UVA Arquitectura</h4>
                <ul className="ac-checks">
                  <li>Diseño arquitectónico residencial y premium. Proyectos urbanos, parcelaciones, casas campestres y vivienda de alto nivel.</li>
                  <li>Arquitectura comercial y branding espacial. Restaurantes, oficinas, retail, clínicas, hoteles y puntos de experiencia de marca.</li>
                  <li>Diseño interior y amoblamiento a medida. Optimización espacial, iluminación, mobiliario, recorridos y percepción de usuario.</li>
                  <li>Construcción y remodelación integral. Llave en mano, administración delegada, dirección de obra y control técnico-financiero.</li>
                  <li>Urbanismo y territorio. Diseño vial, paisajismo, movilidad, perfiles viales y planificación sostenible.</li>
                </ul>

                <h4 className="st-sub">Ecosistema UVA</h4>
                <p>
                  UVA no es solo un estudio, es un ecosistema de conocimiento, contenido y crecimiento profesional. Desarrollamos libros de arquitectura y marketing, diplomados, consultorías, acompañamiento a arquitectos y alianzas estratégicas con marcas y entidades públicas.
                </p>

                <h4 className="st-sub">Nuestro ADN</h4>
                <ul className="ac-checks">
                  <li>Diseñamos para transformar vidas.</li>
                  <li>Creemos en la arquitectura como vehículo de evolución humana, económica y social.</li>
                  <li>Cada proyecto que entregamos refleja nuestro compromiso con la estética, la función y la rentabilidad.</li>
                </ul>

                <p>
                  Trabajamos donde estés: Con presencia en Pereira, Medellín, Bogotá y el Eje Cafetero, operamos en todo el territorio colombiano y proyectos internacionales.
                </p>
                <p className="st-quote">
                  UVA Arquitectura — Arquitectura con alma. Diseño con carácter. Construcción con visión. Crecemos contigo, construimos tu mundo.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════════ FUNDADOR ════════ */}
        <section className="ac-sec ac-sec--cream">
          <div className="ac-wrap">
            <div className="st-about st-about--rev">
              <Reveal v="up" className="st-prose st-prose--dark">
                <div className="st-head st-head--tight">
                  <Headline size="xl" lines={["Sebastián", { t: "Arias Duque", k: "hot" }]} />
                </div>
                <h3 className="ac-h3">Sebastián Arias Duque — Arquitecto fundador</h3>
                <p>
                  Sebastián Arias Duque es arquitecto y magíster en Arquitectura y Urbanismo, fundador de UVA Arquitectura, una firma que integra diseño, estrategia empresarial y formación académica. A lo largo de su trayectoria ha desarrollado proyectos de vivienda en el sector privado, así como intervenciones comerciales, clínicas y públicas.
                </p>
                <p>
                  Ha participado en iniciativas de impacto territorial como el programa &quot;Risaralda, Pueblos con Encanto&quot;, liderado por la Gobernación de Risaralda, donde aportó desde la arquitectura al fortalecimiento del turismo, el espacio público y la identidad cultural de distintas poblaciones del departamento.
                </p>
                <p>En 2014, fue reconocido en el World Urban Forum de la ONU, obteniendo el segundo lugar internacional por su propuesta de enfoque urbano y social.</p>
                <p>
                  Además de su labor como proyectista, Sebastián es creador de contenido, embajador de marcas como Homecenter y Attmosferas, y un referente en el ecosistema digital arquitectónico de habla hispana. Lidera UVA no solo como un despacho de arquitectura que atiende proyectos del día a día, sino como una plataforma integral, orientada a formar arquitectos, diseñadores y constructores en áreas como marca personal, estrategias digitales y crecimiento empresarial.
                </p>
                <p>
                  Desde UVA se ofrecen diplomados, asesorías y contenidos académicos, acompañados de una mirada humana y consciente. También explora temáticas como la Bioneuroemoción, a través de su podcast &quot;Píldora UVA&quot; y su canal de YouTube &quot;UVA en Línea&quot;, donde combina arquitectura, bienestar y desarrollo personal.
                </p>
                <p>
                  Es autor del libro &quot;Vendiendo arquitectura de 0 a 100&quot;, una guía práctica para transformar la arquitectura en una empresa rentable, con propósito y proyección.
                </p>
              </Reveal>

              <Reveal v="right" className="st-about__vis">
                <div className="st-stk" style={{ "--r": "2.2deg" } as CSSVars}>
                  <div className="st-sticker" style={{ aspectRatio: "4 / 5" }}>
                    <Image src="/Sebastian2.jpg" alt="Sebastián Arias Duque — Arquitecto fundador de UVA" fill sizes="(max-width: 900px) 100vw, 40vw" />
                  </div>
                  <span className="st-tag" style={{ right: "-0.5rem", top: "-0.9rem", "--tr": "4deg" } as CSSVars}>
                    Fundador
                  </span>
                  <span className="st-tag st-tag--sun" style={{ left: "-0.6rem", bottom: "1.4rem", "--tr": "-3deg" } as CSSVars}>
                    World Urban Forum · 2014
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════════ CIERRE ════════ */}
        <section className="ac-sec ac-sec--cobalt st-final">
          <div className="ac-wrap st-final__in">
            <div className="st-final__hl">
              <Headline size="xxl" lines={["¿Hablamos", { t: "de tu", s: true }, { t: "proyecto?", k: "hot" }]} />
              <Lasso kind="loop" className="st-final__lasso" />
            </div>
            <Reveal v="up" d={120}>
              <p className="ac-lead">Cuéntanos tu idea y te respondemos en <span style={{ whiteSpace: "nowrap" }}>24–48 horas</span>.</p>
            </Reveal>
            <Reveal v="scale" d={220}>
              <div className="ac-cta-row">
                <Magnetic>
                  <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                    <span>Escribir por WhatsApp</span>
                    <Arrow />
                  </a>
                </Magnetic>
                <Magnetic>
                  <Link href="/contacto" className="ac-btn ac-btn--lg ac-btn--cream">
                    <span>Ir a contacto</span>
                  </Link>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
