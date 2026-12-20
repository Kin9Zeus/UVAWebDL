import type { ReactNode } from "react";

/** Resalte tipo marcador sobre una frase corta (el trazo se anima al entrar en pantalla). */
export function Mark({ children }: { children: ReactNode }) {
  return <span className="ac-mark">{children}</span>;
}

/** Texto en el color de acento del programa. */
export function Hot({ children }: { children: ReactNode }) {
  return <span className="ac-hot">{children}</span>;
}
