import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  CheckCircle2,
  PhoneCall,
  Layers,
  Wrench,
  Building2,
  Calculator,
  MessageCircle,
  Scale,
  Package,
  Compass,
  Gauge,
  Copy,
  Check,
} from 'lucide-react';
import { getProductDetails } from '../data/productCatalog';
import { getProductCutout } from '../data/cutoutMap';
import { subscribeCms, trackProductView } from '../data/cmsStore';
import { BRAND } from '../data/siteData';
import { useCompare } from '../context/CompareContext';
import { usePageSEO } from '../hooks/usePageSEO';
import ProductHero360Stage from '../components/ProductHero360Stage';
import ProductExecutionGuide from '../components/ProductExecutionGuide';
import ProductWhereToBuy from '../components/ProductWhereToBuy';

const CHAPTERS = [
  { id: 'section-hero', label: '01 360° Showcase' },
  { id: 'section-methodology', label: '02 Methodology' },
  { id: 'section-performance-zones', label: '03 Performance & Zones' },
  { id: 'section-estimator-specs', label: '04 Estimator & Specs' },
  { id: 'section-related', label: '05 Related' },
];

const PERF_SCORES = [98, 96, 95, 99];

/* ============================================================================
   ACT 03 — PINNED FULL-SCREEN SCROLL STAGE (Home Page Style):
   Beat A (0%–48%): Engineering Performance (Key Advantages + Animated Meters)
   Beat B (48%–100%): Recommended Application Areas (Interactive Zone Matrix)
============================================================================ */
function PerformanceAndZonesAct({ product, onJumpToEstimator }) {
  const sectionRef = useRef(null);
  const [beat, setBeat] = useState(0);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    setActiveZoneIdx(0);
  }, [product.id]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });

  const beatAOpacity = useTransform(smooth, [0, 0.36, 0.48], [1, 1, 0]);
  const beatAY = useTransform(smooth, [0, 0.36, 0.48], [0, 0, -48]);
  const beatAScale = useTransform(smooth, [0, 0.36, 0.48], [1, 1, 0.96]);

  const beatBOpacity = useTransform(smooth, [0.42, 0.56, 1], [0, 1, 1]);
  const beatBY = useTransform(smooth, [0.42, 0.56, 1], [48, 0, 0]);
  const beatBScale = useTransform(smooth, [0.42, 0.56, 1], [0.97, 1, 1]);

  const barScaleX = useTransform(smooth, [0, 1], [0, 1]);
  const orbY = useTransform(smooth, [0, 1], ['-10%', '18%']);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setBeat(v >= 0.46 ? 1 : 0);
    });
  }, [scrollYProgress]);

  const jumpToBeat = (targetBeat) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * (targetBeat === 0 ? 0.1 : 0.72),
      behavior: 'smooth',
    });
  };

  const activeZoneName = product.zones[activeZoneIdx] || product.zones[0];

  return (
    <section
      id="section-performance-zones"
      ref={sectionRef}
      className="relative py-12 lg:py-0 lg:h-[260vh] bg-[#041220] text-white"
    >
      <div className="lg:sticky lg:top-0 lg:h-[100dvh] w-full lg:overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#041220] via-[#0a2c4a] to-[#0d446c]">
        {/* Architectural blueprint grid + ambient hydrophobic glow */}
        <div className="absolute inset-0 bg-architectural-grid opacity-25 pointer-events-none" />
        <motion.div
          style={{ y: orbY }}
          className="pointer-events-none absolute -top-36 -right-24 w-[580px] h-[580px] rounded-full bg-[#05c3f5]/15 blur-[130px]"
        />
        <div className="pointer-events-none absolute -bottom-44 -left-24 w-[480px] h-[480px] rounded-full bg-[#bdd630]/10 blur-[130px]" />

        {/* Top Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#05c3f5] via-[#bdd630] to-[#05c3f5] z-30"
        />

        {/* Top Sub-Header Switcher (desktop only — mobile stacks both beats cleanly) */}
        <div className="hidden lg:flex relative z-20 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-22 items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            <span className="w-6 h-[2px] bg-[#05c3f5]" />
            <span>Act 03 • {beat === 0 ? 'Engineering Performance' : 'Recommended Application Areas'}</span>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 p-1">
            {[
              { id: 0, label: 'Performance' },
              { id: 1, label: 'Application Areas' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => jumpToBeat(b.id)}
                className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  beat === b.id ? 'bg-[#bdd630] text-[#041220]' : 'text-white/75 hover:text-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Center Cross-Fading Beats (Stacked cleanly on mobile) */}
        <div className="relative z-10 flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-center gap-10 lg:gap-0">
          {/* BEAT A: ENGINEERING PERFORMANCE */}
          <motion.div
            style={
              isDesktop
                ? { opacity: beatAOpacity, y: beatAY, scale: beatAScale, pointerEvents: beat === 0 ? 'auto' : 'none' }
                : undefined
            }
            className="lg:absolute lg:inset-x-8 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Key Advantages of {product.name}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/70">
                  Engineered for extreme Sri Lankan &amp; Maldives tropical, marine, and high-rise service classes.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-[11px] font-extrabold text-[#bdd630] self-start sm:self-auto">
                <Gauge className="w-3.5 h-3.5 text-[#05c3f5]" />
                Lab &amp; Field Verified
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.advantages.map((adv, idx) => {
                const score = PERF_SCORES[idx % PERF_SCORES.length];
                return (
                  <div
                    key={adv.title}
                    className="rounded-2xl bg-white/[0.07] backdrop-blur-xl border border-white/15 hover:border-[#05c3f5]/60 p-5 space-y-3 transition-colors shadow-xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                        <span>{adv.title}</span>
                      </div>
                      <span className="font-mono text-[10px] font-extrabold text-[#05c3f5] bg-white/10 px-2.5 py-0.5 rounded-full">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed">
                      {adv.detail}
                    </p>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${score}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#05c3f5] to-[#bdd630]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* BEAT B: RECOMMENDED APPLICATION AREAS */}
          <motion.div
            style={
              isDesktop
                ? { opacity: beatBOpacity, y: beatBY, scale: beatBScale, pointerEvents: beat === 1 ? 'auto' : 'none' }
                : undefined
            }
            className="lg:absolute lg:inset-x-8 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Where {product.name} Is Applied
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/70">
                  Select any structural zone below to inspect recommended field execution notes.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#05c3f5] font-bold">
                {product.zones.length} Recommended Zones
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {product.zones.map((zone, idx) => {
                const isSelected = idx === activeZoneIdx;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setActiveZoneIdx(idx)}
                    className={`text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-[#bdd630] text-[#041220] border-[#bdd630] shadow-[0_0_24px_rgba(189,214,48,0.28)]'
                        : 'bg-white/[0.07] text-white border-white/15 hover:bg-white/15 hover:border-[#05c3f5]/60'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-[#041220] text-[#bdd630]' : 'bg-white/10 text-[#05c3f5]'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold leading-snug">{zone}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Selected Zone Spec Callout */}
            <AnimatePresence mode="wait">
              {activeZoneName && (
                <motion.div
                  key={activeZoneName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-[#05c3f5]/35 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                      <Compass className="w-3.5 h-3.5 text-[#05c3f5]" />
                      Zone Spec Focus — {activeZoneName}
                    </div>
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                      Apply <strong>{product.name}</strong> in 2 cross-directional coats over a clean SSD substrate for optimal durability in <strong>{activeZoneName}</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onJumpToEstimator}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#bdd630] hover:bg-[#cbe33c] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#041220] shrink-0 cursor-pointer transition-colors"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Estimate Quantity ↓
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="relative z-20 pb-5 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
          Scroll to continue • {beat === 0 ? 'Next: Application Areas' : 'Next: Instant Estimator'}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   ACT 04 — PINNED FULL-SCREEN SCROLL STAGE (Home Page Style):
   Beat A (0%–52%): Instant Quantity Estimator (Slider + Live Pack Stack)
   Beat B (52%–100%): Technical Specifications & Turnkey Engineering Service
============================================================================ */
function EstimatorAndSpecsAct({ product, toggleCompare, isInCompare }) {
  const sectionRef = useRef(null);
  const [beat, setBeat] = useState(0);
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  const [unit, setUnit] = useState('m2');
  const [coats, setCoats] = useState(() => Number(product?.defaultCoats) || 2);

  const materialUnit = product?.coverageUnit || 'kg';
  const kgPerM2PerCoat =
    Number(product?.coverageRate) ||
    (product?.categorySlug === 'tile-adhesives-wall-putty-and-plaster-products' ? 3.5 : 1.0);

  const packOptions = useMemo(() => {
    if (product?.sizeLineup && product.sizeLineup.length > 0) {
      const valid = product.sizeLineup
        .filter((s) => s.sortValue > 0 && s.sortValue <= 250)
        .map((s) => ({ label: s.sizeLabel, weight: s.sortValue }));
      if (valid.length > 0) return valid;
    }

    // Parse pack sizes directly from official product.packSize string (e.g. "600 ml Sausage", "1 kg · 4 kg", "1m × 10m Rolls")
    const packStr = String(product?.packSize || '');
    if (/1m\s*[×x]\s*10m/i.test(packStr)) {
      return [{ label: '10 m² Roll (1m × 10m)', weight: 10 }];
    }
    const parsed = [];
    const seen = new Set();
    const regex = /(\d+(?:\.\d+)?)\s*(kg|g|l|ltr|ml)\b/gi;
    let m;
    while ((m = regex.exec(packStr)) !== null) {
      const num = parseFloat(m[1]);
      const rawU = m[2].toLowerCase();
      const normU = rawU === 'ltr' || rawU === 'l' ? 'L' : rawU;
      const weight = rawU === 'g' || rawU === 'ml' ? num / 1000 : num;
      const key = `${num}_${normU}`;
      if (weight > 0 && weight <= 250 && !seen.has(key)) {
        seen.add(key);
        parsed.push({ label: `${num} ${normU}`, weight });
      }
    }
    if (parsed.length > 0) {
      return parsed.sort((a, b) => a.weight - b.weight);
    }

    if (materialUnit === 'L') {
      return [
        { label: '4 L', weight: 4 },
        { label: '20 L', weight: 20 },
      ];
    }
    return [
      { label: '5 kg', weight: 5 },
      { label: '20 kg', weight: 20 },
      { label: '25 kg', weight: 25 },
    ];
  }, [product?.id, product?.sizeLineup, product?.packSize, materialUnit]);

  const computeOnePackArea = (packWeight, coatCount, unitType) => {
    const w = Math.max(0.1, Number(packWeight) || 20);
    const m2 = w / Math.max(0.01, kgPerM2PerCoat * Math.max(1, coatCount));
    const val = unitType === 'm2' ? m2 : m2 / 0.092903;
    return val >= 10 ? Math.floor(val * 10) / 10 : Math.max(0.5, Math.floor(val * 10) / 10);
  };

  const defaultPackWeight =
    packOptions.length > 0 ? packOptions[packOptions.length - 1].weight : 20;

  const [selectedPackKg, setSelectedPackKg] = useState(defaultPackWeight);
  const [area, setArea] = useState(() =>
    computeOnePackArea(defaultPackWeight, Number(product?.defaultCoats) || 2, 'm2')
  );

  useEffect(() => {
    const nextCoats = Number(product?.defaultCoats) || 2;
    const nextPack = packOptions.length > 0 ? packOptions[packOptions.length - 1].weight : 20;
    setCoats(nextCoats);
    setSelectedPackKg(nextPack);
    setArea(computeOnePackArea(nextPack, nextCoats, unit));
  }, [product?.id, product?.defaultCoats, packOptions]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });

  const beatAOpacity = useTransform(smooth, [0, 0.4, 0.52], [1, 1, 0]);
  const beatAY = useTransform(smooth, [0, 0.4, 0.52], [0, 0, -48]);

  const beatBOpacity = useTransform(smooth, [0.46, 0.58, 1], [0, 1, 1]);
  const beatBY = useTransform(smooth, [0.46, 0.58, 1], [48, 0, 0]);

  const barScaleX = useTransform(smooth, [0, 1], [0, 1]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setBeat(v >= 0.5 ? 1 : 0);
    });
  }, [scrollYProgress]);

  const jumpToBeat = (targetBeat) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * (targetBeat === 0 ? 0.08 : 0.78),
      behavior: 'smooth',
    });
  };

  const areaInM2 =
    unit === 'm2' ? Math.max(0, Number(area) || 0) : Math.max(0, (Number(area) || 0) * 0.092903);
  const rawMaterialEstimate = areaInM2 * kgPerM2PerCoat * coats;
  const totalMaterialEstimate =
    rawMaterialEstimate < 1
      ? Math.round(rawMaterialEstimate * 100) / 100
      : rawMaterialEstimate < 10
        ? Math.round(rawMaterialEstimate * 10) / 10
        : Math.ceil(rawMaterialEstimate);
  const effectivePackWeight = Math.max(0.1, Number(selectedPackKg) || 20);
  const onePackM2 = Math.round((effectivePackWeight / Math.max(0.01, kgPerM2PerCoat * coats)) * 10) / 10;
  const onePackSqFt = Math.round(onePackM2 / 0.092903);
  const tdsRecommendedCoats = Number(product?.defaultCoats) || 2;
  const packsEstimate = Math.max(1, Math.ceil((rawMaterialEstimate - 1e-6) / effectivePackWeight));
  const selectedPackLabel =
    packOptions.find((p) => p.weight === selectedPackKg)?.label || `${effectivePackWeight} ${materialUnit}`;
  const visualPackCount = Math.min(12, packsEstimate);

  const whatsappEstimateMsg = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, I need a quotation for ${product.name} covering approx. ${area} ${
      unit === 'm2' ? 'm²' : 'sq.ft'
    } (${coats} ${coats === 1 ? 'coat' : 'coats'}, est. ~${totalMaterialEstimate} ${materialUnit} / ~${packsEstimate} × ${selectedPackLabel} packs).`
  )}`;

  return (
    <section
      id="section-estimator-specs"
      ref={sectionRef}
      className="relative py-12 lg:py-0 lg:h-[240vh] bg-[#f3f7fb]"
    >
      <div className="lg:sticky lg:top-0 lg:h-[100dvh] w-full lg:overflow-hidden flex flex-col justify-between">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0d446c] via-[#05c3f5] to-[#bdd630] z-30"
        />

        {/* Top Switcher (desktop only — mobile stacks Estimator & Specs cleanly) */}
        <div className="hidden lg:flex relative z-20 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-22 items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
            <span className="w-6 h-[2px] bg-[#bdd630]" />
            <span>Act 04 • {beat === 0 ? 'Instant Quantity Estimator' : 'Technical Specifications & Turnkey'}</span>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 p-1 shadow-xs">
            {[
              { id: 0, label: 'Estimator' },
              { id: 1, label: 'Specs & Service' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => jumpToBeat(b.id)}
                className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  beat === b.id ? 'bg-[#0d446c] text-[#bdd630]' : 'text-slate-600 hover:text-[#0d446c]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Center Cross-Fading Beats (Stacked cleanly on mobile) */}
        <div className="relative z-10 flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-center gap-8 lg:gap-0">
          {/* BEAT A: INSTANT QUANTITY ESTIMATOR */}
          <motion.div
            style={
              isDesktop
                ? { opacity: beatAOpacity, y: beatAY, pointerEvents: beat === 0 ? 'auto' : 'none' }
                : undefined
            }
            className="lg:absolute lg:inset-x-8 rounded-[24px] sm:rounded-[28px] bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-3xl font-extrabold text-[#0d446c] tracking-tight">
                  Coverage Calculator for {product.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {product.coverageNote || 'Drag the slider or select your preferred pack size to calculate exact site material quantities.'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" />
              </div>
            </div>

            {/* 1-Pack Official TDS Quick-Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-2xl bg-[#0d446c]/[0.04] border border-[#0d446c]/12 p-3">
              <div className="flex flex-col justify-center px-2 py-1">
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#194da0]">
                  1 Pack ({selectedPackLabel}) Covers
                </span>
                <div className="mt-0.5 text-sm sm:text-base font-extrabold text-[#0d446c] tabular-nums">
                  {onePackM2.toLocaleString()} m² <span className="text-slate-400 font-bold text-xs">({onePackSqFt.toLocaleString()} sq.ft)</span>
                </div>
                {product.linearNote && (
                  <span className="text-[10px] font-bold text-[#194da0] mt-0.5">
                    {product.linearNote}
                  </span>
                )}
              </div>
              <div className="flex flex-col justify-center px-2 py-1 sm:border-l border-slate-200">
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#194da0]">
                  TDS Recommended Coats
                </span>
                <div className="mt-0.5 text-sm sm:text-base font-extrabold text-[#0d446c]">
                  {tdsRecommendedCoats} {tdsRecommendedCoats === 1 ? 'Coat' : 'Coats'}
                  <span className="ml-1.5 text-[10px] font-bold text-slate-500">
                    ({kgPerM2PerCoat} {materialUnit}/m²/coat)
                  </span>
                </div>
              </div>
              <div className="flex items-center sm:justify-end px-2 py-1 sm:border-l border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setCoats(tdsRecommendedCoats);
                    setArea(computeOnePackArea(effectivePackWeight, tdsRecommendedCoats, unit));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 hover:border-[#194da0] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] hover:text-[#194da0] transition-colors cursor-pointer"
                >
                  Reset to 1 Pack ({selectedPackLabel})
                </button>
              </div>
            </div>

            {/* Interactive Range Slider */}
            <div className="rounded-2xl bg-[#f5f8fc] border border-slate-200/80 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c]">
                  Surface Area <span className="text-slate-400 font-semibold normal-case">(1 × {selectedPackLabel} ≈ {onePackM2} m²)</span>
                </span>
                <span className="font-mono text-sm font-extrabold text-[#194da0] tabular-nums">
                  {Number(area || 0).toLocaleString()} {unit === 'm2' ? 'm²' : 'sq.ft'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max={unit === 'm2' ? '2000' : '20000'}
                step={unit === 'm2' ? '1' : '10'}
                value={Math.min(Number(area) || 1, unit === 'm2' ? 2000 : 20000)}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-[#194da0] cursor-pointer h-2 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Exact Area
                </label>
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Unit
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'm2', label: 'm²' },
                    { id: 'sqft', label: 'sq.ft' },
                  ].map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        if (u.id === unit) return;
                        const currentVal = Number(area) || 0;
                        const converted =
                          u.id === 'sqft'
                            ? Math.round((currentVal / 0.092903) * 10) / 10
                            : Math.round(currentVal * 0.092903 * 10) / 10;
                        setUnit(u.id);
                        setArea(converted);
                      }}
                      className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer ${
                        unit === u.id
                          ? 'bg-[#0d446c] text-[#bdd630]'
                          : 'bg-[#f3f7fb] text-[#0d446c] border border-slate-200'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Coats
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[1, 2, 3].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCoats(c)}
                      className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer ${
                        coats === c
                          ? 'bg-[#0d446c] text-[#bdd630]'
                          : 'bg-[#f3f7fb] text-[#0d446c] border border-slate-200'
                      }`}
                    >
                      {c}x
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Pack Size
                </label>
                <select
                  value={selectedPackKg}
                  onChange={(e) => {
                    const nextW = Number(e.target.value);
                    setSelectedPackKg(nextW);
                    setArea(computeOnePackArea(nextW, coats, unit));
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                >
                  {packOptions.map((p) => (
                    <option key={p.label} value={p.weight}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Result Panel with Visual Pack Load */}
            <div className="rounded-2xl bg-gradient-to-br from-[#07213b] to-[#0d446c] text-white p-5 space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <div>
                    <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#05c3f5]">
                      Est. Material
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      ~{totalMaterialEstimate.toLocaleString()} {materialUnit}
                    </div>
                  </div>
                  <div className="w-px h-10 bg-white/15" />
                  <div>
                    <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#bdd630]">
                      Units ({selectedPackLabel})
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#bdd630] tabular-nums">
                      {packsEstimate} {packsEstimate === 1 ? 'Pack' : 'Packs'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const summary = [
                        `MEGAKEM TECHNICAL SPEC SUMMARY`,
                        `Product: ${product.name}`,
                        `Category: ${product.category}`,
                        `Pack Sizes: ${product.packSize}`,
                        `TDS Rate: ${kgPerM2PerCoat} ${materialUnit}/m²/coat (${tdsRecommendedCoats} recommended coats)`,
                        `1 Pack (${selectedPackLabel}) Covers: ~${onePackM2} m² (${onePackSqFt} sq.ft)`,
                        `Current Estimate (${area} ${unit === 'm2' ? 'm²' : 'sq.ft'}, ${coats} coats): ~${totalMaterialEstimate} ${materialUnit} (${packsEstimate} × ${selectedPackLabel})`,
                        product.tdsUrl ? `TDS PDF: ${product.tdsUrl}` : '',
                        `Link: ${window.location.href}`,
                      ]
                        .filter(Boolean)
                        .join('\n');
                      navigator.clipboard?.writeText(summary);
                      setCopiedSpec(true);
                      setTimeout(() => setCopiedSpec(false), 2400);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 px-4 py-2.5 text-xs font-extrabold text-white transition-colors cursor-pointer"
                  >
                    {copiedSpec ? <Check className="w-3.5 h-3.5 text-[#bdd630]" /> : <Copy className="w-3.5 h-3.5 text-[#05c3f5]" />}
                    {copiedSpec ? 'Spec Copied!' : 'Copy Spec'}
                  </button>
                  <a
                    href={whatsappEstimateMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1fb858] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Estimate to WhatsApp
                  </a>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/15 flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/60 mr-1">
                  Visual Load:
                </span>
                {Array.from({ length: visualPackCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/12 border border-[#05c3f5]/35 text-[#bdd630]"
                  >
                    <Package className="w-3 h-3" />
                  </span>
                ))}
                {packsEstimate > 12 && (
                  <span className="rounded-full bg-[#bdd630] text-[#041220] px-2 py-0.5 text-[10px] font-extrabold">
                    +{packsEstimate - 12} more
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* BEAT B: OFFICIAL SPECIFICATIONS & TURNKEY ENGINEERING */}
          <motion.div
            style={
              isDesktop
                ? { opacity: beatBOpacity, y: beatBY, pointerEvents: beat === 1 ? 'auto' : 'none' }
                : undefined
            }
            className="lg:absolute lg:inset-x-8 space-y-4"
          >
            <div className="rounded-[28px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xl space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#194da0]/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#194da0] mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  {product.category}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0d446c] tracking-tight">
                  {product.name} — Official Specification
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {product.overview}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
                {[
                  { label: 'Pack Size', value: product.packSize },
                  { label: 'Color / Finish', value: product.colors },
                  { label: 'Origin', value: product.origin },
                  { label: 'Standard', value: product.standard },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl bg-[#f5f7fa] border border-slate-200/75 px-3.5 py-2.5"
                  >
                    <div className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                      {spec.label}
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-[#051627] leading-snug">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {product.tdsUrl && (
                  <a
                    href={product.tdsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white hover:bg-[#194da0] transition-colors shadow-md"
                  >
                    <FileDown className="w-4 h-4 text-[#bdd630]" />
                    Download TDS
                  </a>
                )}
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0d446c] hover:bg-[#cbe33c] transition-colors shadow-sm"
                >
                  Request Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] cursor-pointer ${
                    isInCompare(product.id)
                      ? 'bg-[#05c3f5]/25 border-[#05c3f5] text-[#0d446c]'
                      : 'border-[#0d446c]/25 text-[#0d446c] hover:border-[#05c3f5]'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5 text-[#194da0]" />
                  {isInCompare(product.id) ? 'Comparing ✓' : 'Compare'}
                </button>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0d446c]/25 px-4 py-2.5 text-xs font-bold text-[#0d446c] hover:border-[#194da0]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#194da0]" />
                  Spec Desk
                </a>
              </div>
            </div>

            {/* Integrated Turnkey Engineering Banner */}
            <div className="rounded-[24px] bg-gradient-to-r from-[#0d446c] via-[#134785] to-[#194da0] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                  <Wrench className="w-3.5 h-3.5" />
                  Turnkey Engineering Application
                </div>
                <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
                  Need certified installation for {product.name}?
                </h3>
                <p className="text-xs text-white/80">
                  Installed with warranty by our <strong className="text-white">{product.linkedService}</strong> division.
                </p>
              </div>
              <Link
                to="/our-services"
                className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0d446c] hover:bg-[#cbe33c] transition-colors shrink-0"
              >
                View Services <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="relative z-20 pb-5 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
          Scroll to continue • {beat === 0 ? 'Next: Official Specs & Service' : 'Next: Related Products'}
        </div>
      </div>
    </section>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [cmsTick, setCmsTick] = useState(0);
  const { toggleCompare, isInCompare } = useCompare();
  const [activeChapter, setActiveChapter] = useState('section-hero');

  useEffect(() => {
    return subscribeCms(() => setCmsTick((t) => t + 1));
  }, []);

  const product = useMemo(() => getProductDetails(id), [id, cmsTick]);

  const seoJsonLd = useMemo(() => {
    if (!product) return null;
    const prodUrl = `https://megakemglobal.com/product/${product.id}`;
    const absImg = product.image?.startsWith('http')
      ? product.image
      : `https://megakemglobal.com${product.image || ''}`;
    const rateText = `${product.coverageRate || 1} ${product.coverageUnit || 'kg'}/m² per coat (${product.defaultCoats || 2} recommended coats)`;

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: product.name,
          sku: product.productNo || product.id,
          category: product.category,
          description:
            product.overview ||
            `${product.name} — ISO 9001:2015 & ECO Label certified construction chemical by Megakem Lanka (Pvt) Ltd.`,
          image: absImg,
          url: prodUrl,
          brand: { '@type': 'Brand', name: 'MEGAKEM' },
          manufacturer: {
            '@type': 'Organization',
            name: 'Megakem Lanka (Pvt) Ltd',
            url: 'https://megakemglobal.com',
          },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Pack Sizes', value: product.packSize },
            { '@type': 'PropertyValue', name: 'TDS Coverage Rate', value: rateText },
            { '@type': 'PropertyValue', name: 'Origin', value: product.origin },
            { '@type': 'PropertyValue', name: 'Quality Standard', value: product.standard },
          ],
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'LKR',
            areaServed: ['Sri Lanka', 'Maldives'],
            seller: { '@type': 'Organization', name: 'Megakem Lanka (Pvt) Ltd' },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://megakemglobal.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://megakemglobal.com/our-products' },
            {
              '@type': 'ListItem',
              position: 3,
              name: product.category,
              item: `https://megakemglobal.com/products/${product.categorySlug}`,
            },
            { '@type': 'ListItem', position: 4, name: product.name, item: prodUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What is the coverage rate and recommended coats for ${product.name}?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: product.coverageNote || `Nominal coverage for ${product.name} is ${rateText}.`,
              },
            },
            {
              '@type': 'Question',
              name: `What pack sizes is ${product.name} available in Sri Lanka?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${product.name} is supplied in ${product.packSize} across Megakem's 89+ authorized hardware & dealership outlets island-wide.`,
              },
            },
            {
              '@type': 'Question',
              name: `Where is ${product.name} recommended to be used?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${product.name} is engineered for ${(product.zones || []).join(', ')}.`,
              },
            },
          ],
        },
      ],
    };
  }, [product]);

  usePageSEO({
    title: product ? `${product.name} (${product.packSize}) — MEGAKEM Sri Lanka` : undefined,
    description: product
      ? `${product.name} by Megakem: ${product.overview} Available in ${product.packSize}. ${product.coverageNote || ''}`
      : undefined,
    keywords: product
      ? `${product.name}, Megakem, ${product.category}, construction chemicals Sri Lanka, waterproofing Sri Lanka, ${product.packSize}`
      : undefined,
    image: product?.image,
    type: 'product',
    canonicalPath: product ? `/product/${product.id}` : undefined,
    jsonLd: seoJsonLd,
  });

  useEffect(() => {
    if (product) trackProductView(product);
  }, [product?.id]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= y) current = ch.id;
      }
      setActiveChapter(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!product) {
    return <Navigate to="/our-products" replace />;
  }

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCardTilt = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardReset = (e) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div className="bg-white overflow-x-clip relative pb-16 md:pb-0">

      {/* HOME-PAGE-STYLE RIGHT-SIDE ACT RAIL */}
      <nav
        aria-label="Product acts"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2 rounded-full bg-[#07213b]/80 backdrop-blur-xl border border-white/15 px-2.5 py-3 shadow-2xl"
      >
        {CHAPTERS.map((ch) => {
          const isCurrent = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              title={ch.label}
              className="group relative flex items-center justify-center w-6 h-6 cursor-pointer"
            >
              <span
                className={`rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-3 h-3 bg-[#bdd630] shadow-[0_0_12px_#bdd630]'
                    : 'w-2 h-2 bg-white/35 group-hover:bg-[#05c3f5]'
                }`}
              />
              <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full bg-[#041220] border border-white/15 px-2.5 py-1 text-[10px] font-extrabold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                {ch.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ACT 01 — PINNED 360° PRODUCT PODIUM & TECHNICAL DOSSIER */}
      <div id="section-hero">
        <ProductHero360Stage product={product} />
      </div>

      {/* ACT 02 — PINNED SCROLL-DRIVEN 4-STEP APPLICATION METHODOLOGY */}
      <ProductExecutionGuide product={product} />

      {/* ACT 03 — PINNED SCROLL-DRIVEN PERFORMANCE & APPLICATION ZONES */}
      <PerformanceAndZonesAct
        product={product}
        onJumpToEstimator={() => scrollToSection('section-estimator-specs')}
      />

      {/* ACT 04 — PINNED SCROLL-DRIVEN ESTIMATOR & SPECIFICATIONS */}
      <EstimatorAndSpecsAct
        product={product}
        toggleCompare={toggleCompare}
        isInCompare={isInCompare}
      />

      {/* ACT 04B — WHERE TO BUY: NEAREST AUTHORIZED MEGAKEM STOCKISTS (#3) */}
      <ProductWhereToBuy productName={product.name} />

      {/* ACT 05 — RELATED MEGAKEM PRODUCTS */}
      {product.related.length > 0 && (
        <section id="section-related" className="py-20 bg-[#f5f7fa] border-t border-slate-200/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                  Act 05 • Same System Family
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#051627] tracking-tight">
                  Related Megakem Products
                </h2>
              </div>
              <Link
                to="/our-products"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#051627] hover:text-[#194da0]"
              >
                Browse All Products <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {product.related.map((rel, idx) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                >
                  <Link
                    to={`/product/${rel.id}`}
                    onMouseMove={handleCardTilt}
                    onMouseLeave={handleCardReset}
                    style={{ transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    className="group h-full rounded-[24px] bg-white border border-slate-200/90 overflow-hidden hover:shadow-2xl hover:border-[#05c3f5]/70 flex flex-col"
                  >
                    <div className="h-44 bg-[#f8fafd] p-5 flex items-center justify-center border-b border-slate-100">
                      <img
                        src={getProductCutout(rel.image)}
                        alt={rel.name}
                        className={`max-h-full max-w-full transition-transform duration-500 group-hover:scale-108 ${
                          rel.hasProductPhoto
                            ? 'object-contain drop-shadow-md'
                            : 'w-full h-full object-cover rounded-xl'
                        }`}
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#194da0]">
                          {rel.category}
                        </div>
                        <h3 className="mt-1 text-sm font-extrabold text-[#051627] group-hover:text-[#194da0] transition-colors">
                          {rel.name}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#051627] group-hover:text-[#194da0]">
                        View Product Details <ArrowUpRight className="w-3.5 h-3.5 text-[#bdd630]" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* MOBILE STICKY QUICK-ACTION BAR (#9) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#061c33]/95 backdrop-blur-xl border-t border-white/15 px-3 py-2.5 flex items-center gap-2 shadow-[0_-8px_24px_rgba(4,18,32,0.45)]">
        {product.tdsUrl && (
          <a
            href={product.tdsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/12 border border-white/20 py-2 text-[11px] font-extrabold text-white"
          >
            <FileDown className="w-3.5 h-3.5 text-[#bdd630]" /> TDS
          </a>
        )}
        <button
          type="button"
          onClick={() => scrollToSection('section-estimator-specs')}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#bdd630] py-2 text-[11px] font-extrabold text-[#041220] cursor-pointer"
        >
          <Calculator className="w-3.5 h-3.5" /> Estimate
        </button>
        <a
          href={`https://wa.me/94777535755?text=${encodeURIComponent(`Hello Megakem Technical Desk, I need advice on ${product.name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-2 text-[11px] font-extrabold text-white"
        >
          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
