import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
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

const HYDRO_MOTES = [
  { left: '14%', top: '26%', size: 6, delay: 0, dur: 5.2, color: '#05c3f5' },
  { left: '84%', top: '22%', size: 8, delay: 0.8, dur: 6.4, color: '#bdd630' },
  { left: '22%', top: '72%', size: 5, delay: 1.4, dur: 5.8, color: '#05c3f5' },
  { left: '78%', top: '68%', size: 7, delay: 0.4, dur: 6.0, color: '#05c3f5' },
  { left: '34%', top: '34%', size: 4, delay: 2.0, dur: 4.8, color: '#bdd630' },
  { left: '66%', top: '38%', size: 5, delay: 1.1, dur: 5.5, color: '#38bdf8' },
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
  const dragStartX = useRef(null);
  const dragBaseSpin = useRef(0);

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

  // Immersive scroll choreography:
  // 0.00 -> 0.25: Product rests on glowing studio podium dead-center under overhead spotlight
  // 0.20 -> 0.78: Product rotates a full 360° while podium + spotlight glide smoothly to the right
  // 0.38 -> 0.68: Technical Dossier glides in cleanly on the left with zero overlap
  const scrollRotateY = useTransform(smooth, [0.04, 0.84], [0, 360]);
  const scrollRotateX = useTransform(smooth, [0, 0.45, 0.9], [3, -4, 2]);
  const stageX = useTransform(smooth, [0.22, 0.78], ['0%', '28%']);
  const stageScale = useTransform(smooth, [0, 0.3, 0.8], [0.98, 1.06, 0.9]);
  const ringRotate = useTransform(smooth, [0, 1], [0, 260]);
  const motesY = useTransform(smooth, [0, 1], [24, -48]);

  const introOpacity = useTransform(smooth, [0, 0.2, 0.34], [1, 1, 0]);
  const introY = useTransform(smooth, [0, 0.34], [0, -34]);

  const infoOpacity = useTransform(smooth, [0.38, 0.64, 1], [0, 1, 1]);
  const infoX = useTransform(smooth, [0.38, 0.64], [-42, 0]);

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

  return (
    <section ref={stageRef} className="relative h-[290vh] bg-[#030d18] text-white">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_at_50%_38%,#0f4574_0%,#07213b_46%,#030d18_100%)]">
        {/* Architectural blueprint grid */}
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

        {/* Floating Hydrophobic Ambient Light Motes (Parallax on scroll) */}
        <motion.div
          aria-hidden="true"
          style={{ y: motesY }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {HYDRO_MOTES.map((m, idx) => (
            <motion.span
              key={idx}
              animate={{ y: [0, -18, 0], opacity: [0.25, 0.75, 0.25] }}
              transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                left: m.left,
                top: m.top,
                width: m.size,
                height: m.size,
                backgroundColor: m.color,
                boxShadow: `0 0 18px 3px ${m.color}`,
              }}
              className="absolute rounded-full"
            />
          ))}
        </motion.div>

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

          {/* BEAT 2 & 3 LEFT PANEL — Technical Information (Strict left half, zero overlap) */}
          <motion.div
            style={{
              opacity: infoOpacity,
              x: infoX,
              pointerEvents: activeBeat >= 1 ? 'auto' : 'none',
            }}
            className="relative z-20 mr-auto w-full md:w-[49%] lg:w-[47%] max-w-xl space-y-4 pr-2 sm:pr-6"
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

          {/* FLOATING 3D PRODUCT + ILLUMINATED ARCHITECTURAL STUDIO PODIUM */}
          <motion.div
            style={{
              x: stageX,
              scale: stageScale,
              perspective: 1400,
            }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-18 sm:pt-24 z-10 lg:z-20"
          >
            <div className="pointer-events-auto relative flex flex-col items-center justify-center">
              {/* Overhead Volumetric Studio Spotlight Cone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[300px] sm:w-[390px] h-[380px] opacity-30 blur-2xl"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,195,245,0.45) 0%, rgba(25,77,160,0.18) 60%, transparent 100%)',
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
                }}
              />

              {/* Rotating Orbital Telemetry Halo */}
              <motion.div
                aria-hidden="true"
                style={{ rotate: ringRotate }}
                className="pointer-events-none absolute -top-6 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full border border-dashed border-[#05c3f5]/30"
              />

              {/* 3D Scroll-Rotating + Drag-Interactive Product Cutout */}
              <motion.div
                style={{
                  rotateY: scrollRotateY,
                  rotateX: scrollRotateX,
                  transformStyle: 'preserve-3d',
                }}
                className="relative z-20"
              >
                <motion.div
                  animate={{
                    rotateY: manualSpin,
                    y: [0, -7, 0],
                  }}
                  transition={{
                    rotateY: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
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

              {/* ARCHITECTURAL 3D ILLUMINATED DISPLAY PODIUM */}
              <div
                aria-hidden="true"
                className="relative -mt-4 sm:-mt-5 flex flex-col items-center pointer-events-none select-none z-10"
              >
                {/* Soft Contact Shadow directly under product on podium top */}
                <div className="relative z-30 w-36 sm:w-48 h-4 rounded-full bg-black/75 blur-md translate-y-2.5" />

                {/* Podium Top Elliptical Reflective Deck */}
                <div
                  className="relative z-20 w-[230px] sm:w-[300px] h-[44px] sm:h-[54px] rounded-[50%] border border-[#05c3f5]/60 shadow-[0_0_32px_rgba(5,195,245,0.35),inset_0_2px_14px_rgba(255,255,255,0.28)]"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 45%, rgba(25,77,160,0.88) 0%, rgba(13,68,108,0.94) 55%, rgba(4,18,32,0.98) 100%)',
                  }}
                >
                  {/* Inner Lime Accent Ring */}
                  <div className="absolute inset-[6px] rounded-[50%] border border-[#bdd630]/35" />
                </div>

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
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom spacer (beat pill bar hidden per design) */}
        <div className="h-4 shrink-0" />
      </div>
    </section>
  );
}
