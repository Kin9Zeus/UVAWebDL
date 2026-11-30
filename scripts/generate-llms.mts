/**
 * Genera public/llms.txt a partir de src/lib/data/courses.ts.
 * Uso: npm run llms   (requiere Node >= 22.18; ejecutar tras cambiar precios o cursos)
 */
import { writeFileSync } from "node:fs";
import { courses } from "../src/lib/data/courses.ts";
import { WHATSAPP_GENERAL } from "../src/lib/contact.ts";

// En local .env apunta a localhost; llms.txt es un archivo público, así que se ignora ese valor.
const envBase = process.env.NEXT_PUBLIC_BASE_URL;
const BASE_URL = envBase && !/localhost|127\.0\.0\.1/.test(envBase) ? envBase : "https://www.uvarq.com";
const LEVEL: Record<string, string> = { básico: "Básico", intermedio: "Intermedio", avanzado: "Avanzado" };

type C = (typeof courses)[number];

function priceText(c: C): string {
  if (c.id === "asesoria-personalizada") return `Desde $${c.price} USD (paquetes de 1h, 5h y 10h)`;
  return c.priceDisplay ?? `$${c.price} USD`;
}

function section(title: string, items: C[], offset: number): string {
  if (items.length === 0) return "";
  const body = items
    .map((c, i) =>
      [
        `### ${offset + i + 1}. ${c.title}`,
        `- **Precio:** ${priceText(c)}`,
        `- **Nivel:** ${LEVEL[c.level] ?? c.level}`,
        `- **URL:** ${BASE_URL}${c.href ?? `/cursos/${c.id}`}`,
        `- **Descripción:** ${c.description}`,
      ].join("\n")
    )
    .join("\n\n");
  return `## ${title}\n\n${body}\n`;
}

const is = (k: string) => (c: C) => c.id.includes(k);
const books = courses.filter(is("libro"));
const advice = courses.filter(is("asesoria"));
const community = courses.filter(is("comunidad"));
const programs = courses.filter((c) => ![books, advice, community].some((g) => g.includes(c)));

let n = 0;
const catalog = [
  section("Cursos y Diplomados", programs, n),
  section("Libros y Guías", books, (n += programs.length)),
  section("Asesorías y Mentorías", advice, (n += books.length)),
  section("Comunidad", community, (n += advice.length)),
]
  .filter(Boolean)
  .join("\n");

const text = `# UVA — Unidad Vectorial de Arquitectura

> Plataforma profesional de arquitectura, diseño y educación en Colombia. +13 años de experiencia, +10,000 estudiantes formados, +50 proyectos ejecutados.

<!-- Archivo generado por scripts/generate-llms.mts (npm run llms). No editar a mano. -->

## Sobre UVA

UVA Arquitectura (Unidad Vectorial de Arquitectura) es una empresa colombiana fundada por el arquitecto Sebastián Arias Duque. Ofrece formación profesional online para arquitectos y diseñadores, servicios de diseño y consultoría arquitectónica, y produce contenido educativo a través de su podcast "Píldora UVA".

**Sitio web:** ${BASE_URL}
**Contacto WhatsApp:** ${WHATSAPP_GENERAL}
**Instagram:** https://www.instagram.com/uvarquitectura/
**YouTube:** https://www.youtube.com/@uvarquitectura

${catalog}
## Servicios de Arquitectura

UVA ofrece servicios profesionales de arquitectura en Colombia:

- **Consultoría en proyectos** — Acompañamiento técnico y estratégico
- **Diseño arquitectónico** — Conceptualización y desarrollo integral
- **Diseño urbano** — Planificación y espacio público sostenible
- **Desarrollo constructivo** — Detalle técnico y coordinación para ejecución
- **Diseño interior** — Espacios funcionales y estéticos
- **Diseño de marca y concepto** — Identidad visual para proyectos
- **Asesorías 1 a 1** — Sesiones personalizadas

**URL de servicios:** ${BASE_URL}/servicios

## Podcast

**Píldora UVA** — Podcast sobre arquitectura, diseño, productividad y negocios.
- YouTube: https://www.youtube.com/@uvarquitectura
- Spotify: disponible como "Píldora UVA"

## Contacto

- **WhatsApp general:** ${WHATSAPP_GENERAL}
- **Web de contacto:** ${BASE_URL}/contacto
- **Instagram:** https://www.instagram.com/uvarquitectura/
`;

writeFileSync(new URL("../public/llms.txt", import.meta.url), text, "utf8");
console.log(`public/llms.txt generado: ${courses.length} productos.`);
