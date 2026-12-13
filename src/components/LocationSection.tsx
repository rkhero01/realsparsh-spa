import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useSpaData } from '@/hooks/useSpaData';
import { BUSINESS_INFO, buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function LocationSection() {
  const { settings } = useSpaData();
  const whatsappUrl = buildWhatsAppUrl(settings);

  return (
    <section className="py-20 sm:py-28 bg-[#EDE4D8]/55 border-y border-[#E2D6C5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Verified Address & Contact Info */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E5DACB] p-8 sm:p-10">
            <div>
              <p className="eyebrow-label">Visit Our Sanctuary</p>
              <h2 className="font-editorial text-4xl font-medium text-[#211B19] mt-3">
                Satellite, Ahmedabad
              </h2>
              <p className="mt-3 text-sm text-[#6E6358] leading-relaxed">
                Conveniently situated near Mansi Circle in Satellite, offering a serene escape above
                the bustle of the city.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#B18A59] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[10.5px] uppercase tracking-[0.22em] text-[#211B19] mb-1.5">
                      Address
                    </h3>
                    <p className="text-sm text-[#6E6358] leading-relaxed">
                      <strong className="font-medium text-[#211B19]">{settings.brand_name}</strong>
                      <br />
                      404, 4th Floor, Maulik Arcade,
                      <br />
                      Near Mansi Circle, Jayma Society,
                      <br />
                      Satellite, Ahmedabad, Gujarat 380015
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#B18A59] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[10.5px] uppercase tracking-[0.22em] text-[#211B19] mb-2">
                      Direct Reservations
                    </h3>
                    <div className="flex flex-col gap-2 text-sm">
                      <a
                        href={`tel:+91${settings.primary_phone}`}
                        onClick={() =>
                          trackEvent('phone_click', { location: 'location_section', number: 'primary' })
                        }
                        className="text-[#211B19] hover:text-[#B18A59] font-medium transition-colors"
                      >
                        {formatPhoneDisplay(settings.primary_phone)}{' '}
                        <span className="text-xs font-normal text-[#6E6358]">(Primary)</span>
                      </a>
                      <a
                        href={`tel:+91${settings.secondary_phone}`}
                        onClick={() =>
                          trackEvent('phone_click', {
                            location: 'location_section',
                            number: 'secondary',
                          })
                        }
                        className="text-[#211B19] hover:text-[#B18A59] font-medium transition-colors"
                      >
                        {formatPhoneDisplay(settings.secondary_phone)}{' '}
                        <span className="text-xs font-normal text-[#6E6358]">(Secondary)</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#B18A59] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[10.5px] uppercase tracking-[0.22em] text-[#211B19] mb-1.5">
                      Appointment Hours
                    </h3>
                    {settings.opening_hours_published && settings.opening_hours_display ? (
                      <p className="text-sm text-[#6E6358]">{settings.opening_hours_display}</p>
                    ) : (
                      <p className="text-sm text-[#6E6358]">
                        By prior appointment. Please call or message us on WhatsApp to confirm
                        current daily availability.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EDE4D8] flex flex-wrap gap-3">
              <a
                href={settings.google_maps_url || BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-primary flex-1 !py-3.5"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'location_section' })}
                  className="btn-luxury-outline-dark !py-3.5 !px-5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </Reveal>

          {/* Right: Google Maps Embed */}
          <Reveal delay={0.1} className="lg:col-span-7 min-h-[380px] lg:min-h-full border border-[#E5DACB] bg-[#211B19] overflow-hidden">
            <iframe
              title="RealSparsh Spa Location — Maulik Arcade, Near Mansi Circle, Satellite, Ahmedabad"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[380px] border-0 grayscale-[25%] contrast-[1.02]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
