import { NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/db";
import { createRateLimiter, clientIp } from "@/lib/rate-limit";
import Lead from "@/models/Lead";
import {
  sendServerEvent,
  hashNormalized,
  normalizeEmail,
  normalizePhone,
  normalizeName,
  normalizeCity,
} from "@/lib/analytics/meta-capi";

/**
 * ¿Enviar el Lead a Meta CAPI solo si el usuario aceptó cookies?
 * false = se envía siempre (datos hasheados; el usuario envió el formulario por voluntad propia).
 * true  = solo si aceptó el banner.
 * Decisión de Aleck (2026-11-30): false, se mantiene el envío siempre. Para cambiarlo basta poner true;
 * el formulario ya manda marketingConsent.
 */
const CAPI_REQUIRES_CONSENT = false;

const LeadSchema = z.object({
  service: z.string().min(2).max(60),
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  city: z.string().max(80).optional(),
  message: z.string().max(2000).optional(),
  budget: z.number().min(0).max(10_000_000_000).optional(),
  timeline: z.string().max(40).optional(),
  contactMethod: z.string().max(40).optional(),
  eventID: z.string().max(100).optional(), // Mismo ID que el Pixel del navegador, para deduplicar
  marketingConsent: z.boolean().optional(), // ¿Aceptó el banner de cookies? (no se guarda en Mongo)
  website: z.string().max(200).optional(), // Señuelo anti-bots: las personas no lo ven ni lo rellenan
});

/** 5 solicitudes por IP cada 10 minutos (en memoria; ver src/lib/rate-limit.ts). */
const isRateLimited = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

/** Lee una cookie del header `cookie` (p. ej. _fbp / _fbc que pone el Pixel). */
function readCookie(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  const match = header.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : undefined;
}

export async function POST(req: Request) {
  try {
    if (isRateLimited(clientIp(req.headers))) {
      return NextResponse.json(
        { error: "Has enviado varias solicitudes seguidas. Intenta de nuevo en unos minutos." },
        { status: 429 }
      );
    }

    const payload = await req.json();
    const parsed = LeadSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
    }

    // Un bot rellenó el campo señuelo: se responde "ok" sin guardar ni enviar nada.
    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    await dbConnect(); // después de validar, para no abrir la base con datos inválidos

    const { marketingConsent, website: _website, ...leadData } = parsed.data;
    void _website;
    await Lead.create(leadData);

    if (!CAPI_REQUIRES_CONSENT || marketingConsent) {
      const nameParts = leadData.name.trim().split(/\s+/);
      const cookieHeader = req.headers.get("cookie");
      const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

      // Fire and forget: no bloquea la respuesta.
      sendServerEvent({
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_source_url: req.headers.get("referer") || "",
        event_id: leadData.eventID, // Deduplica contra el evento Lead del Pixel
        action_source: "website" as const,
        user_data: {
          em: hashNormalized(leadData.email, normalizeEmail),
          ph: hashNormalized(leadData.phone, normalizePhone),
          fn: hashNormalized(nameParts[0], normalizeName),
          ln: nameParts.length > 1 ? hashNormalized(nameParts[nameParts.length - 1], normalizeName) : undefined,
          ct: hashNormalized(leadData.city, normalizeCity),
          client_ip_address: forwarded || undefined,
          client_user_agent: req.headers.get("user-agent") || undefined,
          fbp: readCookie(cookieHeader, "_fbp"),
          fbc: readCookie(cookieHeader, "_fbc"),
        },
        // Sin value/currency: el presupuesto (COP) no es el valor de la conversión.
        custom_data: {
          content_name: leadData.service,
          content_category: "Service Lead",
        },
      }).catch((err) => console.error("CAPI Error", err));
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}
