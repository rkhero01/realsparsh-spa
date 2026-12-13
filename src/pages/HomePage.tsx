import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Flower2,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SeoHead } from '@/components/SeoHead';
import { Reveal } from '@/components/Reveal';
import { ServiceCard } from '@/components/ServiceCard';
import { PackageCard } from '@/components/PackageCard';
import { GalleryGrid } from '@/components/GalleryGrid';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { LocationSection } from '@/components/LocationSection';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl, formatPhoneDisplay } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import { trackEvent } from '@/lib/analytics';

const CURATED_TREATMENT_DISCIPLINES = [
  {
    name: 'Swedish Relaxation Massage',
    category: 'Signature Massage',
    image: '/images/service-massage.webp',
    summary: 'Unhurried flowing bodywork crafted to quiet the mind and ease everyday tension.',
  },
  {
    name: 'Deep Tissue Massage',
    category: 'Therapeutic Massage',
    image: '/images/service-thai-deep.webp',
    summary: 'Slow, deliberate pressure focused on deeper muscular stiffness and shoulder relief.',
  },
  {
    name: 'Aromatherapy Massage',
    category: 'Sensory Ritual',
    image: '/images/service-massage.webp',
    summary: 'Warm botanical essential oils paired with gentle restorative massage techniques.',
  },
  {
    name: 'Thai Massage',
    category: 'Traditional Therapy',
    image: '/images/service-thai-deep.webp',
    summary: 'Guided passive stretching and rhythmic acupressure for renewed lightness.',
  },
  {
    name: 'Foot Reflexology',
    category: 'Targeted Ritual',
    image: '/images/service-reflexology.webp',
    summary: 'Grounding pressure-point therapy for tired feet and lower legs.',
  },
  {
    name: 'Body Scrub & Facial Rituals',
    category: 'Skin & Body Polish',
    image: '/images/service-scrub-facial.webp',
    summary: 'Gentle mineral exfoliation and hydrating facial care for luminous, refreshed skin.',
  },
];

const CURATED_PACKAGE_CONCEPTS = [
  {
    name: 'Signature Relaxation Package',
    tagline: 'Unhurried Calm & Grounding Ritual',
    image: '/images/service-massage.webp',
    description:
      'An ideal introduction to our sanctuary pairing soothing full-body massage with restorative reflexology.',
  },
  {
    name: 'Premium Wellness Experience',
    tagline: 'Botanical Polish & Deep Restoration',
    image: '/images/service-scrub-facial.webp',
    description:
      'Gentle full-body exfoliation followed by aromatic bodywork for head-to-toe renewal.',
  },
  {
    name: 'Couple Wellness Experience',
    tagline: 'Private Sanctuary for Two',
    image: '/images/service-couple.webp',
    description:
      'A tranquil side-by-side massage ritual in our private couple suite tailored to each guest.',
  },
  {
    name: 'Full Body Rejuvenation',
    tagline: 'Complete Sanctuary Retreat',
    image: '/images/experience-suite.webp',
    description:
      'Extended restorative massage, gentle body polish, and refreshing facial care in one seamless retreat.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Premium Ambience',
    description:
      'Warm architectural wood, soft indirect lighting, and tranquil acoustics designed for quiet restoration.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    description:
      'Freshly laundered linens, sanitized suites between every guest, and meticulous attention to cleanliness.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Experience',
    description:
      'Every session is adapted to your preferred pressure, comfort areas, and desired pace.',
  },
  {
    icon: UserCheck,
    title: 'Professional Therapists',
    description:
      'Attentive, courteous wellness professionals committed to respectful, calm hospitality.',
  },
  {
    icon: CalendarCheck,
    title: 'Convenient Booking',
    description:
      'Request your preferred time slot online, message us on WhatsApp, or call our concierge directly.',
  },
  {
    icon: Flower2,
    title: 'Quality Products',
    description:
      'Thoughtfully selected skin-friendly botanical oils, scrubs, and skincare essentials for every ritual.',
  },
];

