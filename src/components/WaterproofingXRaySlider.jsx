import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Droplets,
  ShieldCheck,
  AlertTriangle,
  Layers,
  ArrowRight,
  MoveHorizontal,
  CheckCircle2,
} from 'lucide-react';
import { Reveal, HydroSection } from './MotionReveal';

const XRAY_SYSTEMS = [
  {
    id: 'roof-slab',
    label: 'Roof Slab & Terrace',
    badge: 'Positive Pressure • UV & Monsoon Shield',
    riskTitle: 'Unprotected Roof Slab',
    riskPoints: [
      'Capillary water seepage through thermal hairline cracks',
      'Concrete spalling & rebar rust expansion inside slab',
      'Interior ceiling dampness, peeling paint & mold growth',
    ],
    protectedTitle: 'Megakem Elastomeric Roof System',
    warranty: '10-Year Engineering Warranty',
    thickness: '1.5 – 2.0 mm Seamless Membrane',
    layers: [
      {
        step: '04',
        role: 'UV & Weather Top Coat',
        product: 'Megaproof Hi-Build / Top Coat Sealer',
        productLink: '/product/drive-megaproof-hibuild',
        color: '#05c3f5',
        heightClass: 'h-9',
        spec: 'Reflective elastomeric shield • Bridges cracks up to 2mm',
      },
      {
        step: '03',
        role: 'Primary Waterproofing Membrane',
        product: 'Megalastic Super 540 / ECOlastic',
        productLink: '/product/drive-ecolastic',
        color: '#194da0',
        heightClass: 'h-12',
        spec: '2-Coat flexible membrane • 1.2 – 1.5 kg/m² coverage',
      },
      {
        step: '02',
        role: 'Penetrating Bonding Primer',
        product: 'Megamix SBR 100 Bonding Slurry',
        productLink: '/product/drive-megamix-sbr100',
        color: '#bdd630',
        heightClass: 'h-7',
        spec: 'Seals substrate pores • High pull-off adhesion',
      },
      {
        step: '01',
        role: 'Structural Concrete Slab',
        product: 'Prepared & Crack-Repaired RCC Slab',
        productLink: '/products/concrete-repair-and-grouting',
        color: '#334155',
        heightClass: 'h-20',
        spec: 'Cleaned, profiled & non-shrink grouted joints',
      },
    ],
  },
  {
    id: 'bathroom-wet',
    label: 'Bathroom & Wet Area',
    badge: 'Under-Tile Concealed Barrier',
    riskTitle: 'Unsealed Wet Area Floor',
    riskPoints: [
      'Water penetrates tile grout joints into screed bed',
      'Trapped moisture leaks into lower-floor ceiling',
      'Efflorescence staining & debonded floor tiles',
    ],
    protectedTitle: 'Megakem Under-Tile Hydro-Barrier',
    warranty: 'Zero-Leak Wet Room System',
    thickness: '2-Coat Flexible Slurry + Polymer Tile Bond',
    layers: [
      {
        step: '04',
        role: 'Water-Repellent Tile Grout',
        product: 'Mega Tile Grout (Polymer Modified)',
        productLink: '/product/drive-mega-tile-grout',
        color: '#05c3f5',
        heightClass: 'h-8',
        spec: 'Anti-fungal, stain-resistant & watertight joints',
      },
      {
        step: '03',
        role: 'High-Strength Tile Adhesive',
        product: 'Megabond Super / Ultra',
        productLink: '/product/tile-megabond-super',
        color: '#194da0',
        heightClass: 'h-10',
        spec: 'Zero-slip bonding over flexible waterproof membrane',
      },
      {
        step: '02',
        role: 'Flexible Acrylic Membrane',
        product: 'ECOlastic / Megalastic Super 540',
        productLink: '/product/drive-ecolastic',
        color: '#bdd630',
        heightClass: 'h-11',
        spec: 'Seamless corner-fillet & pipe-collar sealing',
      },
      {
        step: '01',
        role: 'Sunken Slab & Screed',
        product: 'Megamix SBR 100 Modified Screed',
        productLink: '/product/drive-megamix-sbr100',
        color: '#334155',
        heightClass: 'h-18',
        spec: 'Integral waterproofed slope-to-drain concrete',
      },
    ],
  },
  {
    id: 'basement-wall',
    label: 'Basement & Retaining Wall',
    badge: 'Hydrostatic & Groundwater Defense',
    riskTitle: 'Unprotected Sub-Grade Concrete',
    riskPoints: [
      'High groundwater pressure forces water through cold joints',
      'Active weeping leaks & damp basement humidity',
      'Sulfate & chloride attack from surrounding soil',
    ],
    protectedTitle: 'Megakem Crystalline & PU Tanking System',
    warranty: 'Deep Sub-Grade Hydrostatic Seal',
    thickness: 'Crystalline Barrier + Swellable Waterstop',
    layers: [
      {
        step: '04',
        role: 'Protective Drainage & Primer',
        product: 'MegaPrime S-D41 Bituminous Primer',
        productLink: '/product/drive-megaprime-sd41',
        color: '#05c3f5',
        heightClass: 'h-8',
        spec: 'Quick-dry bituminous adhesion coat for membranes',
      },
      {
        step: '03',
        role: 'Elastomeric / Torch-On Barrier',
        product: 'MegaSeal PU 90 SP / Bituminous Membrane',
        productLink: '/product/drive-megaseal-pu90',
        color: '#194da0',
        heightClass: 'h-12',
        spec: 'Heavy-duty root & hydrostatic pressure barrier',
      },
      {
        step: '02',
        role: 'Active Crack & Joint Injection',
        product: 'MegaGrout GP + PU Injection Resin',
        productLink: '/product/drive-megagrout-gp',
        color: '#bdd630',
        heightClass: 'h-9',
        spec: 'Stops active water ingress & seals construction joints',
      },
      {
        step: '01',
        role: 'Structural Retaining Wall',
        product: 'Integral Waterproofed RCC Wall',
        productLink: '/products/waterproofing-solutions-and-water-stops',
        color: '#334155',
        heightClass: 'h-18',
        spec: 'Reinforced concrete with waterstop protection',
      },
    ],
  },
  {
    id: 'pool-tank',
    label: 'Swimming Pool & Water Tank',
    badge: 'Potable & Submerged Chlorine-Safe',
    riskTitle: 'Unsealed Pool / Tank Shell',
    riskPoints: [
      'Continuous water loss & structural pressure fatigue',
      'Chlorine penetration corroding reinforcement steel',
      'Hollow & popping pool mosaic tiles',
    ],
    protectedTitle: 'Megakem Submerged Tanking System',
    warranty: 'Potable Water Safe • Non-Toxic',
    thickness: '2-Component Flexible Cementitious Shield',
    layers: [
      {
        step: '04',
        role: 'Submerged Mosaic Adhesive & Grout',
        product: 'Megabond Ultra + Mega Tile Grout',
        productLink: '/product/tile-megabond-ultra',
        color: '#05c3f5',
        heightClass: 'h-9',
        spec: 'Permanent underwater bond • Chemical resistant',
      },
      {
        step: '03',
        role: '2-Part Flexible Tanking Coat',
        product: 'Megalastic Super 540 / ECOlastic',
        productLink: '/product/drive-ecolastic',
        color: '#194da0',
        heightClass: 'h-12',
        spec: 'Resists positive & negative water pressure',
      },
      {
        step: '02',
        role: 'Polymer Waterproof Render',
        product: 'Megamix SBR 100 + MegaGrout GP',
        productLink: '/product/drive-megamix-sbr100',
        color: '#bdd630',
        heightClass: 'h-9',
        spec: 'Dense, low-permeability leveling plaster',
      },
      {
        step: '01',
        role: 'Water-Retaining Concrete Shell',
        product: 'Monolithic RCC Pool / Tank Structure',
        productLink: '/products/waterproofing-solutions-and-water-stops',
        color: '#334155',
        heightClass: 'h-18',
        spec: 'Structurally sound cured concrete substrate',
      },
    ],
  },
];

