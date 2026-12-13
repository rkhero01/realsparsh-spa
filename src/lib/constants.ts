import type { BusinessSettings, DayAvailability, GalleryCategory } from '@/types';

/**
 * Verified business information for RealSparsh Spa — Satellite, Ahmedabad.
 * Never substitute fictional or old phone numbers, addresses, ratings, or claims.
 */
export const BUSINESS_INFO = {
  brandName: 'RealSparsh Spa',
  category: 'Spa & Wellness',
  city: 'Ahmedabad',
  locality: 'Satellite',
  state: 'Gujarat',
  country: 'India',
  postalCode: '380015',
  streetAddress: '404, 4th Floor, Maulik Arcade, Near Mansi Circle, Jayma Society',
  fullAddress:
    '404, 4th Floor, Maulik Arcade, Near Mansi Circle, Jayma Society, Satellite, Ahmedabad, Gujarat 380015',
  primaryPhone: '8469785575',
  secondaryPhone: '9879465575',
  countryCode: '91',
  currency: 'INR',
  currencySymbol: '₹',
  timezone: 'Asia/Kolkata',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Maulik+Arcade,+Near+Mansi+Circle,+Satellite,+Ahmedabad,+Gujarat+380015',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Maulik+Arcade,+Near+Mansi+Circle,+Satellite,+Ahmedabad,+Gujarat+380015&output=embed',
} as const;

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettings = {
  id: 1,
  brand_name: BUSINESS_INFO.brandName,
  address_line: BUSINESS_INFO.fullAddress,
  primary_phone: BUSINESS_INFO.primaryPhone,
  secondary_phone: BUSINESS_INFO.secondaryPhone,
  primary_whatsapp_enabled: true,
  secondary_whatsapp_enabled: false,
  active_whatsapp_number: BUSINESS_INFO.primaryPhone,
  email: null,
  opening_hours_display: null,
  opening_hours_published: false,
  google_maps_url: BUSINESS_INFO.googleMapsSearchUrl,
  google_reviews_url: null,
  instagram_url: null,
  facebook_url: null,
  max_concurrent_bookings: 1,
  min_advance_notice_minutes: 60,
  max_advance_days: 30,
  default_slot_duration_minutes: 60,
  booking_rules_note:
    'All online bookings are appointment requests subject to confirmation by our spa concierge.',
  ga4_measurement_id: import.meta.env.VITE_GA4_MEASUREMENT_ID || null,
  gtm_container_id: import.meta.env.VITE_GTM_CONTAINER_ID || null,
  google_ads_conversion_id: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID || null,
  google_ads_booking_label: import.meta.env.VITE_GOOGLE_ADS_BOOKING_LABEL || null,
};

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const DEFAULT_AVAILABILITY: DayAvailability[] = DAY_NAMES.map((_, index) => ({
  id: `day-${index}`,
  day_of_week: index,
  is_open: true,
  open_time: '10:00',
  close_time: '21:00',
  slot_interval_minutes: 60,
}));

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Spa Interior',
  'Treatment Rooms',
  'Ambience',
  'Wellness Experience',
];

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://realsparshspa.in').replace(
  /\/+$/,
  ''
);

/**
 * Format phone number cleanly for display: 84697 85575
 */
export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '').slice(-10);
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

/**
 * Format Indian Rupees cleanly: ₹1,499
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Convert 24h HH:MM slot string to readable 12h IST string: e.g. 14:00 -> 2:00 PM
 */
export function formatTime12h(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/**
 * Get current date & time in Indian Standard Time (Asia/Kolkata)
 */
export function getNowIST(): { dateStr: string; minutesFromMidnight: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  const dateStr = `${get('year')}-${get('month')}-${get('day')}`;
  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));
  return { dateStr, minutesFromMidnight: hour * 60 + minute };
}

/**
 * Add days to a YYYY-MM-DD string safely without local TZ drift
 */
export function addDaysToDateStr(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

/**
 * Build WhatsApp wa.me URL only for verified WhatsApp-enabled numbers.
 * Automatically pre-fills the standard RealSparsh Spa appointment enquiry template.
 */
export function buildWhatsAppUrl(
  settings: BusinessSettings,
  details?: {
    customerName?: string;
    serviceName?: string;
    date?: string;
    time?: string;
    bookingReference?: string;
    preferNumber?: 'primary' | 'secondary';
  }
): string | null {
  let targetNumber: string | null = null;

  if (details?.preferNumber === 'secondary') {
    if (settings.secondary_whatsapp_enabled) targetNumber = settings.secondary_phone;
  } else if (details?.preferNumber === 'primary') {
    if (settings.primary_whatsapp_enabled) targetNumber = settings.primary_phone;
  } else {
    const active = settings.active_whatsapp_number.replace(/\D/g, '').slice(-10);
    if (active === settings.primary_phone.replace(/\D/g, '').slice(-10) && settings.primary_whatsapp_enabled) {
      targetNumber = settings.primary_phone;
    } else if (
      active === settings.secondary_phone.replace(/\D/g, '').slice(-10) &&
      settings.secondary_whatsapp_enabled
    ) {
      targetNumber = settings.secondary_phone;
    } else if (settings.primary_whatsapp_enabled) {
      targetNumber = settings.primary_phone;
    } else if (settings.secondary_whatsapp_enabled) {
      targetNumber = settings.secondary_phone;
    }
  }

  if (!targetNumber) return null;

  const cleanDigits = targetNumber.replace(/\D/g, '').slice(-10);
  if (cleanDigits.length !== 10) return null;

  const lines = [
    'Hello RealSparsh Spa,',
    '',
    'I would like to enquire about an appointment.',
    '',
    `Name: ${details?.customerName || '[Your Name]'}`,
    `Service: ${details?.serviceName || '[Preferred Treatment]'}`,
    `Date: ${details?.date ? formatReadableDate(details.date) : '[Preferred Date]'}`,
    `Time: ${details?.time ? formatTime12h(details.time) + ' IST' : '[Preferred Time]'}`,
  ];

  if (details?.bookingReference) {
    lines.push(`Booking Reference: ${details.bookingReference}`);
  }

  lines.push('', 'Please confirm availability.');

  return `https://wa.me/91${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
