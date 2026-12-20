"use client";

import { Suspense, type CSSProperties, type ReactNode } from "react";
import { AcademyShell } from "@/components/academy/kit";
import SiteNav from "./nav";
import SiteFooter from "./footer";
import "./site.css";

/**
 * Marco de cada página del sitio (todas menos las landings de la Academia, que traen el suyo).
 * Cada página monta SU propio marco: el observador de secciones "vivas" y el motor de movimiento
 * se inician al montar, así que no pueden vivir en un layout que persiste entre rutas.
 * Una sola barra con el control de animaciones (WCAG 2.2.2) sirve a todas las páginas.
 */
export default function SiteShell({
  children,
  cursor = true,
  style,
  className = "",
  landmark = true,
}: {
  children: ReactNode;
  /** El cursor propio se apaga en páginas con formularios. */
  cursor?: boolean;
  style?: CSSProperties;
  className?: string;
  /** false cuando una capa superior ya aporta el <main> (404 bajo /cursos/). */
  landmark?: boolean;
}) {
  const Body = landmark ? "main" : "div";
  return (
    <AcademyShell cursor={cursor} style={style} className={`st ${className}`}>
      <a className="st-skip" href="#contenido">
        Saltar al contenido
      </a>
      <SiteNav />
      <Body id="contenido">{children}</Body>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
    </AcademyShell>
  );
}