export default function WaterproofingXRaySlider() {
  const [activeSystemIdx, setActiveSystemIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(54);
  const [activeLayerIdx, setActiveLayerIdx] = useState(1);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const system = XRAY_SYSTEMS[activeSystemIdx];
  const activeLayer = system.layers[activeLayerIdx] || system.layers[0];

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <HydroSection className="py-20 lg:py-24 bg-[#f3f7fb] border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>Interactive Waterproofing X-Ray</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
              See How Megakem Seals Every Structural Layer
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Drag the waterproofing membrane slider to compare unprotected concrete against a multi-layer Megakem engineered barrier.
            </p>
          </div>

          {/* Structure Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {XRAY_SYSTEMS.map((sys, idx) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => {
                  setActiveSystemIdx(idx);
                  setActiveLayerIdx(1);
                }}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  activeSystemIdx === idx
                    ? 'bg-[#0d446c] text-[#bdd630] shadow-md'
                    : 'bg-white text-[#0d446c] border border-slate-200 hover:border-[#05c3f5]'
                }`}
              >
                {sys.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Interactive Before / After Cutaway Slider */}
          <Reveal variant="slide-left" className="lg:col-span-7 flex flex-col">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              className="relative flex-1 min-h-[420px] sm:min-h-[460px] rounded-[28px] overflow-hidden border border-slate-200/90 shadow-[0_28px_70px_-24px_rgba(13,68,108,0.28)] select-none touch-none cursor-ew-resize bg-[#0d446c]"
            >
              {/* RIGHT / FULL BASE LAYER: MEGAKEM PROTECTED SYSTEM */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0d446c] via-[#104d7c] to-[#0a3454] p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="ml-auto text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Megakem Protected
                    </span>
                    <div className="mt-2 text-base sm:text-lg font-extrabold text-white">
                      {system.protectedTitle}
                    </div>
                    <div className="text-[11px] font-semibold text-[#05c3f5]">
                      {system.thickness}
                    </div>
                  </div>
                </div>

                {/* Animated Beading Water Deflection Strip */}
                <div className="my-4 relative">
                  <div className="flex items-center justify-end gap-3 mb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#05c3f5]">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Zero Seepage • Hydrophobic Deflection</span>
                  </div>

                  {/* Multi-Layer Cutaway Stack */}
                  <div className="space-y-1.5 rounded-2xl bg-[#07263f]/55 p-3 border border-white/15 backdrop-blur-sm">
                    {system.layers.map((layer, idx) => {
                      const isActive = activeLayerIdx === idx;
                      return (
                        <button
                          key={layer.step}
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveLayerIdx(idx);
                          }}
                          style={{ backgroundColor: layer.color }}
                          className={`w-full ${layer.heightClass} rounded-xl px-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                            isActive
                              ? 'ring-2 ring-white shadow-lg scale-[1.01]'
                              : 'opacity-90 hover:opacity-100'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-[10px] font-black px-1.5 py-0.5 rounded ${
                                layer.color === '#bdd630'
                                  ? 'bg-[#0d446c] text-[#bdd630]'
                                  : 'bg-black/25 text-white'
                              }`}
                            >
                              L{layer.step}
                            </span>
                            <span
                              className={`text-xs font-extrabold truncate ${
                                layer.color === '#bdd630' ? 'text-[#0d446c]' : 'text-white'
                              }`}
                            >
                              {layer.role}
                            </span>
                          </span>
                          <span
                            className={`hidden sm:inline text-[10px] font-bold truncate max-w-[45%] ${
                              layer.color === '#bdd630' ? 'text-[#0d446c]/80' : 'text-white/85'
                            }`}
                          >
                            {layer.product}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 text-[11px] font-bold text-[#bdd630]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{system.warranty}</span>
                </div>
              </div>

              {/* LEFT CLIPPED OVERLAY: UNPROTECTED CONCRETE */}
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="absolute inset-0 bg-gradient-to-b from-[#2b3440] via-[#374151] to-[#1f2937] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-rose-200">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Unprotected Concrete
                  </span>
                  <div className="mt-2 text-base sm:text-lg font-extrabold text-white">
                    {system.riskTitle}
                  </div>
                  <div className="text-[11px] font-semibold text-rose-300">
                    Active Moisture Ingress &amp; Structural Decay
                  </div>
                </div>

                {/* Visual Cracked & Seeping Concrete Slab */}
                <div className="my-4 rounded-2xl bg-black/30 border border-rose-400/25 p-4 space-y-3">
                  <div className="relative h-40 rounded-xl bg-gradient-to-b from-slate-500/70 via-slate-600/80 to-slate-700/90 overflow-hidden border border-slate-500/50 p-4 flex flex-col justify-between">
                    {/* Simulated seepage streaks */}
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-sky-400/30 to-transparent" />
                    <svg
                      viewBox="0 0 300 120"
                      className="absolute inset-0 w-full h-full opacity-55"
                      aria-hidden="true"
                    >
                      <path
                        d="M55 0 L62 34 L48 68 L64 115 M150 0 L144 42 L162 78 L152 120 M235 0 L242 36 L228 82 L240 120"
                        stroke="#fda4af"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                        fill="none"
                      />
                    </svg>
                    <div className="relative z-10 flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-200">
                      <Droplets className="w-3.5 h-3.5 text-sky-300" />
                      <span>Water Penetrating Bare Pores</span>
                    </div>
                    <div className="relative z-10 text-[11px] font-bold text-rose-200">
                      Hairline Cracks • Damp Patches • Rebar Corrosion
                    </div>
                  </div>

                  <ul className="space-y-1.5">
                    {system.riskPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-[11px] font-bold text-rose-300">
                  Drag handle left to reveal Megakem protection →
                </div>
              </div>

              {/* DRAGGABLE MEMBRANE DIVIDER LINE & HANDLE */}
              <div
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute inset-y-0 w-[3px] -ml-[1.5px] bg-gradient-to-b from-[#05c3f5] via-[#bdd630] to-[#05c3f5] shadow-[0_0_18px_rgba(5,195,245,0.85)] z-20"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0d446c] border-2 border-[#bdd630] text-white shadow-xl flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5 text-[#bdd630]" />
                </div>
              </div>

              {/* Accessible Range Input for Keyboard Users */}
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(sliderPos)}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare unprotected concrete vs Megakem waterproofing system"
                className="sr-only"
              />
            </div>
          </Reveal>

          {/* Right 5 Cols: Interactive Coat-by-Coat Spec Inspector */}
          <Reveal variant="slide-right" delay={0.08} className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0d446c]/8 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#194da0]">
                <Layers className="w-3.5 h-3.5" />
                <span>{system.badge}</span>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-[#0d446c] tracking-tight">
                Layer-by-Layer System Breakdown
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Click any coat below or inside the cutaway to inspect the exact Megakem chemical specification.
              </p>

              <div className="mt-5 space-y-2.5">
                {system.layers.map((layer, idx) => {
                  const isActive = activeLayerIdx === idx;
                  return (
                    <motion.button
                      key={layer.step}
                      type="button"
                      whileHover={{ x: 3 }}
                      onClick={() => setActiveLayerIdx(idx)}
                      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#f3f7fb] border-[#05c3f5] shadow-sm'
                          : 'bg-white border-slate-200/80 hover:border-[#0d446c]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            style={{ backgroundColor: layer.color }}
                            className="w-3 h-3 rounded-full shrink-0 ring-2 ring-slate-200"
                          />
                          <span className="text-xs font-extrabold text-[#0d446c]">
                            Layer {layer.step}: {layer.role}
                          </span>
                        </div>
                        {isActive && (
                          <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#194da0]">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-[#194da0] pl-5.5">
                        {layer.product}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 pl-5.5">
                        {layer.spec}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={activeLayer.productLink}
                className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#194da0] transition-colors shadow-md"
              >
                Inspect Layer Product
                <ArrowRight className="w-3.5 h-3.5 text-[#bdd630]" />
              </Link>
              <Link
                to="/contact-us"
                className="text-xs font-extrabold text-[#194da0] hover:text-[#0d446c] transition-colors"
              >
                Book Site Inspection →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </HydroSection>
  );
}
