import { NextRequest, NextResponse } from "next/server";
import { getSystemPrompt } from "@/lib/chat-prompt";
import { WHATSAPP_GENERAL } from "@/lib/contact";
import { createRateLimiter, clientIp } from "@/lib/rate-limit";

/* ─── Rate Limiting ─────────────────────────────────────────
   20 mensajes por minuto y por IP (en memoria; ver src/lib/rate-limit.ts). */

const isRateLimited = createRateLimiter({ limit: 20, windowMs: 60_000 });

/* ─── Message Validation ────────────────────────────────── */

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_LENGTH = 20;

interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

/* ─── POST Handler ──────────────────────────────────────── */

export async function POST(req: NextRequest) {
  try {
    const ip = clientIp(req.headers);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Has enviado muchos mensajes. Espera un momento antes de continuar." },
        { status: 429 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY not configured");
      return NextResponse.json(
        { error: "El servicio de chat no está disponible en este momento." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { message, history } = body as {
      message?: string;
      history?: ChatMessage[];
    };

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json({ error: "Mensaje vacío." }, { status: 400 });
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `El mensaje es muy largo. Máximo ${MAX_MESSAGE_LENGTH} caracteres.` },
        { status: 400 }
      );
    }

    const safeHistory: ChatMessage[] = Array.isArray(history)
      ? history.slice(-MAX_HISTORY_LENGTH).map((m) => ({
        role: m.role === "model" ? "model" : "user",
        parts: [{ text: String(m.parts?.[0]?.text || "").slice(0, MAX_MESSAGE_LENGTH) }],
      }))
      : [];

    // Definición de la URL base para inyectar en el System Prompt
    const host = req.headers.get("host") || "uva.com.co";
    const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`;

    // Modelos verificados contra la API (v1beta/models): gemini-1.5-* ya no existen y devolvían 404.
    // Se prueban en orden; los "flash-lite" no gastan el límite de 350 tokens en razonamiento interno.
    const fallbackModels = [
      "gemini-3.1-flash-lite",         // Principal (versión estable)
      "gemini-2.5-flash-lite",         // Respaldo rápido
      "gemini-2.5-flash",              // Respaldo avanzado
      "gemini-3.1-flash-lite-preview", // Último recurso
    ];

    const geminiBody = {
      system_instruction: {
        parts: [{ text: getSystemPrompt(baseUrl) }],
      },
      contents: [
        ...safeHistory,
        { role: "user", parts: [{ text: message.trim() }] },
      ],
      generationConfig: {
        temperature: 0.35, // Temperature un poco más baja para conservar factualidad
        topP: 0.85,
        topK: 30,
        maxOutputTokens: 350,
      },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
      ],
    };

    let reply = "";
    let success = false;

    for (const model of fallbackModels) {
      try {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        
        const geminiRes = await fetch(geminiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(geminiBody),
        });

        if (!geminiRes.ok) {
          const errText = await geminiRes.text();
          console.warn(`Gemini API error with model ${model}:`, geminiRes.status, errText);
          continue; // Si falla, intenta con el siguiente modelo en la lista
        }

        const geminiData = await geminiRes.json();
        reply = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (reply) {
          success = true;
          break; // Éxito, salir del bucle
        }
      } catch (err) {
        console.warn(`Fetch error with model ${model}:`, err);
        continue; // Error de red o similar, intenta con el siguiente modelo
      }
    }

    if (!success) {
      console.error("All Gemini fallback models failed.");
      // Respuesta Hardcoded de emergencia si fallan todos los modelos de IA
      reply = `Lo siento, mi sistema de inteligencia artificial está experimentando una alta demanda en este momento. Sin embargo, nuestro equipo humano está listo para ayudarte. Por favor, escríbenos directamente a nuestro WhatsApp: ${WHATSAPP_GENERAL}`;
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { reply: `Lo siento, ocurrió un error interno en mi sistema. Por favor, escríbenos directamente a nuestro WhatsApp: ${WHATSAPP_GENERAL} para poder ayudarte de inmediato.` },
      { status: 500 }
    );
  }
}
