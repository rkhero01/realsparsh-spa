import { SeoHead } from '@/components/SeoHead';
import { useSpaData } from '@/hooks/useSpaData';
import { formatPhoneDisplay } from '@/lib/constants';

export function TermsPage() {
  const { settings } = useSpaData();

  return (
    <>
      <SeoHead
        title="Terms & Conditions | RealSparsh Spa"
        description="Terms and Conditions governing appointment requests, spa etiquette, and wellness services at RealSparsh Spa, Satellite, Ahmedabad."
        path="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />

      <section className="pt-36 pb-16 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow-label">Legal</p>
          <h1 className="font-editorial text-5xl font-normal mt-3">Terms &amp; Conditions</h1>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="bg-white border border-[#E5DACB] p-8 sm:p-12 space-y-7 text-sm sm:text-base text-[#5E544B] leading-relaxed">
            <p>
              By accessing this website or requesting an appointment at {settings.brand_name}, you
              agree to the following terms designed to ensure a serene, respectful, and reliable
              experience for all guests.
            </p>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                1. Appointment Confirmation
              </h2>
              <p>
                Submitting an online booking form creates an appointment request with a unique
                booking reference. Appointments are considered confirmed only after approval and
                confirmation from RealSparsh Spa management via phone call or WhatsApp.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                2. Services &amp; Pricing
              </h2>
              <p>
                All published prices are listed in Indian Rupees (INR). RealSparsh Spa reserves the
                right to update service availability, durations, packages, and pricing at any time
                prior to booking confirmation.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                3. Wellness &amp; Health Disclosure
              </h2>
              <p>
                All therapies offered at RealSparsh Spa are for relaxation and general wellness and
                are not a substitute for medical diagnosis or treatment. Please inform your
                therapist prior to your session of any allergies, skin sensitivities, injuries,
                pregnancy, or health conditions.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                4. Spa Etiquette &amp; Conduct
              </h2>
              <p>
                RealSparsh Spa maintains a strictly professional, respectful wellness environment.
                We kindly ask all guests to arrive 10 minutes before their scheduled time and
                silence mobile devices inside the sanctuary. Management reserves the right to refuse
                or discontinue service in the event of inappropriate conduct.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">5. Contact</h2>
              <p>
                Questions regarding these terms may be directed to{' '}
                {formatPhoneDisplay(settings.primary_phone)} or{' '}
                {formatPhoneDisplay(settings.secondary_phone)}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
