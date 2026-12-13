import React, { useState } from 'react';
import { Check, Edit3, Eye, EyeOff, Plus, Trash2, X } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import type { Testimonial } from '@/types';

interface Props {
  testimonials: Testimonial[];
  onRefresh: () => Promise<void>;
}

const EMPTY_TESTIMONIAL: Omit<Testimonial, 'id'> = {
  customer_name: '',
  service_experienced: '',
  quote: '',
  rating: 5,
  source: 'Verified Guest',
  published: false,
  display_order: 1,
};

export function AdminTestimonialsTab({ testimonials, onRefresh }: Props) {
  const [editing, setEditing] = useState<(Omit<Testimonial, 'id'> & { id?: string }) | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await spaRepository.saveTestimonial(editing);
      setEditing(null);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (t: Testimonial) => {
    await spaRepository.saveTestimonial({ ...t, published: !t.published });
    await onRefresh();
  };

  const handleDelete = async (t: Testimonial) => {
    if (!window.confirm(`Delete review from "${t.customer_name}"?`)) return;
    await spaRepository.deleteTestimonial(t.id);
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5DACB] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl text-[#211B19]">Genuine Guest Testimonials</h2>
          <p className="text-xs text-[#6E6358] mt-1">
            Add only real feedback provided or approved by RealSparsh Spa guests. Never publish
            fabricated reviews.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_TESTIMONIAL, display_order: testimonials.length + 1 })}
          className="btn-luxury-primary !py-2.5 !px-5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Genuine Review</span>
        </button>
      </div>

      {testimonials.length === 0 ? (
        <div className="bg-white border border-[#E5DACB] p-12 text-center">
          <p className="font-editorial text-2xl text-[#211B19]">No Testimonials Added Yet</p>
          <p className="mt-2 text-sm text-[#6E6358]">
            Once you receive genuine client feedback, add and publish it here to showcase it on the
            homepage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white border border-[#E5DACB] p-5 flex flex-col justify-between gap-4">
              <div>
                <span
                  className={`inline-block px-2 py-0.5 text-[10px] font-display uppercase tracking-wider border mb-3 ${
                    t.published
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {t.published ? 'Published' : 'Hidden'}
                </span>
                <p className="font-editorial text-xl italic text-[#211B19]">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-xs font-medium text-[#211B19]">
                  {t.customer_name}
                  {t.service_experienced ? ` · ${t.service_experienced}` : ''}
                </p>
                <p className="text-[11px] text-[#6E6358]">{t.source}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#EDE4D8]">
                <button
                  type="button"
                  onClick={() => handleToggle(t)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#211B19] hover:text-[#B18A59] cursor-pointer"
                >
                  {t.published ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Publish
                    </>
                  )}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...t })}
                    className="p-1.5 border border-[#D8CBB9] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t)}
                    className="p-1.5 border border-red-200 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#E5DACB] max-w-lg w-full p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#EDE4D8]">
              <h3 className="font-editorial text-3xl text-[#211B19]">
                {editing.id ? 'Edit Testimonial' : 'Add Genuine Review'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Guest Name *
                </label>
                <input
                  type="text"
                  required
                  value={editing.customer_name}
                  onChange={(e) => setEditing({ ...editing, customer_name: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Service Experienced
                </label>
                <input
                  type="text"
                  value={editing.service_experienced || ''}
                  onChange={(e) => setEditing({ ...editing, service_experienced: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Rating (1–5)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={editing.rating ?? 5}
                  onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Source
                </label>
                <input
                  type="text"
                  value={editing.source}
                  onChange={(e) => setEditing({ ...editing, source: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Genuine Guest Quote *
              </label>
              <textarea
                rows={4}
                required
                value={editing.quote}
                onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="accent-[#B18A59]"
              />
              <span>Publish publicly on website</span>
            </label>

            <div className="flex justify-end gap-3 pt-3 border-t border-[#EDE4D8]">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-luxury-outline-dark !py-2.5 !px-5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-luxury-primary !py-2.5 !px-6 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Review'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
