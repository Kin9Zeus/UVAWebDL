"use client";

import type { Course } from "@/lib/data/courses";
import BookLanding, { type BookContent } from "@/components/academy/book-landing";
import { Mark } from "@/components/academy/marks";

const CONTENT: BookContent = {
  theme: { accent: "#f24ac5", dark: "#c0399b", light: "#ff8edc" },
  ticker: "Literatura profesional para arquitectos · Precio promocional por tiempo limitado",
  badge: "Libro digital recomendado",
  headline: ["Vendiendo", { t: "arquitectura", k: "hot" }, "de 0 a 100"],
  hero: "De arquitecto técnico a profesional rentable. Si sabes diseñar pero sientes que no estás vendiendo bien tu arquitectura, este libro es para ti.",
  heroCta: "Descargar libro ahora",
  trust: ["Entrega digital inmediata", "Formato PDF"],
  proof: {
    eyebrow: "Contenido estratégico",
    heading: (
      <>
        No es motivación, es <Mark>Estructura y Estrategia</Mark>
      </>
    ),
    text: "115 páginas de estrategias y métodos probados para vender y realizar mejor tus proyectos. Deja de competir por precio y empieza a cobrar por valor.",
    stats: [
      { value: "115", label: "Páginas de valor" },
      { value: "100%", label: "Aplicable" },
    ],
  },
  video: { poster: "/Humanizar/Vendiendo_Arquitectura_de_0_a_100.PNG", src: "/Humanizar/uva_reel_libro.mp4" },
  learn: [
    { title: "Romper Creencias", desc: "Elimina los bloqueos mentales que frenan tu crecimiento profesional y financiero.", icon: "🧠" },
    { title: "Marca Personal", desc: "Crea y posiciona tu marca como arquitecto para destacar en un mercado saturado.", icon: "⭐" },
    { title: "Cotizar Correctamente", desc: "Aprende a cobrar lo justo y a presentar propuestas que los clientes no puedan rechazar.", icon: "💰" },
    { title: "Estrategias de Mercado", desc: "Entra y sostente en un mercado agresivo con tácticas comerciales reales.", icon: "📈" },
    { title: "BIM como Valor", desc: "Usa la metodología BIM no solo para diseñar, sino como un valor diferencial de venta.", icon: "🏗️" },
    { title: "Arquitectura como Negocio", desc: "Deja de ver tu profesión solo como arte y empieza a gestionarla como una empresa rentable.", icon: "🏢" },
  ],
  indexEyebrow: "Índice del libro",
  indexTitle: "Contenido clave",
  regular: 85,
  pricingNote: "Acceso inmediato al archivo PDF o libro físico.",
  social: "Únete a +500 arquitectos que ya lo leyeron",
};

export default function LandingPageLibroClient({ course }: { course: Course }) {
  return <BookLanding course={course} c={CONTENT} />;
}
