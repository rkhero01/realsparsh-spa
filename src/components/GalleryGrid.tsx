import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY_CATEGORIES } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import type { GalleryCategory, GalleryItem } from '@/types';

interface GalleryGridProps {
  items: GalleryItem[];
  showFilters?: boolean;
  limit?: number;
}

export function GalleryGrid({ items, showFilters = true, limit }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-2.5 font-display text-[10.5px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#211B19] text-white border-[#211B19]'
                    : 'bg-transparent text-[#6E6358] border-[#D8CBB9] hover:border-[#B18A59] hover:text-[#211B19]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="text-center py-16 border border-[#E5DACB] bg-white/60">
          <p className="font-editorial text-2xl text-[#211B19]">
            Gallery photographs are being curated.
          </p>
          <p className="mt-2 text-sm text-[#6E6358]">
            Please check another category or visit us in Satellite, Ahmedabad.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden bg-[#211B19] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B18A59]"
            >
              <img
                src={resolveAssetUrl(item.image_url)}
                alt={item.alt_text}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211B19]/80 via-[#211B19]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="font-display text-[9px] uppercase tracking-[0.24em] text-[#C9A676]">
                  {item.category}
                </span>
                <span className="font-editorial text-xl text-white mt-0.5">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#211B19]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-2.5 text-white/80 hover:text-white border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 sm:left-8 p-3 text-white/80 hover:text-white border border-white/20 bg-[#211B19]/60 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 sm:right-8 p-3 text-white/80 hover:text-white border border-white/20 bg-[#211B19]/60 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              className="max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={resolveAssetUrl(activeItem.image_url)}
                alt={activeItem.alt_text}
                className="max-h-[76vh] w-auto object-contain border border-[#B18A59]/30 shadow-2xl"
              />
              <div className="mt-5 text-center">
                <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#C9A676]">
                  {activeItem.category}
                </p>
                <h4 className="font-editorial text-2xl text-white mt-1">{activeItem.title}</h4>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
