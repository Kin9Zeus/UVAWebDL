"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/cursos", label: "Academia" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/podcast", label: "Podcast" },
  { href: "/youtube", label: "YouTube" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/servicios", label: "Servicios" },
];

export default function Nav() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const open = openPath === pathname; // se cierra solo al cambiar de ruta
  // El listado de la Academia es oscuro: la barra se adapta para no chocar con él.
  const dark = pathname === "/cursos";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        dark
          ? scrolled
            ? "bg-[#0b0b0c]/90 backdrop-blur-xl border-b border-white/10"
            : "bg-[#0b0b0c]/70 backdrop-blur-md border-b border-transparent"
          : scrolled
            ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border-b border-black/[0.03]"
            : "bg-white/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-500 ${scrolled ? "py-2.5" : "py-3.5"}`}>
        {/* Logo */}
        <Link
          href="/"
          aria-label="Inicio UVA"
          className="flex items-center group"
        >
          <Image
            src="/logo-uva.png"
            alt="Logo UVA"
            width={120}
            height={120}
            className={`w-auto transition-all duration-500 group-hover:opacity-80 ${scrolled ? "h-7 md:h-8" : "h-8 md:h-10"} ${dark ? "brightness-0 invert" : ""}`}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-2.5 lg:px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                isActive(link.href)
                  ? dark
                    ? "text-[#f3c609]"
                    : "text-[var(--color-secondary)]"
                  : dark
                    ? "text-white/70 hover:text-white hover:bg-white/10"
                    : "text-[var(--neutral-600)] hover:text-[var(--foreground)] hover:bg-black/[0.03]"
              }`}
            >
              {link.label}
              {/* Active indicator dot */}
              {isActive(link.href) && (
                <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full animate-scale-in ${dark ? "bg-[#f3c609]" : "bg-[var(--color-secondary)]"}`} />
              )}
            </Link>
          ))}
          {/* CTA Contact */}
          <Link
            href="/contacto"
            className={`ml-2 px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              dark
                ? "bg-[#f3c609] text-black hover:-translate-y-[1px] hover:bg-[#ffe570]"
                : isActive("/contacto")
                  ? "bg-[var(--color-secondary)] text-white shadow-[var(--shadow-glow)]"
                  : "bg-[var(--color-secondary)] text-white hover:shadow-[var(--shadow-glow)] hover:-translate-y-[1px]"
            }`}
          >
            Contacto
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg border transition-colors ${dark ? "border-white/25 bg-white/5 hover:bg-white/15" : "border-[var(--neutral-200)] bg-white/80 hover:bg-[var(--neutral-100)]"}`}
          onClick={() => setOpenPath(open ? null : pathname)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`block h-[1.5px] ${dark ? "bg-white" : "bg-[var(--foreground)]"} rounded-full transition-all duration-300 origin-center ${
                open ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] ${dark ? "bg-white" : "bg-[var(--foreground)]"} rounded-full transition-all duration-300 ${
                open ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] ${dark ? "bg-white" : "bg-[var(--foreground)]"} rounded-full transition-all duration-300 origin-center ${
                open ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className={`md:hidden animate-slide-down border-t backdrop-blur-xl ${dark ? "border-white/10 bg-[#0b0b0c]/95" : "border-black/[0.03] bg-white/95"}`}>
          <nav className="mx-auto max-w-7xl px-4 py-4 grid gap-1 stagger-children">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(link.href)
                    ? dark
                      ? "bg-white/10 text-[#f3c609]"
                      : "bg-[var(--color-secondary)]/5 text-[var(--color-secondary)]"
                    : dark
                      ? "text-white/80 hover:bg-white/10"
                      : "text-[var(--neutral-700)] hover:bg-[var(--neutral-100)]"
                }`}
              >
                {isActive(link.href) && (
                  <span className={`w-1.5 h-1.5 rounded-full ${dark ? "bg-[#f3c609]" : "bg-[var(--color-secondary)]"}`} />
                )}
                {link.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              className={`mt-2 flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium ${dark ? "bg-[#f3c609] text-black" : "bg-[var(--color-secondary)] text-white"}`}
            >
              Contacto
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}