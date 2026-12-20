'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { getConsent, setConsent, subscribeConsent } from '@/lib/analytics/consent';
import './consent-banner.css';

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
    <div className="uva-consent" role="region" aria-label="Aviso de cookies">
      <div className="uva-consent__in">
        <p className="uva-consent__tx">
          Utilizamos cookies propias y de terceros para mejorar nuestros servicios y mostrarle publicidad relacionada con sus preferencias mediante el análisis de sus hábitos de navegación.{' '}
          <Link href="/privacidad">Más información</Link>.
        </p>
        <div className="uva-consent__btns">
          <button type="button" className="uva-consent__no" onClick={() => setConsent('denied')}>
            Rechazar
          </button>
          <button type="button" className="uva-consent__yes" onClick={() => setConsent('granted')}>
            Aceptar todas
          </button>
        </div>
      </div>
    </div>
  );
}
