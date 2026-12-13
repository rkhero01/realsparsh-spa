import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Reveal } from '@/components/Reveal';
import { PackageCard } from '@/components/PackageCard';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function PackagesPage() {
  const { packages, settings, loading } = useSpaData();
  const whatsappUrl = buildWhatsAppUrl(settings);

  return (
    <>
      <SeoHead
        title="Spa Packages & Couple Wellness Offers in Ahmedabad | RealSparsh Spa"
        description="Explore curated luxury spa packages and couple wellness experiences at RealSparsh Spa in Satellite, Ahmedabad."
        path="/packages"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Packages & Offers', path: '/packages' },
        ]}
      />

      <section className="pt-36 pb-20 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Extended Retreats</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            Packages &amp; Wellness Offers
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            Harmonious multi-treatment experiences designed for unhurried personal renewal and
            private couple relaxation.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((n) => (
                <div key={n} className="h-[460px] bg-[#EDE4D8]/60 animate-pulse border border-[#E5DACB]" />
              ))}
            </div>
          ) : packages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {packages.map((pkg, idx) => (
                <Reveal key={pkg.id} delay={(idx % 2) * 0.08}>
                  <PackageCard pkg={pkg} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto bg-white border border-[#E5DACB] p-10 sm:p-14 text-center">
              <p className="eyebrow-label">Bespoke Wellness Journeys</p>
              <h2 className="font-editorial text-4xl text-[#211B19] mt-3">
                Curated Packages Available on Enquiry
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed">
                Our Signature Relaxation Package, Premium Wellness Experience, Couple Wellness
                Experience, and Full Body Rejuvenation journeys are confirmed directly by our
                management team. Connect with us for current inclusions and verified INR pricing.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/book" className="btn-luxury-primary w-full sm:w-auto">
                  Request Package Booking
                </Link>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('package_enquiry', {
                        package_name: 'General Package Enquiry',
                        method: 'whatsapp',
                      })
                    }
                    className="btn-luxury-outline-dark w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Concierge</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
