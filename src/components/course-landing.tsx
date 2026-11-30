"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import type { Course } from "@/lib/data/courses";
import type { LandingData } from "@/lib/data/landing-types";
import { useAnalytics } from "@/hooks/use-analytics";

interface Props {
  course: Course;
  data: LandingData;
}

const STANDARD_BANNER = "🔥 ÚLTIMOS CUPOS DISPONIBLES PARA ESTA EDICIÓN - CIERRE DE INSCRIPCIONES PRONTO";
const STANDARD_H1_CLASS = "text-5xl md:text-7xl lg:text-8xl";

function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(", ");
}

/**
 * Landing de curso única: la estructura vive aquí y lo que cambia entre cursos
 * (colores, textos, video, FAQ…) viene de src/lib/data/landings.tsx.
 */
export default function CourseLanding({ course, data }: Props) {
  const [showSticky, setShowSticky] = useState(false);
  const { trackEvent } = useAnalytics();
  const viewedFor = useRef<string | null>(null);

  const { theme } = data;
  const link = course.whatsappLink;
  const flatBanner = data.bannerStyle === "flat";
  // Texto sobre el color de acento: blanco, o negro si el acento es muy claro (p. ej. amarillo).
  const onBlack = theme.onAccent === "black";
  const onAccent = onBlack ? "text-black" : "text-white";
  const selectionOn = onBlack ? "selection:text-black" : "selection:text-white";
  const openOn = onBlack ? "group-open:text-black" : "group-open:text-white";

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ViewContent una sola vez por curso (trackEvent cambia en cada render y StrictMode duplica efectos).
  useEffect(() => {
    if (viewedFor.current === course.id) return;
    viewedFor.current = course.id;
    trackEvent("ViewContent", {
      content_name: course.title,
      content_ids: [course.id],
      content_type: "product",
      value: course.price,
      currency: "USD",
    });
  }, [course.id, course.price, course.title, trackEvent]);

  const handleInitiateCheckout = () => {
    trackEvent("InitiateCheckout", {
      content_name: course.title,
      content_ids: [course.id],
      content_type: "product",
      value: course.price,
      currency: "USD",
    });
  };

  const handleVideoPlay = () => {
    trackEvent("VideoPlay", { content_name: course.title, content_ids: [course.id] });
  };

  const vars = {
    "--accent": theme.accent,
    "--accent-rgb": hexToRgb(theme.accent),
    "--accent-dark": theme.dark,
    "--accent-light": theme.light,
    "--accent-soft": theme.lightAccents ? theme.light : theme.accent,
    "--banner-dark": theme.bannerDark ?? theme.dark,
    "--title-via": theme.titleVia ?? theme.light,
    "--accent-badge": theme.badgeText ?? theme.light,
  } as CSSProperties;

  return (
    <div
      className={`min-h-screen bg-[#111] text-white font-sans selection:bg-[var(--accent)] ${selectionOn} overflow-x-hidden`}
      style={vars}
    >
      {/* Background Texture */}
      <div className="fixed inset-0 opacity-5 pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      {/* Top Urgent Banner */}
      {flatBanner ? (
        <div className={`bg-[var(--accent)] ${onAccent} text-xs md:text-sm font-bold text-center py-2 sticky top-0 z-50 shadow-lg`}>
          {data.bannerText ?? STANDARD_BANNER}
        </div>
      ) : (
        <div className="relative bg-gradient-to-r from-[var(--banner-dark)] via-[var(--accent)] to-[var(--banner-dark)] text-white text-xs md:text-sm font-bold text-center py-2 sticky top-0 z-50 shadow-lg overflow-hidden">
          <div className="absolute inset-0 animate-shimmer bg-[length:200%_100%] z-0"></div>
          <span className="relative z-10">{data.bannerText ?? STANDARD_BANNER}</span>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-4 text-center overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--accent)]/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 ${theme.glow2Class} rounded-full blur-[100px] -z-10`}></div>

        <div className="max-w-5xl mx-auto space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#222] border border-[var(--accent)]/30 rounded-full px-4 py-1 text-[var(--accent-badge)] text-sm font-medium animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
            {data.badge ?? "Certificación Profesional UVA"}
          </div>

          <h1 className={`${data.h1Class ?? STANDARD_H1_CLASS} font-black tracking-tighter leading-none animate-fade-in`} style={{ animationDelay: '0.1s' }}>
            {data.h1}
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {data.hero}
          </p>

          <div className="pt-8 flex flex-col md:flex-row justify-center items-center gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <a href="#pricing" className={`group relative bg-[var(--accent)] ${onAccent} text-xl font-black px-10 py-5 rounded-full hover:bg-[var(--accent-dark)] transition-all hover:scale-105 ${theme.ctaShadowClass ?? "shadow-[0_0_40px_rgba(var(--accent-rgb),0.5)]"} overflow-hidden`}>
              <span className="relative z-10 flex items-center gap-2">
                {data.heroCta ?? "SÍ, QUIERO ACCEDER AHORA"}
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
              <div className="absolute inset-0 bg-white/30 animate-shimmer"></div>
            </a>
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <span className="text-[var(--accent)]">✓</span> Pago 100% Seguro
              <span className="text-[var(--accent)] ml-2">✓</span> Acceso Inmediato
            </p>
          </div>
        </div>
      </section>

      {/* Video Section - High Impact */}
      <section className="py-12 px-4 bg-[#161616] relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-8">
            <div className="space-y-4">
              <h3 className="text-[var(--accent-badge)] font-bold tracking-widest uppercase text-sm">{data.proof.eyebrow}</h3>
              <h2 className="text-4xl font-bold leading-tight">{data.proof.heading}</h2>
              {data.proof.body ?? (
                <p className="text-gray-400 text-lg">
                  {data.proof.text}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {data.proof.stats.map((stat, i) => (
                <div key={i} className="bg-[#222] p-4 rounded-lg border-l-4 border-[var(--accent)]">
                  <div className={`${stat.valueClass ?? "text-3xl"} font-bold text-white mb-1`}>{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className={`relative w-full max-w-[300px] rounded-2xl overflow-hidden border-4 border-[#333] ${theme.videoShadowClass ?? "shadow-[0_20px_50px_rgba(var(--accent-rgb),0.3)]"} bg-black animate-float`}>
              <div className="absolute top-0 inset-x-0 h-6 bg-[#222] z-10 flex justify-center items-center">
                <div className="w-16 h-1 bg-[#444] rounded-full"></div>
              </div>
              {data.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.image.src}
                  alt={data.image.alt}
                  className="w-full h-auto aspect-[9/16] object-cover"
                />
              ) : (
                data.video && (
                  <video
                    controls
                    className="w-full h-auto aspect-[9/16] object-cover"
                    poster={data.video.poster}
                    onPlay={handleVideoPlay}
                  >
                    <source src={data.video.src} type="video/quicktime" />
                    <source src={data.video.src} type="video/mp4" />
                  </video>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Cards */}
      <section className="py-24 bg-[#111]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-16">
            {data.pain.heading}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.pain.cards.map((card, i) => (
              <div key={i} className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#333] hover:border-[var(--accent)] transition-colors group">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{card.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data.testimonials && (
        <>
          {/* Testimonials / Social Proof Section */}
          <section className="pt-20 pb-8 bg-[#161616] overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 mb-12 text-center">
              <span className="text-[var(--accent-light)] font-bold tracking-wider uppercase">{data.testimonials.eyebrow}</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-2">
                {data.testimonials.heading}
              </h2>
              <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                {data.testimonials.text}
              </p>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden">
              {/* Gradients to fade edges */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#161616] to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#161616] to-transparent z-10 pointer-events-none"></div>

              <div className="flex w-max uva-marquee-scroll">
                {/* Double the items for seamless loop */}
                {[...data.testimonials.images, ...data.testimonials.images].map((src, i) => (
                  <div key={i} className="mx-4 w-[280px] md:w-[320px] flex-shrink-0 transition-transform hover:scale-105">
                    <div className="bg-[#222] p-2 rounded-xl border border-[#333] shadow-lg">
                      {/* Chat Header Simulation */}
                      <div className="flex items-center gap-3 mb-2 px-2 pt-1 opacity-70">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-500 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                          WS
                        </div>
                        <div className="text-xs text-gray-400">
                          Mensaje recibido
                        </div>
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`Testimonio estudiante ${i}`}
                        className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Syllabus - Accordion Style */}
      <section className="pt-8 pb-24 bg-[#161616]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[var(--accent-soft)] font-bold tracking-wider">{data.syllabus.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">{data.syllabus.title}</h2>
          </div>

          <div className="space-y-4">
            {course.syllabus?.map((session, idx) => (
              <details key={idx} className="group bg-[#222] rounded-xl overflow-hidden border border-[#333] open:border-[var(--accent)]/50 transition-all">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none select-none hover:bg-[#2a2a2a] transition-colors">
                  <div className="flex items-center gap-4">
                    <span className={`flex items-center justify-center w-10 h-10 rounded-full bg-[#333] text-[var(--accent-soft)] font-bold group-open:bg-[var(--accent)] ${openOn} transition-colors`}>
                      {idx + 1}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-white">{session.title}</h3>
                  </div>
                  <span className="transform group-open:rotate-180 transition-transform text-[var(--accent-soft)]">▼</span>
                </summary>
                <div className="px-6 pb-6 pt-0 ml-14">
                  <ul className="space-y-3 text-gray-400 border-l-2 border-[#333] pl-6">
                    {session.items?.map((item, i) => (
                      <li key={i} className="text-sm md:text-base">• {item}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
          {data.syllabus.after}
        </div>
      </section>

      {data.afterSyllabus}

      {/* Pricing / Offer Section */}
      <section id="pricing" className="py-24 px-4 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#222] to-[#111]"></div>

        <div className="max-w-5xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              {data.pricing.heading}
            </h2>
            <p className="text-xl text-gray-300">
              {data.pricing.text}
            </p>

            <div className="space-y-4">
              <h3 className="font-bold text-white uppercase tracking-wider">{data.pricing.includesTitle ?? "¿Qué incluye?"}</h3>
              <ul className="space-y-3">
                {data.pricing.includes.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 rounded-full bg-[var(--accent)]/20 flex items-center justify-center text-[var(--accent-soft)] text-xs">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] border border-[var(--accent)]/30 rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <div className={`absolute top-0 right-0 bg-[var(--accent)] ${onAccent} text-xs font-bold px-4 py-2 rounded-bl-xl rounded-tr-xl`}>
              OFERTA ESPECIAL
            </div>

            <div className="text-center space-y-2 mb-8">
              <p className="text-gray-500 text-lg line-through">{`Precio Normal: $${data.pricing.anchor} USD`}</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-6xl md:text-7xl font-black text-white tracking-tighter">${course.price}</span>
                <span className="text-xl font-bold text-[var(--accent)]">USD</span>
              </div>
              <p className={`${theme.savingsClass ?? "text-green-500 bg-green-500/10"} font-medium inline-block px-3 py-1 rounded-full text-sm`}>
                Ahorras ${data.pricing.anchor - course.price} USD hoy
              </p>
            </div>

            <div className="space-y-4">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleInitiateCheckout}
                  className={`block mt-4 w-full rounded-full bg-[var(--accent)] px-5 py-3 ${onAccent} font-bold text-center hover:bg-[var(--accent-dark)] transition-colors`}
                >
                  {data.pricing.buttonLabel}
                </a>
              ) : (
                <a
                  href="/contacto"
                  className={`block mt-4 w-full rounded-full bg-[var(--accent)] px-5 py-3 ${onAccent} text-center font-bold hover:opacity-90 transition-opacity`}
                >
                  Más Información
                </a>
              )}
              {data.pricing.note ?? (
                <p className="text-xs text-center text-gray-500">
                  *Acceso inmediato enviado a tu correo electrónico.
                </p>
              )}
            </div>

            {/* Guarantee Badge */}
            <div className="mt-8 pt-8 border-t border-[#333] flex items-center justify-center gap-4 opacity-70">
              <div className="w-12 h-12 rounded-full border border-gray-500 flex items-center justify-center text-2xl">🛡️</div>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-bold uppercase">Garantía de Calidad</p>
                <p className="text-[10px] text-gray-500">Contenido profesional verificado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {data.faq && (
        <>
          {/* FAQ Section */}
          <section className="py-20 bg-[#111]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>
              <div className="space-y-4">
                {data.faq?.map((faq, i) => (
                  <details key={i} className="group border-b border-[#333] pb-4">
                    <summary className="flex justify-between items-center cursor-pointer list-none text-lg font-medium hover:text-[var(--accent-soft)] transition-colors">
                      {faq.q}
                      <span className="text-[var(--accent)] text-xl group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-4 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Sticky Bottom CTA (Mobile/Tablet) */}
      <div className={`fixed bottom-0 left-0 right-0 bg-[#222] border-t border-[var(--accent)]/30 p-4 z-50 transform transition-transform duration-300 md:hidden ${showSticky ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400">Oferta por tiempo limitado</p>
            <p className="text-lg font-bold text-white">${course.price} USD</p>
          </div>
          {data.stickyTo === "pricing" ? (
            <a href="#pricing" className={`bg-[var(--accent)] ${onAccent} font-bold px-6 py-3 rounded-full text-sm hover:bg-[var(--accent-dark)]`}>
              {data.stickyLabel ?? "Inscribirme"}
            </a>
          ) : (
            <a
              href={link || "#pricing"}
              target={link ? "_blank" : "_self"}
              rel={link ? "noopener noreferrer" : ""}
              onClick={link ? handleInitiateCheckout : undefined}
              className={`bg-[var(--accent)] ${onAccent} font-bold px-6 py-3 rounded-full text-sm hover:bg-[var(--accent-dark)]`}
            >
              {data.stickyLabel ?? "Inscribirme"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
