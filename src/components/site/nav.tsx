"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionToggle } from "@/components/academy/kit";

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/cursos", label: "Academia" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/podcast", label: "Podcast" },
  { href: "/youtube", label: "YouTube" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/servicios", label: "Servicios" },
];

/** Colores de las cajas del menú móvil (una por enlace, como una pila de carteles). */
const SHEET_COLORS = ["var(--cream)", "var(--sun)", "var(--cream)", "var(--blush)", "var(--cream)", "var(--sun)", "var(--cream)"];

export default function SiteNav() {
  const pathname = usePathname();
  // El menú se cierra solo al cambiar de ruta: se guarda la ruta en la que se abrió.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const close = () => setOpenPath(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !!pathname?.startsWith(href));

  return (
    <>
      <header className="ac-bar st-nav">
        <div className="ac-wrap ac-bar__row">
          <Link href="/" aria-label="UVA — ir al inicio" className="ac-bar__logo">
            <Image src="/logo-uva.png" alt="UVA" width={120} height={120} priority />
          </Link>
          <nav className="st-nav__links" aria-label="Principal">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : undefined} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <span className="ac-bar__sp" />
          <MotionToggle />
          <Link href="/contacto" className="ac-btn st-nav__cta">
            Contacto
          </Link>
          <button
            type="button"
            className="st-burger"
            aria-expanded={open}
            aria-controls="st-sheet"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="st-burger__ic" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="st-burger__t">{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </header>

      {open && (
        <div className="st-sheet" id="st-sheet">
          <nav aria-label="Menú">
            {[...NAV_LINKS, { href: "/contacto", label: "Contacto" }].map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                aria-current={isActive(l.href) ? "page" : undefined}
                className="st-sheet__a"
                style={{ "--i": i, "--bx": SHEET_COLORS[i % SHEET_COLORS.length] } as React.CSSProperties}
              >
                <span>{l.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
