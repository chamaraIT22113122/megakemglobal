import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  PhoneCall,
} from 'lucide-react';
import { HERO, PILLARS, ABOUT, PARTNERS, CERTIFICATIONS, PROJECTS } from '../data/siteData';
import {
  Reveal,
  HydroSection,
  MembraneDivider,
  HydroStagger,
  HydroStaggerItem,
} from '../components/MotionReveal';
import ServiceMotionLab from '../components/ServiceMotionLab';
import { useLanguage } from '../context/LanguageContext';
import wardenaLogo from '../assets/logos/wardena-venture-holdings.png';
import megakemLankaLogo from '../assets/logos/megakem-lanka.png';
import megakemEngineeringLogo from '../assets/logos/megakem-engineering.png';
import megakemMaldivesLogo from '../assets/logos/megakem-maldives.png';

const BuildingScrollTour = lazy(() => import('../components/BuildingScrollTour'));

const MARQUEE_ITEMS = [
  'ADVANCED WATERPROOFING',
  'PASSIVE FIRE PROTECTION SYSTEMS',
  'CONCRETE REPAIR & ANTI-CORROSION',
  'STRUCTURAL RETROFITTING',
  'INDUSTRIAL FLOORING SYSTEMS',
  'ADVANCED STRUCTURAL DIAGNOSTICS',
  'GEOTECHNICAL SOLUTIONS',
  '10-YEAR ENGINEERING WARRANTY',
  'ISO 9001:2015 CERTIFIED',
  'ECO LABEL CERTIFIED',
];

