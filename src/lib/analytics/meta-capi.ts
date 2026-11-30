import { createHash } from 'crypto';

const PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
const ACCESS_TOKEN = process.env.FACEBOOK_ACCESS_TOKEN;

// Helper to hash user data (required by Meta)
export const hashData = (data: string) => {
  return createHash('sha256').update(data).digest('hex');
};

/* Meta exige normalizar ANTES de hashear; si no, el hash no coincide con el de
   su base de datos y se pierde el emparejamiento. */

/** Correo: sin espacios y en minúsculas. */
export const normalizeEmail = (v: string) => v.trim().toLowerCase();

/** Teléfono: solo dígitos, con código de país. Un móvil colombiano de 10 dígitos (3xx…) recibe el 57. */
export const normalizePhone = (v: string) => {
  const digits = v.replace(/\D/g, '').replace(/^0+/, '');
  return digits.length === 10 && digits.startsWith('3') ? `57${digits}` : digits;
};

/** Nombre/apellido: minúsculas y sin puntuación (conserva tildes en UTF-8). */
export const normalizeName = (v: string) =>
  v.trim().toLowerCase().replace(/[\p{P}\p{S}\d]/gu, '').replace(/\s+/g, ' ').trim();

/** Ciudad: minúsculas, sin tildes, sin puntuación ni espacios (p. ej. "Medellín" → "medellin"). */
export const normalizeCity = (v: string) =>
  v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z]/g, '');

/** Hashea un valor ya normalizado; devuelve undefined si quedó vacío. */
export const hashNormalized = (value: string | undefined, normalize: (v: string) => string) => {
  if (!value) return undefined;
  const normalized = normalize(value);
  return normalized ? hashData(normalized) : undefined;
};

type UserData = {
  em?: string; // email (hashed)
  ph?: string; // phone (hashed)
  fn?: string; // first name (hashed)
  ln?: string; // last name (hashed)
  ct?: string; // city (hashed)
  st?: string; // state (hashed)
  zp?: string; // zip (hashed)
  country?: string; // country (hashed)
  client_ip_address?: string;
  client_user_agent?: string;
  fbc?: string; // click ID
  fbp?: string; // browser ID
};

type EventData = {
  event_name: string;
  event_time: number;
  event_id?: string;
  event_source_url: string;
  user_data: UserData;
  custom_data?: Record<string, unknown>;
  action_source: 'website';
};

export const sendServerEvent = async (eventData: EventData) => {
  if (!PIXEL_ID || !ACCESS_TOKEN) {
    console.warn('Meta Pixel ID or Access Token is missing');
    return;
  }

  const payload = {
    data: [eventData],
    // test_event_code: 'TEST12345', // Use for testing in Events Manager
  };

  try {
    const response = await fetch(
      `https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Meta CAPI Error:', errorData);
    } else {
      console.log('Meta CAPI Event Sent:', eventData.event_name);
    }
  } catch (error) {
    console.error('Meta CAPI Network Error:', error);
  }
};
