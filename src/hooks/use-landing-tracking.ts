'use client';

import { useEffect, useRef } from 'react';
import { useAnalytics } from '@/hooks/use-analytics';

type TrackedCourse = { id: string; title: string; price: number };

/**
 * Seguimiento común de las landings de curso:
 * - ViewContent una sola vez por curso (trackEvent cambia en cada render y StrictMode
 *   duplica los efectos en desarrollo, así que se protege con una referencia).
 * - onCheckout: llamar al hacer clic en un botón de compra por WhatsApp (InitiateCheckout).
 * - onVideoPlay: al reproducir el video de la landing.
 */
export function useLandingTracking(course: TrackedCourse) {
  const { trackEvent } = useAnalytics();
  const viewedFor = useRef<string | null>(null);

  useEffect(() => {
    if (viewedFor.current === course.id) return;
    viewedFor.current = course.id;
    trackEvent('ViewContent', {
      content_name: course.title,
      content_ids: [course.id],
      content_type: 'product',
      value: course.price,
      currency: 'USD',
    });
  }, [course.id, course.price, course.title, trackEvent]);

  const onCheckout = () => {
    trackEvent('InitiateCheckout', {
      content_name: course.title,
      content_ids: [course.id],
      content_type: 'product',
      value: course.price,
      currency: 'USD',
    });
  };

  const onVideoPlay = () => {
    trackEvent('VideoPlay', { content_name: course.title, content_ids: [course.id] });
  };

  return { onCheckout, onVideoPlay };
}
