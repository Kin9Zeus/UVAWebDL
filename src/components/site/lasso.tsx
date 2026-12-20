"use client";

import { useRef, type CSSProperties } from "react";
import { useReveal } from "@/components/academy/kit";

/** Trazos a mano. `loop` rodea una palabra; `poly` es el polígono angular de los carteles; `under` subraya. */
const PATHS = {
  loop: { box: "0 0 400 170", d: "M38 96 C 22 34, 152 10, 262 18 S 394 62, 380 118 S 250 166, 128 156 S 6 126, 22 70 C 30 42, 96 22, 150 18" },
  poly: { box: "0 0 400 260", d: "M22 236 L 62 22 L 338 14 L 384 248" },
  under: { box: "0 0 400 40", d: "M6 24 C 70 8, 120 38, 200 22 S 330 8, 394 20" },
} as const;

export default function Lasso({
  kind = "loop",
  className = "",
  style,
}: {
  kind?: keyof typeof PATHS;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useReveal(ref);
  const p = PATHS[kind];
  return (
    <span ref={ref} className={`st-lasso ${className}`} style={style} aria-hidden="true">
      <svg viewBox={p.box} preserveAspectRatio="xMidYMid meet" focusable="false">
        <path d={p.d} pathLength="1" />
      </svg>
    </span>
  );
}
