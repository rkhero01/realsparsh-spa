import type { BusinessSettings } from '@/types';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;

/**
 * Dynamically initializes GA4, GTM, and Google Ads tags only when valid IDs are
 * supplied via environment variables or admin business settings.
 * Never transmits sensitive PII (phone, email, notes) to tracking services.
 */
export function initAnalytics(settings?: BusinessSettings) {
  if (typeof window === 'undefined' || analyticsInitialized) return;

  const ga4Id = settings?.ga4_measurement_id || import.meta.env.VITE_GA4_MEASUREMENT_ID || '';
  const gtmId = settings?.gtm_container_id || import.meta.env.VITE_GTM_CONTAINER_ID || '';
  const adsId = settings?.google_ads_conversion_id || import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID || '';

  if (!ga4Id && !gtmId && !adsId) return;
  analyticsInitialized = true;

  window.dataLayer = window.dataLayer || [];

  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  const primaryGtagId = ga4Id || adsId;
  if (primaryGtagId) {
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(gtagScript);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (ga4Id) window.gtag('config', ga4Id, { send_page_view: false });
    if (adsId) window.gtag('config', adsId);
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'phone_click'
  | 'whatsapp_click'
  | 'appointment_form_submit'
  | 'booking_request_submitted'
  | 'service_view'
  | 'package_enquiry';

/**
 * Tracks engagement & lead events.
 * IMPORTANT: Button clicks and online booking submissions are tracked as enquiries /
 * booking requests — never misclassified as confirmed completed appointments.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;

  const sanitized: Record<string, string | number | boolean> = {};
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined) sanitized[key] = val;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...sanitized,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, sanitized);

    // Optional Google Ads lead-request conversion (only on validated DB submission)
    if (eventName === 'booking_request_submitted') {
      const adsId = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID;
      const adsLabel = import.meta.env.VITE_GOOGLE_ADS_BOOKING_LABEL;
      if (adsId && adsLabel) {
        window.gtag('event', 'conversion', {
          send_to: `${adsId}/${adsLabel}`,
        });
      }
    }
  }
}
