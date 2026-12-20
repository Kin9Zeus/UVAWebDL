import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { courses } from "@/lib/data/courses";
import { landings } from "@/lib/data/landings";
import CourseLanding from "@/components/course-landing";
import LandingPageLibroClient from "@/components/landing-page-libro-client";
import LandingPageCadFeedClient from "@/components/landing-page-cad-feed-client";
import LandingPageAsesoriaClient from "@/components/landing-page-asesoria-client";
import LandingPageComunidadClient from "@/components/landing-page-comunidad-client";

const course = (id: string) => courses.find((c) => c.id === id)!;
const hash = (html: string) => createHash("sha256").update(html).digest("hex").slice(0, 16);

describe("landings migradas a CourseLanding", () => {
  it.each(Object.keys(landings))("%s: contenido, enlaces y precio", (id) => {
    const c = course(id);
    const data = landings[id];
    const html = renderToStaticMarkup(<CourseLanding course={c} data={data} />);

    expect(html).toContain(`href="${c.whatsappLink}"`); // botón de compra
    expect(html).toContain(`Ahorras $`); // ahorro calculado
    expect(html).toContain(`Precio Normal: $${data.pricing.anchor} USD`);
    expect(html).toContain(String(c.price));
    // un <details> por sesión del temario y uno por pregunta frecuente
    const details = (html.match(/<details/g) ?? []).length;
    expect(details).toBe((c.syllabus?.length ?? 0) + (data.faq?.length ?? 0));
    // la vista previa no debe depender de variables ausentes
    expect(html).toContain(`--accent:${data.theme.accent}`);
    expect(html).not.toMatch(/undefined|\[object Object\]/);
  });

  // Huella del HTML de cada landing: avisa de cualquier cambio no intencionado.
  // Si el cambio es voluntario, actualizar con: npx vitest run -u
  it.each(Object.keys(landings))("%s: huella del HTML", (id) => {
    const html = renderToStaticMarkup(<CourseLanding course={course(id)} data={landings[id]} />);
    expect(hash(html)).toMatchSnapshot();
  });
});

describe("landings con layout propio", () => {
  const cases: [string, string][] = [
    ["libro-vendiendo-arquitectura", renderToStaticMarkup(<LandingPageLibroClient course={course("libro-vendiendo-arquitectura")} />)],
    ["libro-del-cad-al-feed", renderToStaticMarkup(<LandingPageCadFeedClient course={course("libro-del-cad-al-feed")} />)],
    ["asesoria-personalizada", renderToStaticMarkup(<LandingPageAsesoriaClient course={course("asesoria-personalizada")} />)],
    ["comunidad-discord", renderToStaticMarkup(<LandingPageComunidadClient />)],
  ];

  it.each(cases)("%s: enlace de compra vigente y huella", (id, html) => {
    expect(html).toContain(course(id).whatsappLink!);
    expect(html).not.toMatch(/undefined|\[object Object\]/);
    expect(hash(html)).toMatchSnapshot();
  });
});
