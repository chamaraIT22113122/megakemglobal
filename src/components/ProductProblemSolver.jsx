import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  RotateCcw,
  Layers,
  ShieldCheck,
  Calculator,
} from 'lucide-react';
import { getAllProducts } from '../data/productCatalog';
import { getProductCutout } from '../data/cutoutMap';

const SURFACES = [
  {
    id: 'roof',
    label: 'Roof Slab / Terrace',
    icon: '🏠',
    conditions: [
      {
        id: 'roof-uv',
        label: 'Exposed to Sun & Monsoon Rain',
        productName: 'Megaproof Hi-Build',
        primer: 'Dilute 1st coat 1:3 with water as primer',
        rate: 0.55,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Pail',
        why: 'UV-resistant flexible acrylic elastomeric membrane (2 coats, 1.0–1.2 kg/m² total).',
      },
      {
        id: 'roof-extreme',
        label: 'Extreme Weather / Solar Panel Mounting',
        productName: 'Megaproof - Ultra',
        primer: 'Dilute 1st coat 1:3 with water as primer',
        rate: 0.55,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Pail',
        why: 'Ultra-high-build elastomeric coating engineered for solar panel roofs & blind walls.',
      },
      {
        id: 'roof-torch',
        label: 'Heavy-Duty Flat Roof / Landscaped Deck',
        productName: 'Bitumat Fiberlon',
        primer: 'Prime slab with MEGA PRIME S-D41 (4 L)',
        rate: 1.1,
        coats: 1,
        unit: 'm²',
        packWeight: 10,
        packLabel: '10 m² Roll',
        why: '4 mm APP/SBS torch-applied bituminous membrane (10-year engineering warranty eligible).',
      },
    ],
  },
  {
    id: 'bathroom',
    label: 'Bathroom / Wet Area',
    icon: '🚿',
    conditions: [
      {
        id: 'bath-tile',
        label: 'Under Tiles (Bathrooms, Balconies, Gutters)',
        productName: 'MEGAKEM Ecolastic Set',
        primer: 'Pre-dampen concrete to SSD condition',
        rate: 0.92,
        coats: 2,
        unit: 'kg',
        packWeight: 32,
        packLabel: '32 kg Set',
        why: '2K flexible acrylic/cementitious waterproofing slurry (0.85–1.00 kg/m² per coat, 2 coats).',
      },
      {
        id: 'bath-heavy',
        label: 'Luxury Wet Room / Permanent Standing Water',
        productName: 'Megalastic Super 540',
        primer: 'Repair honeycombs with MEGAGROUT GP first',
        rate: 1.0,
        coats: 2,
        unit: 'kg',
        packWeight: 36,
        packLabel: '36 kg Set',
        why: 'Flagship 2K elastomeric cementitious barrier (1.0 kg/m² per coat, 2 coats).',
      },
    ],
  },
  {
    id: 'tank',
    label: 'Water Tank / Pool',
    icon: '💧',
    conditions: [
      {
        id: 'tank-potable',
        label: 'Potable Drinking Water Tank / Sump',
        productName: 'Megalastic Super 540',
        primer: 'SSD damp concrete, clean & laitance-free',
        rate: 1.0,
        coats: 2,
        unit: 'kg',
        packWeight: 36,
        packLabel: '36 kg Set',
        why: 'Non-toxic, potable-water-safe 2K elastomeric cementitious waterproofing (2 coats).',
      },
      {
        id: 'tank-pool',
        label: 'Swimming Pool Shell (Positive Pressure)',
        productName: 'Megalastic Super 540',
        primer: 'Fix pool tiles afterward with Megabond Ultra',
        rate: 1.0,
        coats: 2,
        unit: 'kg',
        packWeight: 36,
        packLabel: '36 kg Set',
        why: 'Chlorine-resistant, submerged hydrostatic-pressure waterproofing system.',
      },
    ],
  },
  {
    id: 'wall',
    label: 'Exterior Wall / Dampness',
    icon: '🧱',
    conditions: [
      {
        id: 'wall-blind',
        label: 'Blind Wall / Monsoon Driving Rain Seepage',
        productName: 'Megaproof - Ultra',
        primer: 'Seal hairline cracks with MegaFlex 100 first',
        rate: 0.55,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Pail',
        why: 'Crack-bridging ultra-high-build elastomeric exterior wall coating (2 coats).',
      },
      {
        id: 'wall-dpc',
        label: 'Rising Damp / Foundation Damp-Proof Course',
        productName: 'MEGAKEM DPC 60',
        primer: 'Clean, dry concrete or pointed masonry',
        rate: 0.4,
        coats: 2,
        unit: 'L',
        packWeight: 20,
        packLabel: '20 L Pail',
        why: 'Oxidized bitumen damp-proof membrane (2.5 m²/L per coat, minimum 2 coats).',
      },
      {
        id: 'wall-skim',
        label: 'Smooth Exterior/Interior Wall Finishing',
        productName: 'Megacoat Skim Coat',
        primer: 'Clean, dust-free plastered wall',
        rate: 1.5,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Bag',
        why: 'SLS 1579:2018 polymer-modified skim coat (1.5 kg/m² @ 1 mm per coat).',
      },
    ],
  },
  {
    id: 'crack',
    label: 'Cracks & Expansion Joints',
    icon: '⚡',
    conditions: [
      {
        id: 'crack-hairline',
        label: 'Plaster / Concrete Hairline & Surface Cracks',
        productName: 'MegaFlex 100',
        primer: 'V-cut crack and clean free of loose dust',
        rate: 0.25,
        coats: 1,
        unit: 'kg',
        packWeight: 0.45,
        packLabel: '450 g Pack',
        why: 'Flexible acrylic crack filler (~70 running m/kg or ~31.5 m per 450 g pack for 2×3 mm cracks).',
      },
      {
        id: 'crack-expansion',
        label: 'Structural Expansion / Movement Joints',
        productName: 'MEGAKEM Pu Sealant - Pu90 Sp',
        primer: 'Insert closed-cell backer rod for joint depth',
        rate: 0.1,
        coats: 1,
        unit: 'L',
        packWeight: 0.6,
        packLabel: '600 ml Sausage',
        why: 'High-modulus 1K polyurethane joint sealant (~6 linear m per 600 ml sausage for 10×10 mm joint).',
      },
    ],
  },
  {
    id: 'floor',
    label: 'Flooring & Titanium',
    icon: '🏢',
    conditions: [
      {
        id: 'floor-titanium',
        label: 'Architectural Cut-Cement Titanium Finish',
        productName: 'MEGATITANIUM',
        primer: 'Seal cured surface with MEGAKEM Top Coat Sealer (2 coats)',
        rate: 1.0,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Bag',
        why: 'Available in 5 architectural shades (White, Light Grey, Grey, Black, Yellow).',
      },
      {
        id: 'floor-epoxy',
        label: 'Heavy-Duty Warehouse / Factory Epoxy Floor',
        productName: 'FLOORGARD SLT',
        primer: 'Prime concrete slab with FLOORGARD PRIMER (5 m²/L)',
        rate: 1.5,
        coats: 2,
        unit: 'kg',
        packWeight: 20,
        packLabel: '20 kg Set',
        why: 'Seamless, chemical-resistant self-leveling industrial epoxy floor system.',
      },
    ],
  },
  {
    id: 'tiling',
    label: 'Tiling & Grouting',
    icon: '🔲',
    conditions: [
      {
        id: 'tile-ceramic',
        label: 'Standard Ceramic Wall & Floor Tiles',
        productName: 'Megabond Standard Tile Adhesive',
        primer: 'Clean, level, dampened concrete/plaster',
        rate: 6.0,
        coats: 1,
        unit: 'kg',
        packWeight: 25,
        packLabel: '25 kg Bag',
        why: 'EN 12004 C1 polymer-modified tile adhesive (6–8 kg/m² per TDS).',
      },
      {
        id: 'tile-pool',
        label: 'Swimming Pool, Marble, Granite & Large Porcelain',
        productName: 'Megabond Ultra Tile Adhesive',
        primer: 'Pair with Megakem Tile Grout (70–100 sq.ft/kg)',
        rate: 8.0,
        coats: 1,
        unit: 'kg',
        packWeight: 25,
        packLabel: '25 kg Bag',
        why: 'EN 12004 C2TES1 ultra-high-strength deformable adhesive (8–10 kg/m²).',
      },
    ],
  },
  {
    id: 'steel',
    label: 'Steel & Rebar Rust',
    icon: '🛡️',
    conditions: [
      {
        id: 'steel-rust',
        label: 'Corroded Rebar / Rusted Structural Steel',
        productName: 'MEGAKEM Rust Killer',
        primer: 'Follow with zinc primer (Congard Zinc) after drying',
        rate: 0.15,
        coats: 1,
        unit: 'L',
        packWeight: 10,
        packLabel: '10 L Can',
        why: 'Fast-acting chemical rust converter & rebar cleaner (~6–8 m²/L).',
      },
    ],
  },
];

