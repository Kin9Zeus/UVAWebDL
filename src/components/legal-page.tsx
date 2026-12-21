import type { ReactNode } from "react";

/** Estructura común de las páginas legales (privacidad, términos). */
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--neutral-500)]">Información legal</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">{title}</h1>
        <p className="mt-2 text-sm text-[var(--neutral-500)]">Última actualización: {updated}</p>
        <p className="mt-6 text-[var(--neutral-600)] leading-relaxed">{intro}</p>
        <div className="mt-10 space-y-10">{children}</div>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-[var(--foreground)]">{title}</h2>
      <div className="mt-3 space-y-3 text-[var(--neutral-600)] leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:underline [&_a]:text-[var(--color-secondary)]">
        {children}
      </div>
    </div>
  );
}
