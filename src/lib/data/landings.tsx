import type { LandingData } from "./landing-types";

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
  "curso-sketchup": {
    theme: {
      accent: "#e32d30",
      dark: "#c22023",
      light: "#ff8a8a",
      bannerDark: "#8b1517",
      titleVia: "#ff6b6b",
      glow2Class: "bg-red-900/20",
    },
    h1: (
      <>
        CURSO: <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          SKETCHUP
        </span>
      </>
    ),
    hero: (
      <>
        ¿Tienes problemas para modelar tus proyectos en 3D y pierdes clientes por ello? <br />
        Aprende a modelar tus proyectos en 3D de una manera rápida y sencilla desde cero.
      </>
    ),
    proof: {
      eyebrow: "El Curso Ideal",
      heading: (
        <>
          De 0 a 100 en <span className="text-white border-b-4 border-[var(--accent)]">Modelado 3D</span>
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
    video: { poster: "/Humanizar/portada_para_video_curso_sketchup.jpeg", src: "/Humanizar/video_sketchup_curso.MOV" },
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
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      { q: "¿Necesito conocimientos previos?", a: "No, el curso comienza desde los fundamentos básicos de SketchUp y modelado 3D." },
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
      badgeText: "#5eead4",
      glow2Class: "bg-teal-900/20",
      savingsClass: "text-[var(--accent-light)] bg-[var(--accent-light)]/10",
    },
    h1Class: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
    h1: (
      <>
        DIPLOMADO EN DISEÑO DE <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)] break-words">
          CLÍNICAS ODONTOLÓGICAS
        </span>
      </>
    ),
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
          Domina el Diseño y la <span className="text-white border-b-4 border-[var(--accent)]">Habilitación</span>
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
      src: "/Humanizar/video_diseño_odontologico.mov",
    },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Dominio Normativo", desc: "Comprenderás y aplicarás la Resolución 3100 de 2019 para habilitar clínicas sin errores ni reprocesos.", icon: "🏥" },
        { title: "Diseño Estratégico", desc: "Crearás espacios que cumplan con los estándares médicos y brinden la mejor experiencia al paciente.", icon: "📐" },
        { title: "Control Financiero", desc: "Aprenderás a presupuestar, planear y controlar los costos de obra de manera profesional.", icon: "💰" },
      ],
    },
    syllabus: {
      eyebrow: "EL MAPA DE RUTA",
      title: "Temario Detallado",
      after: (
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg">
            👨‍🏫 Imparte: <span className="text-white font-bold">Arq. Sebastián Arias Duque</span>
          </p>
        </div>
      ),
    },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      glow2Class: "bg-purple-900/20",
    },
    h1: (
      <>
        CURSO: <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          DISEÑO INTERIOR
        </span> <br />
        E ILUMINACIÓN
      </>
    ),
    hero: "Para: principiantes, profesionales y empíricos. Domina desde la historia y el concepto hasta la iluminación y la gestión profesional.",
    proof: {
      eyebrow: "Docente Experta",
      heading: (
        <>
          Aprende de <span className="text-white border-b-4 border-[var(--accent)]">Diana Buitrago</span>
        </>
      ),
      body: (
        <div className="text-gray-400 text-lg space-y-4">
          <p className="font-semibold text-white">Arquitecta y Diseñadora de Interiores.</p>
          <p>
            Experiencia en proyectos Comerciales, Residenciales de Lujo y de Hospitalidad en EE. UU.
            Previamente Lead Interior Designer en Sire Design, contribuyendo a proyectos residenciales de alto nivel que fueron presentados en Divided by Design de HGTV.
          </p>
          <p className="text-[0.75rem] text-gray-500 italic pt-2 border-t border-[#333]">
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
    syllabus: { eyebrow: "CALENDARIO DEL CURSO", title: "Temario Detallado" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      { q: "¿Necesito conocimientos previos?", a: "No, el curso está diseñado para principiantes, profesionales y empíricos." },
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
      glow2Class: "bg-blue-900/20",
      videoShadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
      lightAccents: true,
    },
    bannerStyle: "flat",
    h1Class: "text-4xl md:text-6xl lg:text-7xl",
    h1: (
      <>
        ABRE TU OFICINA DE <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          ARQUITECTURA
        </span> <br />
        EN 10 DÍAS
      </>
    ),
    hero: "Mentoría grupal para arquitectos que quieren abrir su estudio de forma estructurada, acompañada y con visión empresarial.",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <span className="text-white border-b-4 border-[var(--accent)]">Resultados</span>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en estudios reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+50", label: "Estudios Lanzados" },
        { value: "100%", label: "Metodología Práctica" },
      ],
    },
    video: { poster: "/Humanizar/abriendo_oficina.jpeg", src: "/Humanizar/abriendo_oficina.mov" },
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
          Nuestros estudiantes <span className="text-[var(--accent)]">facturan</span>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      { q: "¿Necesito conocimientos previos?", a: "No, el curso está diseñado para guiarte desde cero." },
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
      glow2Class: "bg-blue-600/20",
      videoShadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
      lightAccents: true,
    },
    bannerStyle: "flat",
    h1Class: "text-4xl md:text-6xl lg:text-7xl",
    h1: (
      <>
        CURSO: <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          Instagram + Facebook Ads
        </span>
      </>
    ),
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
          No es teoría, son <span className="text-white border-b-4 border-[var(--accent)]">Resultados</span>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en cuentas reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+10k", label: "Seguidores Ganados" },
        { value: "100%", label: "Estrategia Probada" },
      ],
    },
    video: { poster: "/Humanizar/diplomado_redes_v2.jpeg", src: "/Humanizar/diplomado_redes_v2.mov" },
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
          Nuestros estudiantes <span className="text-[var(--accent)]">facturan</span>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      { q: "¿Necesito conocimientos previos?", a: "No, el curso está diseñado para guiarte desde cero." },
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
      glow2Class: "bg-blue-600/20",
      videoShadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
      ctaShadowClass: "shadow-[0_0_40px_rgba(119,145,255,0.5)]",
    },
    bannerStyle: "flat",
    h1Class: "text-4xl md:text-6xl lg:text-7xl",
    h1: (
      <>
        DIPLOMADO EN <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          DESARROLLO DE VIVIENDA
        </span>
      </>
    ),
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
          No es teoría, son <span className="text-white border-b-4 border-[var(--accent)]">Resultados</span>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en cuentas reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+10k", label: "Seguidores Ganados" },
        { value: "100%", label: "Estrategia Probada" },
      ],
    },
    video: { poster: "/Humanizar/diplomado_vivienda.jpeg", src: "/Humanizar/diplomado_vivienda.mov" },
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
          Nuestros estudiantes <span className="text-[var(--accent)]">facturan</span>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
      text: "Todo lo que necesitas para transformar tu práctica profesional en un negocio rentable y escalable.",
      includesTitle: "¿QUÉ INCLUYE?",
      includes: [
        "Plantillas y formatos de trabajo",
        "Contratos y actas de entrega",
        "Certificación",
        "Grupo de mentorías (6 meses)",
        "Clases en vivo + grabaciones",
      ],
      note: (
        <div className="space-y-2 mt-4">
          <p className="text-sm text-center text-gray-400">🤓 Más de 10.000 estudiantes ya han tomado nuestros cursos</p>
          <p className="text-sm text-center text-gray-400">✅ Garantía del 100% si no cumple tus expectativas</p>
        </div>
      ),
      anchor: 280,
      buttonLabel: "Comprar Ahora",
    },
    faq: [
      { q: "¿Necesito conocimientos previos?", a: "No, el curso está diseñado para guiarte desde cero." },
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
      glow2Class: "bg-purple-900/20",
      videoShadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
      lightAccents: true,
    },
    bannerStyle: "flat",
    h1: (
      <>
        CURSO INTENSIVO DE <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          D5 RENDER
        </span>
      </>
    ),
    hero: "Modalidad: 100% virtual | Nivel: Principiante",
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <span className="text-white border-b-4 border-[var(--accent)]">Resultados</span>
        </>
      ),
      text: 'Mira cómo aplicamos esta metodología en proyectos reales. No te enseñamos "qué hacer", te mostramos "cómo lo hacemos nosotros".',
      stats: [
        { value: "+50", label: "Proyectos Gestionados" },
        { value: "100%", label: "Metodología Práctica" },
      ],
    },
    video: { poster: "/D5size.jpg", src: "/Humanizar/diplomado_d5.mov" },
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
          Nuestros estudiantes <span className="text-[var(--accent)]">facturan</span>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      { q: "¿Necesito conocimientos previos?", a: "No, el curso va desde nivel principiante hasta avanzado." },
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
      bannerDark: "#a35338",
      titleVia: "#f09678",
      glow2Class: "bg-orange-900/20",
      savingsClass: "text-[var(--title-via)] bg-[var(--title-via)]/10",
    },
    h1Class: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
    h1: (
      <>
        DIPLOMADO EN CLAUDE IA PARA <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)] break-words">
          PRESUPUESTOS Y ADMINISTRACIÓN DE OBRA
        </span>
      </>
    ),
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
          Trabaja más rápido, con mayor precisión y sin <span className="text-white border-b-4 border-[var(--accent)]">empezar de cero</span>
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
    video: { poster: "/Humanizar/portada_video.jpeg", src: "/Humanizar/claude_video.MOV" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Presupuestos Inteligentes", desc: "Genera, analiza y optimiza presupuestos de obra automáticamente utilizando el poder analítico de Claude.", icon: "💰" },
        { title: "Administración Eficiente", desc: "Lleva el control de costos y estimaciones en tiempo real sin perderte en hojas de cálculo complejas.", icon: "🏗️" },
        { title: "Gestión Automatizada", desc: "Redacta contratos, actas, correos y documentos formales en segundos, manteniendo un tono profesional.", icon: "📋" },
      ],
    },
    syllabus: {
      eyebrow: "EL MAPA DE RUTA",
      title: "Temario Detallado",
      after: (
        <div className="mt-16 bg-[#222] p-8 rounded-2xl border border-[#333] text-center">
          <span className="text-[var(--accent-light)] text-sm font-bold uppercase tracking-widest mb-2 block">Quién imparte</span>
          <h3 className="text-2xl font-bold text-white">Aleck Martínez</h3>
          <p className="text-[var(--accent)] font-bold mt-1 mb-4">Ingeniero de Software y director de Desarrollo en UVA</p>
          <p className="text-gray-400 max-w-2xl mx-auto">Experto en implementación de Inteligencia Artificial para el sector de la construcción y diseño. Aprenderás a dominar la herramienta sin tecnicismos innecesarios, enfocado al 100% en la productividad.</p>
        </div>
      ),
    },
    pricing: {
      heading: (
        <>
          AUTOMATIZA TU <br /> <span className="text-[var(--accent)]">EMPRESA HOY</span>
        </>
      ),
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
      { q: "¿Debo pagar una suscripción a Claude para hacer el curso?", a: "Te enseñaremos cómo utilizar Claude en sus versiones disponibles. Explicaremos los beneficios de la versión PRO, pero podrás aplicar los conocimientos base de inmediato." },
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
      badgeText: "#efff00",
      glow2Class: "bg-purple-900/20",
      onAccent: "black",
    },
    bannerStyle: "flat",
    badge: "Curso en Vivo",
    h1: (
      <>
        RENDER Y <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          VISUALIZACIÓN CON IA
        </span>
      </>
    ),
    hero: "Aprende a crear renders hiperrealistas, videos y recorridos virtuales en minutos a partir de imágenes básicas, bocetos o fotografías crudas.",
    proof: {
      eyebrow: "Innovación",
      heading: (
        <>
          El futuro de la <span className="text-white border-b-4 border-[var(--accent)]">Arquitectura</span> es hoy
        </>
      ),
      body: (
        <p className="text-gray-400 text-lg whitespace-pre-line">
          Gemini con Nano banana + Veo, OpenAI con Chat GPT + Sora, y hasta Kling, todo de 0 a 100. Entrena tu IA favorita con algoritmos y aplica IA al flujo real de arquitectura para optimizar tu tiempo y resultados. Deja de copiar y pegar prompts que no se adaptan a lo que buscas.
        </p>
      ),
      stats: [
        { value: "10h", label: "Duración (5 sesiones)" },
        { value: "En Vivo", label: "Modalidad por Zoom" },
      ],
    },
    video: { poster: "/Humanizar/portada_video_render_ia.jpeg", src: "/Humanizar/video_render_ia_v2.mov" },
    pain: {
      heading: "¿Qué vas a lograr?",
      cards: [
        { title: "Velocidad Extrema", desc: "Crea renders y recorridos en minutos, no en días. Optimiza tu flujo de trabajo.", icon: "⚡" },
        { title: "Hiperrealismo", desc: "Obtén resultados de calidad fotográfica a partir de bocetos simples o fotos crudas.", icon: "📸" },
        { title: "Innovación Total", desc: "Domina herramientas de vanguardia y destaca en el mercado arquitectónico.", icon: "🚀" },
      ],
    },
    syllabus: { eyebrow: "TEMARIO DEL CURSO", title: "Lo que vas a aprender" },
    afterSyllabus: (
      <section className="py-20 bg-[#161616]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Quiénes imparten</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#222] p-6 rounded-xl border border-[#333] text-center">
              <h3 className="text-xl font-bold text-white">Sebastián Arias</h3>
              <p className="text-[var(--accent)] text-sm font-bold mb-4">Arquitecto – CEO UVA</p>
              <p className="text-gray-400">IA aplicada a arquitectura real.</p>
            </div>
            <div className="bg-[#222] p-6 rounded-xl border border-[#333] text-center">
              <h3 className="text-xl font-bold text-white">Aleck Martínez</h3>
              <p className="text-[var(--accent)] text-sm font-bold mb-4">Ingeniero de Software – Especialista en IA</p>
              <p className="text-gray-400">Modelos generativos y entrenamiento de algoritmos.</p>
            </div>
          </div>
        </div>
      </section>
    ),
    pricing: {
      heading: (
        <>
          TRANSFORMA TU <br /> <span className="text-[var(--accent)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
      titleVia: "#fef08a",
      glow2Class: "bg-purple-900/20",
      videoShadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
      onAccent: "black",
    },
    bannerStyle: "flat",
    h1: (
      <>
        DIPLOMADO EN <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[var(--title-via)] to-[var(--accent)]">
          GERENCIA DE PROYECTOS
        </span>
      </>
    ),
    hero: (
      <>
        Domina la gestión integral de obras, desde la <strong className="text-white bg-yellow-600/20 px-1">PLANIFICACIÓN</strong> estratégica y costos hasta la contratación y cierre financiero.
      </>
    ),
    proof: {
      eyebrow: "Prueba Social",
      heading: (
        <>
          No es teoría, son <span className="text-white border-b-4 border-[var(--accent)]">Resultados</span>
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
      src: "/Humanizar/Diplomado_en_Gerencia_de_Proyectos_Costos_y_Presupuestos.MOV",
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
          Nuestros estudiantes <span className="text-[var(--accent-light)]">facturan</span>
        </>
      ),
      text: "No solo aprenden teoría, aplican estrategias que generan dinero real y proyectos tangibles.",
      images: WHATSAPP_TESTIMONIALS,
    },
    syllabus: { eyebrow: "EL MAPA DE RUTA", title: "Lo que vas a dominar" },
    pricing: {
      heading: (
        <>
          INVIERTE EN TU <br /> <span className="text-[var(--accent-light)]">FUTURO PROFESIONAL</span>
        </>
      ),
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
