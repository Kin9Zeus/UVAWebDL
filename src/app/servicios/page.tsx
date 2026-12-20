"use client";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAnalytics } from "@/hooks/use-analytics";
import { getConsent } from "@/lib/analytics/consent";
import SiteShell from "@/components/site/shell";
import { Arrow } from "@/components/site/tile";
import { Headline, Magnetic, Reveal } from "@/components/academy/kit";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

const SERVICES = [
  { id: "consultoria", name: "Consultoría en proyectos", desc: "Acompañamiento técnico y estratégico para definir alcance, tiempos y costos.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg> },
  { id: "diseno-arquitectonico", name: "Diseño arquitectónico", desc: "Conceptualización y desarrollo integral desde idea hasta anteproyecto.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-1-1L12 13"/></svg> },
  { id: "diseno-urbano", name: "Diseño urbano", desc: "Soluciones de planificación y espacio público con enfoque sostenible.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg> },
  { id: "desarrollo-constructivo", name: "Desarrollo constructivo", desc: "Detalle técnico, materiales y coordinación para ejecución eficiente.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg> },
  { id: "diseno-interior", name: "Diseño interior", desc: "Espacios funcionales y estéticos adaptados a cada usuario.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="m12 12 8-4.5"/><path d="M12 12v9"/><path d="M12 12 4 7.5"/></svg> },
  { id: "marca-concepto", name: "Diseño de marca y concepto", desc: "Identidad visual y narrativa que conectan tu proyecto con su audiencia.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/></svg> },
  { id: "asesorias-1a1", name: "Asesorías 1 a 1", desc: "Sesiones personalizadas para resolver dudas y potenciar resultados.", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
];

/** Un color de cartel por servicio (fondo y texto). */
const COLORS: { bg: string; fg: string }[] = [
  { bg: "var(--cobalt)", fg: "#fff" },
  { bg: "var(--tomato-bg)", fg: "#fff" },
  { bg: "var(--green)", fg: "#fff" },
  { bg: "var(--pink)", fg: "var(--ink)" },
  { bg: "var(--cyan)", fg: "var(--ink)" },
  { bg: "var(--lime)", fg: "var(--ink)" },
  { bg: "var(--ink)", fg: "#fff" },
];

export default function ServiciosPage() {
  const { trackEvent } = useAnalytics();
  const [selected, setSelected] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: "",
    budget: 150000000,
    timeline: "3-6 meses",
    contactMethod: "email",
    website: "", // señuelo anti-bots
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) { setError("Selecciona un servicio."); return; }
    setSending(true); setError(null); setOk(false);
    try {
      // Un mismo eventID en el Pixel (navegador) y en CAPI (servidor) permite a Meta deduplicar el Lead.
      const eventID = crypto.randomUUID();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: selected,
          ...form,
          budget: Number(form.budget),
          eventID,
          marketingConsent: getConsent() === "granted",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "No se pudo enviar");
      // Solo datos no personales: nunca correo, teléfono ni nombre hacia el Pixel o el dataLayer.
      trackEvent("Lead", { content_name: selected, content_category: "Service Lead", eventID });
      setOk(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "No se pudo enviar";
      setError(message);
    } finally {
      setSending(false);
    }
  };

  return (
    <SiteShell cursor={false}>
      {/* ════════ Hero: cartel sobre el cuaderno de bocetos ════════ */}
      <section className="ac-sec st-hero st-hero--page">
        <div className="st-hero__bg">
          <Image src="/Humanizar/Srv.jpg" alt="Servicios UVA" fill priority sizes="100vw" />
        </div>
        <div className="st-hero__shade" aria-hidden="true" />
        <div className="ac-wrap">
          <div className="st-hero__copy">
            <p className="ac-pill">
              <span className="ac-dot" />
              Servicios profesionales
            </p>
            <Headline as="h1" size="xl" lines={["Servicios", { t: "UVA", k: "hot" }]} />
            <p className="ac-lead">Diseño arquitectónico, urbano e interior. Consultoría y construcción con excelencia.</p>
            <div className="ac-cta-row">
              <Magnetic>
                <a href="#contacto" className="ac-btn ac-btn--lg">
                  <span>Solicitar propuesta</span>
                  <Arrow />
                </a>
              </Magnetic>
              <Magnetic>
                <Link href="/proyectos" className="ac-btn ac-btn--lg ac-btn--cream">
                  <span>Ver proyectos</span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ Elegir servicio + formulario ════════ */}
      <section className="ac-sec ac-sec--cream">
        <div className="ac-wrap">
          <Reveal v="up">
            <p className="ac-lead">Selecciona un servicio y cuéntanos tu idea. Te contactaremos para una propuesta a medida.</p>
          </Reveal>

          <div className="st-svc">
            <div className="st-svc__pick">
              <div className="st-step">
                <span className="st-step__n" aria-hidden="true">1</span>
                <h2 className="st-step__t">Elige el servicio que necesitas</h2>
              </div>
              <div className="st-svc__grid" role="group" aria-label="Servicios disponibles">
                {SERVICES.map((s, i) => (
                  <Reveal key={s.id} v="up" d={(i % 2) * 90}>
                    <button
                      type="button"
                      onClick={() => setSelected(s.id)}
                      aria-pressed={selected === s.id}
                      className="st-svc__b"
                      style={{ "--tb": COLORS[i % COLORS.length].bg, "--tf": COLORS[i % COLORS.length].fg } as CSSVars}
                    >
                      <span className="st-svc__ic">{s.icon}</span>
                      <span className="st-svc__n">{s.name}</span>
                      <span className="st-svc__d">{s.desc}</span>
                      <span className="st-svc__ok" aria-hidden="true">✓</span>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Formulario */}
            <div id="contacto" className="st-form">
              <div className="st-step">
                <span className="st-step__n st-step__n--2" aria-hidden="true">2</span>
                <h2 className="st-step__t">Cuéntanos sobre tu proyecto</h2>
              </div>
              <form onSubmit={onSubmit} className="st-form__grid">
                {/* Señuelo anti-bots: oculto para personas y lectores de pantalla */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
                <div className="st-form__row">
                  <label className="st-field">
                    <span>Nombre completo</span>
                    <input name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className="st-field">
                    <span>Correo</span>
                    <input name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </label>
                </div>
                <div className="st-form__row">
                  <label className="st-field">
                    <span>Teléfono</span>
                    <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </label>
                  <label className="st-field">
                    <span>Ciudad</span>
                    <input name="city" autoComplete="address-level2" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </label>
                </div>
                <label className="st-field">
                  <span>Mensaje</span>
                  <textarea name="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </label>
                <div className="st-form__row st-form__row--3">
                  <label className="st-field">
                    <span>Presupuesto (COP)</span>
                    <input
                      type="range"
                      min={50000000}
                      max={500000000}
                      step={5000000}
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })}
                      className="st-range"
                    />
                    <small>≈ {new Intl.NumberFormat("es-CO").format(Number(form.budget))}</small>
                  </label>
                  <label className="st-field">
                    <span>Plazo</span>
                    <select value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })}>
                      {["1-3 meses", "3-6 meses", "6-12 meses", "+12 meses"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="st-field">
                    <span>Contacto preferido</span>
                    <select value={form.contactMethod} onChange={(e) => setForm({ ...form, contactMethod: e.target.value })}>
                      {["email", "teléfono", "WhatsApp"].map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </label>
                </div>
                {selected && (
                  <p className="st-form__sel">
                    <span className="ac-dot" aria-hidden="true" />
                    Servicio: {SERVICES.find((s) => s.id === selected)?.name}
                  </p>
                )}
                {error && <p className="st-form__err" role="alert">{error}</p>}
                {ok && <p className="st-form__ok" role="status">Gracias por tu interés. Te contactaremos pronto.</p>}
                <div>
                  <button type="submit" disabled={sending} className="ac-btn ac-btn--lg ac-btn--ink">
                    <span>{sending ? "Enviando…" : "Enviar solicitud"}</span>
                    {!sending && <Arrow />}
                  </button>
                </div>
                <p className="ac-note st-form__law">Protegemos tus datos conforme a la Ley 1581 de 2012 (Colombia). Al enviar la solicitud, tus datos de contacto se comparten cifrados con Meta para medir el rendimiento de nuestras campañas. Consulta nuestra <a href="/privacidad">política de privacidad</a>.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ ¿Por qué UVA? / Cómo trabajamos ════════ */}
      <section className="ac-sec ac-sec--ink2">
        <div className="ac-wrap">
          <div className="ac-cards ac-cards--2" style={{ marginTop: 0 }}>
            <Reveal v="up">
              <article className="ac-card">
                <h3>¿Por qué UVA?</h3>
                <p>Diseño elegante, funcional y sostenible. Acompañamiento experto y procesos transparentes.</p>
              </article>
            </Reveal>
            <Reveal v="up" d={110}>
              <article className="ac-card">
                <h3>Cómo trabajamos</h3>
                <p>Brief inicial, propuesta, iteraciones y entrega. Te mantenemos informado en cada paso.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
