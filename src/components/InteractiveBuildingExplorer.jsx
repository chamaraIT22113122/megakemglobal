import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowRight, Calculator, ShieldCheck, CheckCircle2 } from 'lucide-react';

const BUILDING_ZONES = [
  {
    id: 'roof',
    num: '01',
    name: 'Rooftop Slab & Pool Deck',
    x: 47,
    y: 12,
    challenge: 'Extreme tropical UV, thermal expansion, and monsoon ponding.',
    stack: [
      { step: 'Layer 1 • Prep', title: 'Angle Fillets & Crack Sealing', product: 'Megamix Repair Mortar' },
      { step: 'Layer 2 • Membrane', title: 'UV-Resistant Elastomeric Barrier', product: 'Megalastic Super 540 / Bitumode' },
      { step: 'Layer 3 • Verify', title: '48-Hour Ponding Test', product: '10-Year Engineering Warranty' },
    ],
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  {
    id: 'facade',
    num: '02',
    name: 'External Facade & Walls',
    x: 64,
    y: 28,
    challenge: 'Driving coastal monsoon rain, wind pressure, and hairline plaster cracks.',
    stack: [
      { step: 'Layer 1 • Prime', title: 'Alkali-Resistant Penetrating Primer', product: 'Megakem Wall Sealer' },
      { step: 'Layer 2 • Shield', title: 'Crack-Bridging Exterior Membrane', product: 'Megashield Weathercoat' },
      { step: 'Layer 3 • Joints', title: 'Control & Window Perimeter Sealing', product: 'Conflex PU / PS Sealants' },
    ],
    categorySlug: 'exterior-interior-protective-coatings',
  },
  {
    id: 'wet-areas',
    num: '03',
    name: 'Bathrooms, Balconies & Wet Areas',
    x: 43,
    y: 41,
    challenge: 'Constant concealed moisture under tiles causing ceiling dampness below.',
    stack: [
      { step: 'Layer 1 • Reinforce', title: 'Wall-Floor Junction Mesh Tape', product: 'Fiberglass Reinforcing Mesh' },
      { step: 'Layer 2 • Barrier', title: '2K Flexible Cementitious Slurry', product: 'Megaproof Hi-Build' },
      { step: 'Layer 3 • Finish', title: 'Polymer-Modified Tile Bonding', product: 'Megabond Tile Adhesive & Grout' },
    ],
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  {
    id: 'core',
    num: '04',
    name: 'Structural Columns & MEP Shafts',
    x: 56,
    y: 52,
    challenge: 'Concrete carbonation, rebar corrosion, fire compartmentation, and load upgrades.',
    stack: [
      { step: 'Layer 1 • Passivate', title: 'Anti-Corrosive Steel Primer', product: 'Megakem Zinc Rich Primer' },
      { step: 'Layer 2 • Strengthen', title: 'High-Build Repair & CFRP Wrap', product: 'Structural Repair & CFRP System' },
      { step: 'Layer 3 • Firestop', title: 'Vertical Riser Fire Sealing', product: 'Certified Firestop Boards & Sealants' },
    ],
    categorySlug: 'concrete-repair-grouts-and-anchoring',
  },
  {
    id: 'podium',
    num: '05',
    name: 'Commercial Podium & Industrial Floor',
    x: 41,
    y: 66,
    challenge: 'Heavy vehicular abrasion, chemical spills, and dust-free hygiene standards.',
    stack: [
      { step: 'Layer 1 • Grind', title: 'Diamond Grind & Epoxy Primer', product: 'Floorgard Moisture Primer' },
      { step: 'Layer 2 • Coat', title: 'Seamless Self-Leveling Epoxy', product: 'Floorgard SL / Heavy-Duty PU' },
      { step: 'Layer 3 • Protect', title: 'UV & Chemical Topcoat', product: 'Anti-Slip Industrial Finish' },
    ],
    categorySlug: 'industrial-flooring-systems',
  },
  {
    id: 'basement',
    num: '06',
    name: 'Basement Slab, Retaining Wall & Sump',
    x: 52,
    y: 78,
    challenge: 'High subterranean water table & negative hydrostatic water pressure.',
    stack: [
      { step: 'Layer 1 • Waterstop', title: 'Construction Joint Swellable Strip', product: 'Bentonite / PVC Waterstops' },
      { step: 'Layer 2 • Crystalline', title: 'Negative-Pressure Crystalline Seal', product: 'Megaproof Crystalline / Aqua' },
      { step: 'Layer 3 • Diagnostics', title: 'Ultrasonic NDT Integrity Check', product: 'Megakem Diagnostics Team' },
    ],
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  {
    id: 'foundation',
    num: '07',
    name: 'Deep Foundation Piles & Ground Strata',
    x: 46,
    y: 90,
    challenge: 'Aggressive sulphate soils, ground water ingress, and deep pile protection.',
    stack: [
      { step: 'Layer 1 • Inject', title: 'PU / Epoxy Geotechnical Grouting', product: 'Megakem Injection Resins' },
      { step: 'Layer 2 • Admixture', title: 'Integral Waterproof Concrete', product: 'Integral Waterproofing Admixtures' },
      { step: 'Layer 3 • Tanking', title: 'Bituminous Foundation Protection', product: 'Bitumode Torch-On Membranes' },
    ],
    categorySlug: 'concrete-admixtures-and-curing-compounds',
  },
];

export default function InteractiveBuildingExplorer() {
  const [activeId, setActiveId] = useState(BUILDING_ZONES[0].id);
  const active = BUILDING_ZONES.find((z) => z.id === activeId) || BUILDING_ZONES[0];

  return (
    <section className="py-20 lg:py-24 bg-[#041220] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#bdd630]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>Interactive Building Cutaway</span>
            </div>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Click Any Zone to Reveal Its Megakem System
            </h2>
          </div>
          <Link
            to="/estimator"
            className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] hover:bg-[#cbe33c] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#041220] transition-colors self-start md:self-auto"
          >
            <Calculator className="w-4 h-4" />
            Estimate Pack Sizes
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 7 Cols: Interactive Cutaway with Clickable Pulsing Hotspots */}
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl bg-[#071f36]">
            <img
              src="/assets/images/services/08-finale-full-building-cutaway.jpg"
              alt="Interactive Megakem High-Rise Cutaway"
              className="w-full h-[380px] sm:h-[490px] object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041220]/70 via-transparent to-[#041220]/30 pointer-events-none" />

            {BUILDING_ZONES.map((zone) => {
              const isSelected = zone.id === active.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveId(zone.id)}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  aria-label={`Inspect ${zone.name}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                >
                  <span
                    className={`absolute inset-0 rounded-full animate-ping ${
                      isSelected ? 'bg-[#bdd630]/60' : 'bg-[#05c3f5]/40'
                    }`}
                  />
                  <span
                    className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono text-[10px] font-extrabold border-2 shadow-lg transition-all ${
                      isSelected
                        ? 'bg-[#bdd630] text-[#041220] border-white scale-115'
                        : 'bg-[#0d446c]/90 text-white border-[#05c3f5] hover:scale-110'
                    }`}
                  >
                    {zone.num}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
              {BUILDING_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveId(zone.id)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-all cursor-pointer ${
                    zone.id === active.id
                      ? 'bg-[#bdd630] text-[#041220]'
                      : 'bg-[#041220]/75 text-white/80 hover:text-white border border-white/15'
                  }`}
                >
                  {zone.num} {zone.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Active Zone Layer-by-Layer System Stack */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[28px] bg-white/[0.06] backdrop-blur-xl border border-white/15 p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#041220]">
                    ZONE {active.num} / 07
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#05c3f5]" />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    {active.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/75 leading-relaxed">
                    {active.challenge}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5]">
                    <Layers className="w-3.5 h-3.5" />
                    Recommended Multi-Layer System
                  </div>
                  {active.stack.map((layer) => (
                    <div
                      key={layer.step}
                      className="rounded-2xl bg-[#041220]/60 border border-white/12 p-4 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#05c3f5]">
                          {layer.step}
                        </div>
                        <div className="text-sm font-extrabold text-white mt-0.5">
                          {layer.title}
                        </div>
                        <div className="text-xs text-[#bdd630] font-semibold mt-0.5">
                          {layer.product}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/products/${active.categorySlug}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#bdd630] hover:bg-[#cbe33c] text-[#041220] py-3 px-4 text-xs font-extrabold uppercase tracking-[0.14em] transition-colors"
                >
                  Explore Matching Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
