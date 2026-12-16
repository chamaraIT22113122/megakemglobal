import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  Plus,
  Trash2,
  Package,
  MessageCircle,
  Sparkles,
  Layers,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { HydroSection, Reveal } from '../components/MotionReveal';
import { getAllProducts } from '../data/productCatalog';

// Official Megakem engineering presets matched 1:1 to verified catalog products, TDS rates & pack sizes
const SURFACE_PRESETS = [
  {
    key: 'roof-exposed',
    label: 'Exposed Roof Slab / Terrace',
    defaultProductName: 'Megaproof Hi-Build',
    fallbackId: 'tile-adhesives-wall-putty-and-plaster-products-megaproof-hi-build-5',
    category: 'Waterproofing Solutions',
    kgPerM2PerCoat: 0.55,
    unit: 'kg',
    packs: [20, 10, 4, 1],
    recommendedCoats: 2,
    note: 'UV-resistant flexible acrylic elastomeric roof waterproofing membrane (2 coats, ~0.55 kg/m²/coat).',
  },
  {
    key: 'bathroom-wet',
    label: 'Bathrooms, Balconies & Wet Areas',
    defaultProductName: 'MEGAKEM Ecolastic Set',
    fallbackId: 'concrete-repair-grouts-and-anchoring-megakem-ecolastic-set-3',
    category: 'Waterproofing Solutions',
    kgPerM2PerCoat: 0.92,
    unit: 'kg',
    packs: [32, 7.2, 3.6],
    recommendedCoats: 2,
    note: 'Official TDS: 2K flexible cementitious waterproofing (0.85–1.00 kg/m² per coat, 2 coats).',
  },
  {
    key: 'water-tank',
    label: 'Potable Water Tank / Sump',
    defaultProductName: 'Megalastic Super 540',
    fallbackId: 'tile-adhesives-wall-putty-and-plaster-products-megalastic-super-540-2',
    category: 'Waterproofing Solutions',
    kgPerM2PerCoat: 1.0,
    unit: 'kg',
    packs: [36, 7.2],
    recommendedCoats: 2,
    note: 'Official TDS: Non-toxic 2K potable-water-safe membrane (1.0 kg/m² per coat, 2 coats).',
  },
  {
    key: 'swimming-pool',
    label: 'Swimming Pool Shell',
    defaultProductName: 'Megalastic Super 540',
    fallbackId: 'tile-adhesives-wall-putty-and-plaster-products-megalastic-super-540-2',
    category: 'Waterproofing Solutions',
    kgPerM2PerCoat: 1.0,
    unit: 'kg',
    packs: [36, 7.2],
    recommendedCoats: 2,
    note: 'Official TDS: Submerged positive-pressure pool membrane (1.0 kg/m² per coat, 2 coats).',
  },
  {
    key: 'external-wall',
    label: 'External Facade / Blind Wall',
    defaultProductName: 'Megaproof - Ultra',
    fallbackId: 'waterproofing-solutions-and-water-stops-megaproof-ultra-21',
    category: 'Waterproofing Solutions',
    kgPerM2PerCoat: 0.55,
    unit: 'kg',
    packs: [20, 10, 4, 1],
    recommendedCoats: 2,
    note: 'Official TDS: Ultra-high-build monsoon weather barrier (1.0–1.2 kg/m² total, 2 coats).',
  },
  {
    key: 'industrial-floor',
    label: 'Industrial / Commercial Epoxy Floor',
    defaultProductName: 'FLOORGARD SLT',
    fallbackId: 'industrial-architectural-flooring-45',
    category: 'Industrial Flooring Systems',
    kgPerM2PerCoat: 1.5,
    unit: 'kg',
    packs: [20, 5],
    recommendedCoats: 2,
    note: 'Heavy-duty self-leveling seamless industrial epoxy floor system (~1.5 kg/m² per mm).',
  },
  {
    key: 'tile-adhesive',
    label: 'Porcelain / Large-Format Tiling',
    defaultProductName: 'Megabond Ultra Tile Adhesive',
    fallbackId: 'tile-adhesives-wall-putty-and-plaster-products-megabond-ultra-tile-adhesive-1',
    category: 'Tile Adhesives & Grouts',
    kgPerM2PerCoat: 8.0,
    unit: 'kg',
    packs: [25],
    recommendedCoats: 1,
    note: 'Official TDS: EN 12004 C2TES1 deformable tile adhesive (8–10 kg/m², 25 kg bag).',
  },
];

