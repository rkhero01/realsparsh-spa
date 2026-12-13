import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, Instagram, Facebook } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function Footer() {
  const { settings, services } = useSpaData();
  const whatsappUrl = buildWhatsAppUrl(settings);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#211B19] text-[#EDE4D8] border-t border-[#B18A59]/20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="RealSparsh Spa Home">
              <BrandLogo variant="white" />
            </Link>
            <p className="text-sm leading-relaxed text-[#EDE4D8]/75 max-w-sm">
              A calm, thoughtfully curated wellness sanctuary in Satellite, Ahmedabad, created for
              unhurried relaxation, restorative bodywork, and refined hospitality.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RealSparsh Spa on Instagram"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-[#EDE4D8] hover:border-[#B18A59] hover:text-[#B18A59] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RealSparsh Spa on Facebook"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-[#EDE4D8] hover:border-[#B18A59] hover:text-[#B18A59] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  aria-label="WhatsApp RealSparsh Spa"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-[#EDE4D8] hover:border-[#B18A59] hover:text-[#B18A59] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[11px] uppercase tracking-[0.25em] text-[#B18A59] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#EDE4D8]/80">
              <li>
                <Link to="/" className="hover:text-[#C9A676] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C9A676] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#C9A676] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-[#C9A676] transition-colors">
                  Packages &amp; Offers
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#C9A676] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#C9A676] transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C9A676] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[11px] uppercase tracking-[0.25em] text-[#B18A59] mb-5">
              Treatments
            </h3>
            {services.length > 0 ? (
              <ul className="space-y-3 text-sm text-[#EDE4D8]/80">
                {services.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="hover:text-[#C9A676] transition-colors"
                    >
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-3 text-sm text-[#EDE4D8]/80">
                <li>
                  <Link to="/services" className="hover:text-[#C9A676] transition-colors">
                    Relaxation &amp; Massage Rituals
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#C9A676] transition-colors">
                    Aromatherapy &amp; Holistic Care
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#C9A676] transition-colors">
                    Body Scrub &amp; Skin Rituals
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#C9A676] transition-colors">
                    Curated Wellness Packages
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="hover:text-[#C9A676] transition-colors">
                    Request a Private Consultation
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[11px] uppercase tracking-[0.25em] text-[#B18A59] mb-5">
              Visit Sanctuary
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#EDE4D8]/80 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#B18A59] shrink-0 mt-1" />
              <p>{settings.address_line}</p>
            </div>
            <div className="space-y-2.5 pt-1 text-sm">
              <a
                href={`tel:+91${settings.primary_phone}`}
                onClick={() => trackEvent('phone_click', { location: 'footer', number: 'primary' })}
                className="flex items-center gap-3 text-[#EDE4D8]/90 hover:text-[#C9A676] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B18A59]" />
                <span>{formatPhoneDisplay(settings.primary_phone)} (Primary)</span>
              </a>
              <a
                href={`tel:+91${settings.secondary_phone}`}
                onClick={() =>
                  trackEvent('phone_click', { location: 'footer', number: 'secondary' })
                }
                className="flex items-center gap-3 text-[#EDE4D8]/90 hover:text-[#C9A676] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B18A59]" />
                <span>{formatPhoneDisplay(settings.secondary_phone)} (Secondary)</span>
              </a>
            </div>
            {settings.opening_hours_published && settings.opening_hours_display ? (
              <p className="text-xs text-[#A99B8B] pt-1">Hours: {settings.opening_hours_display}</p>
            ) : (
              <p className="text-xs text-[#A99B8B] pt-1">
                Appointments by prior booking &amp; confirmation.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99B8B]">
          <p>&copy; {currentYear} {settings.brand_name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#EDE4D8] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#EDE4D8] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/cancellation-policy" className="hover:text-[#EDE4D8] transition-colors">
              Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
