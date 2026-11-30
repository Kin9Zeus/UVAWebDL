import { NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/db";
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
  service: z.string().min(2),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  city: z.string().optional(),
  message: z.string().optional(),
  budget: z.number().optional(),
  timeline: z.string().optional(),
  contactMethod: z.string().optional(),
  eventID: z.string().optional(), // Mismo ID que el Pixel del navegador, para deduplicar
  marketingConsent: z.boolean().optional(), // ¿Aceptó el banner de cookies? (no se guarda en Mongo)
});

/** Lee una cookie del header `cookie` (p. ej. _fbp / _fbc que pone el Pixel). */
function readCookie(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  const match = header.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : undefined;
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const payload = await req.json();
    const parsed = LeadSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
    }

    const { marketingConsent, ...leadData } = parsed.data;
    const doc = await Lead.create(leadData);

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

    return NextResponse.json({ ok: true, id: doc._id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}
