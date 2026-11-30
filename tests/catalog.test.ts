import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { courses } from "@/lib/data/courses";
import { landings } from "@/lib/data/landings";
import { getSystemPrompt } from "@/lib/chat-prompt";
import { WHATSAPP_GENERAL } from "@/lib/contact";

const ROOT = new URL("../src/app/", import.meta.url);
const hasRoute = (path: string) => existsSync(new URL(`${path}/page.tsx`, ROOT));

describe("catálogo de cursos", () => {
  it("ids únicos, precio positivo y link de compra por WhatsApp único", () => {
    const ids = courses.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of courses) {
      expect(c.price, c.id).toBeGreaterThan(0);
      expect(c.whatsappLink, c.id).toMatch(/^https:\/\/wa\.link\/[a-z0-9]+$/);
    }
    const links = courses.map((c) => c.whatsappLink);
    expect(new Set(links).size).toBe(links.length);
  });

  it("cada curso tiene su ruta (la comunidad vive en /comunidad)", () => {
    for (const c of courses) {
      const route = c.href ?? `cursos/${c.id}`;
      expect(hasRoute(route.replace(/^\//, "")), `${c.id} → ${route}`).toBe(true);
    }
  });
});

describe("datos de las landings", () => {
  it("cada entrada corresponde a un curso y es coherente", () => {
    const byId = new Map(courses.map((c) => [c.id, c]));
    for (const [id, data] of Object.entries(landings)) {
      const course = byId.get(id);
      expect(course, `landing sin curso: ${id}`).toBeDefined();
      expect(data.pricing.anchor, `${id}: el precio tachado debe ser mayor que el precio`).toBeGreaterThan(course!.price);
      expect(data.theme.accent, id).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(data.pain.cards, id).toHaveLength(3);
      expect(data.pricing.includes.length, id).toBeGreaterThan(0);
      expect(Boolean(data.video) !== Boolean(data.image), `${id}: video o imagen, no ambos`).toBe(true);
    }
  });

  it("los FAQ explican el pago por WhatsApp y no prometen pasarelas", () => {
    for (const [id, data] of Object.entries(landings)) {
      const text = JSON.stringify((data.faq ?? []).map((f) => f.a));
      expect(text, id).not.toMatch(/mercado ?pago|encriptad|stripe|paypal/i);
    }
  });
});

describe("prompt del chat", () => {
  const prompt = getSystemPrompt("https://www.uvarq.com");
  const products = courses.filter((c) => c.id !== "comunidad-discord" && c.id !== "asesoria-personalizada");

  it("usa el link de compra y el precio de courses.ts de cada producto", () => {
    for (const c of products) {
      expect(prompt, `link de ${c.id}`).toContain(c.whatsappLink!);
      expect(prompt, `precio de ${c.id}`).toContain(`$${c.price} USD`);
    }
  });

  it("usa el WhatsApp general y no contiene el número anterior", () => {
    expect(prompt).toContain(WHATSAPP_GENERAL);
    expect(prompt).not.toContain("3234260022");
    expect(prompt).not.toContain("4pjm79");
  });
});

describe("páginas legales", () => {
  it("existen /privacidad y /terminos y están en el sitemap", async () => {
    const { default: sitemap } = await import("@/app/sitemap");
    const urls = sitemap().map((e) => e.url);
    for (const route of ["privacidad", "terminos"]) {
      expect(hasRoute(route), route).toBe(true);
      expect(urls.some((u) => u.endsWith(`/${route}`)), `sitemap: ${route}`).toBe(true);
    }
  });
});
