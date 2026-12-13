import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Reveal } from '@/components/Reveal';
import { useSpaData } from '@/hooks/useSpaData';
import { BUSINESS_INFO, buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function ContactPage() {
  const { settings } = useSpaData();
  const primaryWaUrl = buildWhatsAppUrl(settings, { preferNumber: 'primary' });
  const secondaryWaUrl = buildWhatsAppUrl(settings, { preferNumber: 'secondary' });

  return (
    <>
      <SeoHead
        title="Contact RealSparsh Spa | Near Mansi Circle, Satellite, Ahmedabad"
        description="Contact RealSparsh Spa at 404, 4th Floor, Maulik Arcade, Near Mansi Circle, Satellite, Ahmedabad. Call 8469785575 or 9879465575, or message on WhatsApp."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <section className="pt-36 pb-20 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Get in Touch</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            Contact RealSparsh Spa
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            We welcome appointment requests, treatment enquiries, and private suite consultations by
            phone, WhatsApp, or online booking.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {/* Call Us */}
            <Reveal>
              <div className="h-full bg-white border border-[#E5DACB] p-8 flex flex-col justify-between">
                <div>
                  <Phone className="w-6 h-6 text-[#B18A59] mb-5" />
                  <h2 className="font-editorial text-2xl text-[#211B19]">Direct Phone</h2>
                  <p className="mt-2 text-sm text-[#6E6358]">
                    Speak directly with our reception concierge for quick assistance.
                  </p>
                  <div className="mt-5 space-y-2.5 text-sm">
                    <a
                      href={`tel:+91${settings.primary_phone}`}
                      onClick={() =>
                        trackEvent('phone_click', { location: 'contact_page', number: 'primary' })
                      }
                      className="block font-medium text-[#211B19] hover:text-[#B18A59]"
                    >
                      {formatPhoneDisplay(settings.primary_phone)}{' '}
                      <span className="text-xs font-normal text-[#6E6358]">(Primary)</span>
                    </a>
                    <a
                      href={`tel:+91${settings.secondary_phone}`}
                      onClick={() =>
                        trackEvent('phone_click', { location: 'contact_page', number: 'secondary' })
                      }
                      className="block font-medium text-[#211B19] hover:text-[#B18A59]"
                    >
                      {formatPhoneDisplay(settings.secondary_phone)}{' '}
                      <span className="text-xs font-normal text-[#6E6358]">(Secondary)</span>
                    </a>
                  </div>
                </div>
                <div className="mt-7 flex gap-2.5">
                  <a
                    href={`tel:+91${settings.primary_phone}`}
                    onClick={() =>
                      trackEvent('phone_click', { location: 'contact_cta', number: 'primary' })
                    }
                    className="btn-luxury-primary flex-1 !py-3 !px-3 text-center"
                  >
                    Call Primary
                  </a>
                  <a
                    href={`tel:+91${settings.secondary_phone}`}
                    onClick={() =>
                      trackEvent('phone_click', { location: 'contact_cta', number: 'secondary' })
                    }
                    className="btn-luxury-outline-dark flex-1 !py-3 !px-3 text-center"
                  >
                    Call Secondary
                  </a>
                </div>
              </div>
            </Reveal>

            {/* WhatsApp */}
            <Reveal delay={0.08}>
              <div className="h-full bg-white border border-[#E5DACB] p-8 flex flex-col justify-between">
                <div>
                  <MessageCircle className="w-6 h-6 text-[#B18A59] mb-5" />
                  <h2 className="font-editorial text-2xl text-[#211B19]">WhatsApp Concierge</h2>
                  <p className="mt-2 text-sm text-[#6E6358] leading-relaxed">
                    Send your preferred service, date, and time directly on WhatsApp for prompt
                    availability updates.
                  </p>
                </div>
                <div className="mt-7 space-y-2.5">
                  {primaryWaUrl && (
                    <a
                      href={primaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', { location: 'contact_primary' })
                      }
                      className="btn-luxury-primary w-full !py-3"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp ({settings.primary_phone})</span>
                    </a>
                  )}
                  {secondaryWaUrl && (
                    <a
                      href={secondaryWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', { location: 'contact_secondary' })
                      }
                      className="btn-luxury-outline-dark w-full !py-3"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp ({settings.secondary_phone})</span>
                    </a>
                  )}
                  {!primaryWaUrl && !secondaryWaUrl && (
                    <Link to="/book" className="btn-luxury-primary w-full !py-3">
                      Book Online Instead
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Visit Us */}
            <Reveal delay={0.16}>
              <div className="h-full bg-white border border-[#E5DACB] p-8 flex flex-col justify-between">
                <div>
                  <MapPin className="w-6 h-6 text-[#B18A59] mb-5" />
                  <h2 className="font-editorial text-2xl text-[#211B19]">Visit Sanctuary</h2>
                  <p className="mt-2 text-sm text-[#6E6358] leading-relaxed">
                    {settings.address_line}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#EDE4D8] flex items-start gap-2.5 text-xs text-[#6E6358]">
                    <Clock className="w-4 h-4 text-[#B18A59] shrink-0 mt-0.5" />
                    <span>
                      {settings.opening_hours_published && settings.opening_hours_display
                        ? settings.opening_hours_display
                        : 'Appointments by prior booking & confirmation.'}
                    </span>
                  </div>
                </div>
                <div className="mt-7">
                  <a
                    href={settings.google_maps_url || BUSINESS_INFO.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-outline-dark w-full !py-3"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Embedded Map + Online Booking CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 min-h-[420px] border border-[#E5DACB] overflow-hidden bg-[#211B19]">
              <iframe
                title="RealSparsh Spa Satellite Ahmedabad Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="w-full h-full min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="lg:col-span-4 bg-[#211B19] text-white p-8 sm:p-10 flex flex-col justify-between border border-[#B18A59]/30">
              <div>
                <p className="eyebrow-label">Online Reservations</p>
                <h2 className="font-editorial text-3xl sm:text-4xl mt-3 leading-snug">
                  Reserve Your Preferred Time Online
                </h2>
                <p className="mt-4 text-sm text-[#EDE4D8]/80 leading-relaxed">
                  Check real-time available IST time slots and submit your appointment request in
                  under a minute.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/book" className="btn-luxury-primary w-full">
                  Book Appointment Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
