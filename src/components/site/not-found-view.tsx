"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SiteShell from "./shell";
import { Arrow } from "./tile";
import { Headline, Magnetic } from "@/components/academy/kit";

/** Vista del 404. Bajo "/cursos/…" el contenedor raíz ya pone el <main>, así que aquí no se duplica. */
export default function NotFoundView() {
  const pathname = usePathname();
  const wrapped = (pathname?.startsWith("/cursos/") && pathname !== "/cursos") || pathname === "/comunidad";
  return (
    <SiteShell landmark={!wrapped} cursor={false}>
      <section className="ac-sec ac-sec--tomato st-404">
        <p className="st-404__n" aria-hidden="true">
          404
        </p>
        <div className="ac-wrap st-404__in">
          <Headline as="h1" size="xxl" lines={["Página", { t: "no", s: true }, { t: "encontrada", k: "hot" }]} />
          <p className="ac-lead">El enlace está roto o la página cambió de lugar. Vuelve al inicio o explora los diplomados.</p>
          <div className="ac-cta-row">
            <Magnetic>
              <Link href="/" className="ac-btn ac-btn--lg">
                <span>Ir al inicio</span>
                <Arrow />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/cursos" className="ac-btn ac-btn--lg ac-btn--cream">
                <span>Ver diplomados</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
