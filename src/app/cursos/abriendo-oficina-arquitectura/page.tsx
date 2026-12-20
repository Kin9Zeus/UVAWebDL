import { courses } from "@/lib/data/courses";
import { landings } from "@/lib/data/landings";
import CourseLanding from "@/components/course-landing";
import JsonLd from "@/components/json-ld";
import { buildCourseMetadata, buildCourseJsonLd } from "@/lib/seo";

const SLUG = "abriendo-oficina-arquitectura";
const course = courses.find((c) => c.id === SLUG)!;

export const metadata = buildCourseMetadata(
  course,
  SLUG,
  "Diplomado: Abriendo tu Oficina de Arquitectura — UVA"
);

export default async function AbriendoOficinaArquitecturaPage() {
  if (!course) return <div>Curso no encontrado</div>;

  return (
    <>
      <JsonLd data={buildCourseJsonLd(course, SLUG)} />
      <CourseLanding course={course} data={landings[SLUG]} />
    </>
  );
}
