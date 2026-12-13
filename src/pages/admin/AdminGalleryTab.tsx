import React, { useState } from 'react';
import { Eye, EyeOff, Plus, Trash2, Upload } from 'lucide-react';
import { spaRepository } from '@/services/spaRepository';
import { GALLERY_CATEGORIES } from '@/lib/constants';
import { resolveAssetUrl } from '@/lib/assets';
import type { GalleryCategory, GalleryItem } from '@/types';

interface Props {
  gallery: GalleryItem[];
  onRefresh: () => Promise<void>;
}

export function AdminGalleryTab({ gallery, onRefresh }: Props) {
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Spa Interior');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || (!file && !imageUrl.trim())) return;
    setUploading(true);
    try {
      let finalUrl = imageUrl.trim();
      let storagePath: string | null = null;
      if (file) {
        const res = await spaRepository.uploadGalleryImage(file);
        finalUrl = res.image_url;
        storagePath = res.storage_path;
      }

      await spaRepository.saveGalleryItem({
        title: title.trim(),
        alt_text: altText.trim() || `${title.trim()} — RealSparsh Spa Satellite Ahmedabad`,
        category,
        image_url: finalUrl,
        storage_path: storagePath,
        published: true,
        display_order: gallery.length + 1,
      });

      setTitle('');
      setAltText('');
      setImageUrl('');
      setFile(null);
      await onRefresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to upload gallery image.');
    } finally {
      setUploading(false);
    }
  };

  const handleToggle = async (item: GalleryItem) => {
    await spaRepository.saveGalleryItem({ ...item, published: !item.published });
    await onRefresh();
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!window.confirm(`Remove "${item.title}" from the gallery?`)) return;
    await spaRepository.deleteGalleryItem(item);
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="bg-white border border-[#E5DACB] p-6 space-y-4">
        <h2 className="font-editorial text-2xl text-[#211B19]">Upload Gallery Image</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Image Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Private Suite Ambience"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm bg-white"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              SEO Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Descriptive alt text"
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Upload Image File (WebP / JPG / PNG)
            </label>
            <label className="flex items-center gap-2 px-3 py-2 border border-dashed border-[#B18A59] text-xs text-[#5E544B] cursor-pointer hover:bg-[#FAF7F2]">
              <Upload className="w-4 h-4 text-[#B18A59]" />
              <span className="truncate">{file ? file.name : 'Choose image file...'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-wider text-[#6E6358] mb-1">
              Or Image URL
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or /images/..."
              className="w-full px-3 py-2 border border-[#D8CBB9] text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="btn-luxury-primary !py-2.5 !px-6 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Add to Gallery'}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {gallery.map((item) => (
          <div key={item.id} className="bg-white border border-[#E5DACB] overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#211B19] relative">
              <img
                src={resolveAssetUrl(item.image_url)}
                alt={item.alt_text}
                className={`h-full w-full object-cover ${!item.published ? 'opacity-45' : ''}`}
              />
              <span className="absolute top-2 left-2 bg-[#211B19]/80 text-white text-[9px] uppercase tracking-widest px-2 py-0.5">
                {item.category}
              </span>
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="font-medium text-sm text-[#211B19] truncate">{item.title}</p>
                <p className="text-[11px] text-[#6E6358]">
                  {item.published ? 'Visible on website' : 'Hidden'}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#EDE4D8]">
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
                  className="inline-flex items-center gap-1 text-xs text-[#5E544B] hover:text-[#211B19] cursor-pointer"
                >
                  {item.published ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Hide
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Show
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="text-red-700 hover:text-red-800 p-1 cursor-pointer"
                  title="Delete image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
