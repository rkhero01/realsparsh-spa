import { ExternalLink, Quote, Star } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useSpaData } from '@/hooks/useSpaData';

export function TestimonialsSection() {
  const { testimonials, settings } = useSpaData();

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow-label">Guest Reflections</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#211B19] mt-3">
            Words From Our Guests
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed">
            Every review featured here is genuinely shared and approved by our guests.
          </p>
        </Reveal>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 0.08}>
                <article className="h-full bg-white border border-[#E5DACB] p-8 flex flex-col justify-between shadow-[0_6px_24px_rgba(33,27,25,0.03)]">
                  <div>
                    <Quote className="w-7 h-7 text-[#B18A59]/50 mb-4" />
                    {t.rating && (
                      <div className="flex items-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                        {Array.from({ length: t.rating }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 fill-[#B18A59] text-[#B18A59]"
                          />
                        ))}
                      </div>
                    )}
                    <p className="font-editorial text-xl leading-relaxed text-[#211B19] italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#EDE4D8]">
                    <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-[#211B19]">
                      {t.customer_name}
                    </p>
                    <p className="text-xs text-[#6E6358] mt-1">
                      {t.service_experienced ? `${t.service_experienced} · ` : ''}
                      {t.source}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="max-w-3xl mx-auto bg-white border border-[#E5DACB] p-10 sm:p-14 text-center">
              <Quote className="w-8 h-8 text-[#B18A59]/60 mx-auto mb-5" />
              <h3 className="font-editorial text-3xl text-[#211B19]">
                Genuine Guest Stories Coming Soon
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#6E6358] leading-relaxed max-w-xl mx-auto">
                At RealSparsh Spa, we publish only verified feedback from guests who have visited
                our Satellite sanctuary. Have you recently experienced a session with us? We would
                be honored to hear your reflections.
              </p>
              {settings.google_reviews_url ? (
                <div className="mt-8">
                  <a
                    href={settings.google_reviews_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-outline-dark"
                  >
                    <span>Read &amp; Share Google Reviews</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <p className="mt-6 font-display text-[10.5px] uppercase tracking-[0.22em] text-[#B18A59]">
                  Official Google Reviews Link Available Soon
                </p>
              )}
            </div>
          </Reveal>
        )}

        {testimonials.length > 0 && settings.google_reviews_url && (
          <div className="mt-10 text-center">
            <a
              href={settings.google_reviews_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury-outline-dark"
            >
              <span>View Verified Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
