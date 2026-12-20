import Image from "next/image";
import SiteShell from "@/components/site/shell";
import { Arrow } from "@/components/site/tile";
import Lasso from "@/components/site/lasso";
import { Headline, Magnetic, Reveal } from "@/components/academy/kit";

const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/";
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/";

const WA_ICON = (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10 2a8 8 0 00-6.9 12.3L2 18l3.8-1A8 8 0 1010 2z" />
  </svg>
);
const IG_ICON = (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M6 2h8a4 4 0 014 4v8a4 4 0 01-4 4H6a4 4 0 01-4-4V6a4 4 0 014-4zm0 2a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2H6zm9 1a1 1 0 110 2 1 1 0 010-2zM10 7a3 3 0 110 6 3 3 0 010-6z" />
  </svg>
);

export default function ContactoPage() {
  return (
    <SiteShell>
      {/* ════════ Hero ════════ */}
      <section className="ac-sec st-hero st-hero--page">
        <div className="st-hero__bg">
          <Image src="/Humanizar/Contacto1.jpg" alt="Contacto UVA" fill priority sizes="100vw" />
        </div>
        <div className="st-hero__shade" aria-hidden="true" />
        <div className="ac-wrap">
          <div className="st-hero__copy">
            <p className="ac-pill">
              <span className="ac-dot" />
              Contacto
            </p>
            <Headline as="h1" size="xl" lines={["Hablemos", { t: "de tu", s: true }, { t: "proyecto", k: "hot" }]} />
            <p className="ac-lead">Hablemos de tu proyecto — respuesta en <span style={{ whiteSpace: "nowrap" }}>24–48 horas</span>.</p>
            <div className="ac-cta-row">
              <Magnetic>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                  {WA_ICON}
                  <span>Escribir por WhatsApp</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ Instagram + ubicación ════════ */}
      <section className="ac-sec ac-sec--cream">
        <div className="ac-wrap">
          <div className="st-contact">
            <div className="st-head">
              <Headline size="lg" lines={["También por", { t: "Instagram", k: "red" }]} />
              <Reveal v="up" d={100}>
                <p className="ac-lead">También puedes contactarnos por Instagram.</p>
              </Reveal>
              <Reveal v="up" d={180}>
                <Magnetic>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg ac-btn--ink">
                    {IG_ICON}
                    <span>Instagram</span>
                  </a>
                </Magnetic>
              </Reveal>
            </div>

            <Reveal v="up" d={100} className="st-place">
              <div className="st-place__card">
                <h2 className="st-place__h">
                  <span className="st-tag st-tag--static">Ubicación</span>
                </h2>
                <p className="st-place__addr">Calle 14 #23-71, Oficina 501, Edificio Alturia, Pereira, Risaralda, Colombia</p>
                <div className="st-map">
                  <iframe
                    title="Oficinas UVA — Edificio Alturia"
                    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d496.9780638564267!2d-75.69202625813875!3d4.80016390355737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sCalle%2014%20%2323-71%2C%20oficina%20501%2C%20edificio%20Alturia%2C%20Pereira%2C%20Risaralda%2C%20Colombia!5e0!3m2!1ses-419!2sco!4v1761172317167!5m2!1ses-419!2sco"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="st-place__btns">
                  <a href="https://maps.google.com/?q=Calle%2014%20%2323-71%2C%20Oficina%20501%2C%20Edificio%20Alturia%2C%20Pereira" target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--ink">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>Ver en Google Maps</span>
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--ghost">
                    {WA_ICON}
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════ Cierre ════════ */}
      <section className="ac-sec ac-sec--tomato st-final">
        <div className="ac-wrap st-final__in">
          <div className="st-final__hl">
            <Headline size="xl" lines={["¿Prefieres", { t: "mensaje", k: "hot" }, "directo?"]} />
            <Lasso kind="loop" className="st-final__lasso st-final__lasso--b" />
          </div>
          <Reveal v="up" d={120}>
            <p className="ac-lead">Contáctanos ahora mismo.</p>
          </Reveal>
          <Reveal v="scale" d={220}>
            <div className="ac-cta-row">
              <Magnetic>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg">
                  {WA_ICON}
                  <span>Escribir por WhatsApp</span>
                  <Arrow />
                </a>
              </Magnetic>
              <Magnetic>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ac-btn ac-btn--lg ac-btn--cream">
                  {IG_ICON}
                  <span>Ir a Instagram</span>
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
