-- ==============================================================================
-- RealSparsh Spa — Production Supabase PostgreSQL Schema & RLS Policies
-- Location: Satellite, Ahmedabad, Gujarat, India (IST / Asia/Kolkata)
-- ==============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. ADMIN PROFILES
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'manager' CHECK (role IN ('owner', 'manager')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helper function to verify active admin status without RLS recursion
CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE id = auth.uid()
      AND is_active = true
  );
$$;

-- Updated-at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ==============================================================================
-- 2. SERVICES (Database-driven, draft by default: published = false)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Signature Massage',
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes >= 15 AND duration_minutes <= 360),
  price_inr INTEGER NOT NULL CHECK (price_inr >= 0),
  is_draft_price BOOLEAN NOT NULL DEFAULT true,
  published BOOLEAN NOT NULL DEFAULT false,
  featured BOOLEAN NOT NULL DEFAULT false,
  image_url TEXT NOT NULL,
  benefits TEXT[] NOT NULL DEFAULT '{}',
  preparation_notes TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_services_published_order
  ON public.services (published, display_order);

-- ==============================================================================
-- 3. PACKAGES (Database-driven, draft by default: published = false)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  inclusions TEXT[] NOT NULL DEFAULT '{}',
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes >= 30 AND duration_minutes <= 480),
  price_inr INTEGER NOT NULL CHECK (price_inr >= 0),
  is_draft_price BOOLEAN NOT NULL DEFAULT true,
  published BOOLEAN NOT NULL DEFAULT false,
  available BOOLEAN NOT NULL DEFAULT true,
  featured BOOLEAN NOT NULL DEFAULT false,
  image_url TEXT NOT NULL,
  related_service_slugs TEXT[] NOT NULL DEFAULT '{}',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_packages_updated_at
  BEFORE UPDATE ON public.packages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_packages_published_order
  ON public.packages (published, available, display_order);

