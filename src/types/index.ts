export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type AppointmentSource = 'online' | 'whatsapp' | 'phone' | 'admin';

export type GalleryCategory =
  | 'Spa Interior'
  | 'Treatment Rooms'
  | 'Ambience'
  | 'Wellness Experience';

export interface SpaService {
  id: string;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  description: string;
  duration_minutes: number;
  price_inr: number;
  is_draft_price: boolean;
  published: boolean;
  featured: boolean;
  image_url: string;
  benefits: string[];
  preparation_notes: string | null;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface SpaPackage {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  inclusions: string[];
  duration_minutes: number;
  price_inr: number;
  is_draft_price: boolean;
  published: boolean;
  available: boolean;
  featured: boolean;
  image_url: string;
  related_service_slugs: string[];
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Appointment {
  id: string;
  booking_reference: string;
  service_id: string | null;
  package_id: string | null;
  service_name: string;
  duration_minutes: number;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  appointment_date: string; // YYYY-MM-DD (IST)
  appointment_time: string; // HH:MM (24h IST)
  notes: string | null;
  status: AppointmentStatus;
  source: AppointmentSource;
  admin_notes: string | null;
  created_at: string;
  updated_at?: string;
}

export interface BookingRequestInput {
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  service_id?: string | null;
  package_id?: string | null;
  service_name: string;
  appointment_date: string;
  appointment_time: string;
  notes?: string;
}

export interface BookingRequestResult {
  id: string;
  booking_reference: string;
  status: 'pending';
  service_name: string;
  appointment_date: string;
  appointment_time: string;
}

export interface TimeSlot {
  slot_time: string; // HH:MM 24h
  is_available: boolean;
  unavailable_reason: 'past' | 'blocked' | 'booked' | null;
}

export interface DayAvailability {
  id: string;
  day_of_week: number; // 0 = Sun ... 6 = Sat
  is_open: boolean;
  open_time: string; // HH:MM
  close_time: string; // HH:MM
  slot_interval_minutes: number;
}

export interface BlockedSlot {
  id: string;
  block_date: string; // YYYY-MM-DD
  start_time: string | null;
  end_time: string | null;
  is_full_day: boolean;
  reason: string | null;
  created_at?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  alt_text: string;
  category: GalleryCategory;
  image_url: string;
  storage_path: string | null;
  published: boolean;
  display_order: number;
  created_at?: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  service_experienced: string | null;
  quote: string;
  rating: number | null;
  source: string;
  published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface BusinessSettings {
  id: number;
  brand_name: string;
  address_line: string;
  primary_phone: string;
  secondary_phone: string;
  primary_whatsapp_enabled: boolean;
  secondary_whatsapp_enabled: boolean;
  active_whatsapp_number: string;
  email: string | null;
  opening_hours_display: string | null;
  opening_hours_published: boolean;
  google_maps_url: string;
  google_reviews_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  max_concurrent_bookings: number;
  min_advance_notice_minutes: number;
  max_advance_days: number;
  default_slot_duration_minutes: number;
  booking_rules_note: string;
  ga4_measurement_id: string | null;
  gtm_container_id: string | null;
  google_ads_conversion_id: string | null;
  google_ads_booking_label: string | null;
  updated_at?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: 'owner' | 'manager';
  is_active: boolean;
  mode: 'supabase' | 'local-preview';
}
