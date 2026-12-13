import React, { useState } from 'react';
import { Check, Edit3, Eye, EyeOff, Plus, Trash2, X } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import { formatINR } from '@/lib/constants';
import type { SpaPackage } from '@/types';

interface Props {
  packages: SpaPackage[];
  onRefresh: () => Promise<void>;
}

const EMPTY_PKG: Omit<SpaPackage, 'id'> = {
  slug: '',
  name: '',
  tagline: '',
  description: '',
  inclusions: [],
  duration_minutes: 90,
  price_inr: 2499,
  is_draft_price: true,
  published: false,
  available: true,
  featured: true,
  image_url: '/images/service-couple.webp',
  related_service_slugs: [],
  display_order: 10,
};

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminPackagesTab({ packages, onRefresh }: Props) {
  const [editing, setEditing] = useState<(Omit<SpaPackage, 'id'> & { id?: string }) | null>(null);
  const [inclusionsText, setInclusionsText] = useState('');
  const [saving, setSaving] = useState(false);

  const openEditor = (pkg?: SpaPackage) => {
    if (pkg) {
      setEditing({ ...pkg });
      setInclusionsText((pkg.inclusions || []).join('\n'));
    } else {
      setEditing({ ...EMPTY_PKG, display_order: packages.length + 1 });
      setInclusionsText('');
    }
  };

  const handleTogglePublish = async (pkg: SpaPackage) => {
    const nextPublished = !pkg.published;
    try {
      await spaRepository.savePackage({
        ...pkg,
        published: nextPublished,
        is_draft_price: nextPublished ? false : pkg.is_draft_price,
      });
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to update package.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const inclusions = inclusionsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      await spaRepository.savePackage({
        ...editing,
        slug: editing.slug.trim() || slugify(editing.name),
        inclusions,
        is_draft_price: editing.published ? false : editing.is_draft_price,
      });
      setEditing(null);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to save package.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pkg: SpaPackage) => {
    if (!window.confirm(`Delete package "${pkg.name}"?`)) return;
    try {
      await spaRepository.deletePackage(pkg.id);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to delete package.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E5DACB] p-5">
        <div>
          <h2 className="font-editorial text-2xl text-[#211B19]">Exclusive Packages &amp; Offers</h2>
          <p className="text-xs text-[#6E6358] mt-1">
            Control package names, inclusions, INR pricing, availability, and public visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor()}
          className="btn-luxury-primary !py-2.5 !px-5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Package</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white border border-[#E5DACB] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span
                  className={`px-2 py-0.5 text-[10px] font-display uppercase tracking-wider border ${
                    pkg.published
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {pkg.published ? 'Published' : 'Draft'}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-display uppercase tracking-wider border ${
                    pkg.available
                      ? 'bg-[#FAF7F2] text-[#211B19] border-[#E5DACB]'
                      : 'bg-stone-100 text-stone-500 border-stone-200'
                  }`}
                >
                  {pkg.available ? 'Available' : 'Paused'}
                </span>
              </div>
              <h3 className="font-editorial text-2xl text-[#211B19]">{pkg.name}</h3>
              <p className="text-xs text-[#6E6358] mt-1">
                {pkg.duration_minutes} mins &middot;{' '}
                <strong className="text-[#211B19]">{formatINR(pkg.price_inr)}</strong> &middot;{' '}
                {pkg.inclusions.length} inclusions
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EDE4D8]">
              <button
                type="button"
                onClick={() => handleTogglePublish(pkg)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                  pkg.published
                    ? 'border-[#D8CBB9] text-[#5E544B]'
                    : 'bg-[#211B19] text-white border-[#211B19] hover:bg-[#B18A59]'
                }`}
              >
                {pkg.published ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Unpublish
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Publish Package
                  </>
                )}
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(pkg)}
                  className="p-2 border border-[#D8CBB9] hover:border-[#211B19] cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(pkg)}
                  className="p-2 border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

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
                {editing.id ? 'Edit Package' : 'Create Package'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-[#6E6358] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Package Name *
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
                  Tagline
                </label>
                <input
                  type="text"
                  value={editing.tagline}
                  onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                  Duration (Minutes) *
                </label>
                <input
                  type="number"
                  min={30}
                  max={480}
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
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={editing.image_url}
                onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Description *
              </label>
              <textarea
                rows={2}
                required
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
                Inclusions (One per line)
              </label>
              <textarea
                rows={4}
                value={inclusionsText}
                onChange={(e) => setInclusionsText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-1 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.available}
                  onChange={(e) => setEditing({ ...editing, available: e.target.checked })}
                  className="accent-[#B18A59]"
                />
                <span>Currently Available</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="accent-[#B18A59]"
                />
                <span>Published Publicly</span>
              </label>
            </div>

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
                <span>{saving ? 'Saving...' : 'Save Package'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
