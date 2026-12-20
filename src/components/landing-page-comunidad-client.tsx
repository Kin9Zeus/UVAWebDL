"use client";

import { useState } from "react";
import Image from "next/image";
import { useLandingTracking } from "@/hooks/use-landing-tracking";
import { courses } from "@/lib/data/courses";
import { AcademyShell, AutoVideo, Headline, Magnetic, Reveal } from "@/components/academy/kit";
import { Mark } from "@/components/academy/marks";
import { ArrowRight, Band, BuyButton, Cards, FinalCta, Hero, PhonePlayer, Section, SiteFoot, StickyCta, Swatches, Ticket, TopBar, themeVars } from "@/components/academy/landing-kit";

function BeforeAfter({ before, after, title, tilt }: { before: string; after: string; title: string; tilt: number }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <button
      type="button"
      className="ac-ba"
      style={{ "--r": `${tilt}deg` } as React.CSSProperties}
      aria-pressed={revealed}
      aria-label={`${title}: ver el resultado con IA`}
      onClick={() => setRevealed((v) => !v)}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
    >
      <Image src={before} alt={`${title} Antes`} fill sizes="(max-width: 768px) 100vw, 33vw" />
      <span className="ac-ba__after">
        <Image src={after} alt={`${title} Después`} fill sizes="(max-width: 768px) 100vw, 33vw" />
      </span>
      <span className="ac-ba__tag">Modelo 3D original</span>
      <span className="ac-ba__tag ac-ba__tag--after" aria-hidden="true">
        Resultado IA
      </span>
      <span className="ac-ba__hint" aria-hidden="true">
        Toca para ver la magia ✨
      </span>
    </button>
  );
}

const BENEFITS = [
  { title: "Asesoría 24/7", desc: "Mi equipo y yo te ayudamos a resolver dudas de tus proyectos en tiempo real.", icon: "👷‍♂️" },
  { title: "Ofertas Laborales", desc: "Publicamos vacantes y oportunidades de trabajo todos los lunes y jueves.", icon: "💼" },
  { title: "Documentos y Plantillas", desc: "Acceso a contratos, presupuestos y formatos listos para usar.", icon: "📑" },
  { title: "Charlas Semanales", desc: "Sesiones en vivo con expertos sobre temas clave de la profesión.", icon: "🎤" },
  { title: "Diplomados Incluidos", desc: "Acceso a contenido educativo premium sin costo adicional.", icon: "🎓" },
  { title: "Biblioteca Digital", desc: "Más de 500 libros y 200 archivos útiles para tu crecimiento.", icon: "📚" },
];

