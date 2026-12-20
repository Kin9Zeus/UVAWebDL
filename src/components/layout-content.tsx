"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Nav from "@/components/nav";
import Footer from "@/components/footer";

export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Las landings de Academia son pantallas completas con su propia barra y pie:
  // cualquier ruta bajo "/cursos/" (no el listado "/cursos") y la landing de la comunidad.
  const isCourseLanding = (pathname?.startsWith("/cursos/") && pathname !== "/cursos") || pathname === "/comunidad";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)]">
      {!isCourseLanding && <Nav />}
      <main className="flex-1">
        {children}
      </main>
      {!isCourseLanding && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </div>
  );
}