function computeOptimalPacks(totalAmount, packSizes = [20, 10, 4, 1]) {
  const sorted = [...packSizes].sort((a, b) => b - a);
  const smallest = sorted[sorted.length - 1];
  let remaining = Math.max(0, Number(totalAmount) || 0);
  const breakdown = [];
  const EPS = 1e-6;

  for (let i = 0; i < sorted.length; i++) {
    const size = sorted[i];
    if (i === sorted.length - 1) {
      const count = remaining > EPS ? Math.ceil((remaining - EPS) / size) : 0;
      if (count > 0) breakdown.push({ size, count });
      remaining = 0;
    } else {
      const count = Math.floor((remaining + EPS) / size);
      if (count > 0) {
        breakdown.push({ size, count });
        remaining = Math.max(0, remaining - count * size);
      }
      // If remaining is >= 82% of this pack size, round up to 1 extra of this pack for cleaner ordering
      if (remaining > EPS && remaining >= size * 0.82) {
        const existing = breakdown.find((b) => b.size === size);
        if (existing) existing.count += 1;
        else breakdown.push({ size, count: 1 });
        remaining = 0;
        break;
      }
    }
  }

  if (breakdown.length === 0 && totalAmount > 0) {
    breakdown.push({ size: smallest, count: 1 });
  }
  return breakdown;
}

function formatPackBreakdown(breakdown, unit) {
  return breakdown.map((b) => `${b.count} × ${b.size}${unit}`).join(' + ');
}

