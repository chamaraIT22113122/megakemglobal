import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import {
  ArrowLeft,
  FileDown,
  MessageCircle,
  Scale,
  ShieldCheck,
  Package,
  MapPin,
  CheckCircle2,
  Palette,
  Check,
} from 'lucide-react';
import { BRAND } from '../data/siteData';
import { getProductCutout } from '../data/cutoutMap';
import { useCompare } from '../context/CompareContext';
import { useTransparentProductImage } from '../hooks/useTransparentProductImage';

const BEATS = [
  { id: 0, label: '01 Podium Reveal', target: 0.02 },
  { id: 1, label: '02 360° Showcase', target: 0.44 },
  { id: 2, label: '03 Technical Dossier', target: 0.86 },
];

export default function ProductHero360Stage({ product }) {
  const stageRef = useRef(null);
  const { toggleCompare, isInCompare } = useCompare();

  const colorOptions = product.colorOptions || [];
  const [selectedColor, setSelectedColor] = useState(() =>
    colorOptions.length > 0 ? colorOptions[0].name : null
  );
  const [selectedSizeKey, setSelectedSizeKey] = useState(null);

  useEffect(() => {
    const cols = product.colorOptions || [];
    setSelectedColor(cols.length > 0 ? cols[0].name : null);
    setSelectedSizeKey(null);
  }, [product.id]);

  const activeSizeLineup = useMemo(() => {
    if (selectedColor && colorOptions.length > 0) {
      const match = colorOptions.find((c) => c.name === selectedColor);
      if (match && match.variants && match.variants.length > 0) {
        return match.variants;
      }
    }
    return product.sizeLineup || [];
  }, [selectedColor, colorOptions, product.sizeLineup]);

  const activeVariant = useMemo(() => {
    if (!selectedSizeKey || activeSizeLineup.length === 0) return null;
    return activeSizeLineup.find((v) => v.sizeKey === selectedSizeKey) || null;
  }, [selectedSizeKey, activeSizeLineup]);

  const displayImage = activeVariant?.image || product.image;
  const transparentSrc = useTransparentProductImage(displayImage, true);

  const [manualSpin, setManualSpin] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const dragStartX = useRef(null);
  const dragBaseSpin = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // Quick 360° intro spin immediately when a product page opens
  useEffect(() => {
    setManualSpin(0);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setManualSpin(360);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [product.id]);

  // Mouse-reactive studio lighting & 3D depth parallax (pure GPU MotionValues, zero re-renders)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 110, damping: 20, mass: 0.4 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 110, damping: 20, mass: 0.4 });
  const mouseTiltY = useTransform(smoothMouseX, [-1, 1], [-8, 8]);
  const mouseTiltX = useTransform(smoothMouseY, [-1, 1], [5, -5]);
  const beamShiftX = useTransform(smoothMouseX, [-1, 1], [-24, 24]);
  const beamSkewX = useTransform(smoothMouseX, [-1, 1], [6, -6]);
  const sheenX = useTransform(smoothMouseX, [-1, 1], [-40, 40]);

  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(Math.max(-1, Math.min(1, nx)));
    rawMouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleStageMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 88,
    damping: 22,
    mass: 0.35,
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (v < 0.28) setActiveBeat(0);
      else if (v < 0.65) setActiveBeat(1);
      else setActiveBeat(2);
    });
  }, [scrollYProgress]);

  // Hydro-Portal Teleport Scroll Choreography:
  // 0.00 -> 0.08: Product lands dead-center with hydro-ripple shockwave + quick 360° intro spin
  // 0.08 -> 0.25: Spotlight narrows, cyan/lime scan-line sweeps DOWN, product dissolves into luminous droplets (blur + fade)
  // 0.26 -> 0.31: While invisible, podium teleports cleanly to the right-side corner (28%)
  // 0.33 -> 0.60: Scan-line sweeps UP, hydro-ripple pulses, product re-materializes & spins 360° in the right-side corner
  const stageOpacity = useTransform(
    smooth,
    [0, 0.08, 0.24, 0.33, 0.52, 1],
    isMobile ? [1, 1, 0, 0, 0, 0] : [1, 1, 0, 0, 1, 1]
  );
  const stageX = useTransform(
    smooth,
    [0, 0.26, 0.31, 1],
    isMobile ? ['0%', '0%', '0%', '0%'] : ['0%', '0%', '28%', '28%']
  );
  const stageScale = useTransform(smooth, [0, 0.08, 0.24, 0.33, 0.54, 1], [1, 1, 0.86, 0.84, 0.94, 0.94]);
  const productFilter = useTransform(
    smooth,
    [0, 0.08, 0.24, 0.33, 0.52, 1],
    ['blur(0px)', 'blur(0px)', 'blur(10px)', 'blur(10px)', 'blur(0px)', 'blur(0px)']
  );
  const scrollRotateX = useTransform(smooth, [0, 0.34, 0.54, 0.9], [2, 0, -2, 1]);
  const ringRotate = useTransform(smooth, [0, 1], [0, 180]);

  // Overhead Spotlight Beam narrowing & pulsing during teleport
  const beamScaleX = useTransform(smooth, [0, 0.08, 0.22, 0.35, 0.55, 1], [1, 1, 0.36, 0.36, 1, 1]);
  const beamOpacity = useTransform(smooth, [0, 0.08, 0.20, 0.27, 0.36, 0.55, 1], [0.3, 0.3, 0.75, 0.15, 0.78, 0.32, 0.3]);

  // Podium Hydro-Ripple Ring on Right-Side Re-Materialization
  const portalRippleOpacity = useTransform(smooth, [0.32, 0.40, 0.56], [0, 0.85, 0]);
  const portalRippleScale = useTransform(smooth, [0.32, 0.56], [0.45, 1.85]);

  const introOpacity = useTransform(smooth, [0, 0.08, 0.22], [1, 1, 0]);
  const introY = useTransform(smooth, [0, 0.24], [0, -28]);

  const infoOpacity = useTransform(smooth, [0.34, 0.52, 1], [0, 1, 1]);
  const infoX = useTransform(smooth, [0.34, 0.52], [-36, 0]);

  const jumpToBeat = (target) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + scrollable * target, behavior: 'smooth' });
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    dragBaseSpin.current = manualSpin;
  };

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    setManualSpin(dragBaseSpin.current + delta * 0.85);
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const whatsappUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, I would like technical advice and pricing for ${product.name} (${product.category}).`
  )}`;

  const highlights = (product.benefits || product.applications || []).slice(0, 3);

  // Dedicated native mobile flagship hero (< 768px): clean 3D podium showcase + full dossier stacked vertically with zero scroll-trap or overlap
  if (isMobile) {
    return (
      <section className="relative bg-[radial-gradient(ellipse_at_50%_20%,#0f4574_0%,#07213b_48%,#030d18_100%)] text-white pt-20 pb-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

        {/* Breadcrumb + Back */}
        <div className="relative z-20 flex items-center justify-between gap-2 text-[11px] text-white/70 mb-4">
          <Link to="/our-products" className="inline-flex items-center gap-1 font-bold text-[#bdd630]">
            <ArrowLeft className="w-3.5 h-3.5" /> All Products
          </Link>
          <span className="truncate max-w-[60%] text-right text-white/60">{product.category}</span>
        </div>

        {/* Title Header */}
        <div className="relative z-20 text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#041220]/70 border border-[#05c3f5]/35 px-3 py-1 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
            <ShieldCheck className="w-3 h-3 text-[#05c3f5]" />
            ISO 9001:2015 Certified
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
            {product.name}
          </h1>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#05c3f5]/85">
            Tap or Drag Product to Rotate 360°
          </p>
        </div>

        {/* Interactive 3D Podium Showcase */}
        <div className="relative z-20 mt-4 mb-6 flex flex-col items-center justify-center" style={{ perspective: 1200 }}>
          <motion.div
            key={`mob-intro-${product.id}`}
            initial={{ y: -18, opacity: 0, scale: 0.92 }}
            animate={{ rotateY: manualSpin, y: [0, -5, 0], opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 0.4 },
              rotateY: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 4.0, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ transformStyle: 'preserve-3d' }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onClick={() => setManualSpin((s) => s + 360)}
            className="relative z-20 cursor-grab active:cursor-grabbing select-none"
          >
            <img
              src={transparentSrc}
              alt={product.name}
              draggable={false}
              className={`h-[200px] w-auto max-w-[240px] drop-shadow-[0_20px_26px_rgba(0,0,0,0.7)] ${
                product.hasProductPhoto ? 'object-contain' : 'object-cover rounded-2xl border border-white/20'
              }`}
            />
          </motion.div>

          {/* Illuminated Podium Base + Reflection */}
          <div aria-hidden="true" className="relative -mt-3 flex flex-col items-center pointer-events-none">
            <div className="relative z-20 w-[210px] h-[36px] rounded-[50%] border border-[#05c3f5]/60 overflow-hidden shadow-[0_0_24px_rgba(5,195,245,0.3)]"
              style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(25,77,160,0.9) 0%, rgba(13,68,108,0.95) 60%, rgba(4,18,32,0.98) 100%)' }}
            >
              <div className="absolute inset-[5px] rounded-[50%] border border-[#bdd630]/35" />
            </div>
            <div className="relative z-10 -mt-[18px] w-[210px] h-[36px] rounded-b-[50%] border-x border-b border-[#05c3f5]/35 shadow-xl"
              style={{ background: 'linear-gradient(90deg, #041220 0%, #0d3a63 26%, #194da0 50%, #0a2d4f 76%, #030d18 100%)' }}
            >
              <div className="absolute inset-x-0 bottom-1.5 text-center font-mono text-[8px] font-extrabold uppercase tracking-[0.35em] text-[#bdd630]/60">
                MEGAKEM
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Technical Dossier Card */}
        <div className="relative z-20 rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-4 space-y-4">
          <p className="text-xs text-white/85 leading-relaxed">{product.overview || product.summary}</p>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/[0.06] border border-white/12 p-3">
              <div className="flex items-center gap-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                <Package className="w-3 h-3" /> Pack Sizes
              </div>
              <div className="mt-1 text-xs font-bold text-white">{product.packSize}</div>
            </div>
            <div className="rounded-xl bg-white/[0.06] border border-white/12 p-3">
              <div className="flex items-center gap-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#05c3f5]">
                <MapPin className="w-3 h-3" /> Origin
              </div>
              <div className="mt-1 text-xs font-bold text-white">{product.origin}</div>
            </div>
          </div>

          {activeSizeLineup.length > 0 && (
            <div className="space-y-2">
              <div className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#bdd630]">
                All Pack Sizes (Tap to Preview)
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {activeSizeLineup.map((v) => {
                  const isActive = activeVariant ? activeVariant.sizeKey === v.sizeKey : v.image === displayImage;
                  return (
                    <button
                      key={v.sizeKey}
                      type="button"
                      onClick={() => {
                        setSelectedSizeKey(v.sizeKey);
                        setManualSpin((s) => s + 360);
                      }}
                      className={`shrink-0 flex flex-col items-center gap-1 rounded-xl border p-2 min-w-[68px] cursor-pointer ${
                        isActive ? 'bg-[#05c3f5]/20 border-[#bdd630]' : 'bg-white/[0.05] border-white/12'
                      }`}
                    >
                      <img src={getProductCutout(v.image)} alt={v.sizeLabel} className="w-9 h-9 object-contain" />
                      <span className={`text-[10px] font-extrabold ${isActive ? 'text-[#bdd630]' : 'text-white/85'}`}>
                        {v.sizeLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {colorOptions.length > 0 && (
            <div className="space-y-2">
              <div className="font-mono text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#05c3f5]">
                Available Shades ({colorOptions.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(c.name);
                        setSelectedSizeKey(c.variants?.[0]?.sizeKey || null);
                        setManualSpin((s) => s + 360);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold border cursor-pointer ${
                        active ? 'bg-white text-[#041220] border-white' : 'bg-white/10 text-white border-white/20'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            {product.tdsUrl && (
              <a
                href={product.tdsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#bdd630] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#041220]"
              >
                <FileDown className="w-3.5 h-3.5" /> Download TDS
              </a>
            )}
            <button
              type="button"
              onClick={() => toggleCompare(product)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider cursor-pointer ${
                isInCompare(product.id) ? 'bg-[#05c3f5] border-[#05c3f5] text-[#041220]' : 'bg-white/10 border-white/25 text-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5" /> {isInCompare(product.id) ? 'Comparing ✓' : 'Compare'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={stageRef} className="relative h-[290vh] bg-[#030d18] text-white">
      <div
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_at_50%_38%,#0f4574_0%,#07213b_46%,#030d18_100%)]"
      >
        {/* Architectural blueprint grid */}
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

        {/* Lite Atmospheric Studio Smoke / Low-Lying Mist (subtle slow horizontal drift) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] overflow-hidden z-[5]">
          <motion.div
            animate={{ x: ['-6%', '6%', '-6%'], opacity: [0.16, 0.24, 0.16] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-16 -left-[15%] w-[85%] h-64 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 60%, rgba(186,230,253,0.32) 0%, rgba(5,195,245,0.12) 45%, transparent 75%)',
            }}
          />
          <motion.div
            animate={{ x: ['7%', '-7%', '7%'], opacity: [0.12, 0.2, 0.12] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-12 -right-[15%] w-[80%] h-56 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 65%, rgba(224,242,254,0.28) 0%, rgba(25,77,160,0.16) 50%, transparent 78%)',
            }}
          />
        </div>

        {/* TOP BAR: Clean Breadcrumbs below Fixed Navbar */}
        <div className="relative z-30 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-22 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-white/60">
            <Link to="/" className="hover:text-[#bdd630] transition-colors">
              Home
            </Link>
            <span className="text-white/25">/</span>
            <Link to="/our-products" className="hover:text-[#bdd630] transition-colors">
              Products
            </Link>
            <span className="text-white/25 hidden sm:inline">/</span>
            <Link
              to={`/products/${product.categorySlug}`}
              className="hover:text-[#bdd630] transition-colors hidden sm:inline"
            >
              {product.category}
            </Link>
            <span className="text-white/25">/</span>
            <span className="text-white font-bold truncate max-w-[180px] sm:max-w-none">
              {product.name}
            </span>
          </div>

          <Link
            to="/our-products"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#bdd630] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Products
          </Link>
        </div>

        {/* MAIN CENTER STAGE */}
        <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          {/* BEAT 1 INTRO HEADING */}
          <motion.div
            style={{ opacity: introOpacity, y: introY }}
            className="pointer-events-none absolute top-1 sm:top-3 inset-x-4 text-center z-20"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#041220]/65 backdrop-blur-md border border-[#05c3f5]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#05c3f5]" />
              {product.category}
            </div>
            <h1 className="mt-2 text-2xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_8px_28px_rgba(0,0,0,0.55)]">
              {product.name}
            </h1>
            <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.22em] text-[#05c3f5]/90">
              Scroll to Experience • Drag Product to Inspect
            </p>
          </motion.div>

          {/* BEAT 2 & 3 LEFT PANEL — Technical Information (Full-width scrollable on mobile, left half on desktop) */}
          <motion.div
            style={{
              opacity: infoOpacity,
              x: infoX,
              pointerEvents: activeBeat >= 1 ? 'auto' : 'none',
            }}
            className="relative z-20 mr-auto w-full md:w-[49%] lg:w-[47%] max-w-xl max-h-[calc(100dvh-7.5rem)] overflow-y-auto md:overflow-visible md:max-h-none space-y-3.5 sm:space-y-4 pr-1 sm:pr-6 pb-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#041220]">
                <ShieldCheck className="w-3.5 h-3.5" />
                ISO 9001:2015 Certified
              </span>
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#05c3f5]">
                {product.category}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-tight leading-[1.08] text-white">
              {product.name}
            </h2>

            <p className="text-xs sm:text-sm lg:text-[15px] text-white/80 leading-relaxed line-clamp-3 sm:line-clamp-4">
              {product.overview || product.summary}
            </p>

            {highlights.length > 0 && (
              <div className="space-y-1.5">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-white/85">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#bdd630] shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 max-w-lg pt-0.5">
              <div className="rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#bdd630]">
                  <Package className="w-3 h-3" /> Pack Sizes
                </div>
                <div className="mt-1 text-xs sm:text-sm font-extrabold text-white leading-snug">
                  {product.packSize}
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#05c3f5]">
                  <MapPin className="w-3 h-3" /> Origin
                </div>
                <div className="mt-1 text-xs sm:text-sm font-extrabold text-white leading-snug">
                  {product.origin}
                </div>
              </div>
            </div>

            {/* Interactive Color Swatches directly inside Technical Dossier */}
            {colorOptions.length > 0 && (
              <div className="rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5 max-w-lg">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#05c3f5]">
                    <Palette className="w-3 h-3 text-[#bdd630]" />
                    Available Colors
                  </span>
                  <span className="font-mono text-[9px] text-white/55">
                    {colorOptions.length} {colorOptions.length === 1 ? 'Shade' : 'Shades'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {colorOptions.map((col) => {
                    const active = selectedColor === col.name;
                    return (
                      <button
                        key={col.name}
                        type="button"
                        onClick={() => {
                          setSelectedColor(col.name);
                          const nextList = col.variants || [];
                          if (nextList.length > 0) {
                            const largest = nextList[nextList.length - 1];
                            setSelectedSizeKey(largest.sizeKey);
                            setManualSpin((s) => s + 360);
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full pl-1.5 pr-3 py-1 text-[11px] font-bold transition-all cursor-pointer border ${
                          active
                            ? 'bg-white/20 border-[#bdd630] text-white shadow-[0_0_14px_rgba(189,214,48,0.28)]'
                            : 'bg-white/[0.05] border-white/15 text-white/75 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center shrink-0"
                          style={{ backgroundColor: col.hex }}
                        >
                          {active && (
                            <Check
                              className={`w-2.5 h-2.5 stroke-[3] ${
                                col.textDark ? 'text-[#041220]' : 'text-white'
                              }`}
                            />
                          )}
                        </span>
                        <span>{col.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* All Pack Sizes in One Horizontal Line directly inside Technical Dossier */}
            {activeSizeLineup.length > 1 && (
              <div className="rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 px-3.5 py-2.5 max-w-lg">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#bdd630]">
                    All Pack Sizes — Click to Spin
                  </span>
                  <span className="font-mono text-[9px] text-white/55">
                    {activeSizeLineup.length} Sizes
                  </span>
                </div>
                <div className="flex items-end gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                  {activeSizeLineup.map((v, idx) => {
                    const isSelected =
                      (activeVariant && activeVariant.sizeKey === v.sizeKey) ||
                      (!activeVariant && idx === activeSizeLineup.length - 1);
                    const thumbH = Math.round(36 + (22 * idx) / Math.max(1, activeSizeLineup.length - 1));
                    return (
                      <button
                        key={`${v.sizeKey}-${v.image}`}
                        type="button"
                        onClick={() => {
                          setSelectedSizeKey(v.sizeKey);
                          setManualSpin((s) => s + 360);
                        }}
                        className={`flex flex-col items-center justify-end shrink-0 min-w-[70px] rounded-xl px-2 py-1.5 transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#05c3f5]/20 border-[#bdd630] shadow-[0_0_16px_rgba(5,195,245,0.25)]'
                            : 'bg-white/[0.04] border-white/10 hover:bg-white/12 hover:border-white/30'
                        }`}
                      >
                        <div className="h-[60px] flex items-end justify-center">
                          <img
                            src={getProductCutout(v.image)}
                            alt={`${product.name} ${v.sizeLabel}`}
                            style={{ height: `${thumbH}px` }}
                            className="w-auto max-w-[58px] object-contain drop-shadow-md"
                          />
                        </div>
                        <span
                          className={`mt-1 text-[10px] font-extrabold leading-none ${
                            isSelected ? 'text-[#bdd630]' : 'text-white/85'
                          }`}
                        >
                          {v.sizeLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {product.tdsUrl && (
                <a
                  href={product.tdsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] hover:bg-[#cbe33c] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#041220] shadow-lg transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  Download TDS
                </a>
              )}

              <a
                href={whatsappUrl || BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb857] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Engineer
              </a>

              <button
                type="button"
                onClick={() => toggleCompare(product)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  isInCompare(product.id)
                    ? 'bg-[#05c3f5] border-[#05c3f5] text-[#041220]'
                    : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                {isInCompare(product.id) ? 'Comparing ✓' : 'Compare'}
              </button>
            </div>
          </motion.div>

          {/* FLOATING 3D PRODUCT + ILLUMINATED ARCHITECTURAL STUDIO PODIUM (HYDRO-PORTAL TELEPORT) */}
          <motion.div
            style={{
              x: stageX,
              perspective: 1400,
            }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-18 sm:pt-24 z-10 lg:z-20"
          >
            <div className="pointer-events-auto relative flex flex-col items-center justify-center">
              {/* Overhead Volumetric Studio Spotlight Beam (mouse-reactive + narrows during teleport) */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleX: beamScaleX,
                  opacity: beamOpacity,
                  x: beamShiftX,
                  skewX: beamSkewX,
                  background:
                    'linear-gradient(180deg, rgba(5,195,245,0.65) 0%, rgba(189,214,48,0.22) 55%, transparent 100%)',
                  clipPath: 'polygon(28% 0%, 72% 0%, 100% 100%, 0% 100%)',
                }}
                className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[300px] sm:w-[390px] h-[400px] blur-2xl"
              />

              {/* Rotating Orbital Telemetry Halo */}
              <motion.div
                aria-hidden="true"
                style={{ rotate: ringRotate, opacity: stageOpacity, scale: stageScale }}
                className="pointer-events-none absolute -top-6 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full border border-dashed border-[#05c3f5]/30"
              />

              {/* 3D Product Cutout (mouse-reactive 3D tilt, quick intro spin on open, smooth fade-in at corner) */}
              <motion.div
                style={{
                  opacity: stageOpacity,
                  scale: stageScale,
                  filter: productFilter,
                  rotateX: mouseTiltX,
                  rotateY: mouseTiltY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative z-20"
              >
                <motion.div
                  key={`intro-${product.id}`}
                  initial={{ y: -28, opacity: 0, scale: 0.92 }}
                  animate={{
                    rotateY: manualSpin,
                    y: [0, -7, 0],
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    opacity: { duration: 0.45, ease: 'easeOut' },
                    scale: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                    rotateY: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 4.0, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  onClick={() => setManualSpin((s) => s + 360)}
                  className="relative cursor-grab active:cursor-grabbing select-none"
                  title="Drag or click to rotate product"
                >
                  <img
                    src={transparentSrc}
                    alt={product.name}
                    draggable={false}
                    className={`h-[195px] sm:h-[260px] lg:h-[300px] w-auto max-w-[250px] sm:max-w-[320px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.7)] ${
                      product.hasProductPhoto
                        ? 'object-contain'
                        : 'object-cover rounded-2xl border border-white/20'
                    }`}
                  />
                </motion.div>
              </motion.div>

              {/* ARCHITECTURAL 3D ILLUMINATED DISPLAY PODIUM + HYDRO-RIPPLE SHOCKWAVES */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: stageOpacity, scale: stageScale }}
                className="relative -mt-4 sm:-mt-5 flex flex-col items-center pointer-events-none select-none z-10"
              >
                {/* Intro Drop-In Hydro-Ripple Shockwave (plays on page open) */}
                <motion.span
                  key={`ripple-a-${product.id}`}
                  initial={{ scale: 0.35, opacity: 0.9 }}
                  animate={{ scale: 2.0, opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="absolute top-1 w-[210px] sm:w-[270px] h-[36px] rounded-[50%] border-2 border-[#05c3f5] shadow-[0_0_24px_rgba(5,195,245,0.75)]"
                />
                <motion.span
                  key={`ripple-b-${product.id}`}
                  initial={{ scale: 0.35, opacity: 0.75 }}
                  animate={{ scale: 2.25, opacity: 0 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1], delay: 0.32 }}
                  className="absolute top-1 w-[210px] sm:w-[270px] h-[36px] rounded-[50%] border border-[#bdd630] shadow-[0_0_20px_rgba(189,214,48,0.65)]"
                />

                {/* Scroll-Triggered Re-Materialization Hydro-Ripple Ring (right-side corner) */}
                <motion.span
                  style={{ scale: portalRippleScale, opacity: portalRippleOpacity }}
                  className="absolute top-1 w-[210px] sm:w-[270px] h-[36px] rounded-[50%] border-2 border-[#05c3f5] shadow-[0_0_26px_rgba(5,195,245,0.85)]"
                />

                {/* Soft Breathing Contact Shadow synchronized with product float */}
                <motion.div
                  animate={{ scaleX: [1, 0.9, 1], opacity: [0.8, 0.56, 0.8] }}
                  transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-30 w-36 sm:w-48 h-4 rounded-full bg-black/80 blur-md translate-y-2.5"
                />

                {/* Podium Top Elliptical Reflective Glass Deck + Realistic Product Mirror Reflection */}
                <div
                  className="relative z-20 w-[230px] sm:w-[300px] h-[44px] sm:h-[54px] rounded-[50%] border border-[#05c3f5]/65 overflow-hidden shadow-[0_0_32px_rgba(5,195,245,0.35),inset_0_2px_14px_rgba(255,255,255,0.3)]"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 45%, rgba(25,77,160,0.88) 0%, rgba(13,68,108,0.94) 55%, rgba(4,18,32,0.98) 100%)',
                  }}
                >
                  {/* Mouse-reactive specular gloss sheen sweeping across the glass deck */}
                  <motion.div
                    style={{ x: sheenX }}
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,255,255,0.28)_0%,transparent_62%)]"
                  />

                  {/* Realistic Softly-Masked Glass Reflection of Product */}
                  <div
                    className="absolute inset-x-0 -top-2 flex justify-center pointer-events-none opacity-35 blur-[1.2px]"
                    style={{
                      transform: 'scaleY(-0.42)',
                      maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)',
                      WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)',
                    }}
                  >
                    <img
                      src={transparentSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-[110px] sm:h-[135px] w-auto object-contain"
                    />
                  </div>

                  {/* Inner Lime Accent Ring */}
                  <div className="absolute inset-[6px] rounded-[50%] border border-[#bdd630]/35" />
                </div>

                {/* Lite Wispy Mist Curling Around Podium Base */}
                <motion.div
                  animate={{ x: [-18, 18, -18], opacity: [0.22, 0.36, 0.22] }}
                  transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-3 w-[320px] sm:w-[420px] h-14 rounded-full blur-2xl pointer-events-none z-20"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 50%, rgba(224,242,254,0.34) 0%, rgba(5,195,245,0.15) 55%, transparent 78%)',
                  }}
                />

                {/* Podium Cylindrical Metallic Body */}
                <div
                  className="relative z-10 -mt-[22px] sm:-mt-[27px] w-[230px] sm:w-[300px] h-[46px] sm:h-[58px] rounded-b-[50%] border-x border-b border-[#05c3f5]/35 overflow-hidden shadow-[0_28px_55px_rgba(0,0,0,0.85)]"
                  style={{
                    background:
                      'linear-gradient(90deg, #041220 0%, #0d3a63 26%, #194da0 50%, #0a2d4f 76%, #030d18 100%)',
                  }}
                >
                  {/* Subtle Glowing Cyan Bottom Rim */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#05c3f5] to-transparent opacity-80" />
                  {/* Subtle Brand Monogram Band */}
                  <div className="absolute inset-x-0 bottom-2.5 text-center font-mono text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.38em] text-[#bdd630]/60">
                    MEGAKEM
                  </div>
                </div>

                {/* Floor Ambient Cyan/Navy Bounce Glow */}
                <div className="w-[270px] sm:w-[350px] h-7 -mt-3 rounded-full bg-[#05c3f5]/20 blur-xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom spacer (beat pill bar hidden per design) */}
        <div className="h-4 shrink-0" />
      </div>
    </section>
  );
}
