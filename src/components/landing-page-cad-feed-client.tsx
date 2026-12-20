"use client";

import type { Course } from "@/lib/data/courses";
import BookLanding, { type BookContent } from "@/components/academy/book-landing";
import { Mark } from "@/components/academy/marks";

const CONTENT: BookContent = {
  theme: { accent: "#fa9b18", dark: "#c06b00", light: "#ffc67a" },
  ticker: "Guía digital + curso en video · Precio promocional por tiempo limitado",
  badge: "Libro digital recomendado",
  headline: ["Del CAD", { t: "al feed", k: "hot" }],
  hero: "¿Eres arquitecto, diseñador o creativo y sientes que publicas en redes pero no vendes? No es falta de talento. Es falta de estrategia.",
  heroCta: "Descargar guía ahora",
  trust: ["Entrega digital inmediata", "Guía + curso"],
  proof: {
    eyebrow: "Contenido práctico",
    heading: (
      <>
        No es teoría vacía, es <Mark>Experiencia Aplicada</Mark>
      </>
    ),
    text: "Esta es la guía práctica que te enseña cómo pasar del diseño al contenido y del contenido a las ventas. Ideal para quienes quieren dejar de improvisar.",
    stats: [
      { value: "244", label: "Páginas de contenido" },
      { value: "100%", label: "Estrategia real" },
    ],
  },
  video: { poster: "/Humanizar/del_cad_al_feed.png", src: "/Humanizar/del_cad_al_feed.mov" },
  learn: [
    { title: "Instagram Pro", desc: "Cómo usar Instagram de forma profesional y no como un aficionado.", icon: "📱" },
    { title: "Reels con Alcance", desc: "Qué tipo de Reels generan alcance real y atraen miradas.", icon: "🎥" },
    { title: "Estrategia de Publicación", desc: "Cuándo publicar y por qué. Deja de adivinar horarios.", icon: "📅" },
    { title: "Hooks Efectivos", desc: "Ganchos para captar la atención de tu cliente ideal en segundos.", icon: "🪝" },
    { title: "Viralidad con Autoridad", desc: "Crea contenido viral sin perder tu postura profesional.", icon: "🚀" },
    { title: "Meta Ads", desc: "Pautas pagas efectivas para dejar de quemar dinero.", icon: "💸" },
    { title: "Canva para Redes", desc: "Diseño ágil y estético aplicado específicamente a redes sociales.", icon: "🎨" },
    { title: "IA para Crecer", desc: "Usa inteligencia artificial para crear más contenido en menos tiempo.", icon: "🤖" },
    { title: "Monetización Real", desc: "Cómo monetizar tus redes de forma real, convirtiendo seguidores en clientes.", icon: "💰" },
  ],
  indexEyebrow: "Contenido",
  indexTitle: "Lo que incluye la guía",
  regular: 85,
  pricingNote: "Acceso inmediato al archivo PDF o libro físico.",
  social: "Únete a cientos de arquitectos que ya lo aplicaron",
};

export default function LandingPageCadFeedClient({ course }: { course: Course }) {
  return <BookLanding course={course} c={CONTENT} />;
}
