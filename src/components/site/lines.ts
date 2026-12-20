import type { HeadlineLine } from "@/components/academy/kit";

/**
 * Parte un título largo en líneas cortas (cada una será una caja del titular).
 * Las líneas pares se pintan con el texto rojo para que el cartel no sea monótono.
 */
export function splitLines(text: string, max = 15): HeadlineLine[] {
  const out: string[] = [];
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const last = out[out.length - 1];
    if (last !== undefined && (last + " " + w).length <= max) out[out.length - 1] = last + " " + w;
    else out.push(w);
  }
  return out.map((t, i) => (i % 2 ? { t, k: "red" as const } : t));
}
