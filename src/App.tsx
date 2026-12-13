import { Link, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { PackagesPage } from '@/pages/PackagesPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { BookAppointmentPage } from '@/pages/BookAppointmentPage';
import { ContactPage } from '@/pages/ContactPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { TermsPage } from '@/pages/TermsPage';
import { CancellationPolicyPage } from '@/pages/CancellationPolicyPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { SeoHead } from '@/components/SeoHead';

function NotFoundPage() {
  return (
    <section className="pt-40 pb-28 bg-[#FAF7F2]">
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on RealSparsh Spa."
        path="/404"
        noIndex
      />
      <div className="mx-auto max-w-xl px-5 text-center bg-white border border-[#E5DACB] p-12">
        <p className="eyebrow-label">404</p>
        <h1 className="font-editorial text-4xl text-[#211B19] mt-3">Page Not Found</h1>
        <p className="mt-4 text-sm text-[#6E6358]">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/" className="btn-luxury-primary">
            Return Home
          </Link>
          <Link to="/book" className="btn-luxury-outline-dark">
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <Routes>
      {/* Protected Private Admin Route */}
      <Route path="/admin/*" element={<AdminDashboardPage />} />

      {/* Public Sanctuary Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/book" element={<BookAppointmentPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
