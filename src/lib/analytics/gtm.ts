type WindowWithDataLayer = Window & {
  dataLayer: Record<string, unknown>[];
};

declare const window: WindowWithDataLayer;

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const pageview = (url: string) => {
  if (typeof window.dataLayer !== "undefined") {
    window.dataLayer.push({
      event: "pageview",
      page: url,
    });
  }
};

export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  if (typeof window.dataLayer !== "undefined") {
    window.dataLayer.push({
      event: eventName,
      ...properties,
    });
  }
};

export const trackEcommerce = (eventName: string, ecommerceData: Record<string, unknown>) => {
  if (typeof window.dataLayer !== "undefined") {
    window.dataLayer.push({
      event: eventName,
      ecommerce: ecommerceData,
    });
  }
};
