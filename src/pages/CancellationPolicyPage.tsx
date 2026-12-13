import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/SeoHead';
import { useSpaData } from '@/hooks/useSpaData';
import { formatPhoneDisplay } from '@/lib/constants';

export function CancellationPolicyPage() {
  const { settings } = useSpaData();

  return (
    <>
      <SeoHead
        title="Cancellation & Rescheduling Policy | RealSparsh Spa"
        description="Read RealSparsh Spa's appointment rescheduling, late arrival, and cancellation policy in Satellite, Ahmedabad."
        path="/cancellation-policy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Cancellation Policy', path: '/cancellation-policy' },
        ]}
      />

      <section className="pt-36 pb-16 bg-[#211B19] text-white border-b border-[#B18A59]/20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow-label">Guest Policies</p>
          <h1 className="font-editorial text-5xl font-normal mt-3">Cancellation Policy</h1>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="bg-white border border-[#E5DACB] p-8 sm:p-12 space-y-7 text-sm sm:text-base text-[#5E544B] leading-relaxed">
            <p>
              Because each private suite and therapist session at {settings.brand_name} is reserved
              exclusively for your visit, we appreciate advance notice if your plans change.
            </p>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                1. Rescheduling &amp; Cancellations
              </h2>
              <p>
                If you need to reschedule or cancel a confirmed appointment, please notify our
                concierge at least 3 hours prior to your scheduled IST time slot so we may release
                the suite for another guest.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">2. Late Arrivals</h2>
              <p>
                We recommend arriving 10 minutes prior to your appointment. In the event of a late
                arrival, we will do our best to accommodate your full treatment; however, session
                duration may need to be adjusted so subsequent guests are not delayed.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-2xl text-[#211B19] mb-2">
                3. How to Modify Your Booking
              </h2>
              <p>
                Quote your booking reference number when calling{' '}
                <strong className="text-[#211B19]">
                  {formatPhoneDisplay(settings.primary_phone)}
                </strong>{' '}
                or{' '}
                <strong className="text-[#211B19]">
                  {formatPhoneDisplay(settings.secondary_phone)}
                </strong>
                .
              </p>
            </div>

            <div className="pt-4">
              <Link to="/book" className="btn-luxury-primary">
                Request an Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
