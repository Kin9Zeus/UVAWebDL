'use client';

import { useSyncExternalStore } from 'react';
import Script from 'next/script';
import { getConsent, subscribeConsent } from '@/lib/analytics/consent';

/**
 * Pixel de Meta. No se carga ni se envía nada a Meta hasta que el usuario
 * pulsa "Aceptar todas" en el banner. Al aceptar se activa al instante (sin
 * recargar) y envía el PageView de la página actual; las navegaciones
 * posteriores las cubre AnalyticsTracker.
 */
export default function FacebookPixel() {
  const fbPixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
  const granted = useSyncExternalStore(
    subscribeConsent,
    () => getConsent() === 'granted',
    () => false
  );

  if (!fbPixelId || !granted) return null;

  return (
    <Script
      id="fb-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');

          fbq('init', '${fbPixelId}');
          fbq('track', 'PageView');
        `,
      }}
    />
  );
}
