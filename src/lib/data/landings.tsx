import type { LandingData } from "./landing-types";

/**
 * Contenido de cada landing de curso, indexado por `course.id` (ver courses.ts).
 * Lo que es común a todas vive en src/components/course-landing.tsx.
 */
export const landings: Record<string, LandingData> = {
  "revit-arquitectura": {
    theme: {
      accent: "#2c77eb",
      dark: "#1a4a99",
      light: "#8ab2f2",
      glow2Class: "bg-blue-900/20",
    },
    h1: (
      <>
        CURSO: <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          REVIT ARQUITECTURA
        </span>
      </>
    ),
    hero: "Aprende a dibujar, modelar y cuantificar tus proyectos de 0 a 100, optimizando tus tiempos de trabajo y tecnificando proyectos en alta calidad.",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          Más de <span className="text-white border-b-4 border-[var(--accent)]">10k personas</span> han comprado nuestros cursos
        </>
      ),
      text: "Aprende con una metodología probada. No solo te enseñamos el software, te enseñamos a aplicarlo en flujos de trabajo reales.",
      stats: [
        { value: "En Vivo", label: "Modalidad Online" },
        { value: "100%", label: "Práctico y Profesional" },
      ],
    },
    video: { poster: "/Humanizar/Revit_Arquitectura.jpeg", src: "/Humanizar/Revit_Arquitectura_Video.MOV" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Dominio de Revit", desc: "Aprenderás a modelar, documentar y presentar proyectos arquitectónicos completos.", icon: "🏗️" },
        { title: "Optimización", desc: "Reducirás tiempos de trabajo mediante flujos eficientes y uso de familias paramétricas.", icon: "⚡" },
        { title: "Documentación", desc: "Generarás planos técnicos, detalles constructivos y tablas de cantidades automáticas.", icon: "📑" },
      ],
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Temario Detallado" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso a las sesiones en vivo",
        "Biblioteca de familias y escenas",
        "Acceso a la comunidad privada UVA",
        "Soporte directo para dudas",
        "Certificado de finalización",
      ],
      anchor: 250,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el curso comienza desde los fundamentos básicos de Revit." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por si no puedes asistir en vivo." },
    ],
  },
};
