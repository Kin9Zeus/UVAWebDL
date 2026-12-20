import { notFound } from "next/navigation";
import { courses } from "@/lib/data/courses";
import Rating from "@/components/rating";
import Syllabus from "@/components/syllabus";
import { buildCourseMetadata } from "@/lib/seo";
import type { Metadata } from "next";

/**
 * Ruta de respaldo. Todos los cursos del catálogo tienen su propia landing en
 * src/app/cursos/<slug>/, así que aquí solo llegan ids desconocidos (404) o
 * cursos nuevos que todavía no tienen landing dedicada.
 */
type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);
  if (!course) return { title: "Programa no encontrado" };
  return buildCourseMetadata(course, id);
}

export default async function CursoDetallePage({ params }: Props) {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  // 404 real (antes respondía 200 con un mensaje, lo que Google puede indexar como página válida).
  if (!course) notFound();

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-semibold text-[var(--color-tertiary)]">{course.title}</h1>
            <div className="mt-2 flex items-center gap-3">
              <Rating rating={course.rating} />
              <span className="text-sm text-neutral-600">Nivel {course.level} · {course.category}</span>
            </div>
            <p className="mt-6 text-neutral-700">{course.description}</p>

            {course.syllabus && <Syllabus syllabus={course.syllabus} isPurchased={false} />}
          </div>
          <aside className="rounded-lg border border-neutral-200 p-6 h-fit">
            <p className="text-sm text-neutral-600">Precio</p>
            <p className="text-2xl font-semibold text-[var(--color-tertiary)]">${course.price} USD</p>

            {course.whatsappLink ? (
              <a
                href={course.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center mt-4 w-full rounded-full bg-yellow-500 px-5 py-3 text-black font-bold hover:bg-yellow-400 transition-colors"
              >
                Comprar
              </a>
            ) : (
              <a
                href="/contacto"
                className="block text-center mt-4 w-full rounded-full bg-[var(--color-secondary)] px-5 py-3 text-white hover:opacity-90 transition-opacity"
              >
                Más Información
              </a>
            )}

            <p className="mt-4 text-xs text-neutral-500">
              {course.accessDuration || "Acceso válido por 6 meses"}. Certificado descargable.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
