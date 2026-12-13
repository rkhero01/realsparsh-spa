import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  MessageCircle,
  Phone,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import {
  buildWhatsAppUrl,
  formatPhoneDisplay,
  formatReadableDate,
  formatTime12h,
} from '@/lib/constants';
import type { Appointment, AppointmentStatus, BusinessSettings } from '@/types';

interface Props {
  appointments: Appointment[];
  settings: BusinessSettings;
  onRefresh: () => Promise<void>;
}

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  completed: 'bg-sky-50 text-sky-800 border-sky-200',
  cancelled: 'bg-stone-100 text-stone-600 border-stone-200',
};

export function AdminAppointmentsTab({ appointments, settings, onRefresh }: Props) {
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AppointmentStatus>('all');
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((a) => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (dateFilter && a.appointment_date !== dateFilter) return false;
      if (q) {
        const hay = `${a.customer_name} ${a.customer_phone} ${a.booking_reference} ${a.service_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [appointments, search, dateFilter, statusFilter]);

  const handleStatusChange = async (
    id: string,
    status: AppointmentStatus,
    notesOverride?: string
  ) => {
    setBusyId(id);
    try {
      const updated = await spaRepository.updateAppointmentStatus(id, status, notesOverride);
      await onRefresh();
      if (selectedAppt?.id === id) {
        setSelectedAppt(updated);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to update appointment status.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="bg-white border border-[#E5DACB] p-4 sm:p-5 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#A99B8B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, mobile, or reference..."
            className="w-full pl-10 pr-4 py-2.5 border border-[#D8CBB9] text-sm focus:outline-none focus:border-[#B18A59]"
          />
        </div>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3.5 py-2.5 border border-[#D8CBB9] text-sm focus:outline-none focus:border-[#B18A59]"
          aria-label="Filter appointments by date"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | AppointmentStatus)}
          className="px-3.5 py-2.5 border border-[#D8CBB9] text-sm bg-white focus:outline-none focus:border-[#B18A59]"
          aria-label="Filter appointments by status"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        {(search || dateFilter || statusFilter !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setDateFilter('');
              setStatusFilter('all');
            }}
            className="px-4 py-2.5 text-xs uppercase tracking-wider border border-[#D8CBB9] hover:border-[#211B19] cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Appointments Table */}
      <div className="bg-white border border-[#E5DACB] overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-editorial text-2xl text-[#211B19]">No Appointments Found</p>
            <p className="mt-2 text-sm text-[#6E6358]">
              {appointments.length === 0
                ? 'Genuine customer booking requests submitted through the website will appear here.'
                : 'No bookings match your current search or filters.'}
            </p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE4D8] bg-[#FAF7F2] font-display text-[10px] uppercase tracking-[0.2em] text-[#6E6358]">
                <th className="py-3.5 px-4">Reference</th>
                <th className="py-3.5 px-4">Guest</th>
                <th className="py-3.5 px-4">Treatment</th>
                <th className="py-3.5 px-4">Date &amp; Time (IST)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE4D8]">
              {filtered.map((appt) => (
                <tr key={appt.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="py-4 px-4 font-mono text-xs text-[#211B19]">
                    {appt.booking_reference}
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-medium text-[#211B19]">{appt.customer_name}</p>
                    <p className="text-xs text-[#6E6358]">
                      {formatPhoneDisplay(appt.customer_phone)}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-[#211B19]">{appt.service_name}</td>
                  <td className="py-4 px-4">
                    <p className="text-[#211B19]">{formatReadableDate(appt.appointment_date)}</p>
                    <p className="text-xs text-[#6E6358]">
                      {formatTime12h(appt.appointment_time)} IST
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-1 text-[10px] font-display uppercase tracking-wider border ${
                        STATUS_STYLES[appt.status]
                      }`}
                    >
                      {appt.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-1.5 flex-wrap">
                      {appt.status === 'pending' && (
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleStatusChange(appt.id, 'confirmed')}
                          className="px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] cursor-pointer disabled:opacity-50"
                        >
                          Confirm
                        </button>
                      )}
                      {appt.status === 'confirmed' && (
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleStatusChange(appt.id, 'completed')}
                          className="px-2.5 py-1.5 bg-[#211B19] hover:bg-[#B18A59] text-white text-[11px] cursor-pointer disabled:opacity-50"
                        >
                          Complete
                        </button>
                      )}
                      {(appt.status === 'pending' || appt.status === 'confirmed') && (
                        <button
                          type="button"
                          disabled={busyId === appt.id}
                          onClick={() => handleStatusChange(appt.id, 'cancelled')}
                          className="px-2.5 py-1.5 border border-red-300 text-red-700 hover:bg-red-50 text-[11px] cursor-pointer disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAppt(appt);
                          setAdminNotes(appt.admin_notes || '');
                        }}
                        className="p-1.5 border border-[#D8CBB9] hover:border-[#211B19] text-[#211B19] cursor-pointer"
                        title="View booking details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedAppt && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedAppt(null)}
        >
          <div
            className="bg-white border border-[#E5DACB] max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-[#B18A59]">{selectedAppt.booking_reference}</p>
                <h3 className="font-editorial text-3xl text-[#211B19] mt-0.5">
                  {selectedAppt.customer_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppt(null)}
                className="p-1.5 text-[#6E6358] hover:text-[#211B19] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm bg-[#FAF7F2] p-4 border border-[#EDE4D8]">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Treatment</p>
                <p className="font-medium text-[#211B19] mt-0.5">{selectedAppt.service_name}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Status</p>
                <p className="font-medium capitalize text-[#211B19] mt-0.5">
                  {selectedAppt.status}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Date</p>
                <p className="font-medium text-[#211B19] mt-0.5">
                  {formatReadableDate(selectedAppt.appointment_date)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Time (IST)</p>
                <p className="font-medium text-[#211B19] mt-0.5">
                  {formatTime12h(selectedAppt.appointment_time)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Mobile</p>
                <a
                  href={`tel:+91${selectedAppt.customer_phone}`}
                  className="inline-flex items-center gap-1 font-medium text-[#B18A59] mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {formatPhoneDisplay(selectedAppt.customer_phone)}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358]">Email</p>
                <p className="text-[#211B19] mt-0.5 truncate">
                  {selectedAppt.customer_email || '—'}
                </p>
              </div>
            </div>

            {selectedAppt.notes && (
              <div className="text-sm">
                <p className="text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Guest Notes
                </p>
                <p className="p-3 bg-[#FAF7F2] border border-[#EDE4D8] text-[#211B19]">
                  {selectedAppt.notes}
                </p>
              </div>
            )}

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1.5">
                Internal Admin Notes
              </label>
              <textarea
                rows={2}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Therapist assignment or confirmation note..."
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm focus:outline-none focus:border-[#B18A59]"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                disabled={busyId === selectedAppt.id}
                onClick={() => handleStatusChange(selectedAppt.id, 'confirmed', adminNotes)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-700 text-white text-xs uppercase tracking-wider cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Confirm
              </button>
              <button
                type="button"
                disabled={busyId === selectedAppt.id}
                onClick={() => handleStatusChange(selectedAppt.id, 'completed', adminNotes)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#211B19] text-white text-xs uppercase tracking-wider cursor-pointer"
              >
                Mark Completed
              </button>
              <button
                type="button"
                disabled={busyId === selectedAppt.id}
                onClick={() => handleStatusChange(selectedAppt.id, 'cancelled', adminNotes)}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-red-300 text-red-700 text-xs uppercase tracking-wider cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5" />
                Cancel
              </button>
              {buildWhatsAppUrl(settings) && (
                <a
                  href={`https://wa.me/91${selectedAppt.customer_phone}?text=${encodeURIComponent(
                    `Hello ${selectedAppt.customer_name}, thank you for contacting RealSparsh Spa regarding your booking request (${selectedAppt.booking_reference}) for ${selectedAppt.service_name} on ${formatReadableDate(
                      selectedAppt.appointment_date
                    )} at ${formatTime12h(selectedAppt.appointment_time)} IST.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#B18A59] text-[#936F42] text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Message Guest
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
