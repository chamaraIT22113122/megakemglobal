import { Link } from 'react-router-dom';
import {
  Waves,
  ShieldCheck,
  ScanLine,
  Anchor,
  ArrowRight,
  Phone,
  Mail,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection, HydroStagger, HydroStaggerItem } from '../components/MotionReveal';
import megakemMaldivesLogo from '../assets/logos/megakem-maldives.png';
import { BRAND } from '../data/siteData';

const MALDIVES_CAPABILITIES = [
  {
    icon: Waves,
    title: 'Marine-Grade Waterproofing Systems',
    desc: 'High-elongation elastomeric, polyurethane, and crystalline waterproofing systems formulated to resist tropical UV radiation, monsoon rain, and chloride-laden sea air across Maldivian islands.',
  },
  {
    icon: ScanLine,
    title: 'Patented Non-Destructive Diagnostics (MCS)',
    desc: 'Advanced structural scanning, rebar corrosion assessment, ultrasonic pulse velocity testing, and concrete health evaluation without damaging luxury resort finishes.',
  },
  {
    icon: Anchor,
    title: 'Salt-Spray & Marine Anti-Corrosion',
    desc: 'Specialized chloride barriers, rebar passivation coatings, and structural repair mortars engineered for coastal jetties, water-retaining structures, and island resorts.',
  },
  {
    icon: ShieldCheck,
    title: 'Resort & Hospitality Turnkey Execution',
    desc: 'Certified Megakem engineering teams delivering infinity pool tanking, over-water villa deck protection, basement waterproofing, and industrial back-of-house flooring.',
  },
];

const MALDIVES_HIGHLIGHTS = [
  'Direct Technical & Chemical Export Supply from ISO 9001:2015 Certified Sri Lankan Plant',
  'Marine-Exposure Concrete Rehabilitation & Carbon Fibre Structural Retrofitting',
  'Swimming Pool, Cistern & Potable Water Tank Waterproofing Systems',
  'Dedicated Resort Engineering Teams for Zero-Disruption Turnkey Application',
];

export default function MegakemMaldivesPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Megakem Maldives • Indian Ocean Operations"
        title="Megakem Maldives"
        subtitle="Marine-grade construction chemicals, resort waterproofing, patented non-destructive structural diagnostics, and coastal concrete protection across the Maldives."
        breadcrumbs={[{ label: 'Megakem Maldives' }]}
        backgroundImage="/assets/images/services/00-aerial-drone-full-building.jpg"
      />

      {/* Overview & Coastal Engineering Authority */}
      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={megakemMaldivesLogo}
                alt="Megakem Maldives"
                className="h-14 w-auto object-contain"
              />
            </div>
            <span className="inline-block font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              Coastal &amp; Resort Engineering Division
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d446c] leading-tight">
              Engineered for the World’s Most Demanding Marine Climate
            </h2>
            <p className="text-slate-600 text-[15px] leading-relaxed">
              Structures in the Maldives face continuous salt-spray exposure, intense equatorial UV, and high marine humidity. Megakem Maldives brings Wardena Venture Holdings’ ISO 9001:2015 &amp; ECO Label certified chemical technologies and specialized engineering applicators directly to Maldivian luxury resorts, hospitality groups, and civil infrastructure developments.
            </p>

            <div className="space-y-2.5 pt-2">
              {MALDIVES_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0d446c]">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#0d446c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/contact-us"
                className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors shadow-lg"
              >
                Maldives Project Inquiry <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
              <Link
                to="/our-products"
                className="inline-flex items-center gap-2 rounded-full border border-[#0d446c]/25 px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0d446c] hover:bg-[#f3f7fb] transition-colors"
              >
                Marine Chemical Catalog
              </Link>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.08} className="lg:col-span-6">
            <div className="rounded-[30px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.28)] border border-slate-200/90 bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0d446c]">
                <img
                  src="/assets/images/services/01-advanced-waterproofing.jpg"
                  alt="Megakem Maldives Marine Waterproofing & Resort Protection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d446c]/85 via-[#0d446c]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
                  <div>
                    <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                      Maldives &amp; Indian Ocean Operations
                    </div>
                    <div className="text-sm sm:text-base font-extrabold mt-0.5">
                      Luxury Resorts • Coastal Concrete • Structural Diagnostics
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-[#bdd630]" />
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* 4 Marine Engineering Pillars */}
      <HydroSection className="py-20 bg-[#f3f7fb] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>Specialized Island Capabilities</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
              Marine Protection &amp; Resort Engineering
            </h2>
          </Reveal>

          <HydroStagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MALDIVES_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <HydroStaggerItem key={cap.title}>
                  <div className="hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/85 p-8 shadow-sm hover:shadow-xl hover:border-[#05c3f5]/50 transition-all space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0d446c]">{cap.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
                  </div>
                </HydroStaggerItem>
              );
            })}
          </HydroStagger>
        </div>
      </HydroSection>

      {/* Maldives Direct Technical Desk Banner */}
      <HydroSection className="py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="droplet">
            <div className="hydro-sheen rounded-[30px] bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white p-8 sm:p-11 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl border border-white/15">
              <div className="max-w-xl">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
                  Maldives Export &amp; Engineering Desk
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Planning a Resort or Coastal Project in the Maldives?
                </h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  Speak with our regional engineering specialists for marine chemical supply, non-destructive concrete diagnostics, and turnkey waterproofing specifications.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={`tel:${BRAND.hotline}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0d446c] hover:bg-[#cbe33c] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {BRAND.hotline}
                </a>
                <a
                  href="mailto:info@megakemglobal.com"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/25 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#05c3f5]" />
                  info@megakemglobal.com
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
