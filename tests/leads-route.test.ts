import { describe, it, expect, vi, beforeEach } from "vitest";

// La ruta se prueba sin base de datos ni red: Mongo y Meta se sustituyen por dobles.
const create = vi.fn().mockResolvedValue({ _id: "id-1" });
const dbConnect = vi.fn().mockResolvedValue(undefined);
const sendServerEvent = vi.fn().mockResolvedValue(undefined);

vi.mock("@/lib/db", () => ({ dbConnect }));
vi.mock("@/models/Lead", () => ({ default: { create } }));
vi.mock("@/lib/analytics/meta-capi", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/analytics/meta-capi")>()),
  sendServerEvent,
}));

const { POST } = await import("@/app/api/leads/route");

let ipCounter = 0;
function request(body: unknown, headers: Record<string, string> = {}) {
  // IP distinta por prueba para que el límite por IP de una no afecte a las demás
  const ip = `198.51.100.${++ipCounter}`;
  return new Request("http://localhost/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip, ...headers },
    body: JSON.stringify(body),
  });
}

const valid = {
  service: "consultoria",
  name: "Ana María Pérez",
  email: "Ana@Example.COM",
  phone: "311 855 2276",
  city: "Medellín",
  budget: 150_000_000,
  eventID: "evt-123",
  marketingConsent: true,
};

beforeEach(() => {
  create.mockClear();
  dbConnect.mockClear();
  sendServerEvent.mockClear();
});

describe("POST /api/leads", () => {
  it("rechaza datos inválidos o demasiado largos sin abrir la base", async () => {
    expect((await POST(request({ service: "x" }))).status).toBe(400);
    expect((await POST(request({ ...valid, message: "x".repeat(2500) }))).status).toBe(400);
    expect(dbConnect).not.toHaveBeenCalled();
  });

  it("si un bot rellena el señuelo responde ok sin guardar ni enviar a Meta", async () => {
    const res = await POST(request({ ...valid, website: "http://spam" }));
    expect(res.status).toBe(200);
    expect(create).not.toHaveBeenCalled();
    expect(sendServerEvent).not.toHaveBeenCalled();
  });

  it("guarda el lead (sin campos internos) y envía a Meta con eventID, sin value y con datos normalizados", async () => {
    const res = await POST(request(valid));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true }); // ya no devuelve el _id

    const saved = create.mock.calls[0][0];
    expect(saved.email).toBe("Ana@Example.COM");
    expect(saved).not.toHaveProperty("marketingConsent");
    expect(saved).not.toHaveProperty("website");
    expect(saved.budget).toBe(150_000_000); // el presupuesto se guarda en Mongo

    const event = sendServerEvent.mock.calls[0][0];
    expect(event.event_name).toBe("Lead");
    expect(event.event_id).toBe("evt-123");
    expect(event.custom_data).not.toHaveProperty("value");
    expect(event.custom_data).not.toHaveProperty("currency");
    expect(event.user_data.em).toMatch(/^[a-f0-9]{64}$/);
    expect(event.user_data.ct).toMatch(/^[a-f0-9]{64}$/);
  });

  it("limita a 5 solicitudes por IP", async () => {
    const same = { "x-forwarded-for": "203.0.113.200" };
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await POST(request({ service: "x" }, same))).status);
    expect(statuses).toEqual([400, 400, 400, 400, 400, 429]);
  });
});
