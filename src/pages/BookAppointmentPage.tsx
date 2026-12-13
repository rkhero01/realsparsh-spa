import { MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { BookingForm } from '@/components/BookingForm';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function BookAppointmentPage() {
  const { settings } = useSpaData();
  const whatsappUrl = buildWhatsAppUrl(settings);

  return (
    <>
      <SeoHead
        title="Book Spa Appointment in Satellite, Ahmedabad | RealSparsh Spa"
        description="Request your preferred spa treatment and time slot online at RealSparsh Spa near Mansi Circle, Satellite, Ahmedabad. Book online, via WhatsApp, or by phone."
        path="/book"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Book Appointment', path: '/book' },
        ]}
      />

      <section className="pt-36 pb-16 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Reservations</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            Book Your Appointment
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            Select your preferred treatment, date, and IST time slot below. Every online request is
            personally reviewed and confirmed by our concierge.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <BookingForm />
            </div>

            {/* Concierge Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-[#211B19] text-white p-8 border border-[#B18A59]/30 space-y-6">
                <div>
                  <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#C9A676]">
                    Direct Concierge
                  </p>
                  <h2 className="font-editorial text-3xl mt-2">Prefer Instant Assistance?</h2>
                  <p className="mt-2 text-sm text-[#EDE4D8]/75 leading-relaxed">
                    Call or message RealSparsh Spa directly for same-day queries, couple suite
                    availability, or custom wellness guidance.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:+91${settings.primary_phone}`}
                    onClick={() =>
                      trackEvent('phone_click', { location: 'booking_sidebar', number: 'primary' })
                    }
                    className="flex items-center justify-between px-4 py-3.5 border border-white/20 hover:border-[#C9A676] text-sm transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#C9A676]" />
                      <span>{formatPhoneDisplay(settings.primary_phone)}</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#C9A676]">
                      Primary
                    </span>
                  </a>

                  <a
                    href={`tel:+91${settings.secondary_phone}`}
                    onClick={() =>
                      trackEvent('phone_click', { location: 'booking_sidebar', number: 'secondary' })
                    }
                    className="flex items-center justify-between px-4 py-3.5 border border-white/20 hover:border-[#C9A676] text-sm transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#C9A676]" />
                      <span>{formatPhoneDisplay(settings.secondary_phone)}</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#EDE4D8]/60">
                      Secondary
                    </span>
                  </a>

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'booking_sidebar' })}
                      className="btn-luxury-primary w-full mt-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="bg-white border border-[#E5DACB] p-7 space-y-4 text-sm text-[#6E6358]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B18A59] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-[10px] uppercase tracking-[0.22em] text-[#211B19] mb-1">
                      Sanctuary Address
                    </h3>
                    <p className="leading-relaxed">{settings.address_line}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3 border-t border-[#EDE4D8]">
                  <ShieldCheck className="w-4 h-4 text-[#B18A59] shrink-0 mt-1" />
                  <p className="text-xs leading-relaxed">
                    Your contact details are used solely to confirm and coordinate your spa
                    appointment and are never shared with unapproved third parties.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
