import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '@/components/BrandLogo';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { settings } = useSpaData();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroRoute = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const whatsappUrl = buildWhatsAppUrl(settings);
  const useDarkBackdrop = scrolled || !isHeroRoute;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          useDarkBackdrop
            ? 'bg-[#211B19]/96 backdrop-blur-md border-b border-[#B18A59]/20 py-3.5 shadow-[0_10px_32px_rgba(0,0,0,0.2)]'
            : 'bg-gradient-to-b from-[#211B19]/80 via-[#211B19]/35 to-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: RealSparsh Spa Logo */}
          <Link to="/" className="focus:outline-none" aria-label="RealSparsh Spa Home">
            <BrandLogo variant="white" compact={scrolled} />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-display text-[11px] font-medium uppercase tracking-[0.22em] transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#C9A676] after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-[#C9A676]'
                      : 'text-white/85 hover:text-[#C9A676]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'header' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-white/90 hover:border-[#C9A676] hover:text-[#C9A676] font-display text-[10.5px] uppercase tracking-[0.2em] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
            <Link
              to="/book"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#B18A59] hover:bg-[#936F42] text-white font-display text-[10.5px] font-medium uppercase tracking-[0.2em] transition-colors border border-[#B18A59]"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              to="/book"
              className="px-3.5 py-2 bg-[#B18A59] text-white font-display text-[10px] uppercase tracking-[0.18em]"
            >
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 text-white border border-white/20 hover:border-[#B18A59] transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Sanctuary Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#211B19] text-white pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav className="flex flex-col gap-1 border-t border-white/10 pt-6" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-4 border-b border-white/10 font-editorial text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-[#C9A676]' : 'text-white/90 hover:text-[#C9A676]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 space-y-3">
              <Link to="/book" className="btn-luxury-primary w-full">
                Book Appointment
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'mobile_menu' })}
                  className="btn-luxury-outline-light w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <div className="pt-4 grid grid-cols-2 gap-2.5 text-xs text-[#EDE4D8]/80">
                <a
                  href={`tel:+91${settings.primary_phone}`}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'mobile_menu', number: 'primary' })
                  }
                  className="flex items-center justify-center gap-2 py-2.5 border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B18A59]" />
                  <span>{formatPhoneDisplay(settings.primary_phone)}</span>
                </a>
                <a
                  href={`tel:+91${settings.secondary_phone}`}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'mobile_menu', number: 'secondary' })
                  }
                  className="flex items-center justify-center gap-2 py-2.5 border border-white/15"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B18A59]" />
                  <span>{formatPhoneDisplay(settings.secondary_phone)}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