export default function EstimatorPage() {
  const allProducts = useMemo(() => getAllProducts(), []);

  const [unitMode, setUnitMode] = useState('sqft'); // 'sqft' | 'sqm'
  const [wastagePct, setWastagePct] = useState(10);

  const [zones, setZones] = useState([
    { id: 1, presetKey: 'roof-exposed', label: 'Main Roof Slab', area: 1200, coats: 2 },
    { id: 2, presetKey: 'bathroom-wet', label: 'Bathrooms (3 Nos.)', area: 240, coats: 2 },
  ]);

  const addZone = (presetKey = 'water-tank') => {
    const preset = SURFACE_PRESETS.find((p) => p.key === presetKey) || SURFACE_PRESETS[0];
    setZones((prev) => [
      ...prev,
      {
        id: Date.now(),
        presetKey: preset.key,
        label: preset.label,
        area: unitMode === 'sqft' ? 300 : 28,
        coats: preset.recommendedCoats,
      },
    ]);
  };

  const updateZone = (id, patch) => {
    setZones((prev) =>
      prev.map((z) => {
        if (z.id !== id) return z;
        const next = { ...z, ...patch };
        if (patch.presetKey) {
          const preset = SURFACE_PRESETS.find((p) => p.key === patch.presetKey);
          if (preset) {
            next.label = preset.label;
            next.coats = preset.recommendedCoats;
          }
        }
        return next;
      })
    );
  };

  const removeZone = (id) => {
    setZones((prev) => prev.filter((z) => z.id !== id));
  };

  // Calculate per-zone & consolidated product totals
  const { zoneCalcs, consolidated, totalAreaM2, totalAreaSqFt } = useMemo(() => {
    const calcs = zones.map((z) => {
      const preset = SURFACE_PRESETS.find((p) => p.key === z.presetKey) || SURFACE_PRESETS[0];
      const numericArea = Math.max(0, Number(z.area) || 0);
      const areaM2 = unitMode === 'sqft' ? numericArea / 10.7639 : numericArea;
      const areaSqFt = unitMode === 'sqft' ? numericArea : numericArea * 10.7639;
      const rawQty = areaM2 * preset.kgPerM2PerCoat * (Number(z.coats) || 1);
      const withWastage = rawQty * (1 + wastagePct / 100);
      const packs = computeOptimalPacks(withWastage, preset.packs);

      // Find matching catalog product if present
      const matched = allProducts.find(
        (p) =>
          p.name?.toLowerCase().includes(preset.defaultProductName.toLowerCase().split(' ')[0]) ||
          p.id === preset.fallbackId
      );

      return {
        ...z,
        preset,
        areaM2,
        areaSqFt,
        withWastage,
        packs,
        matched,
      };
    });

    const groupedMap = new Map();
    for (const c of calcs) {
      const key = c.preset.defaultProductName;
      if (!groupedMap.has(key)) {
        groupedMap.set(key, {
          name: c.matched?.name || c.preset.defaultProductName,
          id: c.matched?.id || c.preset.fallbackId,
          category: c.matched?.category || c.preset.category,
          image: c.matched?.image || '/assets/images/logo-color.png',
          packSize: c.matched?.packSize || c.preset.packs.map((p) => `${p}${c.preset.unit}`).join(' / '),
          unit: c.preset.unit,
          packSizes: c.preset.packs,
          totalQty: 0,
          totalSqFt: 0,
          zonesUsed: [],
        });
      }
      const entry = groupedMap.get(key);
      entry.totalQty += c.withWastage;
      entry.totalSqFt += c.areaSqFt;
      entry.zonesUsed.push(c.label);
    }

    const consolidatedList = Array.from(groupedMap.values()).map((item) => {
      const packs = computeOptimalPacks(item.totalQty, item.packSizes);
      return {
        ...item,
        packs,
        packSummary: formatPackBreakdown(packs, item.unit),
      };
    });

    return {
      zoneCalcs: calcs,
      consolidated: consolidatedList,
      totalAreaM2: calcs.reduce((sum, c) => sum + c.areaM2, 0),
      totalAreaSqFt: calcs.reduce((sum, c) => sum + c.areaSqFt, 0),
    };
  }, [zones, unitMode, wastagePct, allProducts]);

  const whatsappUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, please confirm dealer stock & pricing for my Multi-Surface Project Estimate (${Math.round(
      totalAreaSqFt
    ).toLocaleString()} sq ft / ${totalAreaM2.toFixed(1)} m², +${wastagePct}% wastage):\n\n${consolidated
      .map(
        (c, i) =>
          `${i + 1}. ${c.name}: ${c.packSummary} (~${Math.ceil(c.totalQty)}${c.unit}) — for ${c.zonesUsed.join(', ')}`
      )
      .join('\n')}`
  )}`;

  return (
    <div className="bg-[#f5f7fa] min-h-screen">
      <PageHeader
        eyebrow="Engineering Quantity Tool"
        title="Multi-Surface Pack-Size Estimator"
        subtitle="Combine roof slabs, bathrooms, water tanks, pools, exterior walls, and industrial floors into one consolidated Megakem shopping list with exact optimal pack sizes."
        backgroundImage="/assets/images/services/01-advanced-waterproofing.jpg"
      />

      <HydroSection className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Controls Strip */}
          <Reveal className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
                Measurement Unit
              </span>
              <div className="inline-flex rounded-full bg-[#f0f5fa] p-1 border border-slate-200">
                {[
                  { id: 'sqft', label: 'Square Feet (sq ft)' },
                  { id: 'sqm', label: 'Square Meters (m²)' },
                ].map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUnitMode(u.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      unitMode === u.id
                        ? 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                        : 'text-slate-600 hover:text-[#0d446c]'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
                Site Wastage
              </span>
              <div className="inline-flex rounded-full bg-[#f0f5fa] p-1 border border-slate-200">
                {[5, 10, 15].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setWastagePct(pct)}
                    className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      wastagePct === pct
                        ? 'bg-[#0d446c] text-[#bdd630]'
                        : 'text-slate-600 hover:text-[#0d446c]'
                    }`}
                  >
                    +{pct}%
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Surface Zones Builder */}
            <div className="lg:col-span-7 space-y-4">
              {zoneCalcs.map((z, idx) => (
                <div
                  key={z.id}
                  className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:border-[#05c3f5]/60 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-[#0d446c] text-[#bdd630] font-mono text-xs font-extrabold flex items-center justify-center">
                        0{idx + 1}
                      </span>
                      <input
                        type="text"
                        value={z.label}
                        onChange={(e) => updateZone(z.id, { label: e.target.value })}
                        aria-label="Zone name"
                        className="text-sm sm:text-base font-extrabold text-[#051627] bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#05c3f5] focus:outline-none"
                      />
                    </div>
                    {zones.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeZone(z.id)}
                        aria-label="Remove zone"
                        className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                    <div className="sm:col-span-6">
                      <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                        Application Area &amp; Megakem System
                      </label>
                      <select
                        value={z.presetKey}
                        onChange={(e) => updateZone(z.id, { presetKey: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-bold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                      >
                        {SURFACE_PRESETS.map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.label} — {p.defaultProductName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                        Area ({unitMode === 'sqft' ? 'sq ft' : 'm²'})
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={z.area}
                        onChange={(e) => updateZone(z.id, { area: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-extrabold text-[#051627] tabular-nums focus:border-[#05c3f5] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                        Coats
                      </label>
                      <select
                        value={z.coats}
                        onChange={(e) => updateZone(z.id, { coats: Number(e.target.value) })}
                        className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-extrabold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                      >
                        <option value={1}>1 Coat</option>
                        <option value={2}>2 Coats (Std)</option>
                        <option value={3}>3 Coats (Heavy)</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">{z.preset.note}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef8d6] border border-[#bdd630]/80 px-3 py-1 font-extrabold text-[#0d446c] tabular-nums">
                      <Package className="w-3.5 h-3.5 text-[#194da0]" />
                      {formatPackBreakdown(z.packs, z.preset.unit)} (~{Math.ceil(z.withWastage)}
                      {z.preset.unit})
                    </span>
                  </div>
                </div>
              ))}

              {/* Quick-Add Preset Buttons */}
              <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white/70 p-5">
                <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#194da0] mb-3">
                  + Add Another Building Zone
                </div>
                <div className="flex flex-wrap gap-2">
                  {SURFACE_PRESETS.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => addZone(p.key)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f0f5fa] hover:bg-[#0d446c] hover:text-white border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#0d446c] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#05c3f5]" />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Consolidated Pack-Size Shopping List & Actions */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[30px] bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white p-6 sm:p-7 shadow-2xl border border-white/15 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Consolidated Material Order
                  </div>
                  <h2 className="text-2xl font-extrabold tracking-tight">
                    Exact Megakem Pack List
                  </h2>
                  <p className="mt-1 text-xs text-white/75 tabular-nums">
                    Total Treated Area:{' '}
                    <strong className="text-white">
                      {Math.round(totalAreaSqFt).toLocaleString()} sq ft
                    </strong>{' '}
                    ({totalAreaM2.toFixed(1)} m²) • Includes +{wastagePct}% wastage
                  </p>
                </div>

                <div className="space-y-3">
                  {consolidated.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#05c3f5]">
                            {item.category}
                          </div>
                          <div className="text-sm font-extrabold text-white mt-0.5">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-white/70 mt-0.5">
                            Zones: {item.zonesUsed.join(', ')}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="inline-block rounded-lg bg-[#bdd630] text-[#041220] px-2.5 py-1 text-xs font-extrabold tabular-nums">
                            {item.packSummary}
                          </div>
                          <div className="text-[10px] text-white/75 mt-1 tabular-nums">
                            Est. {Math.ceil(item.totalQty)} {item.unit}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Check Stock at Nearest Dealer (WhatsApp)
                  </a>
                </div>

                <div className="flex items-start gap-2 text-[11px] text-white/65 border-t border-white/15 pt-4">
                  <Layers className="w-4 h-4 text-[#05c3f5] shrink-0 mt-0.5" />
                  <span>
                    Estimates follow standard Megakem TDS consumption rates on sound substrates.
                    Porous or heavily cracked surfaces may require priming or repair mortar.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HydroSection>
    </div>
  );
}
