import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Reveal } from '@/components/Reveal';
import { ServiceCard } from '@/components/ServiceCard';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function ServicesPage() {
  const { services, settings, loading } = useSpaData();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const whatsappUrl = buildWhatsAppUrl(settings);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category)));
    return ['All', ...unique];
  }, [services]);

  const filtered =
    activeCategory === 'All' ? services : services.filter((s) => s.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Spa Services in Satellite, Ahmedabad | RealSparsh Spa"
        description="Explore luxury massage therapies, aromatherapy, Thai massage, foot reflexology, body scrubs, and facial rituals at RealSparsh Spa near Mansi Circle, Satellite, Ahmedabad."
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Services', path: '/services' },
        ]}
      />

      <section className="pt-36 pb-20 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Treatment Menu</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            Our Spa Services
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            Each treatment at RealSparsh Spa is delivered in a private, serene suite using
            thoughtfully selected botanical oils and tailored to your comfort.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-96 bg-[#EDE4D8]/60 animate-pulse border border-[#E5DACB]" />
              ))}
            </div>
          ) : services.length > 0 ? (
            <>
              {categories.length > 2 && (
                <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-5 py-2.5 font-display text-[10.5px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                        activeCategory === cat
                          ? 'bg-[#211B19] text-white border-[#211B19]'
                          : 'bg-white text-[#6E6358] border-[#D8CBB9] hover:border-[#B18A59]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((svc, idx) => (
                  <Reveal key={svc.id} delay={(idx % 3) * 0.06}>
                    <ServiceCard service={svc} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-3xl mx-auto bg-white border border-[#E5DACB] p-10 sm:p-14 text-center">
              <p className="eyebrow-label">Menu Confirmation In Progress</p>
              <h2 className="font-editorial text-4xl text-[#211B19] mt-3">
                Current Treatments &amp; Rates Available on Request
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed">
                RealSparsh Spa publishes only confirmed treatment details and verified INR pricing.
                While our seasonal menu is being finalized by management, our concierge is happy to
                assist you directly with Swedish, Deep Tissue, Aromatherapy, Thai, Foot Reflexology,
                Body Scrub, Facial, and Couple Massage sessions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link to="/book" className="btn-luxury-primary w-full sm:w-auto">
                  Request an Appointment
                </Link>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'services_empty' })}
                    className="btn-luxury-outline-dark w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp for Menu</span>
                  </a>
                )}
              </div>
              <div className="mt-8 pt-6 border-t border-[#EDE4D8] flex flex-wrap justify-center gap-6 text-sm text-[#6E6358]">
                <a
                  href={`tel:+91${settings.primary_phone}`}
                  onClick={() => trackEvent('phone_click', { location: 'services_empty', number: 'primary' })}
                  className="inline-flex items-center gap-2 hover:text-[#B18A59]"
                >
                  <Phone className="w-4 h-4 text-[#B18A59]" />
                  {formatPhoneDisplay(settings.primary_phone)}
                </a>
                <a
                  href={`tel:+91${settings.secondary_phone}`}
                  onClick={() => trackEvent('phone_click', { location: 'services_empty', number: 'secondary' })}
                  className="inline-flex items-center gap-2 hover:text-[#B18A59]"
                >
                  <Phone className="w-4 h-4 text-[#B18A59]" />
                  {formatPhoneDisplay(settings.secondary_phone)}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
