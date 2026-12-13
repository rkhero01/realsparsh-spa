import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/SeoHead';
import { GalleryGrid } from '@/components/GalleryGrid';
import { useSpaData } from '@/hooks/useSpaData';

export function GalleryPage() {
  const { gallery } = useSpaData();

  return (
    <>
      <SeoHead
        title="Spa Gallery | RealSparsh Spa Interior & Suites in Satellite, Ahmedabad"
        description="Explore photographs of RealSparsh Spa — serene architectural interiors, private treatment rooms, couple suites, and luxury wellness ambience in Satellite, Ahmedabad."
        path="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />

      <section className="pt-36 pb-20 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Visual Journey</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            Sanctuary Gallery
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            Step inside the quiet warmth of RealSparsh Spa—from private treatment rooms to calm
            botanical details.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid items={gallery} showFilters />

          <div className="mt-16 text-center">
            <Link to="/book" className="btn-luxury-primary">
              Reserve Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
