import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplets,
  Building2,
  Waves,
  Hammer,
  Layers,
  Mountain,
  ShieldCheck,
  ArrowUpRight,
  MessageCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

const ZONES = [
  {
    id: 'roof',
    label: 'Rooftop Slab & Terrace',
    icon: Building2,
    division: 'Advanced Waterproofing',
    warranty: '10-Year Engineering Warranty',
    steps: [
      { layer: '01 Primer', product: 'MEGAKEM MegaPrime S-D41', id: 'drive-megaprime-sd41', note: 'Fast-drying bituminous primer for concrete slab adhesion' },
      { layer: '02 Primary Membrane', product: 'Bitumat Fiberlon (Bitumode Delta-P)', id: 'waterproofing-solutions-and-water-stops-8', note: '4mm torch-applied APP/SBS modified bituminous membrane' },
      { layer: '03 UV & Weather Shield', product: 'MEGAKEM Megaproof Hi-Build', id: 'drive-megaproof-hibuild', note: 'Acrylic elastomeric UV-protective rooftop coating' },
    ],
  },
  {
    id: 'wet-area',
    label: 'Bathrooms, Pools & Water Tanks',
    icon: Waves,
    division: 'Advanced Waterproofing',
    warranty: '10-Year Engineering Warranty',
    steps: [
      { layer: '01 Joint & Fillet Seal', product: 'Contite Waterstop / Mesh', id: 'waterproofing-solutions-and-water-stops-6', note: 'Reinforce corners, pipe penetrations, and construction joints' },
      { layer: '02 Flexible Membrane', product: 'Megalastic Super 540', id: 'waterproofing-solutions-and-water-stops-1', note: '2-part flexible polymer-modified cementitious waterproofing' },
      { layer: '03 Tile Installation', product: 'MEGABOND ULTRA', id: 'tile-megabond-ultra', note: 'Ultra-high-strength deformable adhesive for submerged & wet zones' },
    ],
  },
  {
    id: 'facade',
    label: 'External Walls & Blind Façades',
    icon: Droplets,
    division: 'External Wall Coating Systems',
    warranty: 'Elastomeric Crack-Bridging',
    steps: [
      { layer: '01 Exterior Leveling', product: 'MEGACOAT Exterior Skim Coat', id: 'tile-megacoat-skim', note: 'Weather-resistant polymer-modified exterior smoothing coat' },
      { layer: '02 Bonding Primer', product: 'MEGAKEM Megamix SBR 100', id: 'drive-megamix-sbr100', note: 'Polymer bonding slurry for porous masonry substrates' },
      { layer: '03 3-Coat / 5-Coat Shield', product: 'MEGAKEM Megaproof Hi-Build', id: 'drive-megaproof-hibuild', note: 'Flexible UV-resistant elastomeric façade waterproofing' },
    ],
  },
  {
    id: 'concrete-repair',
    label: 'Cracked Beams & Spalling Columns',
    icon: Hammer,
    division: 'Concrete Repair & Anti-Corrosion',
    warranty: 'Structural Rehabilitation Grade',
    steps: [
      { layer: '01 Rebar Cleaning', product: 'MEGAKEM Rust Remover', id: 'drive-megakem-rust-remover', note: 'Remove corrosion scale from exposed steel reinforcement' },
      { layer: '02 Anti-Corrosion Primer', product: 'Congard Zinc', id: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products-4', note: 'Zinc-rich epoxy primer passivating structural rebar' },
      { layer: '03 High-Strength Repair', product: 'Conpatch 600', id: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products-2', note: 'High-strength shrinkage-compensated structural repair mortar' },
    ],
  },
  {
    id: 'flooring',
    label: 'Industrial & Commercial Floors',
    icon: Layers,
    division: 'Industrial Flooring Systems',
    warranty: 'Heavy-Duty Seamless Grade',
    steps: [
      { layer: '01 Slab Primer', product: 'FLOORGARD PRIMER', id: 'industrial-architectural-flooring-3', note: 'Penetrating moisture-tolerant epoxy floor primer' },
      { layer: '02 Self-Leveling Matrix', product: 'FLOORGARD HP', id: 'industrial-architectural-flooring-2', note: 'Mirror-gloss abrasion & chemical resistant epoxy flooring' },
      { layer: '03 Expansion Joints', product: 'MEGAKEM MegaSeal PU 90 SP', id: 'drive-megaseal-pu90', note: 'High-movement polyurethane industrial floor joint sealant' },
    ],
  },
  {
    id: 'basement',
    label: 'Basement Leaks & Foundations',
    icon: Mountain,
    division: 'Geotechnical & Diagnostics',
    warranty: 'Subterranean Hydrostatic Shield',
    steps: [
      { layer: '01 Foundation Seal', product: 'MEGATITE BENTONITE WATERSTOP', id: 'waterproofing-solutions-and-water-stops-14', note: 'Hydrophilic swelling waterstop for deep foundation joints' },
      { layer: '02 Negative-Side Barrier', product: 'Contite WS2', id: 'waterproofing-solutions-and-water-stops-2', note: 'Flexible cementitious basement & water-sump waterproofing' },
      { layer: '03 Ground Stabilization', product: 'Contite Soil stab', id: 'underground-construction-and-soil-consolidation-1', note: 'Polyurethane & geosynthetic soil consolidation injection' },
    ],
  },
];

const CONDITIONS = [
  { id: 'new', label: 'New Construction' },
  { id: 'leak', label: 'Active Leakage / Seepage' },
  { id: 'repair', label: 'Cracking / Rehabilitation' },
];

export default function SystemFinderWizard() {
  const [selectedZoneId, setSelectedZoneId] = useState(ZONES[0].id);
  const [condition, setCondition] = useState(CONDITIONS[0].id);

  const activeZone = ZONES.find((z) => z.id === selectedZoneId) || ZONES[0];
  const conditionLabel = CONDITIONS.find((c) => c.id === condition)?.label || 'New Construction';

  const whatsappUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, I used the System Finder for "${activeZone.label}" (${conditionLabel}). Recommended system: ${activeZone.steps
      .map((s) => s.product)
      .join(' + ')}. Please advise on pricing and site inspection.`
  )}`;

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] p-6 sm:p-10 lg:p-12 text-white shadow-[0_30px_80px_-24px_rgba(13,68,108,0.45)] overflow-hidden relative">
          <div className="absolute inset-0 bg-architectural-grid opacity-25 pointer-events-none" />

          <div className="relative z-10 space-y-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#bdd630]">
                  <span className="w-7 h-[2px] bg-[#bdd630]" />
                  <span>Interactive Engineering Advisor</span>
                </div>
                <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  Waterproofing &amp; Repair System Finder
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-white/80">
                  Select your structural area and site condition to get Megakem’s exact 3-layer engineered chemical specification.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedZoneId(ZONES[0].id);
                  setCondition(CONDITIONS[0].id);
                }}
                className="inline-flex items-center gap-1.5 self-start lg:self-auto rounded-full bg-white/10 border border-white/15 px-3.5 py-2 text-[11px] font-bold text-white/80 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#bdd630]" /> Reset
              </button>
            </div>

            {/* Step 1: Zone Selector */}
            <div className="space-y-2.5">
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5]">
                Step 01 — Select Building Zone
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {ZONES.map((z) => {
                  const Icon = z.icon;
                  const active = z.id === selectedZoneId;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setSelectedZoneId(z.id)}
                      className={`rounded-2xl p-3.5 text-left transition-all cursor-pointer border flex flex-col gap-2 ${
                        active
                          ? 'bg-[#bdd630] text-[#0d446c] border-[#bdd630] shadow-lg'
                          : 'bg-white/8 text-white border-white/15 hover:bg-white/15'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#0d446c]' : 'text-[#bdd630]'}`} />
                      <span className="text-xs font-extrabold leading-snug">{z.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Condition Selector */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5] mr-1">
                Step 02 — Condition:
              </span>
              {CONDITIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCondition(c.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                    condition === c.id
                      ? 'bg-white text-[#0d446c] border-white shadow-sm'
                      : 'bg-white/8 text-white/80 border-white/15 hover:bg-white/15'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Step 3: Recommended 3-Layer Megakem System */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeZone.id}-${condition}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="rounded-3xl bg-white text-[#0d446c] p-6 sm:p-8 shadow-2xl space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
                      Recommended Megakem System • {conditionLabel}
                    </div>
                    <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0d446c]">
                      {activeZone.label} — {activeZone.division}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-3.5 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {activeZone.warranty}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeZone.steps.map((s) => (
                    <Link
                      key={s.layer}
                      to={`/product/${s.id}`}
                      className="group rounded-2xl bg-[#f3f7fb] border border-slate-200/80 hover:border-[#194da0] p-5 flex flex-col justify-between gap-3 transition-all hover:shadow-md"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#194da0]">
                          {s.layer}
                        </span>
                        <div className="mt-1.5 text-base font-extrabold text-[#0d446c] group-hover:text-[#194da0] flex items-center justify-between gap-2">
                          <span>{s.product}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#194da0] shrink-0" />
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{s.note}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0d446c]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#bdd630] fill-[#0d446c]" />
                        View Product &amp; TDS
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-extrabold text-white hover:bg-[#1fb858] transition-colors shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send System Spec to WhatsApp
                    </a>
                    <Link
                      to="/contact-us"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white hover:bg-[#194da0] transition-colors"
                    >
                      Book Free Site Audit
                    </Link>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    ISO 9001:2015 • Technical Hotline: +94 74 310 2653
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
