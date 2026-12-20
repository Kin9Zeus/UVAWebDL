import type { ReactNode } from "react";
import type { HeadlineLine } from "@/components/academy/kit";

/**
 * Datos de una landing de curso (plantilla CourseLanding).
 * Solo contenido y color: la estructura y el movimiento viven en
 * src/components/course-landing.tsx y src/components/academy/.
 * Los textos con resalte usan <Mark> (marcador) y <Hot> (color del programa) de
 * src/components/academy/marks.tsx, no clases sueltas.
 */
export type LandingData = {
  theme: {
    /** Color principal (hex): cajas de titular, botones, sellos y resplandores. */
    accent: string;
    /** Variante oscura del acento (reservada para hover y sombras). */
    dark: string;
    /** Variante clara: texto de acento sobre fondo oscuro (debe leerse sobre #0b0b0c). */
    light: string;
  };
  /** Cinta que corre bajo la barra superior; por defecto el aviso estándar. */
  bannerText?: string;
  badge?: string;
  /**
   * Titular del hero: una etiqueta de marcador por línea. `k: "hot"` la pinta con el color
   * del programa. Se renderiza como un único <h1> con el texto completo.
   */
  headline: HeadlineLine[];
  hero: ReactNode;
  heroCta?: string;
  /** Palabra gigante de la banda en movimiento; por defecto el título del curso. */
  bandWord?: string;

  proof: {
    eyebrow: string;
    heading: ReactNode;
    text?: string;
    /** Sustituye al párrafo `text` cuando hace falta más estructura (p. ej. bio de docente). */
    body?: ReactNode;
    stats: { value: string; label: string; valueClass?: string }[];
  };
  /** Video vertical; o `image` si el curso usa una imagen en su lugar. */
  video?: { poster: string; src: string };
  image?: { src: string; alt: string };

  pain: {
    heading: string;
    cards: { title: string; desc: string; icon: string }[];
  };

  /** Carrusel de capturas de WhatsApp (familia con testimonios). */
  testimonials?: {
    eyebrow: string;
    heading: ReactNode;
    text: string;
    images: string[];
  };

  syllabus: { eyebrow: string; title: string };

  /** Quién imparte (se muestra tras el temario). */
  instructors?: {
    title: string;
    people: { name: string; role: string; bio?: string }[];
  };

  pricing: {
    heading: HeadlineLine[];
    text: string;
    /** Título de la lista; por defecto "¿Qué incluye?". */
    includesTitle?: string;
    includes: string[];
    /** Líneas bajo el botón de compra; por defecto el aviso de acceso por correo. */
    note?: string[];
    anchor: number;
    buttonLabel: string;
  };

  /** Sin FAQ si se omite. */
  faq?: { q: string; a: string }[];

  /** "pricing" si la barra pegajosa móvil lleva a la sección de precio en vez de a WhatsApp. */
  stickyTo?: "pricing";
  /** Texto del botón de la barra pegajosa móvil; por defecto "Inscribirme". */
  stickyLabel?: string;
};
