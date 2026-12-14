import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplets,
  Flame,
  Hammer,
  Shield,
  Layers,
  Radar,
  Mountain,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import waterproofingHero from '../assets/waterproofing-hero.jpg';

export const MEGAKEM_SERVICES_LAB = [
  {
    id: 'waterproofing',
    number: '01',
    shortName: 'Advanced Waterproofing',
    title: 'ADVANCED WATERPROOFING',
    tagline: '10-Year Warranty • Roof Slabs, Wet Areas & External Walls',
    metric: '10-Year Warranty',
    icon: Droplets,
    description:
      'Engineering-driven waterproofing systems that diagnose failure causes and deliver long-term structural protection across roof slabs, internal wet areas, blind walls, basements, and swimming pools.',
    systems: ['Bitumode Delta-P', 'Megalastic Super-540', 'Megaproof Hi-Build', 'Contite WS2'],
    image: waterproofingHero,
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  {
    id: 'fire-protection',
    number: '02',
    shortName: 'Passive Fire Protection',
    title: 'PASSIVE FIRE PROTECTION SYSTEMS',
    tagline: 'Certified Intumescent Compartmentation & MEP Firestopping',
    metric: 'Fire-Rated Barriers',
    icon: Flame,
    description:
      'Certified passive fire protection systems designed to safeguard structural elements during fire exposure across electrical cable trays, vertical risers, and MEP service shafts.',
    systems: ['Firestop Intumescent Boards', 'Fire-Rated Sealants', 'Penetration Collars', 'Conflex PS'],
    image: '/assets/images/services/05-passive-fire-protection.jpg',
    categorySlug: 'joint-sealants-joint-fillers',
  },
  {
    id: 'concrete-repair',
    number: '03',
    shortName: 'Concrete Repair & Anti-Corrosion',
    title: 'CONCRETE REPAIR & ANTI-CORROSION SOLUTIONS',
    tagline: 'Structural Rehabilitation & Steel Rebar Protection',
    metric: 'Structural Restoration',
    icon: Hammer,
    description:
      'Concrete repair and corrosion protection systems that restore structural integrity and protect reinforcement against spalling, cracks, and aggressive environmental exposure.',
    systems: ['Conpatch 600', 'Congard Zinc', 'Conpatch NCI', 'Corrosion Inhibitors'],
    image: '/assets/images/services/02-concrete-repair-anticorrosion.jpg',
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
  },
  {
    id: 'retrofitting',
    number: '04',
    shortName: 'Structural Retrofitting',
    title: 'STRUCTURAL RETROFITTING',
    tagline: 'CFRP Carbon-Fiber Strengthening & Seismic Upgrading',
    metric: 'High-Tensile CFRP',
    icon: Shield,
    description:
      'Structural strengthening solutions that enhance load capacity and improve seismic performance using woven carbon fiber (CFRP) column wrapping and structural epoxy bonding.',
    systems: ['Condur CF HP Fabric', 'Condur EA1', 'Congrout GP', 'Epoxy Laminate Bonding'],
    image: '/assets/images/services/06-structural-retrofitting.jpg',
    categorySlug: 'structural-strengthening-products-and-systems',
  },
  {
    id: 'flooring',
    number: '05',
    shortName: 'Industrial Flooring',
    title: 'INDUSTRIAL FLOORING SYSTEMS',
    tagline: 'Abrasion-Resistant & Chemical-Grade Flooring Engineering',
    metric: 'Heavy-Duty Seamless',
    icon: Layers,
    description:
      'High-performance flooring systems designed for abrasion resistance, chemical exposure & heavy-duty use across commercial podiums, factories, and industrial logistics decks.',
    systems: ['Floorgard HP', 'Floorgard SLT', 'Heavy-Duty PU Flooring', 'Contop Plus'],
    image: '/assets/images/services/07-industrial-flooring.jpg',
    categorySlug: 'industrial-architectural-flooring',
  },
  {
    id: 'diagnostics',
    number: '06',
    shortName: 'Structural Diagnostics',
    title: 'ADVANCED STRUCTURAL DIAGNOSTICS',
    tagline: 'Patented Structural Scanning & Non-Destructive Testing',
    metric: 'Patented NDT Scan',
    icon: Radar,
    description:
      'Non-destructive testing using patented structural scanning technologies to detect reinforcement corrosion & structural deterioration in high-rise towers, piers, and civil infrastructure.',
    systems: ['Patented Structural Scanning', 'Ultrasonic Pulse Velocity', 'Rebar Corrosion Scan', 'Moisture Diagnostics'],
    image: '/assets/images/services/03-structural-diagnostics.jpg',
    categorySlug: 'structural-strengthening-products-and-systems',
  },
  {
    id: 'geotechnical',
    number: '07',
    shortName: 'Geotechnical Solutions',
    title: 'GEOTECHNICAL SOLUTIONS',
    tagline: 'Advanced Ground Engineering for Sri Lanka & the Maldives',
    metric: 'Ground Stabilization',
    icon: Mountain,
    description:
      'Ground engineering solutions using high-performance geosynthetic technologies for soil stabilization, reinforcement and erosion control, alongside SPT investigations and retaining wall systems.',
    systems: ['StrataGrid™ Geogrids', 'Geotextiles & Geocells', 'Geocomposite Drainage', 'Gabion Systems'],
    image: '/assets/images/services/04-geotechnical-solutions.jpg',
    categorySlug: 'underground-construction-and-soil-consolidation',
  },
];

export default function ServiceMotionLab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = MEGAKEM_SERVICES_LAB[activeIndex];

  return (
    <section className="bg-[#f5f7fa] border-b border-slate-200/80 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Architectural Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-slate-200/90">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>7 Core Engineering Divisions</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#051627] tracking-tight leading-[1.08]">
              Specialized Engineering &amp; Application Services
            </h2>
          </div>

          <Link
            to="/our-services"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-[#0d446c] px-6 py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white hover:bg-[#194da0] transition-colors shadow-md"
          >
            All 7 Services &amp; Guarantees
            <ArrowUpRight className="w-4 h-4 text-[#bdd630]" />
          </Link>
        </div>

        {/* 12-Column Swiss Architectural Split: Indexed Rail (4) + Editorial Showcase (8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 4 cols: Vertical Indexed Division Rail (Smooth scroll strip on mobile/tablet) */}
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-2 lg:pb-0 snap-x">
            {MEGAKEM_SERVICES_LAB.map((svc, idx) => {
              const isSelected = idx === activeIndex;
              const Icon = svc.icon;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 shrink-0 lg:shrink cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0d446c] text-white border-[#0d446c] shadow-[0_16px_38px_-14px_rgba(13,68,108,0.45)]'
                      : 'bg-white text-[#0d446c] border-slate-200/80 hover:border-[#194da0]/40 hover:bg-white'
                  }`}
                >
                  {/* Active lime architectural accent bar */}
                  {isSelected && (
                    <span className="hidden lg:block absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#bdd630]" />
                  )}
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#bdd630] text-[#041220]'
                        : 'bg-[#f5f7fa] text-[#194da0] group-hover:bg-[#0d446c] group-hover:text-[#bdd630]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-extrabold tracking-widest ${
                          isSelected ? 'text-[#bdd630]' : 'text-slate-400'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <span className="text-xs sm:text-[13px] font-extrabold whitespace-nowrap lg:whitespace-normal truncate">
                        {svc.shortName}
                      </span>
                    </div>
                    <div
                      className={`hidden lg:block text-[11px] mt-0.5 truncate ${
                        isSelected ? 'text-white/65' : 'text-slate-500'
                      }`}
                    >
                      {svc.metric}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 8 cols: Full-Bleed Real Photography + Crisp Technical Specification Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] overflow-hidden bg-white border border-slate-200/90 shadow-[0_28px_70px_-24px_rgba(4,18,32,0.2)]"
              >
                {/* Real On-Site DSLR Photography */}
                <div className="relative aspect-[16/9] bg-[#041220] overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041220]/80 via-[#041220]/15 to-transparent" />
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#041220]/75 backdrop-blur-xl border border-white/15 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      DIVISION {active.number}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#bdd630] px-3.5 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#041220] shadow-lg">
                      {active.metric}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bdd630]">
                      {active.tagline}
                    </div>
                    <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                      {active.title}
                    </h3>
                  </div>
                </div>

                {/* Clean Technical Brief & System Pills */}
                <div className="p-6 sm:p-8 space-y-6">
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {active.description}
                  </p>

                  <div className="pt-5 border-t border-slate-100">
                    <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-3">
                      Specified Megakem Systems
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {active.systems.map((sys) => (
                        <div
                          key={sys}
                          className="flex items-center gap-2.5 rounded-xl bg-[#f5f7fa] border border-slate-200/70 px-3.5 py-2.5 text-xs font-bold text-[#051627]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#051627] shrink-0" />
                          <span>{sys}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/products/${active.categorySlug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors"
                      >
                        Explore Systems
                        <ArrowRight className="w-4 h-4 text-[#bdd630]" />
                      </Link>
                      <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#051627] hover:border-[#051627] transition-colors"
                      >
                        Request Site Audit
                      </Link>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-slate-400 tabular-nums">
                      {active.number} / 07
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
