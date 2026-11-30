import { courses } from "@/lib/data/courses";
import { landings } from "@/lib/data/landings";
import CourseLanding from "@/components/course-landing";
import JsonLd from "@/components/json-ld";
import { buildCourseMetadata, buildCourseJsonLd } from "@/lib/seo";

const SLUG = "revit-arquitectura";
const course = courses.find((c) => c.id === SLUG)!;

export const metadata = buildCourseMetadata(
  course,
  SLUG,
  "Diplomado en Autodesk Revit — Arquitectura desde Cero"
);

export default async function RevitPage() {
  if (!course) return <div>Curso no encontrado</div>;

  return (
    <>
      <JsonLd data={buildCourseJsonLd(course, SLUG)} />
      <CourseLanding course={course} data={landings[SLUG]} />
    </>
  );
}
