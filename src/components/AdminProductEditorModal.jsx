import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Save,
  RotateCcw,
  Upload,
  Plus,
  Trash2,
  Package,
  Palette,
  Layers,
  Wrench,
  Star,
  EyeOff,
  Eye,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { getProductDetails } from '../data/productCatalog';
import { getProductCutout } from '../data/cutoutMap';
import { saveProductOverride, resetProductOverride } from '../data/cmsStore';

const EDITOR_TABS = [
  { id: 'general', label: 'General & Media', icon: Package },
  { id: 'variants', label: 'Sizes & Colors', icon: Palette },
  { id: 'engineering', label: 'Performance & Zones', icon: Layers },
  { id: 'workflow', label: '4-Step Methodology', icon: Wrench },
];

export default function AdminProductEditorModal({ productId, onClose, onSaved }) {
  const full = getProductDetails(productId);
  const [tab, setTab] = useState('general');

  const [form, setForm] = useState(() => {
    if (!full) return null;
    return {
      name: full.name || '',
      categorySlug: full.categorySlug || PRODUCT_CATEGORIES[0].slug,
      brandLine: full.brandLine || 'megakem',
      origin: full.origin || 'Made in Sri Lanka',
      standard: full.standard || 'ISO 9001:2015 Certified System',
      tdsUrl: full.tdsUrl || '',
      coverageRate: full.coverageRate || (full.categorySlug === 'tile-adhesives-wall-putty-and-plaster-products' ? 3.5 : 1.1),
      coverageUnit: full.coverageUnit || 'kg',
      defaultCoats: Number(full.defaultCoats) || 2,
      coverageNote: full.coverageNote || '',
      linearNote: full.linearNote || '',
      image: full.image || '',
      description: full.description || full.overview || '',
      overview: full.overview || full.description || '',
      packSize: full.packSize || '',
      colors: full.colors || '',
      featured: Boolean(full.featured),
      hidden: Boolean(full.hidden),
      sizeLineup: (full.sizeLineup || []).map((s) => ({
        sizeLabel: s.sizeLabel || '',
        sizeKey: s.sizeKey || s.sizeLabel?.toLowerCase().replace(/\s+/g, '_') || `sz_${Math.random()}`,
        sortValue: Number(s.sortValue) || 1,
        productNo: s.productNo || '',
        image: s.image || full.image || '',
      })),
      colorOptions: (full.colorOptions || []).map((c) => ({
        name: c.name || '',
        hex: c.hex || '#8b95a5',
        textDark: Boolean(c.textDark),
        variants: c.variants || [],
      })),
      zonesText: (full.zones || []).join('\n'),
      advantages: (full.advantages || []).map((a) => ({
        title: a.title || '',
        detail: a.detail || '',
      })),
      workflow: (full.workflow || []).map((w, i) => ({
        step: w.step || `0${i + 1}`,
        title: w.title || '',
        detail: w.detail || '',
      })),
    };
  });

  if (!full || !form) return null;

  const handleFileUpload = (file, cb) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cat = PRODUCT_CATEGORIES.find((c) => c.slug === form.categorySlug) || PRODUCT_CATEGORIES[0];
    const cleanedZones = form.zonesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanedSizes = form.sizeLineup
      .filter((s) => s.sizeLabel.trim())
      .map((s) => {
        const numMatch = s.sizeLabel.match(/(\d+(?:\.\d+)?)/);
        const sortVal = numMatch ? parseFloat(numMatch[1]) : Number(s.sortValue) || 1;
        return {
          ...s,
          sizeLabel: s.sizeLabel.trim(),
          sizeKey: s.sizeLabel.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'),
          sortValue: sortVal,
          image: s.image.trim() || form.image.trim(),
        };
      })
      .sort((a, b) => a.sortValue - b.sortValue);

    const cleanedColors = form.colorOptions
      .filter((c) => c.name.trim())
      .map((c) => ({
        name: c.name.trim(),
        hex: c.hex || '#8b95a5',
        textDark: c.hex.toLowerCase() === '#f8fafc' || c.hex.toLowerCase() === '#ffffff' || c.hex.toLowerCase() === '#eab308',
        variants: c.variants && c.variants.length > 0 ? c.variants : cleanedSizes,
      }));

    saveProductOverride(productId, {
      name: form.name.trim() || full.name,
      category: cat.shortTitle,
      categorySlug: cat.slug,
      brandLine: form.brandLine,
      origin: form.origin.trim(),
      standard: form.standard.trim(),
      tdsUrl: form.tdsUrl.trim() || null,
      coverageRate: Number(form.coverageRate) || 1.1,
      coverageUnit: form.coverageUnit || 'kg',
      defaultCoats: Math.min(3, Math.max(1, Number(form.defaultCoats) || 1)),
      coverageNote: form.coverageNote.trim() || null,
      linearNote: form.linearNote.trim() || null,
      image: form.image.trim() || full.image,
      description: form.description.trim(),
      overview: form.overview.trim() || form.description.trim(),
      packSize:
        cleanedSizes.length > 0
          ? cleanedSizes.map((s) => s.sizeLabel).join(' · ')
          : form.packSize.trim(),
      colors:
        cleanedColors.length > 0
          ? cleanedColors.map((c) => c.name).join(' / ')
          : form.colors.trim(),
      featured: form.featured,
      hidden: form.hidden,
      sizeLineup: cleanedSizes,
      colorOptions: cleanedColors,
      zones: cleanedZones,
      advantages: form.advantages.filter((a) => a.title.trim()),
      workflow: form.workflow.map((w, idx) => ({
        step: `0${idx + 1}`,
        title: w.title.trim(),
        detail: w.detail.trim(),
      })),
    });

    onSaved(`Saved customizations for "${form.name.trim() || full.name}" live!`);
    onClose();
  };

  const handleReset = () => {
    if (!window.confirm(`Reset "${full.name}" back to its default catalog values?`)) return;
    resetProductOverride(productId);
    onSaved(`Reset "${full.name}" back to factory defaults.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#041220]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] rounded-[28px] bg-white shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#0d446c] to-[#194da0] text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 p-1.5 flex items-center justify-center shrink-0">
              <img
                src={getProductCutout(form.image)}
                alt={form.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                Advanced Product Customizer • Website-Only Override
              </div>
              <h2 className="text-lg font-extrabold truncate">{form.name || full.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/product/${productId}`}
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-3 py-1.5 text-[11px] font-bold text-white transition-colors"
            >
              Preview <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close editor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="bg-[#f4f8fc] border-b border-slate-200 px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {EDITOR_TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0d446c]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'general' && (
            <div className="space-y-4">
              {/* Visibility & Featured Toggles */}
              <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#f8fafd] border border-slate-200 p-3.5">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, featured: !form.featured })}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                    form.featured
                      ? 'bg-[#bdd630] text-[#041220]'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  {form.featured ? 'Featured on Top ✓' : 'Mark as Featured'}
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, hidden: !form.hidden })}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                    form.hidden
                      ? 'bg-rose-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {form.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {form.hidden ? 'Hidden from Public Site' : 'Visible on Public Site'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Category
                  </label>
                  <select
                    value={form.categorySlug}
                    onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Brand Line Filter
                  </label>
                  <select
                    value={form.brandLine}
                    onChange={(e) => setForm({ ...form, brandLine: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  >
                    <option value="megakem">Megakem Manufactured</option>
                    <option value="partner">Partner &amp; Specialty Systems</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Origin
                  </label>
                  <input
                    type="text"
                    value={form.origin}
                    onChange={(e) => setForm({ ...form, origin: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Quality Standard Badge
                  </label>
                  <input
                    type="text"
                    value={form.standard}
                    onChange={(e) => setForm({ ...form, standard: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Consumption Rate ({form.coverageUnit} / m² / coat)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    max="50"
                    value={form.coverageRate}
                    onChange={(e) => setForm({ ...form, coverageRate: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
              </div>

              {/* Coverage Calculator Settings */}
              <div className="rounded-2xl border border-[#194da0]/20 bg-[#f5f8fc] p-4 space-y-3">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#194da0]">
                  Coverage Calculator Settings (from TDS)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Measurement Unit
                    </label>
                    <select
                      value={form.coverageUnit}
                      onChange={(e) => setForm({ ...form, coverageUnit: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                    >
                      <option value="kg">kg (powder / paste)</option>
                      <option value="L">L (liquid)</option>
                      <option value="m²">m² (roll / sheet)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      TDS Recommended Coats
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[1, 2, 3].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setForm({ ...form, defaultCoats: c })}
                          className={`rounded-xl py-2.5 text-xs font-extrabold cursor-pointer ${
                            Number(form.defaultCoats) === c
                              ? 'bg-[#0d446c] text-[#bdd630]'
                              : 'bg-white text-[#0d446c] border border-slate-200'
                          }`}
                        >
                          {c}×
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      1 Pack Coverage (live preview)
                    </label>
                    <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-[#0d446c]">
                      {(() => {
                        const m = String(form.packSize || '').match(/(\d+(?:\.\d+)?)\s*(kg|g|l|ltr|ml)\b/gi) || [];
                        const last = m[m.length - 1];
                        if (!last) return 'Add a pack size in Sizes & Colors';
                        const [, n, u] = last.match(/(\d+(?:\.\d+)?)\s*(kg|g|l|ltr|ml)/i);
                        const w = /^(g|ml)$/i.test(u) ? Number(n) / 1000 : Number(n);
                        const rate = Number(form.coverageRate) || 1;
                        const coats = Number(form.defaultCoats) || 1;
                        const m2 = w / (rate * coats);
                        return `${last} ≈ ${m2.toFixed(1)} m² (${Math.round(m2 / 0.092903)} sq.ft)`;
                      })()}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    TDS Coverage Note (shown under calculator title)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Official TDS: 6–8 m²/L • 1 coat"
                    value={form.coverageNote}
                    onChange={(e) => setForm({ ...form, coverageNote: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Linear Yield Note (optional — sealants / crack fillers)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ~6 linear m per 600 ml sausage (10×10 mm joint)"
                    value={form.linearNote}
                    onChange={(e) => setForm({ ...form, linearNote: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Technical Data Sheet (TDS) URL
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.tdsUrl}
                  onChange={(e) => setForm({ ...form, tdsUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Product Image URL or Upload Custom Cutout PNG
                </label>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-mono text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0d446c] hover:bg-[#194da0] px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer transition-colors shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#bdd630]" />
                    Upload PNG
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], (url) => setForm({ ...form, image: url }))
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Product Overview / Technical Description
                </label>
                <textarea
                  rows={4}
                  value={form.overview}
                  onChange={(e) => setForm({ ...form, overview: e.target.value, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                />
              </div>
            </div>
          )}

          {tab === 'variants' && (
            <div className="space-y-6">
              {/* Color Swatches Editor */}
              <div className="rounded-2xl bg-[#f8fafd] border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0d446c]">Available Color Swatches</h3>
                    <p className="text-[11px] text-slate-500">
                      Displayed interactively on product cards and inside 03 Technical Dossier.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        colorOptions: [
                          ...form.colorOptions,
                          { name: 'New Shade', hex: '#05c3f5', textDark: false, variants: [] },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] px-3 py-1.5 text-[11px] font-extrabold text-[#bdd630] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Color
                  </button>
                </div>

                {form.colorOptions.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No custom color swatches set yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {form.colorOptions.map((c, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 p-2.5"
                      >
                        <input
                          type="color"
                          value={c.hex}
                          onChange={(e) => {
                            const next = [...form.colorOptions];
                            next[idx] = { ...next[idx], hex: e.target.value };
                            setForm({ ...form, colorOptions: next });
                          }}
                          className="w-8 h-8 rounded-lg border border-slate-200 cursor-pointer shrink-0"
                        />
                        <input
                          type="text"
                          value={c.name}
                          onChange={(e) => {
                            const next = [...form.colorOptions];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setForm({ ...form, colorOptions: next });
                          }}
                          placeholder="Shade name (e.g. White)"
                          className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-[#0d446c]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              colorOptions: form.colorOptions.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pack Size Lineup Editor */}
              <div className="rounded-2xl bg-[#f8fafd] border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#0d446c]">Pack Size Lineup (360° Clickable Row)</h3>
                    <p className="text-[11px] text-slate-500">
                      Each size appears in the horizontal pack row inside 03 Technical Dossier.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        sizeLineup: [
                          ...form.sizeLineup,
                          {
                            sizeLabel: '20 kg',
                            sizeKey: `sz_${Date.now()}`,
                            sortValue: 20,
                            productNo: '',
                            image: form.image,
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] px-3 py-1.5 text-[11px] font-extrabold text-[#bdd630] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Size
                  </button>
                </div>

                {form.sizeLineup.length === 0 ? (
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Pack Size Display Text
                    </label>
                    <input
                      type="text"
                      value={form.packSize}
                      onChange={(e) => setForm({ ...form, packSize: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-[#0d446c]"
                    />
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {form.sizeLineup.map((sz, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl bg-white border border-slate-200 p-2.5"
                      >
                        <input
                          type="text"
                          value={sz.sizeLabel}
                          onChange={(e) => {
                            const next = [...form.sizeLineup];
                            next[idx] = { ...next[idx], sizeLabel: e.target.value };
                            setForm({ ...form, sizeLineup: next });
                          }}
                          placeholder="e.g. 20 kg"
                          className="sm:col-span-3 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-extrabold text-[#0d446c]"
                        />
                        <input
                          type="text"
                          value={sz.image}
                          onChange={(e) => {
                            const next = [...form.sizeLineup];
                            next[idx] = { ...next[idx], image: e.target.value };
                            setForm({ ...form, sizeLineup: next });
                          }}
                          placeholder="Image URL"
                          className="sm:col-span-6 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-mono text-slate-600"
                        />
                        <label className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 px-2 py-1.5 text-[10px] font-bold text-[#0d446c] cursor-pointer">
                          <Upload className="w-3 h-3" /> File
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileUpload(e.target.files?.[0], (url) => {
                                const next = [...form.sizeLineup];
                                next[idx] = { ...next[idx], image: url };
                                setForm({ ...form, sizeLineup: next });
                              })
                            }
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              sizeLineup: form.sizeLineup.filter((_, i) => i !== idx),
                            })
                          }
                          className="sm:col-span-1 flex justify-center p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'engineering' && (
            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Recommended Application Zones (one per line)
                </label>
                <textarea
                  rows={5}
                  value={form.zonesText}
                  onChange={(e) => setForm({ ...form, zonesText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#0d446c]">Key Engineering Advantages</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        advantages: [...form.advantages, { title: '', detail: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] px-3 py-1 text-[11px] font-extrabold text-[#bdd630] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Advantage
                  </button>
                </div>
                {form.advantages.map((adv, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#f8fafd] border border-slate-200 p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={adv.title}
                        onChange={(e) => {
                          const next = [...form.advantages];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setForm({ ...form, advantages: next });
                        }}
                        placeholder="Advantage title"
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-[#0d446c]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            advantages: form.advantages.filter((_, i) => i !== idx),
                          })
                        }
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={adv.detail}
                      onChange={(e) => {
                        const next = [...form.advantages];
                        next[idx] = { ...next[idx], detail: e.target.value };
                        setForm({ ...form, advantages: next });
                      }}
                      placeholder="Technical benefit explanation"
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'workflow' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Customize the 4-Step On-Site Execution Guide displayed on this product&apos;s detail page.
              </p>
              {form.workflow.map((w, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#f8fafd] border border-slate-200 p-3.5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#0d446c] text-[#bdd630] font-mono text-[10px] font-extrabold px-2.5 py-1">
                      STEP 0{idx + 1}
                    </span>
                    <input
                      type="text"
                      value={w.title}
                      onChange={(e) => {
                        const next = [...form.workflow];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setForm({ ...form, workflow: next });
                      }}
                      placeholder="Step title"
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-[#0d446c]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={w.detail}
                    onChange={(e) => {
                      const next = [...form.workflow];
                      next[idx] = { ...next[idx], detail: e.target.value };
                      setForm({ ...form, workflow: next });
                    }}
                    placeholder="Step execution instructions"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600"
                  />
                </div>
              ))}
            </div>
          )}
        </form>

        {/* Footer Actions */}
        <div className="bg-[#f4f8fc] border-t border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {full.hasOverride && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white hover:bg-rose-50 px-4 py-2 text-xs font-extrabold text-rose-600 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Default
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md cursor-pointer transition-colors"
            >
              <Save className="w-4 h-4 text-[#bdd630]" />
              Save Live Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
