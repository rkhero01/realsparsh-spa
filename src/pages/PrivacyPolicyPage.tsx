import { SeoHead } from '@/components/SeoHead';
import { useSpaData } from '@/hooks/useSpaData';
import { formatPhoneDisplay } from '@/lib/constants';

export function PrivacyPolicyPage() {
  const { settings } = useSpaData();

  return (
    <>
      <SeoHead
        title="Privacy Policy | RealSparsh Spa"
        description="Privacy Policy explaining how RealSparsh Spa collects, uses, and safeguards guest booking information."
        path="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <section className="pt-36 pb-16 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow-label">Legal</p>
          <h1 className="font-editorial text-5xl font-normal mt-3">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="bg-white border border-[#E5DACB] p-8 sm:p-12 space-y-7 text-sm sm:text-base text-[#5E544B] leading-relaxed">
            <p>
              RealSparsh Spa respects your privacy and is committed to protecting the personal
              information you share when enquiring about or requesting a spa appointment.
            </p>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit an online appointment request, we collect only the information
                needed to coordinate your visit: your full name, mobile number, optional email
                address, selected service, preferred date and time, and any optional comfort notes
                you choose to provide.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                2. How We Use Your Information
              </h2>
              <p>
                Your details are used strictly to verify slot availability, confirm or reschedule
                your appointment, and provide personalized wellness hospitality during your visit.
                We do not sell, rent, or transmit your personal booking data to unapproved third
                parties.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                3. Data Access &amp; Security
              </h2>
              <p>
                Appointment records are stored securely with strict access controls so that guests
                cannot view other guests&rsquo; bookings and only authorized RealSparsh Spa
                administrators can review reservation requests.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                4. Website Analytics
              </h2>
              <p>
                If analytics tools are enabled, they collect aggregated, non-personally-identifying
                site engagement metrics (such as page visits and button interactions) to improve
                website usability.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">5. Contact Us</h2>
              <p>
                For any questions or requests regarding your personal information, please contact{' '}
                {settings.brand_name} at {formatPhoneDisplay(settings.primary_phone)} or{' '}
                {formatPhoneDisplay(settings.secondary_phone)}, or visit us at{' '}
                {settings.address_line}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
