/**
 * Estado del consentimiento de cookies (banner "Aceptar todas" / "Rechazar").
 * Se guarda en localStorage.cookie_consent y se notifica a los componentes
 * con un evento, para activar o desactivar el Pixel de Meta sin recargar.
 */
export type ConsentState = "granted" | "denied" | null;

const KEY = "cookie_consent";
const EVENT = "uva:consent-change";

type TrackingWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(KEY);
  return value === "granted" || value === "denied" ? value : null;
}

/** Aplica la decisión a las herramientas ya cargadas en la página. */
function applyToTrackers(value: "granted" | "denied") {
  const w = window as TrackingWindow;
  w.gtag?.("consent", "update", {
    ad_storage: value,
    analytics_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
  if (value === "granted") w.dataLayer?.push({ event: "consent_update" });
  // Si el Pixel ya se cargó en esta visita, se pausa o se reanuda; si no, FacebookPixel lo cargará al aceptar.
  w.fbq?.("consent", value === "granted" ? "grant" : "revoke");
}

export function setConsent(value: "granted" | "denied"): void {
  window.localStorage.setItem(KEY, value);
  applyToTrackers(value);
  window.dispatchEvent(new Event(EVENT));
}

/** "Gestionar cookies": olvida la decisión, pausa el seguimiento y vuelve a mostrar el banner. */
export function resetConsent(): void {
  window.localStorage.removeItem(KEY);
  applyToTrackers("denied");
  window.dispatchEvent(new Event(EVENT));
}

/** Para useSyncExternalStore. */
export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
