import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CalendarClock,
  ExternalLink,
  Gift,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  RefreshCw,
  Settings,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { SeoHead } from '@/components/SeoHead';
import { useAuth } from '@/hooks/useAuth';
import { useSpaData } from '@/hooks/useSpaData';
import { spaRepository } from '@/services/spaRepository';
import { formatReadableDate, formatTime12h } from '@/lib/constants';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminAppointmentsTab } from '@/pages/admin/AdminAppointmentsTab';
import { AdminServicesTab } from '@/pages/admin/AdminServicesTab';
import { AdminPackagesTab } from '@/pages/admin/AdminPackagesTab';
import { AdminGalleryTab } from '@/pages/admin/AdminGalleryTab';
import { AdminTestimonialsTab } from '@/pages/admin/AdminTestimonialsTab';
import { AdminSettingsTab } from '@/pages/admin/AdminSettingsTab';
import { AdminBookingSettingsTab } from '@/pages/admin/AdminBookingSettingsTab';
import type {
  Appointment,
  BlockedSlot,
  BusinessSettings,
  DayAvailability,
  GalleryItem,
  SpaPackage,
  SpaService,
  Testimonial,
} from '@/types';

type AdminTab =
  | 'overview'
  | 'appointments'
  | 'services'
  | 'packages'
  | 'gallery'
  | 'testimonials'
  | 'settings'
  | 'booking-settings';

const NAV_TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'services', label: 'Services & Prices', icon: Sparkles },
  { id: 'packages', label: 'Packages', icon: Gift },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'settings', label: 'Business Settings', icon: Settings },
  { id: 'booking-settings', label: 'Booking Rules', icon: CalendarClock },
];