export default function HomePage() {
  const [activePillar, setActivePillar] = useState(0);
  const { t } = useLanguage();

  return (
    <div className="overflow-x-clip bg-white">
      {/* =====================================================================
          1. ABOVE THE FOLD:
          420-FRAME REAL-MOTION HIGH-RISE BUILDING SCROLL TOUR
      ===================================================================== */}
      <Suspense
        fallback={
          <div className="h-screen bg-[#041220] flex items-center justify-center text-white text-xs font-bold uppercase tracking-[0.22em]">
            Loading Megakem Architectural Experience…
          </div>
        }
      >
        <BuildingScrollTour />
      </Suspense>

      {/* =====================================================================
          2. EXECUTIVE METRICS STRIP + ARCHITECTURAL MARQUEE
      ===================================================================== */}
      <HydroSection dark className="bg-[#0d446c] text-white border-b border-white/15">
        <HydroStagger className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO.stats.map((stat, idx) => (
            <HydroStaggerItem
              key={stat.label}
              className="relative pl-5 border-l border-white/20"
            >
              <span className="absolute left-[-1px] top-0 h-6 w-[2px] bg-[#bdd630]" />
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#05c3f5] mb-1">
                0{idx + 1}
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs text-white/75 font-medium tracking-wide">
                {stat.label}
              </div>
            </HydroStaggerItem>
          ))}
        </HydroStagger>

        <div className="border-t border-white/15 py-3.5 overflow-hidden bg-[#0a3454]">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#bdd630]" />
              </div>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* =====================================================================
          3. 7 CORE ENGINEERING DIVISIONS — SWISS ARCHITECTURAL SPLIT
      ===================================================================== */}
      <ServiceMotionLab />

      {/* =====================================================================
          4. CORPORATE IDENTITY & GROUP ARCHITECTURE (VERBATIM ABOUT)
      ===================================================================== */}
      <HydroSection className="py-24 lg:py-32 bg-[#f5f7fa]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <Reveal variant="slide-left" className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
                  <span className="w-7 h-[2px] bg-[#bdd630]" />
                  <span>{ABOUT.heading}</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#051627] tracking-tight leading-[1.1]">
                  {ABOUT.subheading}
                </h2>
              </div>

              <div className="space-y-4 text-slate-600 text-[15px] leading-relaxed">
                {ABOUT.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {ABOUT.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 text-xs font-bold text-[#051627]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#051627] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/about-us"
                  className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-all shadow-lg shadow-[#0d446c]/20"
                >
                  {t('knowMoreAboutUs')}
                  <ArrowRight className="w-4 h-4 text-[#bdd630]" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="slide-right" delay={0.08} className="lg:col-span-6">
              <div className="relative rounded-[32px] overflow-hidden bg-white border border-slate-200/90 shadow-[0_32px_70px_-24px_rgba(13,68,108,0.16)]">
                <div className="p-6 sm:p-8 space-y-5">
                  {/* Parent Conglomerate — Clickable Logo Button to wardenaholdings.com */}
                  <a
                    href="https://wardenaholdings.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Wardena Venture Holdings website"
                    className="group hydro-sheen relative rounded-2xl bg-[#f8fafd] border border-slate-200/85 px-6 py-6 flex flex-col items-center justify-center text-center gap-2.5 hover:bg-white hover:border-[#05c3f5]/60 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                      Parent Conglomerate
                    </span>
                    <img
                      src={wardenaLogo}
                      alt="Wardena Venture Holdings"
                      className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0d446c]/75 group-hover:text-[#194da0] transition-colors">
                      wardenaholdings.com
                      <ExternalLink className="w-3 h-3 text-[#05c3f5]" />
                    </span>
                  </a>

                  {/* Waterproofing Seam Divider */}
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                      Megakem Brand Collection
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
                  </div>

                  {/* Clickable Brand Collection Logo Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {[
                      {
                        src: megakemLankaLogo,
                        alt: 'Megakem Lanka — Construction Chemicals',
                        label: 'Megakem Lanka',
                        to: '/megakem-lanka',
                      },
                      {
                        src: megakemEngineeringLogo,
                        alt: 'Megakem Engineering — Specialised Construction Engineering Solutions',
                        label: 'Megakem Engineering',
                        to: '/megakem-engineering',
                        rounded: true,
                      },
                      {
                        src: megakemMaldivesLogo,
                        alt: 'Megakem Maldives',
                        label: 'Megakem Maldives',
                        to: '/maldives',
                      },
                    ].map((logo) => (
                      <Link
                        key={logo.label}
                        to={logo.to}
                        className="group hydro-sheen rounded-2xl bg-[#f8fafd] border border-slate-200/85 p-4 sm:p-5 flex flex-col items-center justify-center gap-3 hover:bg-white hover:shadow-lg hover:border-[#05c3f5]/60 hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="h-16 sm:h-20 w-full flex items-center justify-center">
                          <img
                            src={logo.src}
                            alt={logo.alt}
                            className={`max-h-full max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                              logo.rounded ? 'rounded-xl' : ''
                            }`}
                          />
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#0d446c] group-hover:text-[#194da0] text-center transition-colors">
                          {logo.label}
                          <ArrowUpRight className="w-3 h-3 text-[#05c3f5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </HydroSection>

      {/* =====================================================================
          6. FOUR PILLARS — INTERACTIVE EXPANDING ARCHITECTURAL ACCORDION
      ===================================================================== */}
      <HydroSection className="py-24 lg:py-28 bg-white border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
                <span className="w-7 h-[2px] bg-[#bdd630]" />
                <span>Our Foundation</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#051627] tracking-tight">
                {t('fourPillarsHeading')}
              </h2>
            </div>
            <Link
              to="/our-services"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#051627] hover:text-[#194da0]"
            >
              {t('exploreAllServices')} <ArrowRight className="w-4 h-4 text-[#bdd630]" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-4">
            {PILLARS.map((pillar, idx) => {
              const isSelected = activePillar === idx;
              return (
                <div
                  key={pillar.id}
                  onMouseEnter={() => setActivePillar(idx)}
                  onClick={() => setActivePillar(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActivePillar(idx);
                  }}
                  className={`group hydro-sheen relative h-[320px] sm:h-[360px] lg:h-[430px] rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 ${
                    isSelected
                      ? 'lg:flex-[1.85] ring-2 ring-[#bdd630] shadow-[0_26px_60px_-16px_rgba(4,18,32,0.38)]'
                      : 'lg:flex-1 shadow-sm'
                  }`}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isSelected
                        ? 'bg-gradient-to-t from-[#041220] via-[#0a2f52]/88 to-[#0d446c]/45'
                        : 'bg-gradient-to-t from-[#041220]/95 via-[#041220]/60 to-[#041220]/25'
                    }`}
                  />

                  <div className="relative h-full p-6 sm:p-7 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 flex items-center justify-center p-2.5">
                        <img
                          src={pillar.iconImage}
                          alt=""
                          className="w-full h-full object-contain brightness-0 invert"
                          loading="lazy"
                        />
                      </div>
                      <span className="font-mono text-xs font-extrabold tracking-widest text-[#bdd630]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2.5">
                        {pillar.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed transition-all duration-300 ${
                          isSelected
                            ? 'text-white/92 opacity-100 max-w-md'
                            : 'text-white/70 line-clamp-3'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </HydroSection>

      {/* =====================================================================
          7. SIGNATURE LANDMARK PROJECTS — ASYMMETRIC ARCHITECTURAL GALLERY
      ===================================================================== */}
      <HydroSection className="py-24 lg:py-28 bg-[#f5f7fa]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
                <span className="w-7 h-[2px] bg-[#bdd630]" />
                <span>Proven Across Sri Lanka</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#051627] tracking-tight">
                {t('signatureProjectsHeading')}
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors shadow-md"
            >
              {t('viewAllProjects')} ({PROJECTS.length}) <ArrowRight className="w-4 h-4 text-[#bdd630]" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Hero Bento Card: Lotus Tower */}
            <Reveal className="lg:col-span-7">
              <Link
                to="/projects"
                className="group relative block h-full min-h-[430px] rounded-[30px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(4,18,32,0.3)]"
              >
                <img
                  src={PROJECTS[0].image}
                  alt={PROJECTS[0].name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041220] via-[#041220]/35 to-transparent" />
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-[#bdd630] group-hover:text-[#041220] group-hover:border-[#bdd630] transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <span className="inline-block rounded-full bg-[#bdd630] px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#041220] mb-3">
                    {PROJECTS[0].tag}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {PROJECTS[0].name}
                  </h3>
                  <p className="mt-2 text-sm text-white/85 max-w-xl leading-relaxed">
                    {PROJECTS[0].scope}
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* Right 2x2 Curated Landmark Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROJECTS.slice(1, 5).map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06}>
                  <Link
                    to="/projects"
                    className="group relative block h-[205px] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041220]/92 via-[#041220]/25 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#bdd630]">
                        {project.tag}
                      </span>
                      <h3 className="text-sm font-extrabold leading-snug mt-0.5">
                        {project.name}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </HydroSection>

      {/* =====================================================================
          8. GLOBAL ALLIANCES, CERTIFICATIONS & EXECUTIVE CONSULTATION CTA
      ===================================================================== */}
      <HydroSection dark className="py-24 lg:py-28 bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid opacity-35 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#bdd630]">
                  <span className="w-7 h-[2px] bg-[#bdd630]" />
                  <span>Global Alliances &amp; Standards</span>
                </div>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {t('partnersHeading')}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-xl bg-white px-4 py-2.5 flex items-center gap-2.5 text-[#051627] shadow-lg"
                  >
                    <img src={cert.image} alt={cert.name} className="h-8 w-auto object-contain" loading="lazy" />
                    <span className="text-xs font-extrabold">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <HydroStagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {PARTNERS.map((partner) => (
                <HydroStaggerItem
                  key={partner.name}
                  className="hydro-sheen rounded-2xl bg-white p-5 flex items-center justify-center h-24 shadow-lg hover:-translate-y-1 transition-transform"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-14 w-auto object-contain"
                    loading="lazy"
                  />
                </HydroStaggerItem>
              ))}
            </HydroStagger>
          </Reveal>

          <MembraneDivider dark />

          {/* Executive Technical Consultation Banner */}
          <Reveal variant="droplet" className="rounded-[30px] bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/15 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#bdd630] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                10-Year Engineering Warranty • Technical Consultation
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                {t('readyToProtectHeading')}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                Speak directly with our certified engineers at Megakem Engineering or our manufacturing specialists at Megakem Lanka.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#cbe33c] transition-colors shadow-lg"
              >
                {t('contactUsCta')} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+94743102653"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/20 transition-colors tabular-nums"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#bdd630]" />
                +94 74 310 2653
              </a>
            </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