export function HomePage() {
  const { settings, services, packages, gallery } = useSpaData();
  const whatsappUrl = buildWhatsAppUrl(settings);

  return (
    <>
      <SeoHead
        title="RealSparsh Spa | Luxury Spa & Wellness Sanctuary in Satellite, Ahmedabad"
        description="Discover RealSparsh Spa near Mansi Circle, Satellite, Ahmedabad. Experience serene massage therapies, couple wellness suites, body scrubs, and luxury relaxation."
        path="/"
      />

      {/* SECTION 2 — HERO BANNER */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center bg-[#211B19] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={resolveAssetUrl('/images/hero-spa.webp')}
            alt="RealSparsh Spa luxury sanctuary interior in Satellite, Ahmedabad"
            className="h-full w-full object-cover object-center scale-[1.01]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211B19]/88 via-[#211B19]/60 to-[#211B19]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211B19]/85 via-transparent to-[#211B19]/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-28 pb-20 sm:py-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-[#C9A676] mb-6">
              Satellite &middot; Ahmedabad &middot; Luxury Wellness Sanctuary
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.06] tracking-tight text-white">
              Escape the Ordinary.
              <br />
              <span className="italic font-normal text-[#EDE4D8]">Embrace Serenity.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg text-[#EDE4D8]/85 leading-relaxed max-w-xl font-light">
              Discover a peaceful space where relaxation meets luxury. Experience thoughtfully
              designed wellness treatments in an elegant setting near Mansi Circle, Satellite.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link to="/book" className="btn-luxury-primary">
                Book Your Experience
              </Link>
              <Link to="/services" className="btn-luxury-outline-light">
                Explore Our Services
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-[#EDE4D8]/80">
              <a
                href={`tel:+91${settings.primary_phone}`}
                onClick={() => trackEvent('phone_click', { location: 'hero', number: 'primary' })}
                className="inline-flex items-center gap-2 hover:text-[#C9A676] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A676]" />
                <span>{formatPhoneDisplay(settings.primary_phone)}</span>
              </a>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="text-[#EDE4D8]/75">
                404, Maulik Arcade, Near Mansi Circle, Satellite
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — WELCOME TO REALSPARSH */}
      <section className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-[3/4] overflow-hidden bg-[#211B19] border border-[#E5DACB]">
                  <img
                    src={resolveAssetUrl('/images/welcome-sanctuary.webp')}
                    alt="Warm serene arrival lounge at RealSparsh Spa Ahmedabad"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 -right-6 w-36 h-36 border border-[#B18A59]/45 -z-10" />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow-label">Welcome to RealSparsh Spa</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3 leading-[1.12]">
                Where Relaxation Meets Luxury
              </h2>
              <div className="w-16 h-px bg-[#B18A59] my-7" />
              <div className="space-y-5 text-base text-[#5E544B] leading-relaxed">
                <p>
                  RealSparsh Spa was envisioned as a calm refuge in the heart of Satellite,
                  Ahmedabad—a place where the pace of the outside world gently slows from the
                  moment you step inside.
                </p>
                <p>
                  Guided by refined hospitality, quiet architectural design, and attentive wellness
                  care, every visit is unhurried. From soothing botanical aromas and crisp warm
                  linens to personalized bodywork tailored to your comfort, we focus on restoring
                  genuine stillness to body and mind.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#E5DACB]">
                <div>
                  <h3 className="font-editorial text-2xl text-[#211B19]">Unhurried Ambience</h3>
                  <p className="mt-2 text-sm text-[#6E6358] leading-relaxed">
                    Private, serene suites designed with soft warm lighting and calming natural
                    tones.
                  </p>
                </div>
                <div>
                  <h3 className="font-editorial text-2xl text-[#211B19]">Tailored Care</h3>
                  <p className="mt-2 text-sm text-[#6E6358] leading-relaxed">
                    Every treatment is customized around your preferred pressure, focus areas, and
                    comfort.
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link to="/about" className="btn-luxury-outline-dark">
                  <span>Discover Our Philosophy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SIGNATURE TREATMENTS */}
      <section className="py-20 sm:py-28 bg-[#EDE4D8]/45 border-y border-[#E2D6C5]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Curated Wellness Menu</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3">
                Signature Treatments
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed">
                Thoughtfully crafted massage therapies, body polishes, and restorative skin rituals
                performed in private luxury suites.
              </p>
            </div>
            <Link to="/services" className="btn-luxury-outline-dark self-start md:self-auto">
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.slice(0, 6).map((service, idx) => (
                <Reveal key={service.id} delay={(idx % 3) * 0.08}>
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {CURATED_TREATMENT_DISCIPLINES.map((item, idx) => (
                  <Reveal key={item.name} delay={(idx % 3) * 0.07}>
                    <article className="group bg-white border border-[#E5DACB] hover:border-[#B18A59]/70 transition-all duration-300 flex flex-col overflow-hidden">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#211B19]">
                        <img
                          src={resolveAssetUrl(item.image)}
                          alt={`${item.name} — RealSparsh Spa Ahmedabad`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute top-4 left-4 bg-[#211B19]/80 text-[#EDE4D8] px-3 py-1 font-display text-[9.5px] uppercase tracking-[0.22em]">
                          {item.category}
                        </span>
                      </div>
                      <div className="p-6 sm:p-7 flex flex-col flex-1">
                        <h3 className="font-editorial text-2xl font-medium text-[#211B19]">
                          {item.name}
                        </h3>
                        <p className="mt-3 text-sm text-[#6E6358] leading-relaxed flex-1">
                          {item.summary}
                        </p>
                        <div className="mt-6 pt-4 border-t border-[#EDE4D8] flex items-center justify-between gap-3">
                          <span className="font-display text-[10px] uppercase tracking-[0.18em] text-[#B18A59]">
                            Rates on Request
                          </span>
                          <Link
                            to={`/book?treatment=${encodeURIComponent(item.name)}`}
                            className="px-4 py-2 bg-[#211B19] hover:bg-[#B18A59] text-white font-display text-[10px] uppercase tracking-[0.2em] transition-colors"
                          >
                            Enquire / Book
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <div className="bg-white border border-[#E5DACB] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#6E6358]">
                <p>
                  Our verified seasonal treatment menu and pricing are confirmed directly by
                  RealSparsh Spa concierge. Contact us for current rates or request an appointment
                  online.
                </p>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'home_services_note' })}
                    className="btn-luxury-outline-dark !py-2.5 !px-5 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Request Menu</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5 — ABOUT OUR EXPERIENCE */}
      <section className="py-20 sm:py-28 bg-[#211B19] text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="eyebrow-label">The RealSparsh Experience</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-[1.12] text-white">
                Designed Around Quiet Comfort &amp; Care
              </h2>
              <p className="text-base text-[#EDE4D8]/80 leading-relaxed">
                True wellness begins long before the first massage stroke. Every detail inside
                RealSparsh Spa is curated to help you unwind completely in a private, spotless
                environment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  {
                    num: '01',
                    title: 'Relaxing Ambience',
                    text: 'Soft warm illumination, gentle acoustic calm, and subtle natural aromatics across every suite.',
                  },
                  {
                    num: '02',
                    title: 'Clean Treatment Environment',
                    text: 'Freshly prepared linens and sanitized private suites maintained with consistent care.',
                  },
                  {
                    num: '03',
                    title: 'Professional Service',
                    text: 'Discreet, courteous hospitality from your initial enquiry through your post-session rest.',
                  },
                  {
                    num: '04',
                    title: 'Personalized Experiences',
                    text: 'Pressure, oil selection, and focus zones adapted thoughtfully to each guest.',
                  },
                ].map((pillar) => (
                  <div key={pillar.num} className="border-t border-[#B18A59]/35 pt-4">
                    <span className="font-display text-[10px] tracking-[0.25em] text-[#C9A676]">
                      {pillar.num}
                    </span>
                    <h3 className="font-editorial text-2xl text-white mt-1.5">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-[#EDE4D8]/70 leading-relaxed">{pillar.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 aspect-[16/10] overflow-hidden border border-[#B18A59]/25">
                  <img
                    src={resolveAssetUrl('/images/experience-suite.webp')}
                    alt="Private luxury treatment suite at RealSparsh Spa"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-7 aspect-[4/3] overflow-hidden border border-[#B18A59]/25">
                  <img
                    src={resolveAssetUrl('/images/service-couple.webp')}
                    alt="Couple wellness suite with dual treatment beds"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-5 aspect-[4/3] overflow-hidden border border-[#B18A59]/25">
                  <img
                    src={resolveAssetUrl('/images/service-reflexology.webp')}
                    alt="Warm brass foot bath wellness ritual"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 6 — EXCLUSIVE PACKAGES */}
      <section className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Curated Journeys</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3">
                Exclusive Packages
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed">
                Extended multi-ritual wellness journeys created for unhurried personal renewal and
                private couple retreats.
              </p>
            </div>
            <Link to="/packages" className="btn-luxury-outline-dark self-start md:self-auto">
              <span>Explore Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {packages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {packages.map((pkg, idx) => (
                <Reveal key={pkg.id} delay={(idx % 2) * 0.08}>
                  <PackageCard pkg={pkg} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CURATED_PACKAGE_CONCEPTS.map((pkg, idx) => {
                const pkgWa = buildWhatsAppUrl(settings, { serviceName: pkg.name });
                return (
                  <Reveal key={pkg.name} delay={(idx % 2) * 0.08}>
                    <article className="bg-white border border-[#E5DACB] overflow-hidden flex flex-col">
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#211B19]">
                        <img
                          src={resolveAssetUrl(pkg.image)}
                          alt={`${pkg.name} at RealSparsh Spa Satellite Ahmedabad`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#211B19]/75 via-[#211B19]/20 to-transparent" />
                        <div className="absolute bottom-5 left-6 right-6 text-white">
                          <p className="font-display text-[9.5px] uppercase tracking-[0.26em] text-[#C9A676]">
                            {pkg.tagline}
                          </p>
                          <h3 className="font-editorial text-2xl sm:text-3xl mt-0.5">{pkg.name}</h3>
                        </div>
                      </div>
                      <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-6">
                        <p className="text-sm text-[#6E6358] leading-relaxed">{pkg.description}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            to={`/book?treatment=${encodeURIComponent(pkg.name)}`}
                            className="btn-luxury-primary !py-3 !px-6"
                          >
                            Request Availability
                          </Link>
                          {pkgWa && (
                            <a
                              href={pkgWa}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackEvent('package_enquiry', {
                                  package_name: pkg.name,
                                  method: 'whatsapp',
                                })
                              }
                              className="btn-luxury-outline-dark !py-3 !px-5"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Enquire on WhatsApp</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7 — WHY CHOOSE US */}
      <section className="py-20 sm:py-28 bg-[#EDE4D8]/45 border-y border-[#E2D6C5]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow-label">The Sanctuary Standard</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3">
              Why Choose RealSparsh Spa
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.06}>
                  <div className="h-full bg-white border border-[#E5DACB] p-8 hover:border-[#B18A59]/60 transition-colors">
                    <div className="w-11 h-11 border border-[#B18A59]/40 bg-[#FAF7F2] flex items-center justify-center text-[#B18A59] mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-2xl font-medium text-[#211B19]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#6E6358] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — GALLERY */}
      <section className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Inside the Sanctuary</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3">
                A Glimpse of Calm
              </h2>
            </div>
            <Link to="/gallery" className="btn-luxury-outline-dark self-start md:self-auto">
              <span>View Full Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <GalleryGrid items={gallery} showFilters={false} limit={8} />
        </div>
      </section>

      {/* SECTION 9 — CUSTOMER TESTIMONIALS */}
      <TestimonialsSection />

      {/* SECTION 10 — LOCATION */}
      <LocationSection />

      {/* SECTION 11 — FINAL CTA */}
      <section className="relative py-24 sm:py-32 bg-[#211B19] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={resolveAssetUrl('/images/hero-spa.webp')}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-[#C9A676]">
              Reserve Your Visit
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-white mt-4 leading-tight">
              Your Moment of Serenity Awaits.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#EDE4D8]/80 max-w-xl mx-auto font-light">
              Take a break from everyday life. Reserve your relaxing experience today at RealSparsh
              Spa in Satellite, Ahmedabad.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/book" className="btn-luxury-primary w-full sm:w-auto">
                Book Appointment
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
                  className="btn-luxury-outline-light w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
