"use client";

import { useState, useCallback, useEffect, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Project } from "@/lib/data/projects";
import { Headline, Reveal } from "@/components/academy/kit";
import { splitLines } from "@/components/site/lines";

type CSSVars = CSSProperties & Record<`--${string}`, string | number | undefined>;

/* ─── Lightbox ──────────────────────────────────────────────
   Se pinta en un portal sobre <body>: la raíz `.ac` crea su propio contexto de apilamiento y
   dejaría el visor por debajo del chat y del aviso de cookies (que viven fuera de ella). */

function Lightbox({
  images,
  projectName,
  initialIndex,
  onClose,
}: {
  images: string[];
  projectName: string;
  initialIndex: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(initialIndex);

  const goNext = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);
  const goPrev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    // Lock scroll on both html and body to prevent any bleed-through
    const html = document.documentElement;
    const scrollY = window.scrollY;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, goNext, goPrev]);

  return createPortal(
    <div className="st-lb" role="dialog" aria-modal="true" aria-label={`Galería de ${projectName}`}>
      <div className="st-lb__bg" onClick={onClose} />

      <button type="button" onClick={onClose} className="st-lb__btn st-lb__close" aria-label="Cerrar galería">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>

      <div className="st-lb__count">
        <b>{String(current + 1).padStart(2, "0")}</b>
        <span> / {String(images.length).padStart(2, "0")}</span>
      </div>

      <button type="button" onClick={goPrev} className="st-lb__btn st-lb__prev" aria-label="Imagen anterior">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </button>

      <div className="st-lb__img">
        <Image
          src={images[current]}
          alt={`${projectName} — imagen ${current + 1}`}
          fill
          sizes="90vw"
          draggable={false}
        />
      </div>

      <button type="button" onClick={goNext} className="st-lb__btn st-lb__next" aria-label="Imagen siguiente">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </button>

      <div className="st-lb__strip">
        {images.map((src, i) => (
          <button
            type="button"
            key={src}
            onClick={() => setCurrent(i)}
            className={i === current ? "is-on" : undefined}
            aria-label={`Ver imagen ${i + 1}`}
            aria-current={i === current}
          >
            <Image src={src} alt="" fill sizes="48px" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}

/* ─── Tarjeta de proyecto ─────────────────────────────────── */

const INITIAL_GALLERY_COUNT = 6;
const PROJECT_COLORS = ["var(--cobalt)", "var(--tomato-bg)", "var(--green)", "var(--pink)", "var(--cyan)"];


export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredImage = project.images[0];
  const galleryImages = project.images.slice(1);
  const visibleGallery = expanded ? galleryImages : galleryImages.slice(0, INITIAL_GALLERY_COUNT);
  const hiddenCount = galleryImages.length - INITIAL_GALLERY_COUNT;
  const isEven = index % 2 === 0;
  const color = PROJECT_COLORS[index % PROJECT_COLORS.length];

  return (
    <>
      <article className="st-proj" id={`project-${project.id}`} style={{ "--pc": color } as CSSVars}>
        {/* ─── Foto principal + ficha ─── */}
        <div className={`st-proj__top ${isEven ? "" : "st-proj__top--rev"}`}>
          <Reveal v={isEven ? "left" : "right"} className="st-proj__vis">
            <div className="st-stk" style={{ "--r": isEven ? "-1.6deg" : "1.6deg" } as CSSVars}>
              <div
                className="st-sticker st-proj__main"
                style={{ aspectRatio: "4 / 3" }}
                onClick={() => setLightboxIndex(0)}
                role="button"
                tabIndex={0}
                aria-label={`Ver galería de ${project.name}`}
                onKeyDown={(e) => e.key === "Enter" && setLightboxIndex(0)}
              >
                <Image
                  src={featuredImage}
                  alt={`${project.name} — imagen principal`}
                  fill
                  sizes="(max-width: 960px) 100vw, 50vw"
                  priority={index < 2}
                />
                <span className="st-proj__zoom" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 8v6" /><path d="M8 11h6" /></svg>
                </span>
              </div>
              <span className="st-tag st-tag--sun" style={{ left: "-0.5rem", top: "-0.8rem", "--tr": "-3deg" } as CSSVars}>
                {project.images.length} fotos
              </span>
            </div>
          </Reveal>

          <div className="st-proj__info">
            <div className="st-proj__meta">
              <span className="st-proj__n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {project.category && <span className="st-tag st-tag--static">{project.category}</span>}
            </div>
            <Headline as="h2" size="lg" lines={splitLines(project.name)} />
            <Reveal v="up" d={120}>
              <p className="st-proj__desc">{project.description}</p>
            </Reveal>
            <Reveal v="up" d={200}>
              <button type="button" onClick={() => setLightboxIndex(0)} className="ac-btn ac-btn--ink">
                <span>Ver galería completa</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              </button>
            </Reveal>
          </div>
        </div>

        {/* ─── Galería ─── */}
        <div className="st-proj__gal">
          {/* Escritorio: mosaico */}
          <div className="st-proj__bento">
            {visibleGallery.map((src, idx) => {
              const isLarge = idx < 2;
              return (
                <figure
                  key={src}
                  className={`st-proj__ph ${isLarge && idx === 0 ? "is-big" : ""} ${isLarge && idx === 1 ? "is-tall" : ""}`}
                  onClick={() => setLightboxIndex(idx + 1)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ver imagen ${idx + 2} de ${project.name}`}
                  onKeyDown={(e) => e.key === "Enter" && setLightboxIndex(idx + 1)}
                >
                  <div style={{ aspectRatio: isLarge ? (idx === 0 ? "1 / 1" : "3 / 4") : "4 / 3" }}>
                    <Image
                      src={src}
                      alt={`${project.name} — imagen ${idx + 2}`}
                      fill
                      sizes={isLarge ? "(max-width: 1024px) 50vw, 33vw" : "(max-width: 1024px) 33vw, 25vw"}
                      loading="lazy"
                    />
                  </div>
                </figure>
              );
            })}

            {!expanded && hiddenCount > 0 && (
              <button type="button" onClick={() => setExpanded(true)} className="st-proj__more" style={{ aspectRatio: "4 / 3" }}>
                <span className="st-proj__more-n">+{hiddenCount}</span>
                <span>Ver más fotos</span>
              </button>
            )}
          </div>

          {/* Móvil: tira horizontal */}
          <div className="st-proj__strip">
            {galleryImages.map((src, idx) => (
              <div
                key={src}
                className="st-proj__sl"
                onClick={() => setLightboxIndex(idx + 1)}
                role="button"
                tabIndex={0}
                aria-label={`Ver imagen ${idx + 2} de ${project.name}`}
                onKeyDown={(e) => e.key === "Enter" && setLightboxIndex(idx + 1)}
              >
                <div style={{ aspectRatio: "4 / 3" }}>
                  <Image src={src} alt={`${project.name} — imagen ${idx + 2}`} fill sizes="280px" loading="lazy" />
                </div>
              </div>
            ))}
          </div>

          {expanded && hiddenCount > 0 && (
            <div className="st-proj__less">
              <button type="button" onClick={() => setExpanded(false)} className="ac-btn ac-btn--ghost">
                <span>Mostrar menos</span>
              </button>
            </div>
          )}
        </div>
      </article>

      {lightboxIndex !== null && (
        <Lightbox
          images={project.images}
          projectName={project.name}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
