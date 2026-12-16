import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play, Pause, ChevronDown, ShieldCheck, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 420;
const FRAME_BASE = '/assets/frames-webp';

function getFramePath(index) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return `${FRAME_BASE}/frame_${num}.webp`;
}

// Top-to-Bottom High-Rise Tour: Official Megakem Engineering Services & Systems (from Overall Drive collateral)
const CHAPTERS = [
  {
    id: 'overview',
    step: '00',
    badge: 'COLOMBO HIGH-RISE TOUR',
    shortName: 'Overview',
    elevation: '+210m',
    elevationLabel: 'Aerial View',
    startFrame: 0,
    endFrame: 41,
    zoneLabel: 'Sri Lanka & Maldives • Megakem Engineering Solutions',
    serviceTitle: 'Where Trust Meets Excellence',
    description:
      'Descend floor by floor from rooftop to deep foundation and witness all 7 specialized Megakem engineering services — backed by our 10-Year Engineering Warranty.',
    products: ['10-Year Warranty', '125+ Products', 'ISO 9001:2015', 'ECO Label'],
    categorySlug: 'waterproofing-solutions-and-water-stops',
    warrantyTag: '10-YEAR ENGINEERING WARRANTY',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:bottom-28 lg:top-auto lg:left-14 lg:right-auto lg:text-left lg:items-start',
    scrimClass: 'bg-gradient-to-tr from-[#041220]/82 via-[#041220]/25 to-transparent',
    enterFrom: { opacity: 0, y: 22 },
  },
  {
    id: 'waterproofing',
    step: '01',
    badge: 'SERVICE 01 / 07',
    shortName: '01 Waterproofing',
    elevation: '+185m',
    elevationLabel: 'Roof, Wet Areas & Façade',
    startFrame: 42,
    endFrame: 88,
    zoneLabel: 'Roof Slabs • Internal Wet Areas • Exposed External Walls',
    serviceTitle: 'Advanced Waterproofing',
    description:
      'Engineering-driven waterproofing systems that diagnose failure causes and deliver long-term structural protection — from torch-applied roof membranes to seamless wet areas and elastomeric façades.',
    products: ['Bitumode Delta-P', 'Megalastic Super-540', 'Megaproof Hi-Build'],
    categorySlug: 'waterproofing-solutions-and-water-stops',
    warrantyTag: '10-YEAR WARRANTY',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-28 lg:bottom-auto lg:left-14 lg:right-auto lg:text-left lg:items-start',
    scrimClass: 'bg-gradient-to-br from-[#041220]/78 via-[#041220]/20 to-transparent',
    enterFrom: { opacity: 0, y: -18 },
  },
  {
    id: 'fire-protection',
    step: '02',
    badge: 'SERVICE 02 / 07',
    shortName: '02 Fire Protection',
    elevation: '+140m',
    elevationLabel: 'MEP Risers & Shafts',
    startFrame: 89,
    endFrame: 137,
    zoneLabel: 'Electrical Cable Trays & Vertical MEP Service Shafts',
    serviceTitle: 'Passive Fire Protection Systems',
    description:
      'Certified passive fire protection systems designed to safeguard structural elements during fire exposure across high-rise compartments and service penetrations.',
    products: ['Firestop Boards', 'Fire-Rated Sealants', 'Conflex PS'],
    categorySlug: 'joint-sealants-joint-fillers',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-1/2 lg:-translate-y-1/2 lg:bottom-auto lg:left-auto lg:right-24 lg:text-right lg:items-end',
    scrimClass: 'bg-gradient-to-l from-[#041220]/80 via-[#041220]/25 to-transparent',
    enterFrom: { opacity: 0, x: 24 },
  },
  {
    id: 'concrete-repair',
    step: '03',
    badge: 'SERVICE 03 / 07',
    shortName: '03 Concrete Repair',
    elevation: '+105m',
    elevationLabel: 'Beams & Columns',
    startFrame: 138,
    endFrame: 184,
    zoneLabel: 'Structural Beams, Columns & Exposed Reinforcement',
    serviceTitle: 'Concrete Repair & Anti-Corrosion',
    description:
      'Concrete repair and corrosion protection systems that restore structural integrity and protect reinforcement against spalling, carbonation, and marine corrosion.',
    products: ['Conpatch 600', 'Congard Zinc', 'Conpatch NCI'],
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:bottom-28 lg:top-auto lg:left-auto lg:right-24 lg:text-right lg:items-end',
    scrimClass: 'bg-gradient-to-tl from-[#041220]/80 via-[#041220]/25 to-transparent',
    enterFrom: { opacity: 0, y: 20 },
  },
  {
    id: 'retrofitting',
    step: '04',
    badge: 'SERVICE 04 / 07',
    shortName: '04 Retrofitting',
    elevation: '+70m',
    elevationLabel: 'Structural Core',
    startFrame: 185,
    endFrame: 233,
    zoneLabel: 'Primary Load-Bearing Columns, Beams & Slabs',
    serviceTitle: 'Structural Retrofitting',
    description:
      'Structural strengthening solutions that enhance load capacity and improve seismic performance through high-tensile CFRP wrapping and precision epoxy bonding.',
    products: ['Condur CF HP Fabric', 'Condur EA1', 'Congrout GP'],
    categorySlug: 'structural-strengthening-products-and-systems',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-36 lg:bottom-auto lg:left-auto lg:right-24 lg:text-right lg:items-end',
    scrimClass: 'bg-gradient-to-bl from-[#041220]/78 via-[#041220]/20 to-transparent',
    enterFrom: { opacity: 0, x: 20, y: -10 },
  },
  {
    id: 'flooring',
    step: '05',
    badge: 'SERVICE 05 / 07',
    shortName: '05 Flooring',
    elevation: '+30m',
    elevationLabel: 'Podium & Decks',
    startFrame: 234,
    endFrame: 280,
    zoneLabel: 'Commercial Podium & Heavy-Duty Industrial Floor Decks',
    serviceTitle: 'Industrial Flooring Systems',
    description:
      'High-performance flooring systems designed for abrasion resistance, chemical exposure & heavy-duty use across commercial podiums, plants, and parking decks.',
    products: ['Floorgard HP', 'Floorgard SLT', 'Contop Plus'],
    categorySlug: 'industrial-architectural-flooring',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-28 lg:bottom-auto lg:left-14 lg:right-auto lg:text-left lg:items-start',
    scrimClass: 'bg-gradient-to-br from-[#041220]/78 via-[#041220]/20 to-transparent',
    enterFrom: { opacity: 0, x: -20 },
  },
  {
    id: 'diagnostics',
    step: '06',
    badge: 'SERVICE 06 / 07',
    shortName: '06 Diagnostics',
    elevation: '-10m',
    elevationLabel: 'Basement & Sump',
    startFrame: 281,
    endFrame: 347,
    zoneLabel: 'Subterranean Piers, Basement Slabs & Water Sumps',
    serviceTitle: 'Advanced Structural Diagnostics',
    description:
      'Non-destructive testing using patented structural scanning technologies to detect reinforcement corrosion & structural deterioration before failures escalate.',
    products: ['Patented Structural Scanning', 'Ultrasonic NDT', 'Rebar Corrosion Scan'],
    categorySlug: 'waterproofing-solutions-and-water-stops',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-1/2 lg:-translate-y-1/2 lg:bottom-auto lg:left-14 lg:right-auto lg:text-left lg:items-start',
    scrimClass: 'bg-gradient-to-r from-[#041220]/80 via-[#041220]/25 to-transparent',
    enterFrom: { opacity: 0, x: -24 },
  },
  {
    id: 'geotechnical',
    step: '07',
    badge: 'SERVICE 07 / 07',
    shortName: '07 Geotechnical',
    elevation: '-28m',
    elevationLabel: 'Deep Foundation',
    startFrame: 348,
    endFrame: 381,
    zoneLabel: 'Foundation Piles, Retaining Walls & Ground Strata',
    serviceTitle: 'Geotechnical Solutions',
    description:
      'Ground engineering solutions using high-performance geosynthetic technologies for soil stabilization, reinforcement and erosion control across Sri Lanka and the Maldives.',
    products: ['StrataGrid™ Geogrids', 'Geotextiles & Geocells', 'Gabion Systems'],
    categorySlug: 'underground-construction-and-soil-consolidation',
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:top-36 lg:bottom-auto lg:left-auto lg:right-24 lg:text-right lg:items-end',
    scrimClass: 'bg-gradient-to-bl from-[#041220]/78 via-[#041220]/20 to-transparent',
    enterFrom: { opacity: 0, y: -18 },
  },
  {
    id: 'finale',
    step: '08',
    badge: 'COMPLETE PROTECTION',
    shortName: 'Full View',
    elevation: 'ALL LEVELS',
    elevationLabel: 'Top to Foundation',
    startFrame: 382,
    endFrame: 419,
    zoneLabel: 'Megakem Engineering Pvt. Ltd • 600 Welikada-Nawala Rd',
    serviceTitle: 'Engineered to Endure',
    description:
      'Complete, 10-year warranty-backed waterproofing and specialized engineering protection across every level of modern high-rise architecture.',
    products: ['Megakem Lanka', 'Megakem Engineering', '10-Year Warranty'],
    categorySlug: 'waterproofing-solutions-and-water-stops',
    warrantyTag: 'SPEAK TO OUR TECHNICAL TEAM',
    showHotline: true,
    positionClass: 'bottom-24 left-4 right-4 text-left items-start lg:bottom-28 lg:top-auto lg:left-14 lg:right-auto lg:text-left lg:items-start',
    scrimClass: 'bg-gradient-to-tr from-[#041220]/82 via-[#041220]/25 to-transparent',
    enterFrom: { opacity: 0, y: 18 },
  },
];

