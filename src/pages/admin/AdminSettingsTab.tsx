import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import type { BusinessSettings } from '@/types';

interface Props {
  settings: BusinessSettings;
  onRefresh: () => Promise<void>;
}

export function AdminSettingsTab({ settings, onRefresh }: Props) {
  const [form, setForm] = useState<BusinessSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);
    try {
      await spaRepository.updateBusinessSettings({
        brand_name: form.brand_name,
        address_line: form.address_line,
        primary_phone: form.primary_phone,
        secondary_phone: form.secondary_phone,
        primary_whatsapp_enabled: form.primary_whatsapp_enabled,
        secondary_whatsapp_enabled: form.secondary_whatsapp_enabled,
        active_whatsapp_number: form.active_whatsapp_number,
        email: form.email || null,
        opening_hours_display: form.opening_hours_display || null,
        opening_hours_published: form.opening_hours_published,
        google_maps_url: form.google_maps_url,
        google_reviews_url: form.google_reviews_url || null,
        instagram_url: form.instagram_url || null,
        facebook_url: form.facebook_url || null,
        ga4_measurement_id: form.ga4_measurement_id || null,
        gtm_container_id: form.gtm_container_id || null,
        google_ads_conversion_id: form.google_ads_conversion_id || null,
        google_ads_booking_label: form.google_ads_booking_label || null,
      });
      await onRefresh();
      setSavedNotice(true);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="bg-white border border-[#E5DACB] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-editorial text-2xl text-[#211B19]">Business Contact &amp; Location</h2>
          <p className="text-xs text-[#6E6358] mt-1">
            Keep contact numbers, WhatsApp verification status, opening hours, and links updated
            across the entire website.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Primary Contact Number
            </label>
            <input
              type="text"
              value={form.primary_phone}
              onChange={(e) => setForm({ ...form, primary_phone: e.target.value })}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-[#5E544B]">
              <input
                type="checkbox"
                checked={form.primary_whatsapp_enabled}
                onChange={(e) => setForm({ ...form, primary_whatsapp_enabled: e.target.checked })}
                className="accent-[#B18A59]"
              />
              Verified WhatsApp-enabled (wa.me/91{form.primary_phone})
            </label>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Secondary Contact Number
            </label>
            <input
              type="text"
              value={form.secondary_phone}
              onChange={(e) => setForm({ ...form, secondary_phone: e.target.value })}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-[#5E544B]">
              <input
                type="checkbox"
                checked={form.secondary_whatsapp_enabled}
                onChange={(e) =>
                  setForm({ ...form, secondary_whatsapp_enabled: e.target.checked })
                }
                className="accent-[#B18A59]"
              />
              Verified WhatsApp-enabled (wa.me/91{form.secondary_phone})
            </label>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Active Primary WhatsApp Number
            </label>
            <select
              value={form.active_whatsapp_number}
              onChange={(e) => setForm({ ...form, active_whatsapp_number: e.target.value })}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm bg-white"
            >
              <option value={form.primary_phone}>{form.primary_phone} (Primary)</option>
              <option value={form.secondary_phone}>{form.secondary_phone} (Secondary)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Opening Hours Display (Optional)
            </label>
            <input
              type="text"
              value={form.opening_hours_display || ''}
              onChange={(e) => setForm({ ...form, opening_hours_display: e.target.value })}
              placeholder="e.g. Daily, 10:00 AM – 9:00 PM"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-[#5E544B]">
              <input
                type="checkbox"
                checked={form.opening_hours_published}
                onChange={(e) => setForm({ ...form, opening_hours_published: e.target.checked })}
                className="accent-[#B18A59]"
              />
              Display verified opening hours publicly
            </label>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Complete Address
            </label>
            <input
              type="text"
              value={form.address_line}
              onChange={(e) => setForm({ ...form, address_line: e.target.value })}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Official Google Reviews / Business Profile URL
            </label>
            <input
              type="url"
              value={form.google_reviews_url || ''}
              onChange={(e) => setForm({ ...form, google_reviews_url: e.target.value })}
              placeholder="https://g.page/r/..."
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Google Maps Directions URL
            </label>
            <input
              type="url"
              value={form.google_maps_url}
              onChange={(e) => setForm({ ...form, google_maps_url: e.target.value })}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Instagram URL
            </label>
            <input
              type="url"
              value={form.instagram_url || ''}
              onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
              placeholder="https://instagram.com/..."
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Facebook URL
            </label>
            <input
              type="url"
              value={form.facebook_url || ''}
              onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
              placeholder="https://facebook.com/..."
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
        </div>
      </div>

      {/* Analytics & Advertising IDs */}
      <div className="bg-white border border-[#E5DACB] p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-editorial text-2xl text-[#211B19]">
            Google Analytics 4, Tag Manager &amp; Ads
          </h3>
          <p className="text-xs text-[#6E6358] mt-1">
            Configure measurement IDs here or via environment variables. Button clicks are tracked
            separately from confirmed appointments.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              GA4 Measurement ID
            </label>
            <input
              type="text"
              value={form.ga4_measurement_id || ''}
              onChange={(e) => setForm({ ...form, ga4_measurement_id: e.target.value })}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Google Tag Manager Container ID
            </label>
            <input
              type="text"
              value={form.gtm_container_id || ''}
              onChange={(e) => setForm({ ...form, gtm_container_id: e.target.value })}
              placeholder="GTM-XXXXXXX"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Google Ads Conversion ID
            </label>
            <input
              type="text"
              value={form.google_ads_conversion_id || ''}
              onChange={(e) => setForm({ ...form, google_ads_conversion_id: e.target.value })}
              placeholder="AW-XXXXXXXXX"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Google Ads Booking Request Label
            </label>
            <input
              type="text"
              value={form.google_ads_booking_label || ''}
              onChange={(e) => setForm({ ...form, google_ads_booking_label: e.target.value })}
              placeholder="Conversion Label"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm font-mono"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className="btn-luxury-primary cursor-pointer">
          <Check className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Business Settings'}</span>
        </button>
        {savedNotice && (
          <span className="text-xs text-emerald-700 font-medium">Settings saved successfully.</span>
        )}
      </div>
    </form>
  );
}