export default function ProductProblemSolver() {
  const [surfaceId, setSurfaceId] = useState(SURFACES[0].id);
  const [conditionId, setConditionId] = useState(SURFACES[0].conditions[0].id);
  const [areaM2, setAreaM2] = useState(50);

  const allProducts = useMemo(() => getAllProducts(), []);
  const surface = SURFACES.find((s) => s.id === surfaceId) || SURFACES[0];
  const condition =
    surface.conditions.find((c) => c.id === conditionId) || surface.conditions[0];

  const matchedProduct = useMemo(() => {
    const target = condition.productName.toLowerCase();
    return (
      allProducts.find((p) => p.name.toLowerCase() === target) ||
      allProducts.find((p) => p.name.toLowerCase().includes(target.split(' ')[0])) ||
      null
    );
  }, [allProducts, condition.productName]);

  const totalNeeded = Math.max(0.1, Number(areaM2 || 0) * condition.rate * condition.coats);
  const packsNeeded = Math.max(1, Math.ceil((totalNeeded - 1e-6) / condition.packWeight));
  const roundedTotal =
    totalNeeded < 1 ? totalNeeded.toFixed(2) : totalNeeded < 10 ? totalNeeded.toFixed(1) : Math.ceil(totalNeeded);

  const whatsappHref = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, the Product Finder recommended ${condition.productName} for "${surface.label} — ${condition.label}" (${areaM2} m², ${condition.coats} coats, est. ~${roundedTotal} ${condition.unit} / ${packsNeeded} × ${condition.packLabel}). Please advise pricing.`
  )}`;

  return (
    <section className="rounded-[28px] bg-gradient-to-br from-[#061c33] via-[#0b3154] to-[#0d446c] text-white p-6 sm:p-8 border border-[#05c3f5]/25 shadow-[0_24px_60px_-24px_rgba(4,18,32,0.55)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            <Sparkles className="w-3.5 h-3.5 text-[#05c3f5]" />
            3-Step Interactive Product Finder
          </div>
          <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Find the Exact Megakem System for Your Site
          </h2>
          <p className="text-xs sm:text-sm text-white/70 mt-1">
            Select your surface and site condition to get the TDS-verified product, primer, and pack estimate instantly.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSurfaceId(SURFACES[0].id);
            setConditionId(SURFACES[0].conditions[0].id);
            setAreaM2(50);
          }}
          className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-white/85 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3 text-[#bdd630]" /> Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Steps 1 & 2 */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5] mb-2.5">
              Step 01 • Choose Surface / Application Area
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SURFACES.map((s) => {
                const active = s.id === surface.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSurfaceId(s.id);
                      setConditionId(s.conditions[0].id);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#bdd630] text-[#041220] border-[#bdd630] shadow-md'
                        : 'bg-white/[0.06] text-white/85 border-white/12 hover:bg-white/12'
                    }`}
                  >
                    <span className="mr-1.5">{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5] mb-2.5">
              Step 02 • Choose Site Condition
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {surface.conditions.map((c) => {
                const active = c.id === condition.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setConditionId(c.id)}
                    className={`rounded-xl px-3.5 py-3 text-left text-xs font-bold transition-all cursor-pointer border flex items-center gap-2 ${
                      active
                        ? 'bg-[#05c3f5]/20 text-white border-[#05c3f5] shadow-[0_0_20px_rgba(5,195,245,0.2)]'
                        : 'bg-white/[0.05] text-white/80 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[#bdd630]' : 'text-white/30'}`}
                    />
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
            <Calculator className="w-4 h-4 text-[#bdd630] shrink-0" />
            <span className="text-xs font-bold text-white/85">Estimated Area (m²):</span>
            <input
              type="number"
              min="1"
              max="50000"
              value={areaM2}
              onChange={(e) => setAreaM2(Math.max(1, Number(e.target.value) || 1))}
              className="w-24 rounded-lg bg-[#041220] border border-white/20 px-2.5 py-1 text-xs font-extrabold text-[#bdd630] focus:border-[#05c3f5] focus:outline-none tabular-nums"
            />
            <span className="text-[11px] text-white/60">
              ({Math.round(Number(areaM2 || 0) / 0.092903).toLocaleString()} sq.ft)
            </span>
          </div>
        </div>

        {/* Step 3: Live Recommendation Card */}
        <div className="lg:col-span-5 rounded-2xl bg-white text-[#0d446c] p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#bdd630]/30 px-2.5 py-1 font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#0d446c]">
              <ShieldCheck className="w-3 h-3 text-[#194da0]" />
              Step 03 • Recommended System
            </span>
            <span className="font-mono text-[10px] font-bold text-slate-500">
              {condition.coats} {condition.coats === 1 ? 'Coat' : 'Coats'} (TDS)
            </span>
          </div>

          <div className="flex items-center gap-4">
            {matchedProduct && (
              <img
                src={getProductCutout(matchedProduct.image)}
                alt={matchedProduct.name}
                className="w-20 h-20 object-contain rounded-xl bg-[#f3f7fb] p-2 border border-slate-200/80 shrink-0"
              />
            )}
            <div className="min-w-0">
              <h3 className="text-lg font-extrabold text-[#0d446c] leading-snug">
                {matchedProduct?.name || condition.productName}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{condition.why}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Layers className="w-3.5 h-3.5 text-[#194da0] shrink-0" />
              <span>
                <strong className="text-[#0d446c]">Prep / Primer:</strong> {condition.primer}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/80">
              <span className="text-slate-500 font-semibold">Est. for {areaM2} m²:</span>
              <span className="font-extrabold text-[#194da0] tabular-nums">
                ~{roundedTotal} {condition.unit} → {packsNeeded} × {condition.packLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {matchedProduct && (
              <Link
                to={`/product/${matchedProduct.id}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition-colors"
              >
                View Product <ArrowRight className="w-3.5 h-3.5 text-[#bdd630]" />
              </Link>
            )}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1fb858] px-4 py-2.5 text-[11px] font-extrabold text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