function getChapterIndexForFrame(frameIdx) {
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (frameIdx >= CHAPTERS[i].startFrame && frameIdx <= CHAPTERS[i].endFrame) {
      return i;
    }
  }
  return CHAPTERS.length - 1;
}

export default function BuildingScrollTour() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const smoothFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const autoPlayRafRef = useRef(null);

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [readyPct, setReadyPct] = useState(0);

  const drawFrame = useCallback((frameIdx) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = imagesRef.current[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < 55; offset++) {
        const prev = imagesRef.current[frameIdx - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIdx + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;
    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawH = cw / imgRatio;
      offsetY = (ch - drawH) / 2;
    } else {
      drawW = ch * imgRatio;
      offsetX = (cw - drawW) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = frameIdx;
  }, []);

  // Priority progressive frame loader: first 24 frames + every 6th keyframe immediately, then full 381 HD frames
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    // Reset cache cleanly on mount / HMR so new frame sets always load fresh
    imagesRef.current = new Array(TOTAL_FRAMES).fill(null);
    lastDrawnFrameRef.current = -1;
    setReadyPct(0);

    const loadIndex = (idx) => {
      if (cancelled || idx < 0 || idx >= TOTAL_FRAMES || imagesRef.current[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        loadedCount += 1;
        if (loadedCount === 1 || loadedCount % 12 === 0 || loadedCount === TOTAL_FRAMES) {
          setReadyPct(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        }
        if (
          lastDrawnFrameRef.current === -1 ||
          idx === 0 ||
          Math.abs(idx - Math.round(smoothFrameRef.current)) <= 2
        ) {
          drawFrame(Math.round(smoothFrameRef.current));
        }
      };
      img.src = getFramePath(idx);
      imagesRef.current[idx] = img;
    };

    // Priority pass: instant first frame & opening sweep + keyframes across all 9 chapters
    for (let i = 0; i < 24; i++) loadIndex(i);
    for (let i = 0; i < TOTAL_FRAMES; i += 6) loadIndex(i);

    let cursor = 0;
    const batchTimer = setInterval(() => {
      if (cancelled) {
        clearInterval(batchTimer);
        return;
      }
      for (let k = 0; k < 14 && cursor < TOTAL_FRAMES; k++) {
        loadIndex(cursor);
        cursor += 1;
      }
      if (cursor >= TOTAL_FRAMES) clearInterval(batchTimer);
    }, 25);

    return () => {
      cancelled = true;
      clearInterval(batchTimer);
    };
  }, [drawFrame]);

  // Silky 60fps inertial lerp render loop synced to GSAP ScrollTrigger
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    const tick = () => {
      const diff = targetFrameRef.current - smoothFrameRef.current;
      if (Math.abs(diff) > 0.05) {
        smoothFrameRef.current += diff * 0.16;
        const rounded = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(smoothFrameRef.current)));
        if (rounded !== lastDrawnFrameRef.current) {
          drawFrame(rounded);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const handleResize = () => drawFrame(Math.round(smoothFrameRef.current));
    window.addEventListener('resize', handleResize, { passive: true });

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => (window.innerWidth < 768 ? '+=2600' : '+=6200'),
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextFrame = self.progress * (TOTAL_FRAMES - 1);
          targetFrameRef.current = nextFrame;
          const rounded = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(nextFrame)));
          setScrollPct(Math.round(self.progress * 100));
          setActiveChapterIdx(getChapterIndexForFrame(rounded));
        },
      });
    }, section);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [drawFrame]);

  // Smooth cinema Auto-Tour mode
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayRafRef.current) cancelAnimationFrame(autoPlayRafRef.current);
      return;
    }
    const step = () => {
      const st = scrollTriggerRef.current;
      if (!st || window.scrollY >= st.end - 4) {
        setIsAutoPlaying(false);
        return;
      }
      window.scrollBy(0, 6);
      autoPlayRafRef.current = requestAnimationFrame(step);
    };
    autoPlayRafRef.current = requestAnimationFrame(step);
    return () => {
      if (autoPlayRafRef.current) cancelAnimationFrame(autoPlayRafRef.current);
    };
  }, [isAutoPlaying]);

  const jumpToChapter = (chapterIdx) => {
    setIsAutoPlaying(false);
    const st = scrollTriggerRef.current;
    const ch = CHAPTERS[chapterIdx];
    const midFrame = Math.round((ch.startFrame + ch.endFrame) / 2);
    if (!st) {
      targetFrameRef.current = midFrame;
      smoothFrameRef.current = midFrame;
      drawFrame(midFrame);
      setActiveChapterIdx(chapterIdx);
      return;
    }
    const targetProgress = midFrame / (TOTAL_FRAMES - 1);
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const chapter = CHAPTERS[activeChapterIdx];
  const isRightAligned = chapter.positionClass.includes('text-right');

  return (
    <section
      ref={sectionRef}
      aria-label="Megakem High-Rise Top-to-Bottom Architectural Scroll Tour"
      className="relative w-full h-screen min-h-[660px] bg-[#041220] text-white overflow-hidden select-none"
    >
      {/* INSTANT POSTER FALLBACK (Zero blank frame on initial load) */}
      <img
        src={`${FRAME_BASE}/frame_001.webp`}
        alt="Megakem Colombo High-Rise Architectural Tour"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* FULL-BLEED 60FPS INERTIAL FRAME-SCRUBBED CINEMA CANVAS */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* TOP-RIGHT AUTO-TOUR & HD LOADER CONTROLS (Clear of WhatsApp button & mobile text) */}
      <div className="absolute top-20 sm:top-24 right-4 sm:right-8 z-30 flex items-center gap-2">
        {readyPct < 100 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#041220]/75 backdrop-blur-xl border border-white/15 px-2.5 sm:px-3 py-1.5 font-mono text-[10px] font-bold text-white/80">
            HD {readyPct}%
          </span>
        )}
        <button
          type="button"
          onClick={() => setIsAutoPlaying((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] backdrop-blur-2xl border transition-all cursor-pointer shadow-lg ${
            isAutoPlaying
              ? 'bg-[#bdd630] text-[#041220] border-[#bdd630]'
              : 'bg-[#041220]/75 text-white border-white/20 hover:border-[#bdd630]/70'
          }`}
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" /> {t('pause')}
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#bdd630]" /> {t('autoTour')}
            </>
          )}
        </button>
      </div>

      {/* Subtle directional cinema scrims — pure readability with zero bulky cards */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#041220]/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#041220]/85 via-[#041220]/35 to-transparent" />
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${chapter.scrimClass}`}
      />

      {/* ARCHITECTURAL VERTICAL ELEVATION TELEMETRY RAIL (Desktop Right Edge) */}
      <aside
        aria-label="Building elevation levels"
        className="hidden xl:flex fixed-inside absolute right-5 top-1/2 -translate-y-1/2 z-20 flex-col items-end gap-2.5"
      >
        <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#bdd630] mb-1">
          {chapter.elevation}
        </div>
        <div className="relative flex flex-col items-end gap-2 py-2 pr-3 border-r border-white/20">
          {/* Active vertical progress bar along elevation rail */}
          <div
            className="absolute right-[-1px] top-0 w-[2px] bg-[#bdd630] transition-[height] duration-150"
            style={{ height: `${scrollPct}%` }}
          />
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`group flex items-center gap-2 text-right transition-all cursor-pointer ${
                  isActive ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                }`}
              >
                <span
                  className={`font-mono text-[9px] font-bold uppercase tracking-widest transition-colors ${
                    isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                  }`}
                >
                  {ch.elevation}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isActive ? 'w-3 h-[3px] bg-[#bdd630]' : 'w-1.5 h-[2px] bg-white/50'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* FRAMELESS CHOREOGRAPHED EDITORIAL TYPOGRAPHY (Clean bottom-left on mobile/tablet, choreographed corners on desktop) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter.id}
          initial={chapter.enterFrom}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute z-20 flex flex-col max-w-[calc(100%-2rem)] sm:max-w-md lg:max-w-lg ${chapter.positionClass}`}
          style={{ textShadow: '0 4px 28px rgba(4, 18, 32, 0.92), 0 1px 4px rgba(0, 0, 0, 0.8)' }}
        >
          {/* Architectural Eyebrow + Elevation + Optional Official Warranty Tag */}
          <div
            className={`flex flex-wrap items-center gap-2 mb-2 ${
              isRightAligned ? 'lg:flex-row-reverse' : 'lg:flex-row'
            }`}
          >
            <span className="w-6 sm:w-8 h-[2px] bg-[#bdd630]" />
            <span className="font-mono text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
              {chapter.badge}
            </span>
            <span className="font-mono text-[10px] font-bold text-white/65">
              • {chapter.elevation}
            </span>
            {chapter.warrantyTag && (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/45 px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#bdd630] backdrop-blur-md"
                style={{ textShadow: 'none' }}
              >
                <ShieldCheck className="w-3 h-3" />
                {chapter.warrantyTag}
              </span>
            )}
          </div>

          <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 mb-1">
            {chapter.zoneLabel}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.08]">
            {chapter.serviceTitle}
          </h1>

          <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-white/88 font-medium leading-relaxed max-w-md line-clamp-3 sm:line-clamp-none">
            {chapter.description}
          </p>

          {/* Whisper-light product tags + single crisp CTA */}
          <div
            className={`mt-3.5 sm:mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2 ${
              isRightAligned ? 'lg:justify-end' : 'lg:justify-start'
            }`}
          >
            {chapter.products.map((prod) => (
              <span
                key={prod}
                className="rounded-full bg-[#041220]/50 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold text-white/95"
              >
                {prod}
              </span>
            ))}
            <Link
              to={`/products/${chapter.categorySlug}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#bdd630] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#d2eb42] transition-colors shadow-lg"
              style={{ textShadow: 'none' }}
            >
              Explore <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            {chapter.showHotline && (
              <a
                href="tel:+94743102653"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white hover:bg-white/20 transition-colors"
                style={{ textShadow: 'none' }}
              >
                <PhoneCall className="w-3 h-3 text-[#bdd630]" />
                +94 74 310 2653
              </a>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* OPENING SCROLL GUIDANCE CUE (Fades out smoothly once user begins descending) */}
      <AnimatePresence>
        {scrollPct < 4 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5"
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">
              {t('scrollToDescend')}
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#bdd630]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LUXURY FLOATING BOTTOM CHAPTER DOCK */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-5 z-20 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pr-16 sm:pr-44 lg:pr-48 flex items-center justify-start lg:justify-center">
        <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar bg-[#041220]/70 backdrop-blur-2xl border border-white/15 rounded-full p-1 shadow-2xl max-w-full">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`relative px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive ? 'text-[#041220]' : 'text-white/70 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeChapterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#bdd630] -z-10"
                  />
                )}
                {ch.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ultra-thin architectural progress hairline */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-30">
        <div
          className="h-full bg-[#bdd630] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </section>
  );
}
