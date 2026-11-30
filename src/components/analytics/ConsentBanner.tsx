'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/button';
import { getConsent, setConsent, subscribeConsent } from '@/lib/analytics/consent';

/**
 * Banner de cookies. Se muestra mientras no haya una decisión guardada y vuelve a
 * mostrarse si el visitante pulsa "Gestionar cookies" en el pie de página.
 * (El estado por defecto "denied" de Google lo fija GoogleTagManager.tsx.)
 */
export default function ConsentBanner() {
  // En el servidor no se conoce la decisión: se oculta para evitar diferencias de hidratación.
  const decision = useSyncExternalStore(
    subscribeConsent,
    () => getConsent() ?? 'pending',
    () => 'unknown'
  );

  if (decision !== 'pending') return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t p-4 shadow-lg md:p-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-sm text-gray-600">
          <p>
            Utilizamos cookies propias y de terceros para mejorar nuestros servicios y mostrarle publicidad relacionada con sus preferencias mediante el análisis de sus hábitos de navegación.{' '}
            <Link href="/privacidad" className="underline">Más información</Link>.
          </p>
        </div>
        <div className="flex gap-4">
          <Button className="border border-neutral-300 text-neutral-700 hover:bg-neutral-50 bg-white" onClick={() => setConsent('denied')}>
            Rechazar
          </Button>
          <Button className="bg-[#5E24C8] text-white hover:bg-[#4c1da3]" onClick={() => setConsent('granted')}>
            Aceptar todas
          </Button>
        </div>
      </div>
    </div>
  );
}
