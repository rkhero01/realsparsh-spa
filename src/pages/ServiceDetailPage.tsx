import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Info, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { PackageCard } from '@/components/PackageCard';
import { useSpaData } from '@/hooks/useSpaData';
import { spaRepository } from '@/services/spaRepository';
import { buildWhatsAppUrl, formatINR, formatPhoneDisplay } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import { trackEvent } from '@/lib/analytics';
import type { SpaService } from '@/types';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { packages, settings } = useSpaData();
  const [service, setService] = useState<SpaService | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!slug) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const found = await spaRepository.getPublicServiceBySlug(slug);
        if (active) {
          setService(found);
          if (found) {
            trackEvent('service_view', {
              service_slug: found.slug,
              service_name: found.name,
            });
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-40 pb-28 mx-auto max-w-5xl px-5">
        <div className="h-96 bg-[#EDE4D8]/60 animate-pulse border border-[#E5DACB]" />
      </div>
    );
  }

  if (!service) {
    return (
      <section className="pt-40 pb-28 bg-[#FAF7F2]">
        <SeoHead
          title="Treatment Not Available"
          description="This treatment is currently unavailable or unpublished at RealSparsh Spa."
          path={`/services/${slug || ''}`}
          noIndex
        />
        <div className="mx-auto max-w-2xl px-5 text-center bg-white border border-[#E5DACB] p-12">
          <p className="eyebrow-label">Treatment Menu</p>
          <h1 className="font-editorial text-4xl text-[#211B19] mt-3">
            This Treatment Is Currently Unavailable
          </h1>
          <p className="mt-4 text-sm text-[#6E6358] leading-relaxed">
            This service may not be published yet or may have been updated. Please explore our
            active menu or reach out to our concierge directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/services" className="btn-luxury-primary">
              Back to Services
            </Link>
            <Link to="/book" className="btn-luxury-outline-dark">
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const waUrl = buildWhatsAppUrl(settings, { serviceName: service.name });
  const relatedPackages = packages.filter((p) => p.related_service_slugs?.includes(service.slug));

  return (
    <>
      <SeoHead
        title={`${service.name} in Satellite, Ahmedabad`}
        description={`${service.short_description} Experience ${service.name} (${service.duration_minutes} mins) at RealSparsh Spa near Mansi Circle, Satellite, Ahmedabad.`}
        path={`/services/${service.slug}`}
        image={service.image_url}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        serviceSchema={{
          name: service.name,
          description: service.description,
          priceInr: service.price_inr,
          durationMinutes: service.duration_minutes,
          imageUrl: service.image_url,
        }}
      />

      <section className="pt-32 pb-20 sm:pb-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-display text-[10.5px] uppercase tracking-[0.22em] text-[#6E6358] hover:text-[#B18A59] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#E5DACB] bg-[#211B19]">
                <img
                  src={resolveAssetUrl(service.image_url)}
                  alt={`${service.name} at RealSparsh Spa Satellite Ahmedabad`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-6 bg-white border border-[#E5DACB] p-8 sm:p-10">
              <p className="eyebrow-label">{service.category}</p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-2">
                {service.name}
              </h1>

              <div className="mt-6 py-5 border-y border-[#EDE4D8] flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-sm text-[#6E6358]">
                  <Clock className="w-4 h-4 text-[#B18A59]" />
                  <span className="font-display text-xs uppercase tracking-[0.18em]">
                    Duration: {service.duration_minutes} Minutes
                  </span>
                </div>
                <div className="font-editorial text-4xl font-medium text-[#211B19]">
                  {formatINR(service.price_inr)}
                </div>
              </div>

              <p className="mt-6 text-base text-[#5E544B] leading-relaxed">{service.description}</p>

              {service.benefits.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-display text-[11px] uppercase tracking-[0.24em] text-[#211B19] mb-4">
                    Key Benefits
                  </h2>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#5E544B]">
                        <Check className="w-4 h-4 text-[#B18A59] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.preparation_notes && (
                <div className="mt-8 p-5 bg-[#FAF7F2] border border-[#E5DACB] flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#B18A59] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[10px] uppercase tracking-[0.22em] text-[#211B19] mb-1">
                      Preparation Guidance
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E6358] leading-relaxed">
                      {service.preparation_notes}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={`/book?service=${encodeURIComponent(service.slug)}`}
                  className="btn-luxury-primary flex-1"
                >
                  Book Appointment
                </Link>
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        location: 'service_detail',
                        service_name: service.name,
                      })
                    }
                    className="btn-luxury-outline-dark"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-[#EDE4D8] flex flex-wrap items-center gap-5 text-xs text-[#6E6358]">
                <span>Prefer to call?</span>
                <a
                  href={`tel:+91${settings.primary_phone}`}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'service_detail', number: 'primary' })
                  }
                  className="inline-flex items-center gap-1.5 text-[#211B19] hover:text-[#B18A59] font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B18A59]" />
                  {formatPhoneDisplay(settings.primary_phone)}
                </a>
                <a
                  href={`tel:+91${settings.secondary_phone}`}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'service_detail', number: 'secondary' })
                  }
                  className="inline-flex items-center gap-1.5 text-[#211B19] hover:text-[#B18A59] font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B18A59]" />
                  {formatPhoneDisplay(settings.secondary_phone)}
                </a>
              </div>
            </div>
          </div>

          {/* Related Packages */}
          {relatedPackages.length > 0 && (
            <div className="mt-20">
              <div className="mb-10">
                <p className="eyebrow-label">Elevate Your Visit</p>
                <h2 className="font-editorial text-4xl font-medium text-[#211B19] mt-2">
                  Related Wellness Packages
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
