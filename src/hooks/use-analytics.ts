'use client';

import * as gtm from '@/lib/analytics/gtm';
import * as pixel from '@/lib/analytics/meta-pixel';

// Eventos estándar de Meta; el resto (VideoPlay, SocialClick, Click…) se envía como evento personalizado.
const STANDARD_EVENTS = [
  'ViewContent', 'Search', 'AddToCart', 'AddToWishlist',
  'InitiateCheckout', 'AddPaymentInfo', 'Purchase', 'Lead',
  'CompleteRegistration',
];

export const useAnalytics = () => {
  const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
    // ID único para deduplicar el evento entre Pixel y servidor (CAPI) si no viene uno.
    const eventID = typeof properties?.eventID === 'string' ? properties.eventID : crypto.randomUUID();

    // eventID viaja aparte (opción del Pixel); no debe ir también como dato personalizado.
    const { eventID: _ignored, ...data } = properties ?? {};
    void _ignored;

    gtm.trackEvent(eventName, { ...data, eventID });
    pixel.event(eventName, data, eventID, !STANDARD_EVENTS.includes(eventName));

    return eventID;
  };

  return { trackEvent };
};
