import { describe, it, expect, vi, beforeEach } from "vitest";
import { createHash } from "node:crypto";
import {
  hashData,
  hashNormalized,
  normalizeCity,
  normalizeEmail,
  normalizeName,
  normalizePhone,
} from "@/lib/analytics/meta-capi";
import { createRateLimiter, clientIp } from "@/lib/rate-limit";
import { formatText } from "@/lib/chat-format";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

describe("normalización para Meta (antes de hashear)", () => {
  it("correo: sin espacios y en minúsculas", () => {
    expect(normalizeEmail("  Juan.Perez@Gmail.COM ")).toBe("juan.perez@gmail.com");
  });

  it("teléfono: solo dígitos; el móvil colombiano de 10 dígitos recibe el 57", () => {
    expect(normalizePhone("311 855 2276")).toBe("573118552276");
    expect(normalizePhone("+57 311-855-2276")).toBe("573118552276");
    expect(normalizePhone("0057 3118552276")).toBe("573118552276");
  });

  it("teléfono: no añade el 57 a números internacionales ni fijos", () => {
    expect(normalizePhone("+1 (305) 555-0100")).toBe("13055550100");
    expect(normalizePhone("606 123 4567")).toBe("6061234567");
  });

  it("nombre y ciudad", () => {
    expect(normalizeName("  María-José  ")).toBe("maríajosé");
    expect(normalizeCity("Medellín")).toBe("medellin");
    expect(normalizeCity("Santa Rosa de Cabal")).toBe("santarosadecabal");
  });

  it("hashNormalized: SHA-256 del valor normalizado; vacío → undefined", () => {
    expect(hashNormalized(" A@B.com ", normalizeEmail)).toBe(sha("a@b.com"));
    expect(hashNormalized("   ", normalizeEmail)).toBeUndefined();
    expect(hashNormalized(undefined, normalizeEmail)).toBeUndefined();
    expect(hashData("x")).toBe(sha("x"));
  });
});

describe("límite de peticiones por IP", () => {
  beforeEach(() => vi.useRealTimers());

  it("bloquea al superar el límite y es independiente por IP", () => {
    const limited = createRateLimiter({ limit: 3, windowMs: 1000 });
    expect([1, 2, 3, 4].map(() => limited("a"))).toEqual([false, false, false, true]);
    expect(limited("b")).toBe(false);
  });

  it("se reinicia al pasar la ventana", () => {
    vi.useFakeTimers();
    const limited = createRateLimiter({ limit: 1, windowMs: 1000 });
    limited("a");
    expect(limited("a")).toBe(true);
    vi.advanceTimersByTime(1001);
    expect(limited("a")).toBe(false);
    vi.useRealTimers();
  });

  it("poda: con miles de IPs distintas no crece sin límite ni falla", () => {
    const limited = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 5 });
    for (let i = 0; i < 50; i++) limited("ip" + i);
    expect(limited("nueva")).toBe(false);
  });

  it("clientIp toma la primera IP de x-forwarded-for", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" }))).toBe("1.2.3.4");
    expect(clientIp(new Headers({ "x-real-ip": "5.6.7.8" }))).toBe("5.6.7.8");
    expect(clientIp(new Headers())).toBe("unknown");
  });
});

describe("formato del texto del chat (XSS)", () => {
  const payloads = [
    "<img src=x onerror=alert(1)>",
    "<script>alert(1)</script>",
    '[x](https://a.com" onmouseover="alert(1))',
    'https://a.com"><svg onload=alert(1)>',
  ];

  it.each(payloads)("neutraliza %s", (payload) => {
    const html = formatText(payload);
    expect(html).not.toMatch(/<(img|script|svg)/i);
    expect(html).not.toMatch(/" onmouseover=/);
  });

  it("no crea enlaces javascript:", () => {
    expect(formatText("[x](javascript:alert(1))")).not.toContain('href="javascript');
  });

  it("conserva negritas, saltos de línea y enlaces", () => {
    const html = formatText("Hola **UVA**\nEscríbenos: https://wa.me/573118552276 o [web](https://www.uvarq.com/cursos).");
    expect(html).toContain("<strong>UVA</strong>");
    expect(html).toContain("<br />");
    expect(html).toContain('href="https://wa.me/573118552276"');
    expect(html).toContain('href="https://www.uvarq.com/cursos"');
  });
});
