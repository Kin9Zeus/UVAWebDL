import Image from "next/image";
import Link from "next/link";
import { Headline, Reveal, type HeadlineLine } from "@/components/academy/kit";
import Lasso from "./lasso";

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export type TileTone = "cobalt" | "tomato" | "lime" | "photo" | "mesh" | "paper" | "green" | "pink" | "cyan";

/**
 * Pieza de "feed": un cartel cuadrado-vertical con un campo de color (o una foto), una palabra
 * grande en cajas de marcador, una nota breve y una lista menuda abajo a la izquierda.
 * Es un enlace completo (un solo destino por pieza).
 */
export default function PostTile({
  href,
  tone,
  tag,
  lines,
  note,
  list,
  img,
  alt = "",
  delay = 0,
  lasso,
}: {
  href: string;
  tone: TileTone;
  tag: string;
  lines: HeadlineLine[];
  note: string;
  list?: string[];
  img?: string;
  alt?: string;
  delay?: number;
  lasso?: "loop" | "poly" | "under";
}) {
  const inner = (
    <>
      {img && <Image className="st-tile__img" src={img} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" />}
      {tone === "mesh" && <span className="st-tile__rings ac-loop" aria-hidden="true" />}
      <div className="st-tile__top">
        <span className="st-tile__tag">{tag}</span>
        <Headline as="h3" size="md" lines={lines} />
      </div>
      <div className="st-tile__bot">
        <p className="st-tile__note">{note}</p>
        {list && (
          <p className="st-tile__list">
            {list.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        )}
      </div>
      <span className="st-tile__go" aria-hidden="true">
        <Arrow />
      </span>
      {lasso && <Lasso kind={lasso} className={`st-tile__lasso st-tile__lasso--${lasso}`} />}
    </>
  );
  return (
    <Reveal v="up" d={delay}>
      <Link href={href} className={`st-tile st-tile--${tone}`}>
        {inner}
      </Link>
    </Reveal>
  );
}