export function AdminDashboardPage() {
  const { admin, loading: authLoading, signOut, isSupabaseLive } = useAuth();
  const { refreshPublicData } = useSpaData();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loadingData, setLoadingData] = useState(true);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<SpaService[]>([]);
  const [packages, setPackages] = useState<SpaPackage[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [availability, setAvailability] = useState<DayAvailability[]>([]);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);

  const loadAllAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [appts, svcs, pkgs, gal, tests, avail, blocks, bSettings] = await Promise.all([
        spaRepository.getAllAppointmentsAdmin(),
        spaRepository.getAllServicesAdmin(),
        spaRepository.getAllPackagesAdmin(),
        spaRepository.getAllGalleryAdmin(),
        spaRepository.getAllTestimonialsAdmin(),
        spaRepository.getAvailability(),
        spaRepository.getBlockedSlots(),
        spaRepository.getBusinessSettings(),
      ]);
      setAppointments(appts);
      setServices(svcs);
      setPackages(pkgs);
      setGallery(gal);
      setTestimonials(tests);
      setAvailability(avail);
      setBlockedSlots(blocks);
      setSettings(bSettings);
      await refreshPublicData();
    } catch (err) {
      console.error('Admin data refresh failed:', err);
    } finally {
      setLoadingData(false);
    }
  }, [refreshPublicData]);

  useEffect(() => {
    if (admin) {
      loadAllAdminData();
    }
  }, [admin, loadAllAdminData]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#211B19] text-[#EDE4D8] flex items-center justify-center">
        <p className="font-display text-xs uppercase tracking-[0.26em]">Verifying Session...</p>
      </div>
    );
  }

  if (!admin) {
    return <AdminLoginPage />;
  }

  const totalCount = appointments.length;
  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const cancelledCount = appointments.filter((a) => a.status === 'cancelled').length;

  const draftServicesCount = services.filter((s) => !s.published).length;
  const publishedServicesCount = services.filter((s) => s.published).length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#211B19] flex flex-col lg:flex-row">
      <SeoHead
        title="Admin Dashboard | RealSparsh Spa"
        description="RealSparsh Spa private management portal."
        path="/admin"
        noIndex
      />

      {/* Left Sidebar */}
      <aside className="lg:w-64 bg-[#211B19] text-[#EDE4D8] border-b lg:border-b-0 lg:border-r border-[#B18A59]/20 flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10 flex items-center justify-between lg:block">
          <Link to="/" aria-label="View public site">
            <BrandLogo variant="white" compact />
          </Link>
          <span className="lg:mt-3 inline-block px-2.5 py-0.5 text-[9.5px] font-display uppercase tracking-[0.2em] border border-[#B18A59]/40 text-[#C9A676]">
            {isSupabaseLive ? 'Supabase Live' : 'Local Preview'}
          </span>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto flex-1">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B18A59] text-white'
                    : 'text-[#EDE4D8]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
                {tab.id === 'appointments' && pendingCount > 0 && (
                  <span className="ml-auto px-1.5 py-0.5 text-[10px] bg-white/20 rounded-sm">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2 text-xs">
          <p className="text-[#A99B8B] truncate">{admin.email}</p>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 border border-white/20 hover:border-[#C9A676] text-[#EDE4D8]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={() => signOut()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-white/20 hover:border-red-400 hover:text-red-300 cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-[#E5DACB] px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.24em] text-[#B18A59]">
              RealSparsh Spa Management
            </p>
            <h1 className="font-editorial text-3xl text-[#211B19] mt-0.5">
              {NAV_TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => loadAllAdminData()}
            disabled={loadingData}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8CBB9] hover:border-[#211B19] text-xs uppercase tracking-wider cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <main className="p-5 sm:p-8 max-w-6xl">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Draft Services Alert */}
              {draftServicesCount > 0 && (
                <div className="bg-[#EDE4D8]/70 border border-[#B18A59]/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#936F42]">
                      Catalogue Launch Approval
                    </p>
                    <p className="text-sm text-[#211B19] mt-1">
                      You have <strong>{draftServicesCount} unpublished draft service(s)</strong>{' '}
                      and <strong>{publishedServicesCount} published</strong>. Review proposed INR
                      rates and publish approved treatments to display them publicly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('services')}
                    className="btn-luxury-primary !py-2.5 !px-5 cursor-pointer shrink-0"
                  >
                    Review Services
                  </button>
                </div>
              )}

              {/* Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Total Bookings', value: totalCount, accent: 'text-[#211B19]' },
                  { label: 'Pending', value: pendingCount, accent: 'text-amber-700' },
                  { label: 'Confirmed', value: confirmedCount, accent: 'text-emerald-700' },
                  { label: 'Completed', value: completedCount, accent: 'text-sky-700' },
                  { label: 'Cancelled', value: cancelledCount, accent: 'text-stone-500' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-[#E5DACB] p-5">
                    <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358]">
                      {stat.label}
                    </p>
                    <p className={`font-editorial text-4xl font-medium mt-2 ${stat.accent}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Appointments */}
              <div className="bg-white border border-[#E5DACB] p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-editorial text-2xl text-[#211B19]">Recent Appointments</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('appointments')}
                    className="text-xs uppercase tracking-wider text-[#B18A59] hover:text-[#211B19] cursor-pointer"
                  >
                    Manage All &rarr;
                  </button>
                </div>

                {appointments.length === 0 ? (
                  <p className="text-sm text-[#6E6358] py-6">
                    No customer booking requests received yet. When guests book online, their
                    requests appear here for confirmation.
                  </p>
                ) : (
                  <div className="divide-y divide-[#EDE4D8]">
                    {appointments.slice(0, 5).map((appt) => (
                      <div
                        key={appt.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                      >
                        <div>
                          <span className="font-mono text-xs text-[#B18A59] mr-2">
                            {appt.booking_reference}
                          </span>
                          <span className="font-medium text-[#211B19]">{appt.customer_name}</span>
                          <span className="text-[#6E6358]"> — {appt.service_name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-[#6E6358]">
                          <span>
                            {formatReadableDate(appt.appointment_date)} at{' '}
                            {formatTime12h(appt.appointment_time)} IST
                          </span>
                          <span className="uppercase tracking-wider font-medium text-[#211B19]">
                            {appt.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && settings && (
            <AdminAppointmentsTab
              appointments={appointments}
              settings={settings}
              onRefresh={loadAllAdminData}
            />
          )}

          {activeTab === 'services' && (
            <AdminServicesTab services={services} onRefresh={loadAllAdminData} />
          )}

          {activeTab === 'packages' && (
            <AdminPackagesTab packages={packages} onRefresh={loadAllAdminData} />
          )}

          {activeTab === 'gallery' && (
            <AdminGalleryTab gallery={gallery} onRefresh={loadAllAdminData} />
          )}

          {activeTab === 'testimonials' && (
            <AdminTestimonialsTab testimonials={testimonials} onRefresh={loadAllAdminData} />
          )}

          {activeTab === 'settings' && settings && (
            <AdminSettingsTab settings={settings} onRefresh={loadAllAdminData} />
          )}

          {activeTab === 'booking-settings' && settings && (
            <AdminBookingSettingsTab
              availability={availability}
              blockedSlots={blockedSlots}
              settings={settings}
              onRefresh={loadAllAdminData}
            />
          )}
        </main>
      </div>
    </div>
  );
}
