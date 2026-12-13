import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { formatINR } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import type { SpaService } from '@/types';

interface ServiceCardProps {
  service: SpaService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group bg-white border border-[#E5DACB] hover:border-[#B18A59]/70 transition-all duration-400 flex flex-col overflow-hidden shadow-[0_6px_24px_rgba(33,27,25,0.03)] hover:shadow-[0_18px_42px_rgba(33,27,25,0.08)]">
      {/* Image Container */}
      <Link
        to={`/services/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#211B19]"
      >
        <img
          src={resolveAssetUrl(service.image_url)}
          alt={`${service.name} at RealSparsh Spa Satellite Ahmedabad`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211B19]/55 via-transparent to-transparent opacity-70" />
        <span className="absolute top-4 left-4 bg-[#211B19]/80 backdrop-blur-sm text-[#EDE4D8] px-3 py-1 font-display text-[9.5px] uppercase tracking-[0.22em] border border-[#B18A59]/30">
          {service.category}
        </span>
      </Link>

      {/* Content */}
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 text-xs text-[#6E6358] mb-3">
          <span className="inline-flex items-center gap-1.5 font-display text-[10.5px] uppercase tracking-[0.16em]">
            <Clock className="w-3.5 h-3.5 text-[#B18A59]" />
            {service.duration_minutes} mins
          </span>
          <span className="font-editorial text-2xl font-medium text-[#211B19]">
            {formatINR(service.price_inr)}
          </span>
        </div>

        <h3 className="font-editorial text-2xl font-medium text-[#211B19] group-hover:text-[#936F42] transition-colors">
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#6E6358] flex-1">
          {service.short_description}
        </p>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-[#EDE4D8] flex items-center justify-between gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 font-display text-[10.5px] uppercase tracking-[0.2em] text-[#211B19] hover:text-[#B18A59] transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to={`/book?service=${encodeURIComponent(service.slug)}`}
            className="px-4 py-2 bg-[#211B19] hover:bg-[#B18A59] text-white font-display text-[10px] uppercase tracking-[0.2em] transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
