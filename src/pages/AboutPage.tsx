import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { Reveal } from '@/components/Reveal';
import { LocationSection } from '@/components/LocationSection';
import { resolveAssetUrl } from '@/lib/assets';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About RealSparsh Spa | Luxury Wellness Sanctuary in Satellite, Ahmedabad"
        description="Learn about RealSparsh Spa near Mansi Circle, Satellite, Ahmedabad — our calm wellness philosophy, hygienic private suites, and personalized spa hospitality."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      {/* Page Hero */}
      <section className="pt-36 pb-20 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow-label">Our Philosophy</p>
          <h1 className="font-editorial text-5xl sm:text-6xl font-normal mt-3 max-w-3xl leading-[1.08]">
            A Quiet Sanctuary Crafted for Restorative Calm
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#EDE4D8]/80 max-w-2xl leading-relaxed font-light">
            RealSparsh Spa brings thoughtful, unhurried spa hospitality to Satellite, Ahmedabad—where
            every detail is designed to help you pause, breathe, and feel genuinely restored.
          </p>
        </div>
      </section>

      {/* Story & Ambience */}
      <section className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="eyebrow-label">Wellness Approach</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] leading-tight">
                Unhurried Rituals. Thoughtful Hospitality.
              </h2>
              <p className="text-base text-[#5E544B] leading-relaxed">
                In the rhythm of modern city life, true rest is rare. RealSparsh Spa was created as
                an intimate wellness space near Mansi Circle in Satellite where guests can step away
                from daily noise into serene warmth and quiet comfort.
              </p>
              <p className="text-base text-[#5E544B] leading-relaxed">
                Rather than rushing from one appointment to the next, we emphasize personal comfort,
                spotless private treatment rooms, gentle aromatics, and attentive care calibrated to
                what your body needs on that day.
              </p>
              <div className="pt-3 flex flex-wrap gap-4">
                <Link to="/services" className="btn-luxury-primary">
                  Explore Services
                </Link>
                <Link to="/book" className="btn-luxury-outline-dark">
                  <span>Request Appointment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#E5DACB] bg-[#211B19]">
                <img
                  src={resolveAssetUrl('/images/experience-suite.webp')}
                  alt="Private luxury spa suite at RealSparsh Spa Satellite Ahmedabad"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Core Commitments */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Sparkles,
                title: 'Refined Sanctuary Design',
                text: 'Calm espresso timber, soft stone textures, warm lighting, and private suites crafted for deep mental stillness.',
              },
              {
                icon: ShieldCheck,
                title: 'Uncompromising Hygiene',
                text: 'Fresh linens for every single guest, thoroughly sanitized treatment rooms, and clean botanical products.',
              },
              {
                icon: HeartHandshake,
                title: 'Respectful, Personalized Care',
                text: 'Every session begins with understanding your comfort preferences, pressure level, and focus areas.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="h-full bg-white border border-[#E5DACB] p-8 sm:p-9">
                    <Icon className="w-6 h-6 text-[#B18A59] mb-5" />
                    <h3 className="font-editorial text-2xl font-medium text-[#211B19]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#6E6358] leading-relaxed">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
