import type { ReactNode } from "react";

/**
 * Datos de una landing de curso (plantilla CourseLanding).
 * Los textos con formato (h1, subtítulos…) son ReactNode para conservar <br/> y <span> tal cual.
 * Cada campo `...Class` es una clase Tailwind COMPLETA y literal: Tailwind solo genera
 * las clases que aparecen escritas en el código, así que no se pueden construir por partes.
 */
export type LandingData = {
  theme: {
    /** Color principal (hex). Se expone como --accent y --accent-rgb. */
    accent: string;
    /** Variante oscura: hover de botones y extremos del degradado del banner. */
    dark: string;
    /** Variante clara: textos secundarios y centro del degradado del título. */
    light: string;
    /** Extremos del degradado del banner si no es `dark`. */
    bannerDark?: string;
    /** Centro del degradado del título si no es `light`. */
    titleVia?: string;
    /** Segundo resplandor del hero, p. ej. "bg-blue-900/20". */
    glow2Class: string;
    /** Sombra del marco del video; por defecto, el color de acento al 30%. */
    videoShadowClass?: string;
    /** Los textos secundarios (etiquetas, flechas, ✓) usan `light` en vez de `accent`. */
    lightAccents?: boolean;
    /** Color del distintivo del hero y del título de prueba social, si no es `light`. */
    badgeText?: string;
    /** Clases del recuadro "Ahorras…"; por defecto verde. */
    savingsClass?: string;
    /** Color del texto sobre el acento (botones, banner plano, etiqueta); por defecto blanco. */
    onAccent?: "black";
    /** Sombra del botón principal del hero si no es el color de acento al 50%. */
    ctaShadowClass?: string;
  };
  /** Banner superior: "shimmer" (degradado animado) o "flat" (color liso). */
  bannerStyle?: "shimmer" | "flat";
  /** Texto del banner si difiere del estándar. */
  bannerText?: string;
  badge?: string;
  /** Clases de tamaño del <h1> si difieren de las estándar. */
  h1Class?: string;
  h1: ReactNode;
  hero: ReactNode;
  heroCta?: string;

  proof: {
    eyebrow: string;
    heading: ReactNode;
    text?: string;
    /** Sustituye al párrafo `text` cuando hace falta más estructura (p. ej. bio de docente). */
    body?: ReactNode;
    stats: { value: string; label: string; valueClass?: string }[];
  };
  /** Video vertical del hero; o `image` si el curso usa una imagen en su lugar. */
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

  syllabus: { eyebrow: string; title: string; /** Contenido bajo el temario (p. ej. quién imparte). */ after?: ReactNode };

  pricing: {
    heading: ReactNode;
    text: string;
    /** Título de la lista; por defecto "¿Qué incluye?". */
    includesTitle?: string;
    includes: string[];
    /** Nota bajo el botón de compra; por defecto el aviso de acceso por correo. */
    note?: ReactNode;
    anchor: number;
    buttonLabel: string;
  };

  /** Sin FAQ si se omite. */
  faq?: { q: string; a: string }[];

  /** Sección completa entre el temario y el precio (p. ej. instructores). */
  afterSyllabus?: ReactNode;

  /** Texto del botón del CTA fijo móvil; por defecto "Inscribirme". */
  stickyLabel?: string;
  /** "pricing" si el CTA fijo móvil lleva a la sección de precio en vez de a WhatsApp. */
  stickyTo?: "pricing";
};
