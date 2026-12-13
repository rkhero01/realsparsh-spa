import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { useSpaData } from '@/hooks/useSpaData';
import { isValidIndianPhone, spaRepository } from '@/services/spaRepository';
import {
  addDaysToDateStr,
  buildWhatsAppUrl,
  formatINR,
  formatPhoneDisplay,
  formatReadableDate,
  formatTime12h,
  getNowIST,
} from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';
import type { BookingRequestResult, TimeSlot } from '@/types';

const FALLBACK_ENQUIRY_TREATMENTS = [
  'Swedish Relaxation Massage',
  'Deep Tissue Massage',
  'Aromatherapy Massage',
  'Thai Massage',
  'Foot Reflexology',
  'Full Body Massage',
  'Body Scrub',
  'Premium Facial',
  'Couple Massage',
  'Personalized Wellness Consultation',
];

interface SelectedOffering {
  type: 'service' | 'package' | 'enquiry';
  serviceId: string | null;
  packageId: string | null;
  name: string;
  durationMinutes?: number;
  priceInr?: number;
}

export function BookingForm() {
  const [searchParams] = useSearchParams();
  const { services, packages, settings } = useSpaData();

  const { dateStr: todayIST } = useMemo(() => getNowIST(), []);
  const maxDateIST = useMemo(
    () => addDaysToDateStr(todayIST, settings.max_advance_days || 30),
    [todayIST, settings.max_advance_days]
  );

  // Step 1: Selected treatment
  const [selectedOffering, setSelectedOffering] = useState<SelectedOffering | null>(null);
  // Step 2: Preferred date (IST)
  const [selectedDate, setSelectedDate] = useState<string>(todayIST);
  // Step 3: Available slots & chosen slot
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>('');
  // Step 4: Customer info
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingRequestResult | null>(null);

  // Pre-select from URL query parameters (?service=slug | ?package=slug | ?treatment=name)
  useEffect(() => {
    const svcSlug = searchParams.get('service');
    const pkgSlug = searchParams.get('package');
    const treatmentName = searchParams.get('treatment');

    if (svcSlug && services.length > 0) {
      const found = services.find((s) => s.slug === svcSlug);
      if (found) {
        setSelectedOffering({
          type: 'service',
          serviceId: found.id,
          packageId: null,
          name: found.name,
          durationMinutes: found.duration_minutes,
          priceInr: found.price_inr,
        });
        return;
      }
    }

    if (pkgSlug && packages.length > 0) {
      const found = packages.find((p) => p.slug === pkgSlug);
      if (found) {
        setSelectedOffering({
          type: 'package',
          serviceId: null,
          packageId: found.id,
          name: found.name,
          durationMinutes: found.duration_minutes,
          priceInr: found.price_inr,
        });
        return;
      }
    }

    if (treatmentName) {
      setSelectedOffering({
        type: 'enquiry',
        serviceId: null,
        packageId: null,
        name: treatmentName,
      });
    }
  }, [searchParams, services, packages]);

  const loadSlots = useCallback(async (dateVal: string) => {
    if (!dateVal) return;
    setLoadingSlots(true);
    setErrorMsg(null);
    try {
      const list = await spaRepository.getAvailableSlots(dateVal);
      setSlots(list);
      setSelectedTime((prev) => {
        const stillAvailable = list.some((s) => s.slot_time === prev && s.is_available);
        return stillAvailable ? prev : '';
      });
    } catch (err) {
      setSlots([]);
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load available time slots.');
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    loadSlots(selectedDate);
  }, [selectedDate, loadSlots]);

  // If today has zero remaining slots (e.g., late evening IST), gently offer tomorrow on initial load
  useEffect(() => {
    if (
      !loadingSlots &&
      selectedDate === todayIST &&
      slots.length > 0 &&
      slots.every((s) => !s.is_available)
    ) {
      setSelectedDate(addDaysToDateStr(todayIST, 1));
    }
  }, [loadingSlots, selectedDate, todayIST, slots]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!selectedOffering) errors.offering = 'Please select a treatment or package.';
    if (!selectedDate) errors.date = 'Please choose your preferred appointment date.';
    if (!selectedTime) errors.time = 'Please select an available time slot.';
    if (customerName.trim().length < 2) errors.name = 'Please enter your full name.';
    if (!isValidIndianPhone(customerPhone)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (customerEmail.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(customerEmail.trim())) {
      errors.email = 'Please enter a valid email address or leave this field blank.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);

    if (!validateForm() || !selectedOffering) return;

    setSubmitting(true);
    trackEvent('appointment_form_submit', {
      treatment_name: selectedOffering.name,
    });

    try {
      const result = await spaRepository.createAppointmentRequest({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        customer_email: customerEmail.trim() || undefined,
        service_id: selectedOffering.serviceId,
        package_id: selectedOffering.packageId,
        service_name: selectedOffering.name,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        notes: notes.trim() || undefined,
      });

      setConfirmation(result);
      trackEvent('booking_request_submitted', {
        treatment_name: result.service_name,
        booking_reference: result.booking_reference,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit your appointment request right now. Please try again.';
      setErrorMsg(message);
      // Immediately refresh slots in case another guest just reserved this slot
      await loadSlots(selectedDate);
    } finally {
      setSubmitting(false);
    }
  };

  // STEP 6 — BOOKING REQUEST CONFIRMATION VIEW
  if (confirmation) {
    const waConfirmUrl = buildWhatsAppUrl(settings, {
      customerName: customerName.trim(),
      serviceName: confirmation.service_name,
      date: confirmation.appointment_date,
      time: confirmation.appointment_time,
      bookingReference: confirmation.booking_reference,
    });

    return (
      <div className="bg-white border border-[#E5DACB] p-8 sm:p-12 shadow-[0_12px_40px_rgba(33,27,25,0.06)]">
        <div className="text-center max-w-xl mx-auto">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#B18A59]/12 border border-[#B18A59]/40 flex items-center justify-center text-[#B18A59] mb-6">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="eyebrow-label">Booking Request Received</p>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#211B19] mt-2">
            Thank You, {customerName.trim()}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5E544B] leading-relaxed">
            Your appointment request has been recorded with RealSparsh Spa. Please note that your
            slot is currently <strong className="text-[#211B19]">Pending Confirmation</strong> until
            our concierge reviews and confirms your appointment by phone or WhatsApp.
          </p>
        </div>

        <div className="mt-9 max-w-xl mx-auto bg-[#FAF7F2] border border-[#E5DACB] p-6 sm:p-8 space-y-4 text-sm">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5DACB]">
            <span className="font-display text-[10.5px] uppercase tracking-[0.22em] text-[#6E6358]">
              Booking Reference
            </span>
            <span className="font-mono text-base font-semibold text-[#211B19] tracking-wider">
              {confirmation.booking_reference}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#6E6358]">Status</span>
            <span className="px-3 py-1 bg-[#B18A59]/15 text-[#936F42] font-display text-[10px] uppercase tracking-[0.2em]">
              Pending Confirmation
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#6E6358]">Selected Treatment</span>
            <span className="font-medium text-[#211B19] text-right">
              {confirmation.service_name}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#6E6358]">Preferred Date</span>
            <span className="font-medium text-[#211B19]">
              {formatReadableDate(confirmation.appointment_date)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#6E6358]">Preferred Time</span>
            <span className="font-medium text-[#211B19]">
              {formatTime12h(confirmation.appointment_time)} IST
            </span>
          </div>
        </div>

        <div className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3.5">
          {waConfirmUrl && (
            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'booking_confirmation' })}
              className="btn-luxury-primary w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Details on WhatsApp</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setSelectedTime('');
              setNotes('');
              loadSlots(selectedDate);
            }}
            className="btn-luxury-outline-dark w-full sm:w-auto cursor-pointer"
          >
            Make Another Request
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-[#EDE4D8] text-center text-xs text-[#6E6358]">
          Need immediate assistance? Call{' '}
          <a
            href={`tel:+91${settings.primary_phone}`}
            className="text-[#211B19] font-medium hover:text-[#B18A59]"
          >
            {formatPhoneDisplay(settings.primary_phone)}
          </a>{' '}
          or{' '}
          <a
            href={`tel:+91${settings.secondary_phone}`}
            className="text-[#211B19] font-medium hover:text-[#B18A59]"
          >
            {formatPhoneDisplay(settings.secondary_phone)}
          </a>
          .
        </div>
      </div>
    );
  }

  const availableSlotCount = slots.filter((s) => s.is_available).length;
  const hasPublishedCatalogue = services.length > 0 || packages.length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E5DACB] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_rgba(33,27,25,0.05)] space-y-10"
    >
      {/* STEP 1 — SELECT A TREATMENT */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 bg-[#211B19] text-[#C9A676] font-display text-xs flex items-center justify-center">
            1
          </span>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#211B19]">
              Select Your Treatment
            </h2>
            <p className="text-xs text-[#6E6358]">
              Choose your preferred therapy or wellness package.
            </p>
          </div>
        </div>

        {hasPublishedCatalogue ? (
          <div className="space-y-6">
            {services.length > 0 && (
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.24em] text-[#B18A59] mb-3">
                  Published Services
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map((svc) => {
                    const isSelected = selectedOffering?.serviceId === svc.id;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setSelectedOffering({
                            type: 'service',
                            serviceId: svc.id,
                            packageId: null,
                            name: svc.name,
                            durationMinutes: svc.duration_minutes,
                            priceInr: svc.price_inr,
                          });
                          setFieldErrors((prev) => ({ ...prev, offering: '' }));
                        }}
                        className={`p-4 text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#B18A59] bg-[#FAF7F2] ring-1 ring-[#B18A59]'
                            : 'border-[#E5DACB] hover:border-[#B18A59]/60 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-editorial text-xl font-medium text-[#211B19]">
                            {svc.name}
                          </span>
                          <span className="font-editorial text-lg font-medium text-[#936F42] shrink-0">
                            {formatINR(svc.price_inr)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6E6358]">
                          {svc.duration_minutes} minutes &middot; {svc.category}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {packages.length > 0 && (
              <div>
                <p className="font-display text-[10px] uppercase tracking-[0.24em] text-[#B18A59] mb-3">
                  Wellness Packages
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {packages.map((pkg) => {
                    const isSelected = selectedOffering?.packageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSelectedOffering({
                            type: 'package',
                            serviceId: null,
                            packageId: pkg.id,
                            name: pkg.name,
                            durationMinutes: pkg.duration_minutes,
                            priceInr: pkg.price_inr,
                          });
                          setFieldErrors((prev) => ({ ...prev, offering: '' }));
                        }}
                        className={`p-4 text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#B18A59] bg-[#FAF7F2] ring-1 ring-[#B18A59]'
                            : 'border-[#E5DACB] hover:border-[#B18A59]/60 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-editorial text-xl font-medium text-[#211B19]">
                            {pkg.name}
                          </span>
                          <span className="font-editorial text-lg font-medium text-[#936F42] shrink-0">
                            {formatINR(pkg.price_inr)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6E6358]">
                          {pkg.duration_minutes} minutes &middot; Package
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <p className="text-xs text-[#6E6358] mb-3">
              Select the treatment you wish to request. Confirmed rates and session duration will be
              shared by our concierge upon confirmation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FALLBACK_ENQUIRY_TREATMENTS.map((name) => {
                const isSelected = selectedOffering?.name === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setSelectedOffering({
                        type: 'enquiry',
                        serviceId: null,
                        packageId: null,
                        name,
                      });
                      setFieldErrors((prev) => ({ ...prev, offering: '' }));
                    }}
                    className={`px-4 py-3.5 text-left border flex items-center gap-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#B18A59] bg-[#FAF7F2] ring-1 ring-[#B18A59] text-[#211B19]'
                        : 'border-[#E5DACB] hover:border-[#B18A59]/60 text-[#5E544B]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#B18A59] shrink-0" />
                    <span className="text-sm font-medium">{name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {fieldErrors.offering && (
          <p className="mt-2 text-xs text-red-700">{fieldErrors.offering}</p>
        )}
      </div>

      {/* STEP 2 — SELECT PREFERRED DATE (IST) */}
      <div className="pt-8 border-t border-[#EDE4D8]">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 bg-[#211B19] text-[#C9A676] font-display text-xs flex items-center justify-center">
            2
          </span>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#211B19]">
              Preferred Appointment Date
            </h2>
            <p className="text-xs text-[#6E6358]">
              All dates and time slots follow Indian Standard Time (IST).
            </p>
          </div>
        </div>

        <div className="max-w-xs">
          <label
            htmlFor="booking-date"
            className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-2"
          >
            Select Date (IST)
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#B18A59] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="booking-date"
              type="date"
              value={selectedDate}
              min={todayIST}
              max={maxDateIST}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setFieldErrors((prev) => ({ ...prev, date: '' }));
              }}
              className="w-full pl-10 pr-4 py-3 border border-[#D8CBB9] bg-[#FAF7F2]/60 text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
              required
            />
          </div>
          {fieldErrors.date && <p className="mt-2 text-xs text-red-700">{fieldErrors.date}</p>}
        </div>
      </div>

      {/* STEP 3 — DISPLAY AVAILABLE TIME SLOTS */}
      <div className="pt-8 border-t border-[#EDE4D8]">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 bg-[#211B19] text-[#C9A676] font-display text-xs flex items-center justify-center">
            3
          </span>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#211B19]">
              Available Time Slots
            </h2>
            <p className="text-xs text-[#6E6358]">
              {selectedDate ? `Showing availability for ${formatReadableDate(selectedDate)} (IST)` : 'Select a date above'}
            </p>
          </div>
        </div>

        {loadingSlots ? (
          <div className="flex items-center gap-2.5 text-sm text-[#6E6358] py-6">
            <Loader2 className="w-4 h-4 animate-spin text-[#B18A59]" />
            <span>Checking real-time slot availability...</span>
          </div>
        ) : slots.length === 0 ? (
          <div className="p-5 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#6E6358]">
            No online slots are open on this date. Please choose another date or call our concierge
            directly.
          </div>
        ) : availableSlotCount === 0 ? (
          <div className="p-5 bg-[#FAF7F2] border border-[#E5DACB] text-sm text-[#6E6358]">
            All slots for {formatReadableDate(selectedDate)} are currently unavailable. Please
            select another date.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {slots.map((slot) => {
              const isSelected = selectedTime === slot.slot_time;
              return (
                <button
                  key={slot.slot_time}
                  type="button"
                  disabled={!slot.is_available}
                  onClick={() => {
                    setSelectedTime(slot.slot_time);
                    setFieldErrors((prev) => ({ ...prev, time: '' }));
                  }}
                  className={`py-3 px-3 border text-center transition-all flex flex-col items-center justify-center ${
                    !slot.is_available
                      ? 'border-[#EDE4D8] bg-[#FAF7F2] text-[#A99B8B]/70 line-through cursor-not-allowed'
                      : isSelected
                      ? 'border-[#211B19] bg-[#211B19] text-white cursor-pointer'
                      : 'border-[#D8CBB9] bg-white text-[#211B19] hover:border-[#B18A59] cursor-pointer'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                    <Clock className="w-3 h-3 text-[#B18A59]" />
                    {formatTime12h(slot.slot_time)}
                  </span>
                  {!slot.is_available && (
                    <span className="text-[9px] uppercase tracking-wider no-underline mt-0.5">
                      {slot.unavailable_reason === 'booked'
                        ? 'Reserved'
                        : slot.unavailable_reason === 'blocked'
                        ? 'Unavailable'
                        : 'Passed'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
        {fieldErrors.time && <p className="mt-2 text-xs text-red-700">{fieldErrors.time}</p>}
      </div>

      {/* STEP 4 — CUSTOMER INFORMATION */}
      <div className="pt-8 border-t border-[#EDE4D8]">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-7 h-7 bg-[#211B19] text-[#C9A676] font-display text-xs flex items-center justify-center">
            4
          </span>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#211B19]">Your Details</h2>
            <p className="text-xs text-[#6E6358]">
              We will reach out on your mobile number to confirm your appointment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="customer-name"
              className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-2"
            >
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#B18A59] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="customer-name"
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder="Enter your full name"
                className="w-full pl-10 pr-4 py-3 border border-[#D8CBB9] bg-[#FAF7F2]/50 text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
                required
              />
            </div>
            {fieldErrors.name && <p className="mt-1.5 text-xs text-red-700">{fieldErrors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="customer-phone"
              className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-2"
            >
              Mobile Number (India) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#B18A59] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="customer-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, phone: '' }));
                }}
                placeholder="10-digit mobile number"
                className="w-full pl-10 pr-4 py-3 border border-[#D8CBB9] bg-[#FAF7F2]/50 text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
                required
              />
            </div>
            {fieldErrors.phone && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.phone}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="customer-email"
              className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-2"
            >
              Email Address (Optional)
            </label>
            <input
              id="customer-email"
              type="email"
              autoComplete="email"
              value={customerEmail}
              onChange={(e) => {
                setCustomerEmail(e.target.value);
                setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="name@example.com"
              className="w-full px-4 py-3 border border-[#D8CBB9] bg-[#FAF7F2]/50 text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="booking-notes"
              className="block font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358] mb-2"
            >
              Additional Notes / Pressure Preferences (Optional)
            </label>
            <textarea
              id="booking-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any preferred massage pressure, focus areas, or questions..."
              className="w-full px-4 py-3 border border-[#D8CBB9] bg-[#FAF7F2]/50 text-sm text-[#211B19] focus:outline-none focus:border-[#B18A59]"
            />
          </div>
        </div>
      </div>

      {/* Live Request Summary */}
      <div className="p-5 bg-[#FAF7F2] border border-[#E5DACB] text-xs sm:text-sm text-[#5E544B] space-y-1.5">
        <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#B18A59] mb-2">
          Appointment Request Summary
        </p>
        <p>
          <strong className="text-[#211B19]">Treatment:</strong>{' '}
          {selectedOffering ? selectedOffering.name : 'Not selected yet'}
          {selectedOffering?.priceInr !== undefined && ` (${formatINR(selectedOffering.priceInr)})`}
        </p>
        <p>
          <strong className="text-[#211B19]">Date &amp; Time:</strong>{' '}
          {selectedDate ? formatReadableDate(selectedDate) : 'Select date'} &middot;{' '}
          {selectedTime ? `${formatTime12h(selectedTime)} IST` : 'Select time slot'}
        </p>
        <p className="text-xs text-[#6E6358] pt-1">{settings.booking_rules_note}</p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 5 — SUBMIT BOOKING REQUEST */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="btn-luxury-primary w-full sm:w-auto min-w-[260px] cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <span>Submit Booking Request</span>
          )}
        </button>
        <p className="text-xs text-[#6E6358]">
          No online prepayment required. Your request will be confirmed by our team.
        </p>
      </div>
    </form>
  );
}
