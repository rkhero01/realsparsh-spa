import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  DEFAULT_AVAILABILITY,
  DEFAULT_BUSINESS_SETTINGS,
  addDaysToDateStr,
  getNowIST,
} from '@/lib/constants';
import {
  INITIAL_DRAFT_PACKAGES,
  INITIAL_DRAFT_SERVICES,
  INITIAL_GALLERY,
} from '@/lib/seedData';
import type {
  Appointment,
  AppointmentStatus,
  BlockedSlot,
  BookingRequestInput,
  BookingRequestResult,
  BusinessSettings,
  DayAvailability,
  GalleryItem,
  SpaPackage,
  SpaService,
  Testimonial,
  TimeSlot,
} from '@/types';

const STORAGE_KEYS = {
  services: 'rs_spa_services_v1',
  packages: 'rs_spa_packages_v1',
  appointments: 'rs_spa_appointments_v1',
  availability: 'rs_spa_availability_v1',
  blockedSlots: 'rs_spa_blocked_slots_v1',
  gallery: 'rs_spa_gallery_v1',
  testimonials: 'rs_spa_testimonials_v1',
  settings: 'rs_spa_settings_v1',
} as const;

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded — ignore gracefully
  }
}

function generateLocalId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function normalizeIndianPhone(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export function isValidIndianPhone(input: string): boolean {
  const digits = normalizeIndianPhone(input);
  return /^[6-9][0-9]{9}$/.test(digits);
}

/**
 * Unified data repository for RealSparsh Spa.
 * Uses Supabase PostgreSQL + RPC + Storage when configured; falls back cleanly to
 * Local Preview storage when Supabase environment credentials have not yet been supplied.
 */
export const spaRepository = {
  isLiveSupabase: () => isSupabaseConfigured && supabase !== null,

  // --------------------------------------------------------------------------
  // BUSINESS SETTINGS
  // --------------------------------------------------------------------------
  async getBusinessSettings(): Promise<BusinessSettings> {
    if (supabase) {
      const { data, error } = await supabase
        .from('business_settings')
        .select('*')
        .eq('id', 1)
        .single();
      if (!error && data) return data as BusinessSettings;
    }
    return readLocal<BusinessSettings>(STORAGE_KEYS.settings, DEFAULT_BUSINESS_SETTINGS);
  },

  async updateBusinessSettings(updates: Partial<BusinessSettings>): Promise<BusinessSettings> {
    if (supabase) {
      const { data, error } = await supabase
        .from('business_settings')
        .update(updates)
        .eq('id', 1)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as BusinessSettings;
    }
    const current = readLocal<BusinessSettings>(STORAGE_KEYS.settings, DEFAULT_BUSINESS_SETTINGS);
    const updated = { ...current, ...updates, id: 1, updated_at: new Date().toISOString() };
    writeLocal(STORAGE_KEYS.settings, updated);
    return updated;
  },

  // --------------------------------------------------------------------------
  // SERVICES
  // --------------------------------------------------------------------------
  async getPublicServices(): Promise<SpaService[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('published', true)
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as SpaService[];
    }
    return readLocal<SpaService[]>(STORAGE_KEYS.services, INITIAL_DRAFT_SERVICES)
      .filter((s) => s.published)
      .sort((a, b) => a.display_order - b.display_order);
  },

  async getAllServicesAdmin(): Promise<SpaService[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as SpaService[];
    }
    return readLocal<SpaService[]>(STORAGE_KEYS.services, INITIAL_DRAFT_SERVICES).sort(
      (a, b) => a.display_order - b.display_order
    );
  },

  async getPublicServiceBySlug(slug: string): Promise<SpaService | null> {
    if (supabase) {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return (data as SpaService) ?? null;
    }
    const all = readLocal<SpaService[]>(STORAGE_KEYS.services, INITIAL_DRAFT_SERVICES);
    return all.find((s) => s.slug === slug && s.published) ?? null;
  },

  async saveService(
    service: Omit<SpaService, 'id'> & { id?: string }
  ): Promise<SpaService> {
    if (supabase) {
      if (service.id) {
        const { id, ...rest } = service;
        const { data, error } = await supabase
          .from('services')
          .update(rest)
          .eq('id', id)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as SpaService;
      } else {
        const { data, error } = await supabase
          .from('services')
          .insert(service)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as SpaService;
      }
    }

    const list = readLocal<SpaService[]>(STORAGE_KEYS.services, INITIAL_DRAFT_SERVICES);
    if (service.id) {
      const updated = list.map((item) =>
        item.id === service.id
          ? { ...item, ...service, id: service.id, updated_at: new Date().toISOString() }
          : item
      );
      writeLocal(STORAGE_KEYS.services, updated);
      return updated.find((i) => i.id === service.id)!;
    }
    const created: SpaService = {
      ...service,
      id: generateLocalId('svc'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.services, [...list, created]);
    return created;
  },

  async deleteService(id: string): Promise<void> {
    if (supabase) {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const list = readLocal<SpaService[]>(STORAGE_KEYS.services, INITIAL_DRAFT_SERVICES);
    writeLocal(
      STORAGE_KEYS.services,
      list.filter((s) => s.id !== id)
    );
  },

  // --------------------------------------------------------------------------
  // PACKAGES
  // --------------------------------------------------------------------------
  async getPublicPackages(): Promise<SpaPackage[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('packages')
        .select('*')
        .eq('published', true)
        .eq('available', true)
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as SpaPackage[];
    }
    return readLocal<SpaPackage[]>(STORAGE_KEYS.packages, INITIAL_DRAFT_PACKAGES)
      .filter((p) => p.published && p.available)
      .sort((a, b) => a.display_order - b.display_order);
  },

  async getAllPackagesAdmin(): Promise<SpaPackage[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('packages')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as SpaPackage[];
    }
    return readLocal<SpaPackage[]>(STORAGE_KEYS.packages, INITIAL_DRAFT_PACKAGES).sort(
      (a, b) => a.display_order - b.display_order
    );
  },

  async savePackage(pkg: Omit<SpaPackage, 'id'> & { id?: string }): Promise<SpaPackage> {
    if (supabase) {
      if (pkg.id) {
        const { id, ...rest } = pkg;
        const { data, error } = await supabase
          .from('packages')
          .update(rest)
          .eq('id', id)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as SpaPackage;
      } else {
        const { data, error } = await supabase
          .from('packages')
          .insert(pkg)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as SpaPackage;
      }
    }
    const list = readLocal<SpaPackage[]>(STORAGE_KEYS.packages, INITIAL_DRAFT_PACKAGES);
    if (pkg.id) {
      const updated = list.map((item) =>
        item.id === pkg.id ? { ...item, ...pkg, id: pkg.id, updated_at: new Date().toISOString() } : item
      );
      writeLocal(STORAGE_KEYS.packages, updated);
      return updated.find((i) => i.id === pkg.id)!;
    }
    const created: SpaPackage = {
      ...pkg,
      id: generateLocalId('pkg'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.packages, [...list, created]);
    return created;
  },

  async deletePackage(id: string): Promise<void> {
    if (supabase) {
      const { error } = await supabase.from('packages').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const list = readLocal<SpaPackage[]>(STORAGE_KEYS.packages, INITIAL_DRAFT_PACKAGES);
    writeLocal(
      STORAGE_KEYS.packages,
      list.filter((p) => p.id !== id)
    );
  },

  // --------------------------------------------------------------------------
  // GALLERY
  // --------------------------------------------------------------------------
  async getPublicGallery(): Promise<GalleryItem[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .eq('published', true)
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as GalleryItem[];
    }
    return readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY)
      .filter((g) => g.published)
      .sort((a, b) => a.display_order - b.display_order);
  },

  async getAllGalleryAdmin(): Promise<GalleryItem[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as GalleryItem[];
    }
    return readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY).sort(
      (a, b) => a.display_order - b.display_order
    );
  },

  async uploadGalleryImage(file: File): Promise<{ image_url: string; storage_path: string | null }> {
    if (supabase) {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'webp';
      const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from('spa-media').upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) throw new Error(error.message);
      const { data } = supabase.storage.from('spa-media').getPublicUrl(path);
      return { image_url: data.publicUrl, storage_path: path };
    }

    // Local preview: convert file to data URL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        resolve({ image_url: String(reader.result || ''), storage_path: null });
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.readAsDataURL(file);
    });
  },

  async saveGalleryItem(
    item: Omit<GalleryItem, 'id'> & { id?: string }
  ): Promise<GalleryItem> {
    if (supabase) {
      if (item.id) {
        const { id, ...rest } = item;
        const { data, error } = await supabase
          .from('gallery')
          .update(rest)
          .eq('id', id)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as GalleryItem;
      }
      const { data, error } = await supabase
        .from('gallery')
        .insert(item)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as GalleryItem;
    }
    const list = readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY);
    if (item.id) {
      const updated = list.map((g) => (g.id === item.id ? { ...g, ...item, id: item.id } : g));
      writeLocal(STORAGE_KEYS.gallery, updated);
      return updated.find((g) => g.id === item.id)!;
    }
    const created: GalleryItem = {
      ...item,
      id: generateLocalId('gal'),
      created_at: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.gallery, [...list, created]);
    return created;
  },

  async deleteGalleryItem(item: GalleryItem): Promise<void> {
    if (supabase) {
      if (item.storage_path) {
        await supabase.storage.from('spa-media').remove([item.storage_path]);
      }
      const { error } = await supabase.from('gallery').delete().eq('id', item.id);
      if (error) throw new Error(error.message);
      return;
    }
    const list = readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY);
    writeLocal(
      STORAGE_KEYS.gallery,
      list.filter((g) => g.id !== item.id)
    );
  },

  // --------------------------------------------------------------------------
  // TESTIMONIALS (Genuine client-approved only — starts empty!)
  // --------------------------------------------------------------------------
  async getPublicTestimonials(): Promise<Testimonial[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('published', true)
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as Testimonial[];
    }
    return readLocal<Testimonial[]>(STORAGE_KEYS.testimonials, [])
      .filter((t) => t.published)
      .sort((a, b) => a.display_order - b.display_order);
  },

  async getAllTestimonialsAdmin(): Promise<Testimonial[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as Testimonial[];
    }
    return readLocal<Testimonial[]>(STORAGE_KEYS.testimonials, []).sort(
      (a, b) => a.display_order - b.display_order
    );
  },

  async saveTestimonial(
    item: Omit<Testimonial, 'id'> & { id?: string }
  ): Promise<Testimonial> {
    if (supabase) {
      if (item.id) {
        const { id, ...rest } = item;
        const { data, error } = await supabase
          .from('testimonials')
          .update(rest)
          .eq('id', id)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        return data as Testimonial;
      }
      const { data, error } = await supabase
        .from('testimonials')
        .insert(item)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as Testimonial;
    }
    const list = readLocal<Testimonial[]>(STORAGE_KEYS.testimonials, []);
    if (item.id) {
      const updated = list.map((t) =>
        t.id === item.id ? { ...t, ...item, id: item.id, updated_at: new Date().toISOString() } : t
      );
      writeLocal(STORAGE_KEYS.testimonials, updated);
      return updated.find((t) => t.id === item.id)!;
    }
    const created: Testimonial = {
      ...item,
      id: generateLocalId('test'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.testimonials, [...list, created]);
    return created;
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (supabase) {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const list = readLocal<Testimonial[]>(STORAGE_KEYS.testimonials, []);
    writeLocal(
      STORAGE_KEYS.testimonials,
      list.filter((t) => t.id !== id)
    );
  },

  // --------------------------------------------------------------------------
  // AVAILABILITY & BLOCKED SLOTS
  // --------------------------------------------------------------------------
  async getAvailability(): Promise<DayAvailability[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('availability')
        .select('*')
        .order('day_of_week', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as DayAvailability[];
    }
    return readLocal<DayAvailability[]>(STORAGE_KEYS.availability, DEFAULT_AVAILABILITY).sort(
      (a, b) => a.day_of_week - b.day_of_week
    );
  },

  async saveAvailability(days: DayAvailability[]): Promise<DayAvailability[]> {
    if (supabase) {
      for (const day of days) {
        const { error } = await supabase
          .from('availability')
          .upsert(
            {
              day_of_week: day.day_of_week,
              is_open: day.is_open,
              open_time: day.open_time,
              close_time: day.close_time,
              slot_interval_minutes: day.slot_interval_minutes,
            },
            { onConflict: 'day_of_week' }
          );
        if (error) throw new Error(error.message);
      }
      return this.getAvailability();
    }
    writeLocal(STORAGE_KEYS.availability, days);
    return days;
  },

  async getBlockedSlots(): Promise<BlockedSlot[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('blocked_slots')
        .select('*')
        .order('block_date', { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as BlockedSlot[];
    }
    return readLocal<BlockedSlot[]>(STORAGE_KEYS.blockedSlots, []).sort((a, b) =>
      a.block_date.localeCompare(b.block_date)
    );
  },

  async addBlockedSlot(slot: Omit<BlockedSlot, 'id'>): Promise<BlockedSlot> {
    if (supabase) {
      const { data, error } = await supabase
        .from('blocked_slots')
        .insert(slot)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as BlockedSlot;
    }
    const list = readLocal<BlockedSlot[]>(STORAGE_KEYS.blockedSlots, []);
    const created: BlockedSlot = {
      ...slot,
      id: generateLocalId('blk'),
      created_at: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.blockedSlots, [...list, created]);
    return created;
  },

  async deleteBlockedSlot(id: string): Promise<void> {
    if (supabase) {
      const { error } = await supabase.from('blocked_slots').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const list = readLocal<BlockedSlot[]>(STORAGE_KEYS.blockedSlots, []);
    writeLocal(
      STORAGE_KEYS.blockedSlots,
      list.filter((b) => b.id !== id)
    );
  },

  // --------------------------------------------------------------------------
  // ONLINE BOOKING SLOTS & APPOINTMENT SUBMISSION (IST + Double-Booking Guard)
  // --------------------------------------------------------------------------
  async getAvailableSlots(dateStr: string): Promise<TimeSlot[]> {
    if (supabase) {
      const { data, error } = await supabase.rpc('get_available_slots', {
        p_date: dateStr,
      });
      if (error) throw new Error(error.message);
      return (data ?? []) as TimeSlot[];
    }

    // Local preview exact parity with PostgreSQL get_available_slots(p_date)
    const settings = await this.getBusinessSettings();
    const { dateStr: todayIST, minutesFromMidnight } = getNowIST();
    const maxDateStr = addDaysToDateStr(todayIST, settings.max_advance_days);

    if (dateStr < todayIST || dateStr > maxDateStr) return [];

    const [y, m, d] = dateStr.split('-').map(Number);
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();

    const availList = await this.getAvailability();
    const dayAvail = availList.find((a) => a.day_of_week === dow);
    if (!dayAvail || !dayAvail.is_open) return [];

    const blocked = await this.getBlockedSlots();
    const dayBlocks = blocked.filter((b) => b.block_date === dateStr);
    if (dayBlocks.some((b) => b.is_full_day)) return [];

    const appointments = readLocal<Appointment[]>(STORAGE_KEYS.appointments, []);
    const activeDayAppointments = appointments.filter(
      (a) =>
        a.appointment_date === dateStr &&
        (a.status === 'pending' || a.status === 'confirmed')
    );

    const [openH, openM] = dayAvail.open_time.split(':').map(Number);
    const [closeH, closeM] = dayAvail.close_time.split(':').map(Number);
    const openMins = openH * 60 + openM;
    const closeMins = closeH * 60 + closeM;

    const slots: TimeSlot[] = [];
    for (let curr = openMins; curr < closeMins; curr += dayAvail.slot_interval_minutes) {
      const slotStr = `${String(Math.floor(curr / 60)).padStart(2, '0')}:${String(
        curr % 60
      ).padStart(2, '0')}`;

      if (dateStr === todayIST && curr < minutesFromMidnight + settings.min_advance_notice_minutes) {
        slots.push({ slot_time: slotStr, is_available: false, unavailable_reason: 'past' });
        continue;
      }

      const isBlocked = dayBlocks.some((b) => {
        if (b.is_full_day) return true;
        if (!b.start_time) return false;
        if (!b.end_time) return slotStr === b.start_time;
        return slotStr >= b.start_time && slotStr < b.end_time;
      });

      if (isBlocked) {
        slots.push({ slot_time: slotStr, is_available: false, unavailable_reason: 'blocked' });
        continue;
      }

      const bookedCount = activeDayAppointments.filter(
        (a) => a.appointment_time === slotStr
      ).length;

      if (bookedCount >= settings.max_concurrent_bookings) {
        slots.push({ slot_time: slotStr, is_available: false, unavailable_reason: 'booked' });
        continue;
      }

      slots.push({ slot_time: slotStr, is_available: true, unavailable_reason: null });
    }

    return slots;
  },

  async createAppointmentRequest(input: BookingRequestInput): Promise<BookingRequestResult> {
    const cleanName = input.customer_name.trim();
    const cleanPhone = normalizeIndianPhone(input.customer_phone);
    const cleanEmail = (input.customer_email || '').trim();

    if (cleanName.length < 2) {
      throw new Error('Please enter your full name.');
    }
    if (!isValidIndianPhone(cleanPhone)) {
      throw new Error('Please enter a valid 10-digit Indian mobile number.');
    }
    if (cleanEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.');
    }

    if (supabase) {
      const { data, error } = await supabase.rpc('create_appointment_request', {
        p_customer_name: cleanName,
        p_customer_phone: cleanPhone,
        p_customer_email: cleanEmail || null,
        p_service_id: input.service_id || null,
        p_package_id: input.package_id || null,
        p_service_name: input.service_name,
        p_appointment_date: input.appointment_date,
        p_appointment_time: input.appointment_time,
        p_notes: input.notes?.trim() || null,
      });

      if (error) {
        const msg = error.message || 'Unable to submit booking request.';
        if (msg.includes('SLOT_UNAVAILABLE')) {
          throw new Error(
            'This time slot just became unavailable. Please select another available time slot.'
          );
        }
        if (msg.includes('DUPLICATE_BOOKING')) {
          throw new Error(
            'You already have an active appointment request for this date and time slot.'
          );
        }
        throw new Error(msg);
      }

      return data as BookingRequestResult;
    }

    // Local preview exact parity: re-verify slot availability & duplicate guard
    const slots = await this.getAvailableSlots(input.appointment_date);
    const chosen = slots.find((s) => s.slot_time === input.appointment_time);
    if (!chosen || !chosen.is_available) {
      throw new Error(
        'This time slot is no longer available. Please select another available time slot.'
      );
    }

    const appointments = readLocal<Appointment[]>(STORAGE_KEYS.appointments, []);
    const duplicate = appointments.some(
      (a) =>
        a.customer_phone === cleanPhone &&
        a.appointment_date === input.appointment_date &&
        a.appointment_time === input.appointment_time &&
        (a.status === 'pending' || a.status === 'confirmed')
    );

    if (duplicate) {
      throw new Error(
        'You already have an active appointment request for this date and time slot.'
      );
    }

    const dateCompact = input.appointment_date.replace(/-/g, '');
    const suffix = Math.random().toString(16).slice(2, 6).toUpperCase();
    const bookingRef = `RS-${dateCompact}-${suffix}`;

    const newAppt: Appointment = {
      id: generateLocalId('apt'),
      booking_reference: bookingRef,
      service_id: input.service_id || null,
      package_id: input.package_id || null,
      service_name: input.service_name,
      duration_minutes: 60,
      customer_name: cleanName,
      customer_phone: cleanPhone,
      customer_email: cleanEmail || null,
      appointment_date: input.appointment_date,
      appointment_time: input.appointment_time,
      notes: input.notes?.trim() || null,
      status: 'pending',
      source: 'online',
      admin_notes: null,
      created_at: new Date().toISOString(),
    };

    writeLocal(STORAGE_KEYS.appointments, [newAppt, ...appointments]);

    return {
      id: newAppt.id,
      booking_reference: newAppt.booking_reference,
      status: 'pending',
      service_name: newAppt.service_name,
      appointment_date: newAppt.appointment_date,
      appointment_time: newAppt.appointment_time,
    };
  },

  // --------------------------------------------------------------------------
  // ADMIN APPOINTMENTS MANAGEMENT
  // --------------------------------------------------------------------------
  async getAllAppointmentsAdmin(): Promise<Appointment[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('appointment_date', { ascending: false })
        .order('appointment_time', { ascending: false });
      if (error) throw new Error(error.message);
      return (data ?? []) as Appointment[];
    }
    return readLocal<Appointment[]>(STORAGE_KEYS.appointments, []).sort((a, b) =>
      `${b.appointment_date} ${b.appointment_time}`.localeCompare(
        `${a.appointment_date} ${a.appointment_time}`
      )
    );
  },

  async updateAppointmentStatus(
    id: string,
    status: AppointmentStatus,
    adminNotes?: string
  ): Promise<Appointment> {
    if (supabase) {
      const updates: Record<string, unknown> = { status };
      if (adminNotes !== undefined) updates.admin_notes = adminNotes;
      const { data, error } = await supabase
        .from('appointments')
        .update(updates)
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return data as Appointment;
    }
    const list = readLocal<Appointment[]>(STORAGE_KEYS.appointments, []);
    const updated = list.map((a) =>
      a.id === id
        ? {
            ...a,
            status,
            admin_notes: adminNotes !== undefined ? adminNotes : a.admin_notes,
            updated_at: new Date().toISOString(),
          }
        : a
    );
    writeLocal(STORAGE_KEYS.appointments, updated);
    return updated.find((a) => a.id === id)!;
  },
};