export default function LandingPageComunidadClient() {
  const course = courses.find((c) => c.id === "comunidad-discord")!;
  const { onCheckout, onVideoPlay } = useLandingTracking(course);
  const link = course.whatsappLink ?? "https://wa.link/ytb29o";

  return (
    <AcademyShell style={themeVars({ accent: "#5865F2", dark: "#4752C4", light: "#9FA6FF" })}>
      <TopBar ticker="Únete a nuestro grupo privado en Discord · Precio especial de lanzamiento" ctaLabel="Unirme" ctaHref={link} onCta={onCheckout} />
      <div className="ac-page">
        <Hero
          badge="Comunidad exclusiva de arquitectura"
          lines={["Únete a nuestro", { t: "grupo privado", k: "hot" }, "en Discord"]}
          lead="Crece con tu empresa y llega a otro nivel. Asesoría, recursos y networking en tiempo real."
          cta={
            <Magnetic>
              <a href={link} onClick={onCheckout} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                <span>Unirme ahora</span>
                <ArrowRight />
              </a>
            </Magnetic>
          }
          trust={["Acceso inmediato", "Sin cláusula de permanencia"]}
          image={course.cover}
          imageAlt={course.title}
          stickers={[
            { value: "24/7", label: "Asesoría constante" },
            { value: "+500", label: "Recursos exclusivos" },
          ]}
          spinText="COMUNIDAD UVA • DISCORD • ARQUITECTOS • "
          spinMid="✱"
        />
        <Band word="Comunidad UVA" />

        <Section tone="paper">
          <div className="ac-split">
            <div className="ac-stack">
              <Reveal v="left">
                <span className="ac-eyebrow">Comunidad activa</span>
              </Reveal>
              <Reveal v="up" d={80}>
                <h2 className="ac-h2">
                  No estás solo, estás <Mark>Conectado</Mark>
                </h2>
              </Reveal>
              <Reveal v="up" d={160}>
                <p className="ac-body">
                  Accede a una red de profesionales donde resolvemos dudas en tiempo real, compartimos oportunidades y crecemos juntos.
                </p>
              </Reveal>
              <Swatches
                stats={[
                  { value: "24/7", label: "Asesoría constante" },
                  { value: "+500", label: "Recursos exclusivos" },
                ]}
              />
            </div>
            <Reveal v="scale" d={120}>
              <PhonePlayer
                video={{ poster: "/Humanizar/UVADiscordImg.jpeg", src: "/Humanizar/UVADiscordVideo.mov" }}
                alt={course.title}
                onPlay={onVideoPlay}
                spinText="MIRA EL AVANCE • MIRA EL AVANCE • "
                spinMid="▶"
              />
            </Reveal>
          </div>
        </Section>

        <Section aurora>
          <Headline lines={["Todo lo que incluye", { t: "tu membresía", k: "hot" }]} size="lg" />
          <Cards items={BENEFITS} cols="n" />
        </Section>

        <Section tone="ink2">
          <Reveal v="left">
            <span className="ac-eyebrow">Innovación tecnológica</span>
          </Reveal>
          <div style={{ marginTop: "1.2rem" }}>
            <Headline lines={["Renderizado con", { t: "IA exclusivo", k: "hot" }]} size="lg" />
          </div>
          <Reveal v="up" d={100}>
            <p className="ac-body" style={{ marginTop: "1.4rem" }}>
              Desarrollada por el equipo de diseño de <strong>UVA Arquitectura</strong> junto a nuestro Ingeniero de Software e IA, <strong>Aleck Martinez</strong>. Hemos entrenado un algoritmo capaz de interpretar tus modelos 3D básicos y transformarlos en renders hiperrealistas en segundos. Solo envía una imagen de tu modelo a nuestro bot en Discord y recibe el resultado final.
            </p>
          </Reveal>

          <div className="ac-cards ac-cards--2">
            <Reveal v="left">
              <div>
                <div className="ac-vid">
                  <AutoVideo
                    label="Demostración: generación inteligente de un render"
                    onPlay={onVideoPlay}
                    sources={[
                      { src: "/Humanizar/casa_explotando_render.mov", type: "video/quicktime" },
                      { src: "/Humanizar/casa_explotando_render.mov", type: "video/mp4" },
                    ]}
                  />
                </div>
                <h3 className="ac-h3" style={{ marginTop: "1rem" }}>Generación inteligente</h3>
                <p className="ac-body" style={{ fontSize: "0.95rem", marginTop: "0.4rem" }}>
                  El algoritmo analiza la geometría, materiales e iluminación de tu modelo 3D paso a paso para construir un render físicamente exacto.
                </p>
              </div>
            </Reveal>
            <Reveal v="right">
              <div>
                <div className="ac-vid">
                  <AutoVideo
                    label="Demostración: animación dinámica de un interior"
                    onPlay={onVideoPlay}
                    sources={[
                      { src: "/Humanizar/bouncy_scale_animation_living_room.mov", type: "video/quicktime" },
                      { src: "/Humanizar/bouncy_scale_animation_living_room.mov", type: "video/mp4" },
                    ]}
                  />
                </div>
                <h3 className="ac-h3" style={{ marginTop: "1rem" }}>Animación dinámica</h3>
                <p className="ac-body" style={{ fontSize: "0.95rem", marginTop: "0.4rem" }}>
                  No solo imágenes estáticas. La IA es capaz de procesar y generar secuencias dinámicas para dar vida a tus espacios interiores y exteriores.
                </p>
              </div>
            </Reveal>
          </div>

          <div style={{ marginTop: "clamp(3rem,6vw,5rem)" }}>
            <Headline lines={["Transformación inmediata"]} size="md" />
            <Reveal v="up" d={80}>
              <p className="ac-body" style={{ marginTop: "0.8rem" }}>
                Pasa el cursor (o toca en móvil) sobre las imágenes para ver la magia de la IA en acción.
              </p>
            </Reveal>
            <div className="ac-cards ac-cards--3" style={{ marginTop: "2rem" }}>
              <Reveal v="up">
                <BeforeAfter before="/Humanizar/Casa_exterior_antes.png" after="/Humanizar/Casa_exterior_despues.png" title="Exterior Residencial" tilt={-1.4} />
              </Reveal>
              <Reveal v="up" d={110}>
                <BeforeAfter before="/Humanizar/Living_room_antes.png" after="/Humanizar/Living_room_despues.png" title="Sala de Estar" tilt={1.1} />
              </Reveal>
              <Reveal v="up" d={220}>
                <BeforeAfter before="/Humanizar/BBQ_antes.png" after="/Humanizar/BBQ_despues.png" title="Zona BBQ" tilt={-0.8} />
              </Reveal>
            </div>
          </div>
        </Section>

        <Section id="pricing" aurora>
          <div className="ac-price">
            <div className="ac-stack" style={{ gap: "1.6rem" }}>
              <Headline lines={["Únete a la", { t: "comunidad", k: "hot" }]} size="lg" />
              <Reveal v="up" d={100}>
                <p className="ac-lead">Empieza hoy mismo a transformar tu carrera profesional.</p>
              </Reveal>
              <Reveal v="up" d={180}>
                <p className="ac-pill" style={{ transform: "rotate(1.2deg)" }}>
                  <span className="ac-dot" />
                  Únete a cientos de arquitectos conectados
                </p>
              </Reveal>
            </div>
            <Ticket
              stamp="Oferta limitada"
              anchorLabel="Precio Regular: $20 USD/mes"
              price="$7"
              priceSuffix="USD/mes"
              saveLabel="Sin cláusula de permanencia"
              guarantee={false}
              action={
                <BuyButton href={link} onClick={onCheckout} block size="lg">
                  Unirme ahora
                </BuyButton>
              }
            />
          </div>
        </Section>

        <FinalCta lines={["Tu red de arquitectos", "te espera"]} text="Suscripción mensual de $7 USD, sin cláusula de permanencia.">
          <BuyButton href={link} onClick={onCheckout} size="lg" tone="ink">
            Unirme ahora
          </BuyButton>
        </FinalCta>
      </div>
      <SiteFoot whatsapp={link} />
      <StickyCta small="Suscripción mensual" price="$7 USD">
        <a href={link} onClick={onCheckout} target="_blank" rel="noopener noreferrer" className="ac-btn">
          Unirme
        </a>
      </StickyCta>
    </AcademyShell>
  );
}
