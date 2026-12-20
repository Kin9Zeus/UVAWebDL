import { courses } from "@/lib/data/courses";
import AcademyHub from "@/components/academy/hub";
import JsonLd from "@/components/json-ld";
import { ACADEMIA_FAQ } from "@/lib/data/academia-faq";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

/**
 * Hub de la Academia. Es un componente de servidor a propósito: el catálogo completo
 * llega ya renderizado en el HTML (SEO y lectores de IA) y solo el filtro/búsqueda
 * se hidrata en el cliente.
 */
export default function CursosPage() {
  // Datos estructurados propios del hub (las landings llevan los suyos): migas de pan y
  // preguntas frecuentes, con el mismo texto que ve la persona.
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Academia", item: `${BASE_URL}/cursos` },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ACADEMIA_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={faq} />
      <AcademyHub courses={courses} />
    </>
  );
}
