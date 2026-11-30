import { describe, it, expect, vi, beforeEach } from "vitest";

// Simula el navegador mínimo que usa consent.ts (window, localStorage, gtag, fbq).
function installWindow() {
  const store = new Map<string, string>();
  const win = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    },
    gtag: vi.fn(),
    fbq: vi.fn(),
    dataLayer: [] as unknown[],
  });
  vi.stubGlobal("window", win);
  return win;
}

describe("consentimiento de cookies", () => {
  let win: ReturnType<typeof installWindow>;
  let consent: typeof import("@/lib/analytics/consent");

  beforeEach(async () => {
    win = installWindow();
    consent = await import("@/lib/analytics/consent");
  });

  it("sin decisión guardada devuelve null", () => {
    expect(consent.getConsent()).toBeNull();
  });

  it("aceptar: guarda, activa Google y el Pixel, y avisa a los suscriptores", () => {
    const listener = vi.fn();
    consent.subscribeConsent(listener);
    consent.setConsent("granted");

    expect(consent.getConsent()).toBe("granted");
    expect(win.gtag).toHaveBeenCalledWith("consent", "update", expect.objectContaining({ ad_storage: "granted", analytics_storage: "granted" }));
    expect(win.fbq).toHaveBeenCalledWith("consent", "grant");
    expect(win.dataLayer).toContainEqual({ event: "consent_update" });
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("rechazar: guarda y mantiene todo denegado", () => {
    consent.setConsent("denied");
    expect(consent.getConsent()).toBe("denied");
    expect(win.gtag).toHaveBeenCalledWith("consent", "update", expect.objectContaining({ ad_storage: "denied" }));
    expect(win.fbq).toHaveBeenCalledWith("consent", "revoke");
  });

  it("gestionar cookies: olvida la decisión y pausa el seguimiento", () => {
    consent.setConsent("granted");
    win.fbq.mockClear();
    consent.resetConsent();

    expect(consent.getConsent()).toBeNull();
    expect(win.fbq).toHaveBeenCalledWith("consent", "revoke");
  });

  it("deja de avisar al darse de baja", () => {
    const listener = vi.fn();
    const off = consent.subscribeConsent(listener);
    off();
    consent.setConsent("granted");
    expect(listener).not.toHaveBeenCalled();
  });
});
