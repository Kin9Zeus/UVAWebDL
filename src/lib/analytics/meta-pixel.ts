type FbqWindow = Window & { fbq?: (...args: unknown[]) => void };

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

export const pageview = () => {
  if (typeof window !== 'undefined') {
    // Sin consentimiento el Pixel no existe (ver FacebookPixel.tsx): se omite en silencio.
    const fbq = (window as FbqWindow).fbq;
    if (fbq) {
      fbq('track', 'PageView');
    }
  }
};

// https://developers.facebook.com/docs/facebook-pixel/advanced/
// Los eventos que no son estándar de Meta deben enviarse con trackCustom.
export const event = (name: string, options = {}, eventID?: string, custom = false) => {
  if (typeof window !== 'undefined') {
    const fbq = (window as FbqWindow).fbq;
    if (fbq) {
      fbq(custom ? 'trackCustom' : 'track', name, options, { eventID });
    }
  }
};