-- ==============================================================================
-- 4. BUSINESS SETTINGS (Singleton Row: id = 1)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.business_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'RealSparsh Spa',
  address_line TEXT NOT NULL DEFAULT '404, 4th Floor, Maulik Arcade, Near Mansi Circle, Jayma Society, Satellite, Ahmedabad, Gujarat 380015',
  primary_phone TEXT NOT NULL DEFAULT '8469785575',
  secondary_phone TEXT NOT NULL DEFAULT '9879465575',
  primary_whatsapp_enabled BOOLEAN NOT NULL DEFAULT true,
  secondary_whatsapp_enabled BOOLEAN NOT NULL DEFAULT false,
  active_whatsapp_number TEXT NOT NULL DEFAULT '8469785575',
  email TEXT,
  opening_hours_display TEXT,
  opening_hours_published BOOLEAN NOT NULL DEFAULT false,
  google_maps_url TEXT NOT NULL DEFAULT 'https://www.google.com/maps/search/?api=1&query=Maulik+Arcade,+Near+Mansi+Circle,+Satellite,+Ahmedabad,+Gujarat+380015',
  google_reviews_url TEXT,
  instagram_url TEXT,
  facebook_url TEXT,
  max_concurrent_bookings INTEGER NOT NULL DEFAULT 1 CHECK (max_concurrent_bookings >= 1 AND max_concurrent_bookings <= 20),
  min_advance_notice_minutes INTEGER NOT NULL DEFAULT 60 CHECK (min_advance_notice_minutes >= 0),
  max_advance_days INTEGER NOT NULL DEFAULT 30 CHECK (max_advance_days >= 1 AND max_advance_days <= 180),
  default_slot_duration_minutes INTEGER NOT NULL DEFAULT 60 CHECK (default_slot_duration_minutes IN (30, 45, 60, 90)),
  booking_rules_note TEXT NOT NULL DEFAULT 'Online bookings are appointment requests and are confirmed only after review by our spa concierge.',
  ga4_measurement_id TEXT,
  gtm_container_id TEXT,
  google_ads_conversion_id TEXT,
  google_ads_booking_label TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_business_settings_updated_at
  BEFORE UPDATE ON public.business_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- 5. AVAILABILITY (Weekly Appointment Schedule — IST)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week SMALLINT NOT NULL UNIQUE CHECK (day_of_week >= 0 AND day_of_week <= 6),
  is_open BOOLEAN NOT NULL DEFAULT true,
  open_time TEXT NOT NULL DEFAULT '10:00' CHECK (open_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  close_time TEXT NOT NULL DEFAULT '21:00' CHECK (close_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  slot_interval_minutes INTEGER NOT NULL DEFAULT 60 CHECK (slot_interval_minutes IN (30, 45, 60)),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_availability_updated_at
  BEFORE UPDATE ON public.availability
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- 6. BLOCKED SLOTS (Date & Time Slot Exclusions — IST)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.blocked_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  block_date DATE NOT NULL,
  start_time TEXT CHECK (start_time IS NULL OR start_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  end_time TEXT CHECK (end_time IS NULL OR end_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  is_full_day BOOLEAN NOT NULL DEFAULT false,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blocked_slots_date ON public.blocked_slots (block_date);

-- ==============================================================================
-- 7. APPOINTMENTS (IST dates/times, validated via RPC, private PII)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference TEXT NOT NULL UNIQUE,
  service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
  package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL,
  service_name TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  customer_name TEXT NOT NULL CHECK (char_length(trim(customer_name)) >= 2),
  customer_phone TEXT NOT NULL CHECK (customer_phone ~ '^[6-9][0-9]{9}$'),
  customer_email TEXT CHECK (customer_email IS NULL OR customer_email = '' OR customer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  appointment_date DATE NOT NULL,
  appointment_time TEXT NOT NULL CHECK (appointment_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  source TEXT NOT NULL DEFAULT 'online' CHECK (source IN ('online', 'whatsapp', 'phone', 'admin')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_appointments_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_appointments_date_time_status
  ON public.appointments (appointment_date, appointment_time, status);

CREATE INDEX IF NOT EXISTS idx_appointments_phone
  ON public.appointments (customer_phone);

-- Prevent duplicate active submission by the same customer phone on the same date & time
CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_no_duplicate_customer_slot
  ON public.appointments (customer_phone, appointment_date, appointment_time)
  WHERE status IN ('pending', 'confirmed');

-- ==============================================================================
-- 8. GALLERY
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Spa Interior', 'Treatment Rooms', 'Ambience', 'Wellness Experience')),
  image_url TEXT NOT NULL,
  storage_path TEXT,
  published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_gallery_category_order
  ON public.gallery (published, category, display_order);

-- ==============================================================================
-- 9. TESTIMONIALS (Genuine client-approved reviews only — published = false by default)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  service_experienced TEXT,
  quote TEXT NOT NULL,
  rating SMALLINT CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5)),
  source TEXT NOT NULL DEFAULT 'Verified Guest',
  published BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- admin_profiles: Only active admins or the user checking their own profile
CREATE POLICY "Admins can view own profile"
  ON public.admin_profiles FOR SELECT
  USING (auth.uid() = id OR public.is_active_admin());

CREATE POLICY "Admins can manage admin profiles"
  ON public.admin_profiles FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- services: Public sees ONLY published services; admins manage all
CREATE POLICY "Public reads published services"
  ON public.services FOR SELECT
  USING (published = true OR public.is_active_admin());

CREATE POLICY "Admins manage services"
  ON public.services FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- packages: Public sees ONLY published & available packages; admins manage all
CREATE POLICY "Public reads published packages"
  ON public.packages FOR SELECT
  USING ((published = true AND available = true) OR public.is_active_admin());

CREATE POLICY "Admins manage packages"
  ON public.packages FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- business_settings: Public reads contact/booking rules; admins update
CREATE POLICY "Public reads business settings"
  ON public.business_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins update business settings"
  ON public.business_settings FOR UPDATE
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- availability: Public reads weekly schedule; admins manage
CREATE POLICY "Public reads availability"
  ON public.availability FOR SELECT
  USING (true);

CREATE POLICY "Admins manage availability"
  ON public.availability FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- blocked_slots: Public reads blocked dates/times (no PII); admins manage
CREATE POLICY "Public reads blocked slots"
  ON public.blocked_slots FOR SELECT
  USING (true);

CREATE POLICY "Admins manage blocked slots"
  ON public.blocked_slots FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- appointments: ZERO public SELECT/UPDATE/DELETE — customers can NEVER view other bookings.
-- Public creates bookings exclusively through the validated create_appointment_request RPC.
CREATE POLICY "Admins manage all appointments"
  ON public.appointments FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- gallery: Public reads published gallery; admins manage
CREATE POLICY "Public reads published gallery"
  ON public.gallery FOR SELECT
  USING (published = true OR public.is_active_admin());

CREATE POLICY "Admins manage gallery"
  ON public.gallery FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- testimonials: Public reads ONLY published testimonials; admins manage
CREATE POLICY "Public reads published testimonials"
  ON public.testimonials FOR SELECT
  USING (published = true OR public.is_active_admin());

CREATE POLICY "Admins manage testimonials"
  ON public.testimonials FOR ALL
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- ==============================================================================
-- SECURE BOOKING RPC FUNCTIONS (IST Timezone + Atomic Slot Locking)
-- ==============================================================================

-- 1. Returns available & unavailable time slots for an IST date without exposing customer PII
CREATE OR REPLACE FUNCTION public.get_available_slots(p_date DATE)
RETURNS TABLE (
  slot_time TEXT,
  is_available BOOLEAN,
  unavailable_reason TEXT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_dow SMALLINT;
  v_avail public.availability%ROWTYPE;
  v_settings public.business_settings%ROWTYPE;
  v_now_ist TIMESTAMP;
  v_today_ist DATE;
  v_open_mins INTEGER;
  v_close_mins INTEGER;
  v_curr_mins INTEGER;
  v_slot_str TEXT;
  v_slot_ts TIMESTAMP;
  v_is_full_day_blocked BOOLEAN;
  v_is_slot_blocked BOOLEAN;
  v_booked_count INTEGER;
BEGIN
  v_now_ist := (now() AT TIME ZONE 'Asia/Kolkata');
  v_today_ist := v_now_ist::DATE;

  SELECT * INTO v_settings FROM public.business_settings WHERE id = 1;
  IF NOT FOUND THEN
    RETURN;
  END IF;

  IF p_date < v_today_ist OR p_date > (v_today_ist + v_settings.max_advance_days) THEN
    RETURN;
  END IF;

  v_dow := EXTRACT(DOW FROM p_date)::SMALLINT;
  SELECT * INTO v_avail FROM public.availability WHERE day_of_week = v_dow;
  IF NOT FOUND OR NOT v_avail.is_open THEN
    RETURN;
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM public.blocked_slots
    WHERE block_date = p_date AND is_full_day = true
  ) INTO v_is_full_day_blocked;

  IF v_is_full_day_blocked THEN
    RETURN;
  END IF;

  v_open_mins := split_part(v_avail.open_time, ':', 1)::INT * 60 + split_part(v_avail.open_time, ':', 2)::INT;
  v_close_mins := split_part(v_avail.close_time, ':', 1)::INT * 60 + split_part(v_avail.close_time, ':', 2)::INT;
  v_curr_mins := v_open_mins;

  WHILE v_curr_mins < v_close_mins LOOP
    v_slot_str := lpad((v_curr_mins / 60)::TEXT, 2, '0') || ':' || lpad((v_curr_mins % 60)::TEXT, 2, '0');
    v_slot_ts := (p_date::TEXT || ' ' || v_slot_str || ':00')::TIMESTAMP;

    -- Check minimum advance notice in IST
    IF v_slot_ts < (v_now_ist + (v_settings.min_advance_notice_minutes || ' minutes')::INTERVAL) THEN
      slot_time := v_slot_str;
      is_available := false;
      unavailable_reason := 'past';
      RETURN NEXT;
    ELSE
      -- Check blocked slot
      SELECT EXISTS (
        SELECT 1 FROM public.blocked_slots
        WHERE block_date = p_date
          AND is_full_day = false
          AND start_time IS NOT NULL
          AND v_slot_str >= start_time
          AND (end_time IS NULL AND v_slot_str = start_time OR end_time IS NOT NULL AND v_slot_str < end_time)
      ) INTO v_is_slot_blocked;

      IF v_is_slot_blocked THEN
        slot_time := v_slot_str;
        is_available := false;
        unavailable_reason := 'blocked';
        RETURN NEXT;
      ELSE
        -- Check active bookings count
        SELECT count(*) INTO v_booked_count
        FROM public.appointments
        WHERE appointment_date = p_date
          AND appointment_time = v_slot_str
          AND status IN ('pending', 'confirmed');

        IF v_booked_count >= v_settings.max_concurrent_bookings THEN
          slot_time := v_slot_str;
          is_available := false;
          unavailable_reason := 'booked';
          RETURN NEXT;
        ELSE
          slot_time := v_slot_str;
          is_available := true;
          unavailable_reason := NULL;
          RETURN NEXT;
        END IF;
      END IF;
    END IF;

    v_curr_mins := v_curr_mins + v_avail.slot_interval_minutes;
  END LOOP;
END;
$$;

-- 2. Atomic validated booking creation RPC (prevents race-condition double booking)
CREATE OR REPLACE FUNCTION public.create_appointment_request(
  p_customer_name TEXT,
  p_customer_phone TEXT,
  p_customer_email TEXT,
  p_service_id UUID,
  p_package_id UUID,
  p_service_name TEXT,
  p_appointment_date DATE,
  p_appointment_time TEXT,
  p_notes TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_phone TEXT;
  v_clean_name TEXT;
  v_clean_email TEXT;
  v_settings public.business_settings%ROWTYPE;
  v_slot_ok BOOLEAN;
  v_slot_reason TEXT;
  v_resolved_service_name TEXT;
  v_resolved_duration INTEGER := 60;
  v_ref TEXT;
  v_new_id UUID;
  v_lock_key BIGINT;
BEGIN
  -- Normalize and validate inputs
  v_clean_name := trim(COALESCE(p_customer_name, ''));
  v_clean_phone := regexp_replace(COALESCE(p_customer_phone, ''), '[^0-9]', '', 'g');
  IF length(v_clean_phone) = 12 AND left(v_clean_phone, 2) = '91' THEN
    v_clean_phone := right(v_clean_phone, 10);
  ELSIF length(v_clean_phone) = 11 AND left(v_clean_phone, 1) = '0' THEN
    v_clean_phone := right(v_clean_phone, 10);
  END IF;
  v_clean_email := NULLIF(trim(COALESCE(p_customer_email, '')), '');

  IF char_length(v_clean_name) < 2 OR char_length(v_clean_name) > 100 THEN
    RAISE EXCEPTION 'Please enter a valid full name.';
  END IF;

  IF v_clean_phone !~ '^[6-9][0-9]{9}$' THEN
    RAISE EXCEPTION 'Please enter a valid 10-digit Indian mobile number.';
  END IF;

  IF v_clean_email IS NOT NULL AND v_clean_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Please enter a valid email address.';
  END IF;

  IF p_appointment_time !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' THEN
    RAISE EXCEPTION 'Please select a valid appointment time.';
  END IF;

  -- Verify published service or package if IDs provided
  IF p_service_id IS NOT NULL THEN
    SELECT name, duration_minutes INTO v_resolved_service_name, v_resolved_duration
    FROM public.services
    WHERE id = p_service_id AND published = true;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'The selected treatment is currently unavailable. Please choose another treatment.';
    END IF;
  ELSIF p_package_id IS NOT NULL THEN
    SELECT name, duration_minutes INTO v_resolved_service_name, v_resolved_duration
    FROM public.packages
    WHERE id = p_package_id AND published = true AND available = true;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'The selected package is currently unavailable.';
    END IF;
  ELSE
    v_resolved_service_name := NULLIF(trim(COALESCE(p_service_name, '')), '');
    IF v_resolved_service_name IS NULL THEN
      RAISE EXCEPTION 'Please select a treatment or wellness consultation.';
    END IF;
  END IF;

  -- Acquire transaction-level advisory lock on date + time to prevent concurrent double-booking
  v_lock_key := hashtext(p_appointment_date::TEXT || '|' || p_appointment_time);
  PERFORM pg_advisory_xact_lock(v_lock_key);

  SELECT * INTO v_settings FROM public.business_settings WHERE id = 1;

  -- Re-check slot availability atomically inside the lock
  SELECT s.is_available, s.unavailable_reason
  INTO v_slot_ok, v_slot_reason
  FROM public.get_available_slots(p_appointment_date) s
  WHERE s.slot_time = p_appointment_time;

  IF v_slot_ok IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'SLOT_UNAVAILABLE: The selected time slot is no longer available. Please choose another preferred time.';
  END IF;

  -- Prevent duplicate active request from same phone on same slot
  IF EXISTS (
    SELECT 1 FROM public.appointments
    WHERE customer_phone = v_clean_phone
      AND appointment_date = p_appointment_date
      AND appointment_time = p_appointment_time
      AND status IN ('pending', 'confirmed')
  ) THEN
    RAISE EXCEPTION 'DUPLICATE_BOOKING: You already have an active appointment request for this date and time.';
  END IF;

  -- Generate readable unique booking reference (e.g. RS-20261213-A4F9)
  v_ref := 'RS-' || to_char(p_appointment_date, 'YYYYMMDD') || '-' || upper(substr(encode(gen_random_bytes(3), 'hex'), 1, 4));

  INSERT INTO public.appointments (
    booking_reference,
    service_id,
    package_id,
    service_name,
    duration_minutes,
    customer_name,
    customer_phone,
    customer_email,
    appointment_date,
    appointment_time,
    notes,
    status,
    source
  ) VALUES (
    v_ref,
    p_service_id,
    p_package_id,
    v_resolved_service_name,
    v_resolved_duration,
    v_clean_name,
    v_clean_phone,
    v_clean_email,
    p_appointment_date,
    p_appointment_time,
    NULLIF(trim(COALESCE(p_notes, '')), ''),
    'pending',
    'online'
  )
  RETURNING id INTO v_new_id;

  RETURN jsonb_build_object(
    'id', v_new_id,
    'booking_reference', v_ref,
    'status', 'pending',
    'service_name', v_resolved_service_name,
    'appointment_date', p_appointment_date,
    'appointment_time', p_appointment_time
  );
END;
$$;

-- Grant execute permissions on public RPCs
GRANT EXECUTE ON FUNCTION public.get_available_slots(DATE) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_appointment_request(TEXT, TEXT, TEXT, UUID, UUID, TEXT, DATE, TEXT, TEXT) TO anon, authenticated;

-- ==============================================================================
-- SUPABASE STORAGE BUCKET & POLICIES (Gallery Images)
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('spa-media', 'spa-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view spa media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'spa-media');

CREATE POLICY "Active admins can upload spa media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'spa-media' AND public.is_active_admin());

CREATE POLICY "Active admins can update spa media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'spa-media' AND public.is_active_admin());

CREATE POLICY "Active admins can delete spa media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'spa-media' AND public.is_active_admin());
