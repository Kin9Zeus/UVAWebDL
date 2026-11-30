import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { WHATSAPP_GENERAL } from "@/lib/contact";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description:
    "Cómo UVA — Unidad Vectorial de Arquitectura recoge, usa y protege tus datos personales, qué cookies utiliza y cómo ejercer tus derechos (Ley 1581 de 2012).",
  alternates: { canonical: `${BASE_URL}/privacidad` },
};

/*
 * BORRADOR para revisión legal antes de publicar en producción. Puntos que el equipo debe completar o confirmar:
 *  - Correo electrónico oficial de UVA para peticiones, consultas y reclamos (hoy solo se indican WhatsApp y dirección).
 *  - Plazo de conservación de los datos de los formularios.
 *  - Proveedor y país donde se aloja la base de datos (MongoDB).
 *  - Si se registra la base de datos ante el RNBD de la SIC, cuando aplique por tamaño.
 */
export default function PrivacidadPage() {
  return (
    <LegalPage
      title="Política de tratamiento de datos personales"
      updated="30 de noviembre de 2026"
      intro="En UVA — Unidad Vectorial de Arquitectura cuidamos tus datos. Esta política explica qué información recogemos en este sitio, para qué la usamos, con quién la compartimos y cómo puedes ejercer tus derechos, de acuerdo con la Ley 1581 de 2012 y sus decretos reglamentarios (Colombia)."
    >
      <LegalSection title="1. Responsable del tratamiento">
        <p>
          <strong>UVA — Unidad Vectorial de Arquitectura</strong>, con domicilio en Calle 14 #23-71, Oficina 501, Edificio Alturia, Pereira, Risaralda, Colombia.
        </p>
        <p>
          Canal de contacto para consultas y solicitudes sobre tus datos:{" "}
          <a href={WHATSAPP_GENERAL} target="_blank" rel="noopener noreferrer">WhatsApp</a> o en nuestra oficina.
        </p>
      </LegalSection>

      <LegalSection title="2. Qué datos recogemos">
        <ul>
          <li>
            <strong>Formulario de servicios (/servicios):</strong> nombre, correo electrónico, teléfono, ciudad, mensaje, presupuesto estimado, plazo y medio de contacto preferido.
          </li>
          <li>
            <strong>Chat de asistencia:</strong> los mensajes que escribes. Te pedimos no incluir datos personales sensibles en ellos.
          </li>
          <li>
            <strong>WhatsApp:</strong> si nos escribes (por ejemplo, para comprar un curso), tratamos los datos que compartas en esa conversación.
          </li>
          <li>
            <strong>Datos de navegación</strong> mediante cookies y tecnologías similares, solo si los aceptas (ver sección 6).
          </li>
        </ul>
        <p>No recogemos datos sensibles ni de menores de edad de forma intencional.</p>
      </LegalSection>

      <LegalSection title="3. Para qué los usamos">
        <ul>
          <li>Responder tus solicitudes, enviarte propuestas o cotizaciones y gestionar la compra de cursos, libros y asesorías.</li>
          <li>Contactarte por el medio que indicaste.</li>
          <li>Medir y mejorar el sitio y nuestras campañas de publicidad (solo con tu consentimiento en lo relativo a cookies).</li>
          <li>Cumplir obligaciones legales.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Con quién compartimos los datos">
        <p>Usamos proveedores que tratan datos por cuenta de UVA:</p>
        <ul>
          <li><strong>Base de datos (MongoDB):</strong> almacena las solicitudes enviadas por el formulario.</li>
          <li>
            <strong>Meta (Facebook / Instagram / WhatsApp):</strong> si aceptas las cookies, el Pixel de Meta mide visitas y acciones. Además, al enviar el formulario de servicios enviamos a Meta, mediante su API de Conversiones, datos de contacto <em>cifrados (hash)</em> para medir el rendimiento de nuestras campañas. WhatsApp es el canal donde se cierran las compras.
          </li>
          <li><strong>Google:</strong> Google Analytics y Google Tag Manager (analítica, solo con tu consentimiento) y Google Gemini, que procesa los mensajes del chat para generar las respuestas.</li>
          <li><strong>YouTube y Spotify:</strong> contenido incrustado en las páginas de YouTube y Podcast.</li>
        </ul>
        <p>
          Varios de estos proveedores están fuera de Colombia (por ejemplo, en Estados Unidos), por lo que tus datos pueden ser transferidos o transmitidos internacionalmente. No vendemos tus datos.
        </p>
      </LegalSection>

      <LegalSection title="5. Tus derechos">
        <p>Como titular de los datos puedes, en cualquier momento:</p>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos.</li>
          <li>Solicitar prueba de la autorización que nos diste.</li>
          <li>Ser informado sobre el uso que damos a tus datos.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).</li>
          <li>Revocar la autorización y/o solicitar la supresión de tus datos, cuando no exista un deber legal de conservarlos.</li>
          <li>Acceder de forma gratuita a tus datos personales.</li>
        </ul>
        <p>
          Para ejercerlos, escríbenos por WhatsApp o en nuestra oficina indicando tu nombre y qué quieres hacer. Atenderemos las consultas dentro de los plazos de la ley (10 días hábiles, prorrogables) y los reclamos en un máximo de 15 días hábiles.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies y tecnologías similares">
        <p>
          Al entrar al sitio te mostramos un aviso de cookies. Hasta que aceptes, no cargamos el Pixel de Meta y Google funciona en modo restringido (sin cookies de publicidad ni de analítica). Puedes cambiar tu decisión en cualquier momento con el enlace <strong>«Gestionar cookies»</strong> del pie de página.
        </p>
        <ul>
          <li><strong>cookie_consent</strong> (almacenamiento local): recuerda tu decisión. Necesaria.</li>
          <li><strong>_ga, _ga_*</strong> (Google Analytics): estadísticas de uso. Requieren consentimiento.</li>
          <li><strong>_fbp, _fbc</strong> (Meta): medición de campañas publicitarias. Requieren consentimiento.</li>
        </ul>
        <p>
          Aunque rechaces las cookies, si envías el formulario de servicios enviaremos a Meta tus datos de contacto cifrados para medir nuestras campañas. Si prefieres que no lo hagamos, indícalo por WhatsApp y lo excluiremos.
        </p>
      </LegalSection>

      <LegalSection title="7. Seguridad y conservación">
        <p>
          Aplicamos medidas técnicas y organizativas razonables para proteger tus datos. Los conservamos mientras sean necesarios para las finalidades descritas y para cumplir obligaciones legales; después los eliminamos o anonimizamos.
        </p>
      </LegalSection>

      <LegalSection title="8. Cambios en esta política">
        <p>
          Podemos actualizar esta política; publicaremos la nueva versión en esta página con su fecha. Consulta también nuestros{" "}
          <Link href="/terminos">términos de uso</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
