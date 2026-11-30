/**
 * Estado del consentimiento de cookies (banner "Aceptar todas" / "Rechazar").
 * Se guarda en localStorage.cookie_consent y se notifica a los componentes
 * con un evento, para activar el Pixel de Meta sin recargar la página.
 */
export type ConsentState = "granted" | "denied" | null;

const KEY = "cookie_consent";
const EVENT = "uva:consent-change";

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function setConsent(value: "granted" | "denied"): void {
  window.localStorage.setItem(KEY, value);
  window.dispatchEvent(new Event(EVENT));
}

/** Para useSyncExternalStore. */
export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
