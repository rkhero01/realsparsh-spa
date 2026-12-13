import { Link } from 'react-router-dom';
import { Check, Clock, MessageCircle } from 'lucide-react';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatINR } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import { trackEvent } from '@/lib/analytics';
import type { SpaPackage } from '@/types';

interface PackageCardProps {
  pkg: SpaPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { settings } = useSpaData();
  const waUrl = buildWhatsAppUrl(settings, { serviceName: pkg.name });

  return (
    <article className="group bg-white border border-[#E5DACB] hover:border-[#B18A59]/70 transition-all duration-400 flex flex-col overflow-hidden shadow-[0_8px_30px_rgba(33,27,25,0.04)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#211B19]">
        <img
          src={resolveAssetUrl(pkg.image_url)}
          alt={`${pkg.name} wellness package at RealSparsh Spa`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211B19]/75 via-[#211B19]/20 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
          <div>
            <p className="font-display text-[9.5px] uppercase tracking-[0.26em] text-[#C9A676]">
              {pkg.tagline || 'Curated Experience'}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium mt-0.5">{pkg.name}</h3>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-1">
        <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#EDE4D8]">
          <span className="inline-flex items-center gap-1.5 font-display text-[10.5px] uppercase tracking-[0.18em] text-[#6E6358]">
            <Clock className="w-3.5 h-3.5 text-[#B18A59]" />
            {pkg.duration_minutes} Minutes
          </span>
          <span className="font-editorial text-3xl font-medium text-[#211B19]">
            {formatINR(pkg.price_inr)}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[#6E6358] mb-5">{pkg.description}</p>

        {pkg.inclusions.length > 0 && (
          <ul className="space-y-2.5 mb-7 flex-1">
            {pkg.inclusions.map((inc, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#211B19]/85">
                <Check className="w-4 h-4 text-[#B18A59] shrink-0 mt-0.5" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to={`/book?package=${encodeURIComponent(pkg.slug)}`}
            onClick={() => trackEvent('package_enquiry', { package_name: pkg.name, method: 'online' })}
            className="btn-luxury-primary flex-1 !py-3.5"
          >
            Reserve Package
          </Link>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('package_enquiry', { package_name: pkg.name, method: 'whatsapp' })
              }
              className="btn-luxury-outline-dark !py-3.5 !px-4"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
