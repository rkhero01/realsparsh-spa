import React, { useState } from 'react';
import { Check, Edit3, Eye, EyeOff, Plus, Trash2, X } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import { formatINR } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import type { SpaService } from '@/types';

interface Props {
  services: SpaService[];
  onRefresh: () => Promise<void>;
}

const EMPTY_FORM: Omit<SpaService, 'id'> = {
  slug: '',
  name: '',
  category: 'Signature Massage',
  short_description: '',
  description: '',
  duration_minutes: 60,
  price_inr: 1499,
  is_draft_price: true,
  published: false,
  featured: true,
  image_url: '/images/service-massage.webp',
  benefits: [],
  preparation_notes: '',
  display_order: 10,
};

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminServicesTab({ services, onRefresh }: Props) {
  const [editing, setEditing] = useState<(Omit<SpaService, 'id'> & { id?: string }) | null>(null);
  const [benefitsText, setBenefitsText] = useState('');
  const [saving, setSaving] = useState(false);

  const openEditor = (svc?: SpaService) => {
    if (svc) {
      setEditing({ ...svc });
      setBenefitsText((svc.benefits || []).join('\n'));
    } else {
      setEditing({ ...EMPTY_FORM, display_order: services.length + 1 });
      setBenefitsText('');
    }
  };

  const handleTogglePublish = async (svc: SpaService) => {
    const nextPublished = !svc.published;
    try {
      await spaRepository.saveService({
        ...svc,
        published: nextPublished,
        is_draft_price: nextPublished ? false : svc.is_draft_price,
      });
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to update service status.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const finalSlug = editing.slug.trim() || slugify(editing.name);
      const benefits = benefitsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      await spaRepository.saveService({
        ...editing,
        slug: finalSlug,
        benefits,
        is_draft_price: editing.published ? false : editing.is_draft_price,
      });
      setEditing(null);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (svc: SpaService) => {
    if (!window.confirm(`Delete "${svc.name}" permanently?`)) return;
    try {
      await spaRepository.deleteService(svc.id);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E5DACB] p-5">
        <div>
          <h2 className="font-editorial text-2xl text-[#211B19]">Service &amp; Pricing Catalogue</h2>
          <p className="text-xs text-[#6E6358] mt-1">
            Draft services stay hidden from public visitors until you verify the INR price and
            click <strong>Publish</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor()}
          className="btn-luxury-primary !py-2.5 !px-5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((svc) => (
          <div
            key={svc.id}
            className="bg-white border border-[#E5DACB] p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={resolveAssetUrl(svc.image_url)}
                alt={svc.name}
                className="w-20 h-20 object-cover border border-[#EDE4D8] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-display uppercase tracking-wider border ${
                      svc.published
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {svc.published ? 'Published' : 'Draft (Unpublished)'}
                  </span>
                  {svc.is_draft_price && !svc.published && (
                    <span className="text-[10px] text-[#936F42]">Proposed launch rate</span>
                  )}
                </div>
                <h3 className="font-editorial text-2xl text-[#211B19] mt-1 truncate">{svc.name}</h3>
                <p className="text-xs text-[#6E6358]">
                  /{svc.slug} &middot; {svc.duration_minutes} mins &middot;{' '}
                  <strong className="text-[#211B19]">{formatINR(svc.price_inr)}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EDE4D8]">
              <button
                type="button"
                onClick={() => handleTogglePublish(svc)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                  svc.published
                    ? 'border-[#D8CBB9] text-[#5E544B] hover:border-[#211B19]'
                    : 'bg-[#211B19] text-white border-[#211B19] hover:bg-[#B18A59] hover:border-[#B18A59]'
                }`}
              >
                {svc.published ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    Unpublish
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Approve &amp; Publish
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(svc)}
                  className="p-2 border border-[#D8CBB9] hover:border-[#211B19] text-[#211B19] cursor-pointer"
                  title="Edit service"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(svc)}
                  className="p-2 border border-red-200 hover:bg-red-50 text-red-700 cursor-pointer"
                  title="Delete service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#E5DACB] max-w-2xl w-full p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#EDE4D8]">
              <h3 className="font-editorial text-3xl text-[#211B19]">
                {editing.id ? 'Edit Service' : 'Create New Service'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-[#6E6358] hover:text-[#211B19] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      name: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  SEO URL Slug *
                </label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Duration (Minutes) *
                </label>
                <input
                  type="number"
                  min={15}
                  max={360}
                  required
                  value={editing.duration_minutes}
                  onChange={(e) =>
                    setEditing({ ...editing, duration_minutes: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Price (INR ₹) *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={editing.price_inr}
                  onChange={(e) => setEditing({ ...editing, price_inr: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Image Path / URL
                </label>
                <input
                  type="text"
                  value={editing.image_url}
                  onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Short Description *
              </label>
              <textarea
                rows={2}
                required
                value={editing.short_description}
                onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Full Description *
              </label>
              <textarea
                rows={3}
                required
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Benefits (One per line)
              </label>
              <textarea
                rows={3}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Preparation Notes (Optional)
              </label>
              <input
                type="text"
                value={editing.preparation_notes || ''}
                onChange={(e) => setEditing({ ...editing, preparation_notes: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#211B19] pt-1">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="accent-[#B18A59] w-4 h-4"
              />
              <span>Publish publicly on website (confirms price &amp; availability)</span>
            </label>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#EDE4D8]">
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
                <span>{saving ? 'Saving...' : 'Save Service'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
