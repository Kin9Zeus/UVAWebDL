/**
 * Límite de peticiones por IP, en memoria.
 *
 * Limitación conocida: el contador vive en el proceso. En un despliegue sin servidor
 * (varias instancias) cada una cuenta por separado, así que frena ráfagas y abusos
 * simples pero no es un límite global. Para uno real, usar un almacén compartido (Redis, KV).
 */

type Entry = { count: number; resetAt: number };

export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }) {
  const hits = new Map<string, Entry>();

  /** Devuelve true si la petición supera el límite. */
  return function isLimited(key: string): boolean {
    const now = Date.now();

    // Poda: sin esto el mapa crece con cada IP distinta y nunca se libera.
    if (hits.size >= maxKeys) {
      for (const [k, e] of hits) if (now > e.resetAt) hits.delete(k);
      if (hits.size >= maxKeys) hits.clear(); // ataque con miles de IPs: se reinicia antes que agotar memoria
    }

    const entry = hits.get(key);
    if (!entry || now > entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }
    entry.count++;
    return entry.count > limit;
  };
}

/**
 * IP del cliente. `x-forwarded-for` puede traer varias (cliente, proxies…): la primera
 * es la del cliente cuando el proxy es de confianza.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip") || "unknown";
}
