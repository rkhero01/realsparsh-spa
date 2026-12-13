import React, { useEffect, useState } from 'react';
import { CalendarOff, Check, Plus, Trash2 } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import { DAY_NAMES, formatReadableDate, formatTime12h, getNowIST } from '@/lib/constants';
import type { BlockedSlot, BusinessSettings, DayAvailability } from '@/types';

interface Props {
  availability: DayAvailability[];
  blockedSlots: BlockedSlot[];
  settings: BusinessSettings;
  onRefresh: () => Promise<void>;
}

export function AdminBookingSettingsTab({
  availability,
  blockedSlots,
  settings,
  onRefresh,
}: Props) {
  const [days, setDays] = useState<DayAvailability[]>(availability);
  const [maxConcurrent, setMaxConcurrent] = useState(settings.max_concurrent_bookings);
  const [minNotice, setMinNotice] = useState(settings.min_advance_notice_minutes);
  const [maxDays, setMaxDays] = useState(settings.max_advance_days);
  const [rulesNote, setRulesNote] = useState(settings.booking_rules_note);
  const [savingRules, setSavingRules] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // New blocked slot state
  const [blockDate, setBlockDate] = useState(getNowIST().dateStr);
  const [isFullDay, setIsFullDay] = useState(false);
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:00');
  const [reason, setReason] = useState('');

  useEffect(() => {
    setDays(availability);
  }, [availability]);

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingRules(true);
    setSavedNotice(false);
    try {
      await Promise.all([
        spaRepository.saveAvailability(days),
        spaRepository.updateBusinessSettings({
          max_concurrent_bookings: maxConcurrent,
          min_advance_notice_minutes: minNotice,
          max_advance_days: maxDays,
          booking_rules_note: rulesNote,
        }),
      ]);
      await onRefresh();
      setSavedNotice(true);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to save booking schedule.');
    } finally {
      setSavingRules(false);
    }
  };

  const handleAddBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockDate) return;
    try {
      await spaRepository.addBlockedSlot({
        block_date: blockDate,
        is_full_day: isFullDay,
        start_time: isFullDay ? null : startTime,
        end_time: isFullDay ? null : endTime,
        reason: reason.trim() || null,
      });
      setReason('');
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to block slot.');
    }
  };

  const handleRemoveBlock = async (id: string) => {
    await spaRepository.deleteBlockedSlot(id);
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* Weekly Schedule & Rules */}
      <form onSubmit={handleSaveSchedule} className="bg-white border border-[#E5DACB] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-editorial text-2xl text-[#211B19]">
            Weekly Appointment Schedule (IST)
          </h2>
          <p className="text-xs text-[#6E6358] mt-1">
            Configure open days, start/end timings, slot intervals, and booking concurrency rules.
          </p>
        </div>

        <div className="space-y-2.5 overflow-x-auto">
          {days.map((day, idx) => (
            <div
              key={day.day_of_week}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 border border-[#EDE4D8] bg-[#FAF7F2]/50 text-sm"
            >
              <label className="sm:col-span-3 flex items-center gap-2.5 font-medium text-[#211B19]">
                <input
                  type="checkbox"
                  checked={day.is_open}
                  onChange={(e) => {
                    const next = [...days];
                    next[idx] = { ...day, is_open: e.target.checked };
                    setDays(next);
                  }}
                  className="accent-[#B18A59] w-4 h-4"
                />
                <span>{DAY_NAMES[day.day_of_week]}</span>
              </label>

              <div className="sm:col-span-3 flex items-center gap-2">
                <span className="text-xs text-[#6E6358]">Open:</span>
                <input
                  type="time"
                  disabled={!day.is_open}
                  value={day.open_time}
                  onChange={(e) => {
                    const next = [...days];
                    next[idx] = { ...day, open_time: e.target.value };
                    setDays(next);
                  }}
                  className="px-2.5 py-1.5 border border-[#D8CBB9] bg-white text-xs disabled:opacity-45"
                />
              </div>

              <div className="sm:col-span-3 flex items-center gap-2">
                <span className="text-xs text-[#6E6358]">Close:</span>
                <input
                  type="time"
                  disabled={!day.is_open}
                  value={day.close_time}
                  onChange={(e) => {
                    const next = [...days];
                    next[idx] = { ...day, close_time: e.target.value };
                    setDays(next);
                  }}
                  className="px-2.5 py-1.5 border border-[#D8CBB9] bg-white text-xs disabled:opacity-45"
                />
              </div>

              <div className="sm:col-span-3 flex items-center gap-2">
                <span className="text-xs text-[#6E6358]">Interval:</span>
                <select
                  disabled={!day.is_open}
                  value={day.slot_interval_minutes}
                  onChange={(e) => {
                    const next = [...days];
                    next[idx] = { ...day, slot_interval_minutes: Number(e.target.value) };
                    setDays(next);
                  }}
                  className="px-2.5 py-1.5 border border-[#D8CBB9] bg-white text-xs disabled:opacity-45"
                >
                  <option value={30}>30 mins</option>
                  <option value={45}>45 mins</option>
                  <option value={60}>60 mins</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#EDE4D8]">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Max Concurrent Bookings / Slot
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={maxConcurrent}
              onChange={(e) => setMaxConcurrent(Number(e.target.value))}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Minimum Advance Notice (Mins)
            </label>
            <input
              type="number"
              min={0}
              max={1440}
              value={minNotice}
              onChange={(e) => setMinNotice(Number(e.target.value))}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Advance Booking Window (Days)
            </label>
            <input
              type="number"
              min={1}
              max={180}
              value={maxDays}
              onChange={(e) => setMaxDays(Number(e.target.value))}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Booking Policy Notice Shown to Guests
            </label>
            <input
              type="text"
              value={rulesNote}
              onChange={(e) => setRulesNote(e.target.value)}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit" disabled={savingRules} className="btn-luxury-primary cursor-pointer">
            <Check className="w-4 h-4" />
            <span>{savingRules ? 'Saving...' : 'Save Schedule & Rules'}</span>
          </button>
          {savedNotice && (
            <span className="text-xs text-emerald-700 font-medium">
              Schedule &amp; rules updated.
            </span>
          )}
        </div>
      </form>

      {/* Block Unavailable Dates / Time Slots */}
      <div className="bg-white border border-[#E5DACB] p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <CalendarOff className="w-5 h-5 text-[#B18A59]" />
          <div>
            <h3 className="font-editorial text-2xl text-[#211B19]">
              Block Unavailable Dates &amp; Time Slots
            </h3>
            <p className="text-xs text-[#6E6358]">
              Blocked dates and time windows are immediately excluded from online booking.
            </p>
          </div>
        </div>

        <form onSubmit={handleAddBlock} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Date (IST)
            </label>
            <input
              type="date"
              required
              value={blockDate}
              onChange={(e) => setBlockDate(e.target.value)}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <label className="flex items-center gap-2 py-2.5 text-sm text-[#211B19]">
            <input
              type="checkbox"
              checked={isFullDay}
              onChange={(e) => setIsFullDay(e.target.checked)}
              className="accent-[#B18A59] w-4 h-4"
            />
            <span>Full Day</span>
          </label>

          {!isFullDay && (
            <>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  From
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  To
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Reason (Optional)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Holiday / Maintenance"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-5">
            <button type="submit" className="btn-luxury-outline-dark !py-2.5 !px-5 cursor-pointer">
              <Plus className="w-4 h-4" />
              <span>Add Blocked Slot</span>
            </button>
          </div>
        </form>

        {blockedSlots.length === 0 ? (
          <p className="text-sm text-[#6E6358]">No dates or time slots are currently blocked.</p>
        ) : (
          <div className="divide-y divide-[#EDE4D8] border border-[#EDE4D8]">
            {blockedSlots.map((slot) => (
              <div
                key={slot.id}
                className="p-3.5 flex items-center justify-between gap-4 text-sm bg-[#FAF7F2]/40"
              >
                <div>
                  <span className="font-medium text-[#211B19]">
                    {formatReadableDate(slot.block_date)}
                  </span>{' '}
                  &middot;{' '}
                  <span className="text-[#6E6358]">
                    {slot.is_full_day
                      ? 'Full Day Blocked'
                      : `${formatTime12h(slot.start_time || '')} – ${formatTime12h(
                          slot.end_time || ''
                        )} IST`}
                  </span>
                  {slot.reason && (
                    <span className="ml-2 text-xs text-[#936F42]">({slot.reason})</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveBlock(slot.id)}
                  className="text-red-700 hover:text-red-900 p-1.5 cursor-pointer"
                  title="Unblock"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
