import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  PhoneCall,
  ChevronDown,
} from 'lucide-react';
import { HERO, PILLARS, ABOUT, PARTNERS, CERTIFICATIONS, PROJECTS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import wardenaLogo from '../assets/logos/wardena-venture-holdings.png';
import megakemLankaLogo from '../assets/logos/megakem-lanka.png';
import megakemEngineeringLogo from '../assets/logos/megakem-engineering.png';
import megakemMaldivesLogo from '../assets/logos/megakem-maldives.png';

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

const BRAND_LOGOS = [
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
];

/* ============================================================================
   ACT 02 — PINNED FULL-SCREEN SCROLL STAGE:
   Beat A (0%–42%): Executive Metrics + Architectural Marquee
   Beat B (42%–100%): Corporate Identity & Interactive Wardena / Megakem Hub
============================================================================ */
function LegacyAndGroupAct() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });

  // Beat A (Metrics) fades & rises out cleanly between 0.34 and 0.48
  const beatAOpacity = useTransform(smooth, [0, 0.34, 0.48], [1, 1, 0]);
  const beatAY = useTransform(smooth, [0, 0.34, 0.48], [0, 0, -56]);
  const beatAScale = useTransform(smooth, [0, 0.34, 0.48], [1, 1, 0.96]);

  // Beat B (About + Brand Hub) glides in between 0.42 and 0.58
  const beatBOpacity = useTransform(smooth, [0.4, 0.56, 1], [0, 1, 1]);
  const beatBY = useTransform(smooth, [0.4, 0.56, 1], [56, 0, 0]);
  const beatBScale = useTransform(smooth, [0.4, 0.56, 1], [0.97, 1, 1]);

  // Progress bar fill & ambient orb parallax
  const barScaleX = useTransform(smooth, [0, 1], [0, 1]);
  const orbY = useTransform(smooth, [0, 1], ['-10%', '18%']);

  const [beat, setBeat] = useState(0);
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setBeat(v >= 0.44 ? 1 : 0);
    });
  }, [scrollYProgress]);

  const jumpToBeat = (targetBeat) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * (targetBeat === 0 ? 0.12 : 0.72),
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="act-legacy"
      className="relative h-[250vh] bg-[#041220] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#041220] via-[#0a2c4a] to-[#0d446c]">
        {/* Architectural blueprint grid + ambient hydrophobic glow */}
        <div className="absolute inset-0 bg-architectural-grid opacity-25 pointer-events-none" />
        <motion.div
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-40 -right-24 w-[620px] h-[620px] rounded-full bg-[#05c3f5]/15 blur-[130px]"
        />
        <div className="pointer-events-none absolute -bottom-44 -left-24 w-[520px] h-[520px] rounded-full bg-[#bdd630]/10 blur-[130px]" />

        {/* Top hairline progress */}
        <div className="relative z-20 w-full h-[2px] bg-white/10">
          <motion.div
            style={{ scaleX: barScaleX }}
            className="h-full origin-left bg-gradient-to-r from-[#05c3f5] via-[#bdd630] to-[#05c3f5]"
          />
        </div>

        {/* Main Viewport Stage */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-10 pt-20 pb-16">
          {/* BEAT A: Executive Metrics + Vision */}
          <motion.div
            style={{
              opacity: beatAOpacity,
              y: beatAY,
              scale: beatAScale,
              pointerEvents: beat === 0 ? 'auto' : 'none',
            }}
            className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-10 max-w-7xl mx-auto flex flex-col justify-center"
          >
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#bdd630] mb-4">
              <span className="w-8 h-[2px] bg-[#bdd630]" />
              <span>ACT 02 • PROVEN SCALE &amp; LEGACY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] max-w-4xl">
              Engineered Protection Across{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#05c3f5] to-[#bdd630]">
                Sri Lanka &amp; the Maldives
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
              From ISO 9001:2015 manufacturing at Megakem Lanka to turnkey structural application at Megakem Engineering — every system is backed by our 10-Year Engineering Warranty.
            </p>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {HERO.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="group relative rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-6 hover:bg-white/[0.1] hover:border-[#05c3f5]/50 transition-all"
                >
                  <span className="absolute left-0 top-5 h-8 w-[3px] rounded-r bg-[#bdd630]" />
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#05c3f5] mb-2">
                    0{idx + 1}
                  </div>
                  <div className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white font-display tracking-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-[13px] text-white/75 font-medium leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* BEAT B: Corporate Identity & Clickable Wardena + Megakem Brand Hub */}
          <motion.div
            style={{
              opacity: beatBOpacity,
              y: beatBY,
              scale: beatBScale,
              pointerEvents: beat === 1 ? 'auto' : 'none',
            }}
            className="absolute inset-x-4 sm:inset-x-6 lg:inset-x-10 max-w-7xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <div>
                  <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#bdd630]">
                    <span className="w-7 h-[2px] bg-[#bdd630]" />
                    <span>{ABOUT.heading}</span>
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-white tracking-tight leading-[1.1]">
                    {ABOUT.subheading}
                  </h2>
                </div>

                <div className="space-y-3 text-white/80 text-xs sm:text-[14px] leading-relaxed">
                  {ABOUT.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {ABOUT.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 text-xs font-bold text-white/95"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/about-us"
                    className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#cbe33c] transition-all shadow-lg"
                  >
                    {t('knowMoreAboutUs')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-[28px] overflow-hidden bg-white text-[#051627] border border-white/25 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.55)]">
                  <div className="p-5 sm:p-7 space-y-4">
                    {/* Parent Conglomerate — Clickable Logo Button */}
                    <a
                      href="https://wardenaholdings.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Wardena Venture Holdings website"
                      className="group hydro-sheen relative rounded-2xl bg-[#f8fafd] border border-slate-200/90 px-5 py-5 flex flex-col items-center justify-center text-center gap-2 hover:bg-white hover:border-[#05c3f5]/70 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                        Parent Conglomerate
                      </span>
                      <img
                        src={wardenaLogo}
                        alt="Wardena Venture Holdings"
                        className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0d446c]/80 group-hover:text-[#194da0] transition-colors">
                        wardenaholdings.com
                        <ExternalLink className="w-3 h-3 text-[#05c3f5]" />
                      </span>
                    </a>

                    <div className="flex items-center gap-3">
                      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                        Megakem Brand Collection
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {BRAND_LOGOS.map((logo) => (
                        <Link
                          key={logo.label}
                          to={logo.to}
                          className="group hydro-sheen rounded-2xl bg-[#f8fafd] border border-slate-200/85 p-3 sm:p-4 flex flex-col items-center justify-center gap-2.5 hover:bg-white hover:shadow-lg hover:border-[#05c3f5]/70 hover:-translate-y-1 transition-all duration-300"
                        >
                          <div className="h-12 sm:h-16 w-full flex items-center justify-center">
                            <img
                              src={logo.src}
                              alt={logo.alt}
                              className={`max-h-full max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                                logo.rounded ? 'rounded-xl' : ''
                              }`}
                            />
                          </div>
                          <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0d446c] group-hover:text-[#194da0] text-center transition-colors">
                            {logo.label}
                            <ArrowUpRight className="w-3 h-3 text-[#05c3f5] shrink-0" />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Interactive Beat Switcher + Architectural Marquee */}
        <div className="relative z-20">
          <div className="flex justify-center pb-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#041220]/75 backdrop-blur-md border border-white/15 p-1">
              {[
                { id: 0, label: '01 Scale & Metrics' },
                { id: 1, label: '02 Corporate & Group' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpToBeat(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold tracking-wide transition-all cursor-pointer ${
                    beat === tab.id
                      ? 'bg-[#bdd630] text-[#041220]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/15 py-2.5 overflow-hidden bg-[#041220]/80 backdrop-blur-md">
            <div className="animate-marquee flex items-center gap-10">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-center gap-10 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/70 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#bdd630]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   ACT 03 — PINNED FULL-SCREEN SCROLL-DRIVEN FOUR PILLARS STAGE
   Scrolling steps seamlessly through all 4 Pillars (01/04 – 04/04)
============================================================================ */
function FourPillarsScrollAct() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });
  const bgScale = useTransform(smooth, [0, 1], [1.04, 1.15]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const idx = Math.min(PILLARS.length - 1, Math.max(0, Math.floor(v * PILLARS.length)));
      setActiveIdx(idx);
    });
  }, [scrollYProgress]);

  const jumpToPillar = (idx) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * ((idx + 0.35) / PILLARS.length),
      behavior: 'smooth',
    });
  };

  const active = PILLARS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="act-pillars"
      className="relative h-[320vh] bg-[#041220] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-bleed cross-fading Pillar photography with scroll-linked Ken Burns */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0">
          {PILLARS.map((pillar, idx) => (
            <img
              key={pillar.id}
              src={pillar.image}
              alt={pillar.title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                idx === activeIdx ? 'opacity-100' : 'opacity-0'
              }`}
              loading="lazy"
            />
          ))}
        </motion.div>

        {/* Cinematic Navy Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#041220]/94 via-[#08243e]/78 to-[#041220]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041220] via-transparent to-[#041220]/50" />

        {/* Content Overlay */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-10 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#bdd630]">
              <span className="w-8 h-[2px] bg-[#bdd630]" />
              <span>ACT 03 • {t('fourPillarsHeading')}</span>
            </div>
            <Link
              to="/our-services"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#bdd630] hover:text-[#041220] hover:border-[#bdd630] transition-all"
            >
              {t('exploreAllServices')} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(4px)' }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="inline-flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#05c3f5]/15 backdrop-blur-md border border-[#05c3f5]/40 flex items-center justify-center p-2.5">
                      <img
                        src={active.iconImage}
                        alt=""
                        className="w-full h-full object-contain brightness-0 invert"
                      />
                    </div>
                    <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#05c3f5]">
                      PILLAR 0{activeIdx + 1} / 0{PILLARS.length}
                    </span>
                  </div>

                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
                    {active.title}
                  </h2>

                  <p className="text-sm sm:text-base lg:text-lg text-white/85 max-w-xl leading-relaxed">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Pillar Stack Cards */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-3">
              {PILLARS.map((pillar, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => jumpToPillar(idx)}
                    className={`group text-left rounded-2xl p-4 border backdrop-blur-md transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? 'bg-white/15 border-[#bdd630] shadow-lg shadow-[#041220]/40 translate-x-[-6px]'
                        : 'bg-white/[0.05] border-white/15 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-extrabold ${
                            isCurrent ? 'text-[#bdd630]' : 'text-[#05c3f5]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-white">{pillar.title}</span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-all ${
                          isCurrent ? 'bg-[#bdd630] scale-125' : 'bg-white/30'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Pill Selector (matches BuildingScrollTour bottom bar) */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-[#041220]/80 backdrop-blur-md border border-white/15 p-1.5">
              {PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => jumpToPillar(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#bdd630] text-[#041220]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  0{idx + 1} {pillar.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   ACT 04 — PINNED FULL-SCREEN HORIZONTAL SCROLL-SCRUBBED LANDMARK GALLERY
   Vertical scroll drives a smooth widescreen architectural reel of PROJECTS
============================================================================ */
function LandmarkProjectsScrollAct() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const featured = PROJECTS.slice(0, 7);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.25 });
  const trackX = useTransform(smooth, [0, 1], ['0%', '-66%']);
  const progressScaleX = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="act-projects"
      className="relative h-[320vh] bg-[#06182a] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-gradient-to-b from-[#041220] via-[#071f36] to-[#041220]">
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#bdd630]">
              <span className="w-8 h-[2px] bg-[#bdd630]" />
              <span>ACT 04 • PROVEN ACROSS SRI LANKA</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight">
              {t('signatureProjectsHeading')}
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#cbe33c] transition-colors shadow-lg self-start sm:self-auto"
          >
            {t('viewAllProjects')} ({PROJECTS.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal Scroll-Scrubbed Track */}
        <div className="relative z-10 flex-1 flex items-center overflow-hidden px-4 sm:px-6 lg:px-10">
          <motion.div
            style={{ x: trackX }}
            className="flex items-stretch gap-5 sm:gap-7 will-change-transform"
          >
            {featured.map((project, idx) => (
              <Link
                key={project.id}
                to="/projects"
                className={`group relative shrink-0 rounded-[28px] overflow-hidden border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] ${
                  idx === 0
                    ? 'w-[84vw] sm:w-[62vw] lg:w-[46vw] h-[54vh] sm:h-[58vh]'
                    : 'w-[78vw] sm:w-[48vw] lg:w-[34vw] h-[54vh] sm:h-[58vh]'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041220] via-[#041220]/35 to-transparent" />

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#041220]">
                    {project.tag}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-[#bdd630] group-hover:text-[#041220] group-hover:border-[#bdd630] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#05c3f5] mb-1.5">
                    LANDMARK 0{idx + 1}
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
                    {project.name}
                  </h3>
                  {project.scope && (
                    <p className="mt-2 text-xs sm:text-sm text-white/80 line-clamp-2 max-w-lg leading-relaxed">
                      {project.scope}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Bottom Horizontal Scroll Progress Rail */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 flex items-center gap-4">
          <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-white/60 whitespace-nowrap">
            Scroll to glide gallery
          </span>
          <div className="flex-1 h-1 rounded-full bg-white/15 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX }}
              className="h-full origin-left bg-gradient-to-r from-[#05c3f5] to-[#bdd630]"
            />
          </div>
          <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            01 — 0{featured.length}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   ACT 05 — FULL-SCREEN SCROLL-PARALLAX GLOBAL ALLIANCES & EXECUTIVE FINALE
============================================================================ */
function AlliancesFinaleAct() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      ref={sectionRef}
      id="act-alliances"
      className="relative min-h-screen flex items-center py-24 lg:py-28 bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-architectural-grid opacity-30 pointer-events-none" />
      <motion.div
        style={{ y: yParallax }}
        className="pointer-events-none absolute -top-32 left-1/3 w-[560px] h-[560px] rounded-full bg-[#05c3f5]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#bdd630]">
              <span className="w-8 h-[2px] bg-[#bdd630]" />
              <span>ACT 05 • GLOBAL ALLIANCES &amp; STANDARDS</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t('partnersHeading')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="rounded-xl bg-white px-4 py-2.5 flex items-center gap-2.5 text-[#051627] shadow-lg"
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="h-8 w-auto object-contain"
                  loading="lazy"
                />
                <span className="text-xs font-extrabold">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="hydro-sheen rounded-2xl bg-white p-5 flex items-center justify-center h-24 shadow-lg hover:-translate-y-1 transition-transform"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-14 w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Executive Technical Consultation Banner */}
        <div className="rounded-[30px] bg-gradient-to-br from-white/[0.1] to-white/[0.03] backdrop-blur-xl border border-white/20 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#bdd630] mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              10-Year Engineering Warranty • Technical Consultation
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {t('readyToProtectHeading')}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-white/80 leading-relaxed">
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
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   FLOATING ARCHITECTURAL ACT INDICATOR (Left edge, desktop only, after Hero)
============================================================================ */
const ACTS = [
  { id: 'act-legacy', num: '02', label: 'Legacy & Group' },
  { id: 'act-pillars', num: '03', label: 'Four Pillars' },
  { id: 'act-projects', num: '04', label: 'Landmarks' },
  { id: 'act-alliances', num: '05', label: 'Alliances' },
];

/* ============================================================================
   DEDICATED NATIVE MOBILE HOME EXPERIENCE (< 1024px)
   Replaces tall desktop scroll-pinned stages with crisp vertical editorial +
   native touch-swipe snap carousels for zero clipping and effortless thumb UX.
============================================================================ */
function MobileHomeShowcase() {
  const { t } = useLanguage();
  const [activePillar, setActivePillar] = useState(0);
  const currentPillar = PILLARS[activePillar] || PILLARS[0];

  return (
    <div className="lg:hidden bg-[#041220] text-white divide-y divide-white/10">
      {/* MOBILE ACT 02 — PROVEN SCALE + ABOUT + WARDENA BRAND HUB */}
      <section className="relative px-4 sm:px-6 py-14 bg-gradient-to-br from-[#041220] via-[#0a2c4a] to-[#0d446c] overflow-hidden space-y-8">
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            <span className="w-6 h-[2px] bg-[#bdd630]" />
            <span>Proven Scale &amp; Legacy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.1]">
            Engineered Protection Across{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#05c3f5] to-[#bdd630]">
              Sri Lanka &amp; the Maldives
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
            From ISO 9001:2015 manufacturing at Megakem Lanka to turnkey structural application at Megakem Engineering — backed by our 10-Year Engineering Warranty.
          </p>
        </div>

        {/* 2x2 Metric Glass Cards */}
        <div className="relative z-10 grid grid-cols-2 gap-3">
          {HERO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="relative rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-4"
            >
              <span className="absolute left-0 top-4 h-6 w-[3px] rounded-r bg-[#bdd630]" />
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#05c3f5] mb-1">
                0{idx + 1}
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-display tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] text-white/75 leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Brand Collection Card */}
        <div className="relative z-10 rounded-3xl bg-white text-[#051627] p-5 shadow-2xl space-y-4">
          <a
            href="https://wardenaholdings.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-[#f5f8fc] border border-slate-200 px-4 py-4 flex flex-col items-center text-center gap-1.5"
          >
            <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
              Parent Conglomerate
            </span>
            <img src={wardenaLogo} alt="Wardena Venture Holdings" className="h-9 w-auto object-contain" />
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0d446c]/80">
              wardenaholdings.com <ExternalLink className="w-3 h-3 text-[#05c3f5]" />
            </span>
          </a>

          <div className="grid grid-cols-3 gap-2.5">
            {BRAND_LOGOS.map((logo) => (
              <Link
                key={logo.label}
                to={logo.to}
                className="rounded-2xl bg-[#f5f8fc] border border-slate-200/90 p-2.5 flex flex-col items-center justify-center gap-2 text-center"
              >
                <div className="h-10 w-full flex items-center justify-center">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`max-h-full max-w-full object-contain ${logo.rounded ? 'rounded-lg' : ''}`}
                  />
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#0d446c] leading-tight">
                  {logo.label}
                </span>
              </Link>
            ))}
          </div>

          <Link
            to="/about-us"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0d446c] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white"
          >
            {t('knowMoreAboutUs')} <ArrowRight className="w-4 h-4 text-[#bdd630]" />
          </Link>
        </div>
      </section>

      {/* MOBILE ACT 03 — FOUR PILLARS (Interactive Pill Switcher + Full-Bleed Card) */}
      <section className="px-4 sm:px-6 py-14 bg-[#041220] space-y-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            <span className="w-6 h-[2px] bg-[#bdd630]" />
            <span>Four Pillars of Excellence</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold text-white tracking-tight">
            Built for Tropical Performance
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {PILLARS.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setActivePillar(i)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider cursor-pointer transition-all ${
                activePillar === i
                  ? 'bg-[#bdd630] text-[#041220]'
                  : 'bg-white/10 text-white/80 border border-white/15'
              }`}
            >
              0{i + 1} • {p.title.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-white/15 min-h-[300px] flex flex-col justify-end p-5 shadow-xl">
          <img
            src={currentPillar.image}
            alt={currentPillar.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041220] via-[#041220]/70 to-transparent" />
          <div className="relative z-10 space-y-2">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5]">
              Pillar 0{activePillar + 1} / 0{PILLARS.length}
            </span>
            <h3 className="text-xl font-extrabold text-white leading-snug">{currentPillar.title}</h3>
            <p className="text-xs text-white/80 leading-relaxed">{currentPillar.description}</p>
            <Link
              to="/our-services"
              className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-[#bdd630]"
            >
              Explore Engineering Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* MOBILE ACT 04 — LANDMARK PROJECTS (Native Touch-Swipe Horizontal Snap Gallery) */}
      <section className="py-14 bg-[#06182a] space-y-5">
        <div className="px-4 sm:px-6 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
              <span className="w-6 h-[2px] bg-[#bdd630]" />
              <span>Landmark Projects</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-white tracking-tight">
              Trusted on Iconic Skylines
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-[11px] font-extrabold uppercase tracking-wider text-[#05c3f5] shrink-0"
          >
            View All →
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              to="/projects"
              className="snap-center shrink-0 w-[82vw] sm:w-[62vw] rounded-3xl overflow-hidden bg-[#041220] border border-white/15 shadow-xl flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#041220]/80 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                  {project.tag}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="text-base font-extrabold text-white">{project.name}</h3>
                <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">{project.scope}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function HomeScrollShowcase() {
  const [activeAct, setActiveAct] = useState('act-legacy');
  const [showRail, setShowRail] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      setShowRail(rect.top < window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.35);

      for (const act of ACTS) {
        const el = document.getElementById(act.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.45 && r.bottom >= window.innerHeight * 0.35) {
          setActiveAct(act.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToAct = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={wrapperRef} className="relative bg-[#041220]">
      {/* Right-side Architectural Story Rail (mirrors BuildingScrollTour elevation rail) */}
      <div
        className={`hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 transition-opacity duration-500 ${
          showRail ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {ACTS.map((act) => {
          const isCurrent = activeAct === act.id;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => scrollToAct(act.id)}
              className="group flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] transition-all ${
                  isCurrent
                    ? 'text-[#bdd630] opacity-100'
                    : 'text-white/55 opacity-0 group-hover:opacity-100'
                }`}
              >
                {act.num} {act.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isCurrent
                    ? 'w-7 h-1.5 bg-[#bdd630] shadow-[0_0_12px_#bdd630]'
                    : 'w-2.5 h-1.5 bg-white/35 group-hover:bg-white/75'
                }`}
              />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-2 inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#05c3f5] hover:text-[#bdd630] cursor-pointer"
        >
          <ChevronDown className="w-3 h-3 rotate-180" />
          01 Services
        </button>
      </div>

      {/* Native Mobile Experience (< 1024px) */}
      <MobileHomeShowcase />

      {/* Desktop Pinned Full-Screen Scroll Acts (>= 1024px) */}
      <div className="hidden lg:block">
        <LegacyAndGroupAct />
        <FourPillarsScrollAct />
        <LandmarkProjectsScrollAct />
      </div>
      <AlliancesFinaleAct />
    </div>
  );
}
