import { Suspense } from "react";
import { courses } from "@/lib/data/courses";
import { landings } from "@/lib/data/landings";
import CourseLanding from "@/components/course-landing";
import JsonLd from "@/components/json-ld";
import { buildCourseMetadata, buildCourseJsonLd } from "@/lib/seo";

const SLUG = "diplomado-d5-render";
const course = courses.find((c) => c.id === SLUG)!;

export const metadata = buildCourseMetadata(
  course,
  SLUG,
  "Diplomado en D5 Render — Visualización Arquitectónica"
);

export default async function DiplomadoD5RenderPage() {
  if (!course) return <div>Curso no encontrado</div>;

  return (
    <>
      <JsonLd data={buildCourseJsonLd(course, SLUG)} />
      <Suspense fallback={<div>Cargando...</div>}>
        <CourseLanding course={course} data={landings[SLUG]} />
      </Suspense>
    </>
  );
}
