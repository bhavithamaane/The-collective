import React, { useState, useEffect } from 'react';
import { X, Upload, Plus, Trash2, ArrowUp, Image as ImageIcon } from 'lucide-react';
import {
  ALL_SIZES,
  CATEGORIES,
  PRESET_COLOURS,
  PRODUCT_STATUSES,
} from '../../utils/formatters';
import { storageService } from '../../services/storageService';

const EMPTY_FORM = {
  name: '',
  description: '',
  category: 'T-shirts',
  images: [],
  originalPrice: '',
  sellingPrice: '',
  sizes: ['S', 'M', 'L', 'XL'],
  colours: [{ name: 'Obsidian Black', hex: '#141414' }],
  stockQuantity: 25,
  status: 'Active',
  isTrending: false,
  isNewArrival: true,
  isBestSeller: false,
  fabricCare: '',
  fitNote: '',
};

export function ProductFormModal({ isOpen, onClose, initialProduct, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [customColourName, setCustomColourName] = useState('');
  const [customColourHex, setCustomColourHex] = useState('#B89B78');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setForm({
        ...EMPTY_FORM,
        ...initialProduct,
        images: initialProduct.images || [],
        sizes: initialProduct.sizes || [],
        colours: initialProduct.colours || [],
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  const toggleSize = (sz) => {
    setForm((prev) => {
      const exists = prev.sizes.includes(sz);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter((s) => s !== sz) : [...prev.sizes, sz],
      };
    });
  };

  const togglePresetColour = (col) => {
    setForm((prev) => {
      const exists = prev.colours.some((c) => c.name === col.name);
      return {
        ...prev,
        colours: exists
          ? prev.colours.filter((c) => c.name !== col.name)
          : [...prev.colours, col],
      };
    });
  };

  const addCustomColour = () => {
    const trimmed = customColourName.trim();
    if (!trimmed) return;
    if (!form.colours.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      setForm((prev) => ({
        ...prev,
        colours: [...prev.colours, { name: trimmed, hex: customColourHex }],
      }));
    }
    setCustomColourName('');
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      const urls = await storageService.uploadProductImages(files);
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
    } catch (err) {
      setError(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const url = imageUrlInput.trim();
    if (!url) return;
    setForm((prev) => ({ ...prev, images: [...prev.images, url] }));
    setImageUrlInput('');
  };

  const makePrimaryImage = (idx) => {
    if (idx === 0) return;
    setForm((prev) => {
      const copy = [...prev.images];
      const [chosen] = copy.splice(idx, 1);
      copy.unshift(chosen);
      return { ...prev, images: copy };
    });
  };

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.sizes.length === 0) {
      setError('Please select at least one size (XS - XXL).');
      return;
    }
    if (form.colours.length === 0) {
      setError('Please add at least one colour.');
      return;
    }

    const payload = {
      ...form,
      images:
        form.images.length > 0 ? form.images : ['/images/prod-tee-beige.jpg'],
      originalPrice: Number(form.originalPrice) || Number(form.sellingPrice),
      sellingPrice: Number(form.sellingPrice),
      stockQuantity: Math.max(0, Number(form.stockQuantity) || 0),
    };

    setSaving(true);
    try {
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to save product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/65 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 bg-white border border-[#E6DEC8] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#E6DEC8] flex items-center justify-between bg-[#FAF8F5]">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#73706A]">
              Catalog Management
            </p>
            <h2 className="font-editorial text-2xl text-[#111111]">
              {initialProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#111111] hover:opacity-70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs">
              {error}
            </div>
          )}

          {/* Core Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Heavyweight Boxy Studio Tee"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs bg-white focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Product Status *
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs bg-white focus:outline-none"
              >
                {PRODUCT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Product Description *
              </label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe fabric weight, tailoring details, and silhouette..."
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E6DEC8]">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Original Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                placeholder="2499"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={form.sellingPrice}
                onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
                placeholder="1799"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Stock Quantity *
              </label>
              <input
                type="number"
                min="0"
                required
                value={form.stockQuantity}
                onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Multiple Product Photographs */}
          <div className="pt-2 border-t border-[#E6DEC8] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#73706A] font-semibold">
                Product Photographs (Multiple Images Supported)
              </label>
              <span className="text-[10px] text-[#73706A]">
                Routed via storageService (Supabase Storage ready)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <label className="flex items-center justify-center gap-2 px-4 py-2.5 border border-dashed border-[#111111] bg-[#FAF8F5] hover:bg-[#F2EDE4] text-xs font-medium cursor-pointer transition-colors shrink-0">
                <Upload className="w-4 h-4" />
                <span>{uploading ? 'Processing...' : 'Upload Image Files'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex flex-1 gap-2">
                <input
                  type="text"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Or paste image URL (e.g. /images/prod-jacket-black.jpg)"
                  className="flex-1 border border-[#C7BFB0] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-3.5 py-2 bg-[#111111] text-white text-xs cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {form.images.length === 0 ? (
              <div className="p-4 border border-[#E6DEC8] bg-[#FAF8F5] text-xs text-[#73706A] flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                No photographs added yet. Upload files or add an image path above.
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {form.images.map((src, idx) => (
                  <div
                    key={`${src.slice(0, 24)}-${idx}`}
                    className="relative group aspect-[3/4] bg-[#F2EDE4] border border-[#E6DEC8] overflow-hidden"
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute top-1.5 left-1.5 bg-[#111111] text-[#E6DEC8] text-[9px] uppercase tracking-wider px-1.5 py-0.5">
                        Primary
                      </span>
                    )}
                    <div className="absolute inset-x-1 bottom-1 flex justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => makePrimaryImage(idx)}
                          title="Set as primary image"
                          className="p-1 bg-white text-[#111111] shadow cursor-pointer"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        title="Remove image"
                        className="p-1 bg-red-600 text-white shadow ml-auto cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sizes XS - XXL */}
          <div className="pt-2 border-t border-[#E6DEC8]">
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] font-semibold mb-2.5">
              Available Sizes (XS – XXL)
            </label>
            <div className="grid grid-cols-6 gap-2">
              {ALL_SIZES.map((sz) => {
                const active = form.sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#111111] border-[#C7BFB0] hover:border-[#111111]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colours Management */}
          <div className="pt-2 border-t border-[#E6DEC8] space-y-3">
            <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] font-semibold">
              Manage Colours
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLOURS.map((col) => {
                const active = form.colours.some((c) => c.name === col.name);
                return (
                  <button
                    key={col.name}
                    type="button"
                    onClick={() => togglePresetColour(col)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 border text-xs cursor-pointer ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#C7BFB0] bg-white text-[#111111]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/30"
                      style={{ backgroundColor: col.hex }}
                    />
                    {col.name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <input
                type="color"
                value={customColourHex}
                onChange={(e) => setCustomColourHex(e.target.value)}
                className="w-9 h-9 border border-[#C7BFB0] p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={customColourName}
                onChange={(e) => setCustomColourName(e.target.value)}
                placeholder="Custom colour name (e.g. Olive Stone)"
                className="flex-1 min-w-[180px] border border-[#C7BFB0] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
              />
              <button
                type="button"
                onClick={addCustomColour}
                className="inline-flex items-center gap-1 px-3.5 py-2 border border-[#111111] text-xs font-medium hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Colour
              </button>
            </div>
          </div>

          {/* Merchandising & Care */}
          <div className="pt-2 border-t border-[#E6DEC8] space-y-4">
            <div className="flex flex-wrap gap-5 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isNewArrival}
                  onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                  className="accent-[#111111]"
                />
                <span>Feature in New Arrivals</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isTrending}
                  onChange={(e) => setForm({ ...form, isTrending: e.target.checked })}
                  className="accent-[#111111]"
                />
                <span>Feature in Trending</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isBestSeller}
                  onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })}
                  className="accent-[#111111]"
                />
                <span>Feature in Best Sellers</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Fabric & Care
                </label>
                <input
                  type="text"
                  value={form.fabricCare}
                  onChange={(e) => setForm({ ...form, fabricCare: e.target.value })}
                  placeholder="100% Combed Cotton · Cold wash"
                  className="w-full border border-[#C7BFB0] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Fit Note
                </label>
                <input
                  type="text"
                  value={form.fitNote}
                  onChange={(e) => setForm({ ...form, fitNote: e.target.value })}
                  placeholder="Relaxed tailored fit"
                  className="w-full border border-[#C7BFB0] px-3 py-2 text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6DEC8] flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-[#C7BFB0] text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-2.5 bg-[#111111] hover:bg-[#222220] text-white text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving...' : initialProduct ? 'Save Changes' : 'Publish Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
