import type { LandingData } from "./landing-types";
import { Hot, Mark } from "@/components/academy/marks";

/**
 * Contenido de cada landing de curso, indexado por `course.id` (ver courses.ts).
 * Lo que es común a todas vive en src/components/course-landing.tsx.
 */
/** Capturas reales de WhatsApp usadas como testimonios (comunes a las landings con carrusel). */
const WHATSAPP_TESTIMONIALS = [
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.54 (1).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.54.jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (1).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (2).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (3).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (4).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (5).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55 (6).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.55.jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.56 (1).jpeg",
  "/Humanizar/WhatsApp Image 2026-01-27 at 22.46.56.jpeg",
];

export const landings: Record<string, LandingData> = {
  "revit-arquitectura": {
    theme: {
      accent: "#2c77eb",
      dark: "#1a4a99",
      light: "#8ab2f2",
    },
    headline: ["Diplomado en", { t: "Revit Arquitectura", k: "hot" }],
    hero: "Aprende a dibujar, modelar y cuantificar tus proyectos de 0 a 100, optimizando tus tiempos de trabajo y tecnificando proyectos en alta calidad.",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          Más de <Mark>10k personas</Mark> han comprado nuestros programas
        </>
      ),
      text: "Aprende con una metodología probada. No solo te enseñamos el software, te enseñamos a aplicarlo en flujos de trabajo reales.",
      stats: [
        { value: "En Vivo", label: "Modalidad Online" },
        { value: "100%", label: "Práctico y Profesional" },
      ],
    },
    video: { poster: "/Humanizar/Revit_Arquitectura.jpeg", src: "/Humanizar/Revit_Arquitectura_Video.mp4" },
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
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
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
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado comienza desde los fundamentos básicos de Revit." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por si no puedes asistir en vivo." },
    ],
  },
  "curso-sketchup": {
    theme: {
      accent: "#e32d30",
      dark: "#c22023",
      light: "#ff8a8a",
    },
    headline: ["Diplomado en", { t: "SketchUp", k: "hot" }],
    hero: (
      <>
        ¿Tienes problemas para modelar tus proyectos en 3D y pierdes clientes por ello? <br />
        Aprende a modelar tus proyectos en 3D de una manera rápida y sencilla desde cero.
      </>
    ),
    proof: {
      eyebrow: "El Diplomado Ideal",
      heading: (
        <>
          De 0 a 100 en <Mark>Modelado 3D</Mark>
        </>
      ),
      text: "Aprende a modelar tus proyectos en 3D de una manera rápida y sencilla. Ideal para principiantes que buscan resultados profesionales.",
      stats: [
        { value: "16 Horas", label: "8 sesiones en vivo", valueClass: "text-xl" },
        { value: "500+ Bloques", label: "Biblioteca incluida", valueClass: "text-xl" },
        { value: "Certificado", label: "De participación", valueClass: "text-xl" },
        { value: "Grabado", label: "Por 3 meses", valueClass: "text-xl" },
      ],
    },
    video: { poster: "/Humanizar/portada_para_video_curso_sketchup.jpeg", src: "/Humanizar/video_sketchup_curso.mp4" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Modelado 3D Rápido", desc: "Aprenderás a modelar proyectos completos en SketchUp de forma eficiente y profesional.", icon: "🏗️" },
        { title: "Presentación Profesional", desc: "Lograrás exportar escenas y cortes con estilos visuales atractivos para presentar a tus clientes.", icon: "✨" },
        { title: "Flujo de Trabajo Optimizado", desc: "Organizarás tus proyectos con grupos, componentes, etiquetas y plugins esenciales.", icon: "⚙️" },
      ],
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Temario Detallado" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso a las sesiones en vivo por 3 meses",
        "Biblioteca de 500 bloques 3D",
        "Acceso a la comunidad privada UVA",
        "Certificado de participación",
        "Soporte directo para dudas",
      ],
      anchor: 250,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado comienza desde los fundamentos básicos de SketchUp y modelado 3D." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por 3 meses por si no puedes asistir en vivo o deseas repasar." },
    ],
  },
  "diplomado-clinicas-odontologicas": {
    theme: {
      accent: "#0d9488",
      dark: "#0f766e",
      light: "#2dd4bf",
    },
    headline: ["Diplomado en diseño de", { t: "clínicas odontológicas", k: "hot" }],
    hero: (
      <>
        ¿Tienes problemas porque no sabes diseñar tu proyecto, ni presupuestarlo y tampoco habilitarlo con la Resolución 3100 de 2019? <br />
        Este Diplomado es la solución definitiva para ti.
      </>
    ),
    proof: {
      eyebrow: "El Diplomado Ideal",
      heading: (
        <>
          Domina el Diseño y la <Mark>Habilitación</Mark>
        </>
      ),
      text: "Al finalizar tendrás la capacidad de desarrollar proyectos odontológicos completos, desde el diseño interior hasta la habilitación normativa.",
      stats: [
        { value: "5 Sesiones", label: "Virtuales en vivo", valueClass: "text-xl" },
        { value: "Res. 3100", label: "Normativa aplicada", valueClass: "text-xl" },
        { value: "Certificado", label: "De finalización", valueClass: "text-xl" },
        { value: "Plantillas", label: "Formatos profesionales", valueClass: "text-xl" },
      ],
    },
    video: {
      poster: "/Humanizar/portada_para_diplomado_diseño_y_habilitacion_de_clinicas_odontologicas_en_academia.jpeg",
      src: "/Humanizar/video_diseño_odontologico.mp4",
    },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Dominio Normativo", desc: "Comprenderás y aplicarás la Resolución 3100 de 2019 para habilitar clínicas sin errores ni reprocesos.", icon: "🏥" },
        { title: "Diseño Estratégico", desc: "Crearás espacios que cumplan con los estándares médicos y brinden la mejor experiencia al paciente.", icon: "📐" },
        { title: "Control Financiero", desc: "Aprenderás a presupuestar, planear y controlar los costos de obra de manera profesional.", icon: "💰" },
      ],
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Temario Detallado" },
    instructors: {
      title: "Imparte",
      people: [{ name: "Arq. Sebastián Arias Duque", role: "Arquitecto – CEO UVA" }],
    },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable en el sector salud.",
      includes: [
        "5 sesiones virtuales en vivo",
        "Grabaciones disponibles por 3 meses",
        "Plantillas profesionales y formatos",
        "Mentoría grupal y casos reales",
        "Certificado de finalización",
      ],
      anchor: 250,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Para quién es este diplomado?", a: "Para Odontólogos, Arquitectos, Diseñadores, Ingenieros, Constructores y principiantes interesados en clínicas odontológicas." },
      { q: "¿Necesito conocimientos previos sobre normativa?", a: "No, el diplomado cubre desde cero la normativa y habilitación bajo la Resolución 3100 de 2019." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por 3 meses para repasar todo el contenido." },
    ],
  },
  "diseno-interior-iluminacion": {
    theme: {
      accent: "#9b5de5",
      dark: "#7209b7",
      light: "#e0aaff",
    },
    headline: ["Diplomado en", { t: "diseño interior", k: "hot" }, "e iluminación"],
    hero: "Para: principiantes, profesionales y empíricos. Domina desde la historia y el concepto hasta la iluminación y la gestión profesional.",
    proof: {
      eyebrow: "Docente Experta",
      heading: (
        <>
          Aprende de <Mark>Diana Buitrago</Mark>
        </>
      ),
      body: (
        <div className="ac-prose">
          <p>
            <strong>Arquitecta y Diseñadora de Interiores.</strong>
          </p>
          <p>
            Experiencia en proyectos Comerciales, Residenciales de Lujo y de Hospitalidad en EE. UU.
            Previamente Lead Interior Designer en Sire Design, contribuyendo a proyectos residenciales de alto nivel que fueron presentados en Divided by Design de HGTV.
          </p>
          <p className="ac-note">
            Todos los programas de televisión, empresas y cadenas mencionados son propiedad de sus respectivos dueños.
          </p>
        </div>
      ),
      stats: [
        { value: "Online", label: "Modalidad En Vivo" },
        { value: "100%", label: "Práctico y Profesional" },
      ],
    },
    image: { src: "/Humanizar/Diseño_Interior_e_Iluminacion.jpeg", alt: "Diseño Interior e Iluminación" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Comprensión Profunda", desc: "Entenderás el interiorismo como profesión y lenguaje propio, más allá de la decoración.", icon: "🧠" },
        { title: "Conceptos Sólidos", desc: "Capacidad de crear conceptos con intención, coherencia y profundidad para tus proyectos.", icon: "💡" },
        { title: "Gestión Profesional", desc: "Entenderás el funcionamiento profesional del diseño interior y la gestión básica de clientes.", icon: "💼" },
      ],
    },
    syllabus: { eyebrow: "CALENDARIO DEL DIPLOMADO", title: "Temario Detallado" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso a las sesiones en vivo",
        "Plantillas y Material de Trabajo",
        "Acceso a la comunidad privada UVA",
        "Soporte directo para dudas",
        "Certificado de finalización",
      ],
      anchor: 320,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado está diseñado para principiantes, profesionales y empíricos." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por si no puedes asistir en vivo." },
    ],
  },
  "abriendo-oficina-arquitectura": {
    theme: {
      accent: "#5d85b4",
      dark: "#4a6d94",
      light: "#8ab4e0",
    },
    headline: ["Diplomado: abre tu oficina de", { t: "arquitectura", k: "hot" }, "en 10 días"],
    hero: "Mentoría grupal para arquitectos que quieren abrir su estudio de forma estructurada, acompañada y con visión empresarial.",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <Mark>Resultados</Mark>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en estudios reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+50", label: "Estudios Lanzados" },
        { value: "100%", label: "Metodología Práctica" },
      ],
    },
    video: { poster: "/Humanizar/abriendo_oficina.jpeg", src: "/Humanizar/abriendo_oficina.mp4" },
    pain: {
      heading: "¿Te identificas con esto?",
      cards: [
        { title: "Desorden Administrativo", desc: "Sientes que improvisas cada día y no tienes procesos claros para gestionar tu estudio.", icon: "📉" },
        { title: "Dificultad para Cobrar", desc: "No sabes cómo valorar tu trabajo correctamente y terminas cobrando menos de lo que mereces.", icon: "💸" },
        { title: "Falta de Estrategia", desc: "No tienes un plan claro para atraer clientes y dependes solo del 'boca a boca'.", icon: "🎯" },
      ],
    },
    testimonials: {
      eyebrow: "Experiencias Reales",
      heading: (
        <>
          Nuestros estudiantes <Hot>facturan</Hot>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso de por vida al contenido",
        "Plantillas y documentos editables",
        "Acceso a la comunidad privada UVA",
        "Soporte directo para dudas",
        "Certificado de finalización",
      ],
      anchor: 280,
      buttonLabel: "Comprar Ahora",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado está diseñado para guiarte desde cero." },
      { q: "¿Qué requisitos necesito?", a: "Solo ganas de aprender y compromiso para aplicar lo aprendido." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
    ],
    stickyTo: "pricing",
  },
  "diplomado-redes-ia": {
    theme: {
      accent: "#7791ff",
      dark: "#5a75e6",
      light: "#a3b1ff",
    },
    headline: ["Diplomado en", { t: "Instagram + Facebook Ads", k: "hot" }],
    hero: (
      <>
        Para Arquitectos, Diseñadores y Constructores (DE 0 A 100).<br />
        Convierte redes sociales en clientes reales y proyectos pagos. Modalidad: En vivo + grabaciones.
      </>
    ),
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <Mark>Resultados</Mark>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en cuentas reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+10k", label: "Seguidores Ganados" },
        { value: "100%", label: "Estrategia Probada" },
      ],
    },
    video: { poster: "/Humanizar/diplomado_redes_v2.jpeg", src: "/Humanizar/diplomado_redes_v2.mp4" },
    pain: {
      heading: "¿Te identificas con esto?",
      cards: [
        { title: "Pocos Seguidores", desc: "Publicas constantemente pero tu cuenta no crece y nadie interactúa con tu contenido.", icon: "📉" },
        { title: "Sin Ventas", desc: "Tienes likes pero no clientes. No sabes cómo convertir seguidores en contratos reales.", icon: "🚫" },
        { title: "Falta de Tiempo", desc: "Te toma horas crear un solo post y no tienes un sistema eficiente de creación de contenido.", icon: "⏳" },
      ],
    },
    testimonials: {
      eyebrow: "Experiencias Reales",
      heading: (
        <>
          Nuestros estudiantes <Hot>facturan</Hot>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includesTitle: "BONUS INCLUIDOS:",
      includes: [
        "20 horas certificadas",
        "Material de trabajo listo para aplicar",
        "Grabaciones de todas las sesiones",
        "Grupo privado de mentoría",
        "Estrategias enfocadas en arquitectura y construcción",
      ],
      anchor: 280,
      buttonLabel: "Comprar Ahora",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado está diseñado para guiarte desde cero." },
      { q: "¿Qué requisitos necesito?", a: "Solo ganas de aprender y compromiso para aplicar lo aprendido." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
    ],
    stickyTo: "pricing",
  },
  "diplomado-gestion-desarrollo-vivienda": {
    theme: {
      accent: "#f3c609",
      dark: "#d4ac00",
      light: "#f3c609",
    },
    headline: ["Diplomado en", { t: "desarrollo de vivienda", k: "hot" }],
    hero: (
      <>
        De la captación del cliente a la entrega del proyecto. <br />
        Aprende a estructurar, vender y ejecutar proyectos de vivienda de forma profesional y rentable.
      </>
    ),
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <Mark>Resultados</Mark>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en proyectos reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "5 Módulos", label: "Del cliente a la entrega" },
        { value: "6 meses", label: "Grupo de mentorías" },
      ],
    },
    video: { poster: "/Humanizar/diplomado_vivienda.jpeg", src: "/Humanizar/diplomado_vivienda.mp4" },
    pain: {
      heading: "¿Te identificas con esto?",
      cards: [
        { title: "Clientes que no cierran", desc: "Te cuesta captar clientes de vivienda y convertir las consultas en contratos firmados.", icon: "📉" },
        { title: "Costos fuera de control", desc: "Sin un presupuesto y un modelo de contratación claros, la rentabilidad del proyecto se pierde.", icon: "💸" },
        { title: "Obras sin seguimiento", desc: "Falta un proceso para coordinar diseños técnicos, ejecución y cierre sin sobrecostos.", icon: "⏳" },
      ],
    },
    testimonials: {
      eyebrow: "Experiencias Reales",
      heading: (
        <>
          Nuestros estudiantes <Hot>facturan</Hot>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includesTitle: "¿QUÉ INCLUYE?",
      includes: [
        "Plantillas y formatos de trabajo",
        "Contratos y actas de entrega",
        "Certificación",
        "Grupo de mentorías (6 meses)",
        "Clases en vivo + grabaciones",
      ],
      note: [
        "🤓 Más de 10.000 estudiantes ya han tomado nuestros programas",
        "✅ Garantía del 100% si no cumple tus expectativas",
      ],
      anchor: 280,
      buttonLabel: "Comprar Ahora",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado está diseñado para guiarte desde cero." },
      { q: "¿Qué requisitos necesito?", a: "Solo ganas de aprender y compromiso para aplicar lo aprendido." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
    ],
    stickyTo: "pricing",
  },
  "diplomado-d5-render": {
    theme: {
      accent: "#5E24C8",
      dark: "#4c1da3",
      light: "#a78bfa",
    },
    headline: ["Diplomado intensivo de", { t: "D5 Render", k: "hot" }],
    hero: "Modalidad: 100% virtual | Nivel: Principiante",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <Mark>Resultados</Mark>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en proyectos reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+50", label: "Proyectos Gestionados" },
        { value: "100%", label: "Metodología Práctica" },
      ],
    },
    video: { poster: "/D5size.jpg", src: "/Humanizar/diplomado_d5.mp4" },
    pain: {
      heading: "¿Te identificas con esto?",
      cards: [
        { title: "Renders Poco Realistas", desc: "Tus imágenes se ven planas y artificiales, sin esa calidad fotográfica que impresiona a los clientes.", icon: "🖼️" },
        { title: "Tiempos de Render Eternos", desc: "Pasas horas esperando un solo render, perdiendo tiempo valioso de diseño y corrección.", icon: "⏳" },
        { title: "Materiales y Luces Confusos", desc: "No logras configurar correctamente los materiales PBR ni la iluminación para que se vean naturales.", icon: "💡" },
      ],
    },
    testimonials: {
      eyebrow: "Experiencias Reales",
      heading: (
        <>
          Nuestros estudiantes <Hot>facturan</Hot>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso de por vida al contenido",
        "Recursos exclusivos (Escenas, Materiales, HDRIs)",
        "Acceso a la comunidad privada UVA",
        "Soporte directo para dudas",
        "Certificado de finalización",
      ],
      anchor: 280,
      buttonLabel: "Comprar Ahora",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado va desde nivel principiante hasta avanzado." },
      { q: "¿Qué requisitos técnicos necesito?", a: "Una tarjeta gráfica dedicada (NVIDIA RTX recomendada) para ejecutar D5 Render." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
    ],
    stickyTo: "pricing",
  },
  "diplomado-claude-ia": {
    theme: {
      accent: "#d97757",
      dark: "#c26143",
      light: "#f29f83",
    },
    headline: ["Diplomado en Claude IA para", { t: "presupuestos y administración de obra", k: "hot" }],
    hero: (
      <>
        ¿Sigues perdiendo horas haciendo presupuestos, redactando documentos y administrando obras de forma manual? <br />
        Aprende a convertir a Claude en tu asistente profesional.
      </>
    ),
    heroCta: "COMPRAR AHORA",
    proof: {
      eyebrow: "El Asistente Perfecto",
      heading: (
        <>
          Trabaja más rápido, con mayor precisión y sin <Mark>empezar de cero</Mark>
        </>
      ),
      text: "Aprende a usar Claude en tu trabajo real, sin tecnicismos y con resultados desde la primera clase. Deja que la IA haga el trabajo pesado por ti.",
      stats: [
        { value: "5 Sesiones", label: "Virtuales en vivo", valueClass: "text-xl" },
        { value: "Prompts", label: "Biblioteca exclusiva", valueClass: "text-xl" },
        { value: "Certificado", label: "10 horas certificadas", valueClass: "text-xl" },
        { value: "Grabado", label: "Acceso por 3 meses", valueClass: "text-xl" },
      ],
    },
    video: { poster: "/Humanizar/portada_video.jpeg", src: "/Humanizar/claude_video.mp4" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Presupuestos Inteligentes", desc: "Genera, analiza y optimiza presupuestos de obra automáticamente utilizando el poder analítico de Claude.", icon: "💰" },
        { title: "Administración Eficiente", desc: "Lleva el control de costos y estimaciones en tiempo real sin perderte en hojas de cálculo complejas.", icon: "🏗️" },
        { title: "Gestión Automatizada", desc: "Redacta contratos, actas, correos y documentos formales en segundos, manteniendo un tono profesional.", icon: "📋" },
      ],
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Temario Detallado" },
    instructors: {
      title: "Quién imparte",
      people: [
        {
          name: "Aleck Martínez",
          role: "Ingeniero de Software y director de Desarrollo en UVA",
          bio: "Experto en implementación de Inteligencia Artificial para el sector de la construcción y diseño. Aprenderás a dominar la herramienta sin tecnicismos innecesarios, enfocado al 100% en la productividad.",
        },
      ],
    },
    pricing: {
      heading: ["Automatiza tu", { t: "empresa hoy", k: "hot" }],
      text: "Adquiere la ventaja competitiva definitiva. Trabaja más inteligente, no más duro.",
      includesTitle: "¿QUÉ INCLUYE?",
      includes: [
        "Certificado de 10 horas",
        "Biblioteca exclusiva de prompts",
        "Plantillas listas para usar",
        "Casos reales del sector constructor",
        "Acceso a comunidad privada de apoyo",
        "Virtual en vivo + grabaciones por 3 meses",
      ],
      anchor: 350,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Necesito conocimientos previos sobre Inteligencia Artificial?", a: "No, el diplomado está diseñado para llevarte desde cero hasta la implementación profesional sin usar tecnicismos." },
      { q: "¿Debo pagar una suscripción a Claude para hacer el diplomado?", a: "Te enseñaremos cómo utilizar Claude en sus versiones disponibles. Explicaremos los beneficios de la versión PRO, pero podrás aplicar los conocimientos base de inmediato." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso para las clases en vivo y materiales." },
      { q: "¿Las clases quedan grabadas?", a: "Sí, tendrás acceso a las grabaciones por 3 meses para repasar todo el contenido a tu propio ritmo." },
    ],
    stickyLabel: "COMPRAR AHORA",
  },
  "render-visualizacion-ia": {
    theme: {
      accent: "#efff00",
      dark: "#d4e600",
      light: "#ffff80",
    },
    badge: "Diplomado en Vivo",
    headline: ["Diplomado en render y", { t: "visualización con IA", k: "hot" }],
    hero: "Aprende a crear renders hiperrealistas, videos y recorridos virtuales en minutos a partir de imágenes básicas, bocetos o fotografías crudas.",
    proof: {
      eyebrow: "Innovación",
      heading: (
        <>
          El futuro de la <Mark>Arquitectura</Mark> es hoy
        </>
      ),
      body: (
        <div className="ac-prose">
          <p>
          Gemini con Nano banana + Veo, OpenAI con Chat GPT + Sora, y hasta Kling, todo de 0 a 100. Entrena tu IA favorita con algoritmos y aplica IA al flujo real de arquitectura para optimizar tu tiempo y resultados. Deja de copiar y pegar prompts que no se adaptan a lo que buscas.
          </p>
        </div>
      ),
      stats: [
        { value: "10h", label: "Duración (5 sesiones)" },
        { value: "En Vivo", label: "Modalidad por Zoom" },
      ],
    },
    video: { poster: "/Humanizar/portada_video_render_ia.jpeg", src: "/Humanizar/video_render_ia_v2.mp4" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Velocidad Extrema", desc: "Crea renders y recorridos en minutos, no en días. Optimiza tu flujo de trabajo.", icon: "⚡" },
        { title: "Hiperrealismo", desc: "Obtén resultados de calidad fotográfica a partir de bocetos simples o fotos crudas.", icon: "📸" },
        { title: "Innovación Total", desc: "Domina herramientas de vanguardia y destaca en el mercado arquitectónico.", icon: "🚀" },
      ],
    },
    syllabus: { eyebrow: "TEMARIO DEL DIPLOMADO", title: "Lo que vas a aprender" },
    instructors: {
      title: "Quiénes imparten",
      people: [
        { name: "Sebastián Arias", role: "Arquitecto – CEO UVA", bio: "IA aplicada a arquitectura real." },
        { name: "Aleck Martínez", role: "Ingeniero de Software – Especialista en IA", bio: "Modelos generativos y entrenamiento de algoritmos." },
      ],
    },
    pricing: {
      heading: ["Transforma tu", { t: "futuro profesional", k: "hot" }],
      text: "Únete a la revolución de la IA en arquitectura y lleva tus proyectos al siguiente nivel.",
      includesTitle: "Bonos Incluidos:",
      includes: [
        "AI-ARCH TOOLKIT: Guía con flujos de trabajo paso a paso",
        "Prompt Library Arquitectónica: Diccionario optimizado",
        "Checklist profesional para validar renders",
        "Guía de herramientas IA y configuración",
        "Micro-portafolio final: Proyecto propio transformado",
      ],
      anchor: 500,
      buttonLabel: "COMPRAR AHORA",
    },
  },
  "diplomado-gerencia-proyectos": {
    // Paleta unificada con el resto de landings: antes mezclaba yellow-400/500, punto y ✓ verdes y un botón en otro tono.
    theme: {
      accent: "#eab308",
      dark: "#fde047",
      light: "#facc15",
    },
    headline: ["Diplomado en", { t: "gerencia de proyectos", k: "hot" }],
    hero: (
      <>
        Domina la gestión integral de obras, desde la <Mark>planificación</Mark> estratégica y costos hasta la contratación y cierre financiero.
      </>
    ),
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <Mark>Resultados</Mark>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en proyectos reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+50", label: "Proyectos Gestionados" },
        { value: "100%", label: "Metodología Práctica" },
      ],
    },
    video: {
      poster: "/Gerenciadeproyectos.jpg",
      src: "/Humanizar/Diplomado_en_Gerencia_de_Proyectos_Costos_y_Presupuestos.mp4",
    },
    pain: {
      heading: "¿Te identificas con esto?",
      cards: [
        { title: "Descontrol Financiero", desc: "El presupuesto no alcanza y terminas poniendo dinero de tu bolsillo para terminar la obra.", icon: "💸" },
        { title: "Retrasos Interminables", desc: "Las obras se alargan indefinidamente y los costos indirectos devoran toda tu utilidad.", icon: "⏳" },
        { title: "Honorarios Bajos", desc: "No sabes cobrar por tu gestión administrativa y terminas regalando tu trabajo profesional.", icon: "📉" },
      ],
    },
    testimonials: {
      eyebrow: "Experiencias Reales",
      heading: (
        <>
          Nuestros estudiantes <Hot>facturan</Hot>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: ["Invierte en tu", { t: "futuro profesional", k: "hot" }],
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includes: [
        "Acceso de por vida al contenido",
        "Plantillas de contratos y presupuestos",
        "Acceso a la comunidad privada UVA",
        "Soporte directo para dudas",
        "Certificado de finalización",
      ],
      anchor: 250,
      buttonLabel: "COMPRAR AHORA",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el diplomado va desde conceptos básicos hasta avanzados." },
      { q: "¿Cómo accedo al contenido?", a: "Inmediatamente después del pago recibes un correo con tus credenciales de acceso." },
      { q: "¿Cómo se realiza el pago?", a: "La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción." },
      { q: "¿Puedo ver las clases desde el celular?", a: "Sí, nuestra plataforma es 100% responsiva." },
    ],
  },
};
