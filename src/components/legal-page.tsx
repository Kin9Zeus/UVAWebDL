import type { ReactNode } from "react";
import SiteShell from "@/components/site/shell";
import { Headline } from "@/components/academy/kit";
import { splitLines } from "@/components/site/lines";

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
    <SiteShell cursor={false}>
      <section className="ac-sec ac-sec--cream st-legal">
        <div className="ac-wrap st-legal__in">
          <p className="ac-pill">Información legal</p>
          <Headline as="h1" size="md" lines={splitLines(title, 24)} />
          <p className="st-legal__upd">Última actualización: {updated}</p>
          <p className="st-legal__intro">{intro}</p>
          <div className="st-legal__body">{children}</div>
        </div>
      </section>
    </SiteShell>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="st-legal__sec">
      <h2>{title}</h2>
      <div className="st-legal__tx">{children}</div>
    </div>
  );
}
