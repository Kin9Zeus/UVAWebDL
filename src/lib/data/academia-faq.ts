/**
 * Preguntas frecuentes del hub de la Academia (/cursos).
 * Una sola fuente para el texto visible y para el JSON-LD FAQPage (src/app/cursos/layout.tsx).
 * Solo afirmaciones que ya figuran en el sitio (landings, FAQ de cada curso, JSON-LD de la organización).
 */
export const ACADEMIA_FAQ: { q: string; a: string }[] = [
  {
    q: "¿Qué es la Academia UVA?",
    a: "Es la plataforma de formación de UVA — Unidad Vectorial de Arquitectura, fundada por el arquitecto Sebastián Arias Duque. Reúne diplomados, cursos en vivo, libros digitales, asesorías 1 a 1 y una comunidad en Discord para arquitectos y diseñadores.",
  },
  {
    q: "¿Cómo compro un curso o diplomado?",
    a: "Cada programa tiene su propia página con el botón de compra. La compra se gestiona directamente por WhatsApp: un asesor de UVA te indica los medios de pago disponibles y confirma tu inscripción.",
  },
  {
    q: "¿Necesito conocimientos previos?",
    a: "Depende del programa. Cada página indica a quién va dirigido y, en la mayoría de los cursos, se parte desde los fundamentos. Si dudas cuál es tu punto de partida, escríbenos por WhatsApp y te orientamos.",
  },
  {
    q: "¿Qué tipos de programas ofrece la Academia?",
    a: "Diplomados y cursos en vivo (Revit, SketchUp, D5 Render, render con IA, gerencia de proyectos, diseño interior, redes sociales, entre otros), libros digitales, asesorías personalizadas y la Comunidad UVA en Discord.",
  },
  {
    q: "¿Cómo accedo al contenido después de comprar?",
    a: "Tras confirmar tu inscripción recibes un correo con tus credenciales de acceso. Las condiciones de cada programa (grabaciones, duración del acceso, material incluido) están detalladas en su página.",
  },
];
