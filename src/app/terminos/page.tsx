import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { WHATSAPP_GENERAL } from "@/lib/contact";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Términos de uso y condiciones de compra",
  description:
    "Condiciones de uso del sitio de UVA — Unidad Vectorial de Arquitectura y de la compra de cursos, libros, asesorías y servicios.",
  alternates: { canonical: `${BASE_URL}/terminos` },
};

/*
 * BORRADOR para revisión legal antes de publicar en producción. No se inventan políticas que el negocio
 * no haya definido: reembolsos, garantías y plazos de acceso se remiten al asesor antes del pago.
 * Confirmar con UVA si existe una política escrita de reembolsos/garantía para añadirla aquí.
 */
export default function TerminosPage() {
  return (
    <LegalPage
      title="Términos de uso y condiciones de compra"
      updated="30 de noviembre de 2026"
      intro="Al usar este sitio aceptas estas condiciones. Si no estás de acuerdo con ellas, te pedimos que no lo utilices."
    >
      <LegalSection title="1. Quiénes somos">
        <p>
          Este sitio pertenece a <strong>UVA — Unidad Vectorial de Arquitectura</strong>, Pereira, Risaralda, Colombia. Ofrecemos cursos y diplomados, libros digitales, asesorías, una comunidad de arquitectos y servicios de arquitectura.
        </p>
      </LegalSection>

      <LegalSection title="2. Información del sitio">
        <p>
          Hacemos lo posible por mantener actualizados los contenidos, precios y fechas, pero pueden cambiar sin previo aviso. Los precios se expresan en dólares estadounidenses (USD), salvo que se indique otra cosa. El asistente virtual es una ayuda informativa: puede equivocarse y no reemplaza la confirmación de un asesor.
        </p>
      </LegalSection>

      <LegalSection title="3. Cómo se realiza la compra">
        <ul>
          <li>El sitio no cobra en línea. Los botones de compra abren una conversación de WhatsApp con un asesor de UVA.</li>
          <li>El asesor te informa los medios de pago disponibles, las fechas y el acceso, y confirma tu inscripción cuando se recibe el pago.</li>
          <li>Las condiciones específicas de cada programa (fechas, modalidad, acceso, grabaciones, garantías y reembolsos) se informan antes de que pagues.</li>
        </ul>
        <p>
          Canal oficial de contacto:{" "}
          <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer">WhatsApp</a>. Desconfía de cualquier otro medio que se haga pasar por UVA.
        </p>
      </LegalSection>

      <LegalSection title="4. Propiedad intelectual">
        <p>
          Los textos, imágenes, videos, marcas, libros y materiales de los cursos son de UVA o de sus autores y están protegidos por las normas de propiedad intelectual. No puedes copiarlos, redistribuirlos, revenderlos ni compartir tu acceso sin autorización escrita.
        </p>
      </LegalSection>

      <LegalSection title="5. Uso adecuado">
        <p>
          No uses el sitio para actividades ilícitas, para enviar contenido malicioso ni para sobrecargarlo con envíos automatizados. Podemos bloquear el acceso a quien incumpla estas condiciones.
        </p>
      </LegalSection>

      <LegalSection title="6. Responsabilidad">
        <p>
          El contenido formativo es de carácter educativo y no garantiza resultados económicos o profesionales concretos, que dependen de cada persona. En la medida permitida por la ley, UVA no responde por daños indirectos derivados del uso del sitio ni por enlaces o contenidos de terceros (YouTube, Spotify, redes sociales).
        </p>
      </LegalSection>

      <LegalSection title="7. Datos personales">
        <p>
          El tratamiento de tus datos se rige por nuestra <Link href="/privacidad">política de tratamiento de datos personales</Link>.
        </p>
      </LegalSection>

      <LegalSection title="8. Ley aplicable">
        <p>
          Estas condiciones se rigen por las leyes de la República de Colombia. Cualquier controversia se someterá a los jueces competentes de Pereira, sin perjuicio de los derechos que la ley reconoce a los consumidores.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
