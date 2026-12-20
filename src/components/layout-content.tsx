"use client";

import { usePathname } from "next/navigation";

/**
 * Contenedor de todas las rutas. La barra, el pie y el <main> de cada página los pone su propio
 * <SiteShell> (cada página monta su marco para que el motor de movimiento se inicie con ella).
 * Las landings de Academia son pantallas completas con su barra y pie propios, pero no traen
 * <main>: se lo ponemos aquí. Son todas las rutas bajo "/cursos/" (no el listado "/cursos") y
 * la landing de la comunidad.
 */
export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isCourseLanding = (pathname?.startsWith("/cursos/") && pathname !== "/cursos") || pathname === "/comunidad";
  const Tag = isCourseLanding ? "main" : "div";

  return <Tag className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">{children}</Tag>;
}
