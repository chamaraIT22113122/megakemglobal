import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, ChevronDown, Calculator } from 'lucide-react';
import { getProductCutout } from '../data/cutoutMap';

export default function ProductsScrollPodiumShowcase({ products }) {
  const stageRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Showcase ALL database products smoothly in the scroll-interactive 3D podium
  const showcaseProducts = useMemo(() => {
    const withImg = products.filter((p) => p.hasProductPhoto);
    return withImg.length > 0 ? withImg : products;
  }, [products]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.3 });
  const ringRotate = useTransform(smooth, [0, 1], [0, 360]);
  const productSpin = useTransform(smooth, [0, 1], [0, 360 * Math.max(1, showcaseProducts.length - 1) * 0.45]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        showcaseProducts.length - 1,
        Math.max(0, Math.floor(v * showcaseProducts.length))
      );
      setActiveIdx(idx);
    });
  }, [scrollYProgress, showcaseProducts.length]);

  const jumpToProduct = (idx) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * ((idx + 0.3) / showcaseProducts.length),
      behavior: 'smooth',
    });
  };

  const scrollToFullCatalog = () => {
    const el = document.getElementById('full-product-catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const active = showcaseProducts[activeIdx] || showcaseProducts[0];
  if (!active) return null;

  return (
    <section ref={stageRef} className="relative h-[340vh] bg-[#030d18] text-white">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_at_68%_45%,#0f4574_0%,#07213b_46%,#030d18_100%)]">
        <div className="absolute inset-0 bg-architectural-grid opacity-20 pointer-events-none" />

        {/* Top Header Spacer */}
        <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-22 sm:pt-24 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
            <span className="w-7 h-[2px] bg-[#bdd630]" />
            <span>Interactive 3D Product Showcase • {products.length} Systems</span>
          </div>
          <button
            type="button"
            onClick={scrollToFullCatalog}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-1.5 text-[11px] font-extrabold text-white transition-colors cursor-pointer"
          >
            Browse All {products.length}
            <ChevronDown className="w-3.5 h-3.5 text-[#bdd630]" />
          </button>
        </div>

        {/* Main Split Stage: Left Product Info | Right 3D Illuminated Podium */}
        <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Product Info */}
          <div className="lg:col-span-6 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#041220]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    0{activeIdx + 1} / 0{showcaseProducts.length}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#05c3f5]">
                    {active.category}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
                  {active.name}
                </h1>

                {active.description && (
                  <p className="text-xs sm:text-sm lg:text-[15px] text-white/80 leading-relaxed max-w-xl line-clamp-3">
                    {active.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to={`/product/${active.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] hover:bg-[#cbe33c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#041220] shadow-lg transition-colors"
                  >
                    Inspect 360° &amp; Execution Guide
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/estimator"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#05c3f5]" />
                    Pack Estimator
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: 3D Transparent Cutout on Illuminated Megakem Podium */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative" style={{ perspective: 1400 }}>
            <motion.div
              aria-hidden="true"
              style={{ rotate: ringRotate }}
              className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] rounded-full border border-dashed border-[#05c3f5]/30"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.85, rotateY: -45 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.88, rotateY: 45 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative z-20"
              >
                <motion.div style={{ rotateY: productSpin, transformStyle: 'preserve-3d' }}>
                  <Link to={`/product/${active.id}`} className="block">
                    <img
                      src={getProductCutout(active.image)}
                      alt={active.name}
                      className="h-[180px] sm:h-[250px] lg:h-[285px] w-auto max-w-[260px] sm:max-w-[320px] object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.72)]"
                    />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Illuminated Megakem Podium */}
            <div aria-hidden="true" className="relative -mt-4 flex flex-col items-center pointer-events-none z-10">
              <div className="relative z-30 w-36 sm:w-44 h-4 rounded-full bg-black/75 blur-md translate-y-2" />
              <div
                className="relative z-20 w-[220px] sm:w-[290px] h-[42px] sm:h-[52px] rounded-[50%] border border-[#05c3f5]/60 shadow-[0_0_30px_rgba(5,195,245,0.35)]"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 45%, rgba(25,77,160,0.88) 0%, rgba(13,68,108,0.94) 55%, rgba(4,18,32,0.98) 100%)',
                }}
              >
                <div className="absolute inset-[6px] rounded-[50%] border border-[#bdd630]/35" />
              </div>
              <div
                className="relative z-10 -mt-[21px] sm:-mt-[26px] w-[220px] sm:w-[290px] h-[44px] sm:h-[54px] rounded-b-[50%] border-x border-b border-[#05c3f5]/35 shadow-[0_24px_50px_rgba(0,0,0,0.85)]"
                style={{
                  background:
                    'linear-gradient(90deg, #041220 0%, #0d3a63 26%, #194da0 50%, #0a2d4f 76%, #030d18 100%)',
                }}
              >
                <div className="absolute inset-x-0 bottom-2 text-center font-mono text-[8px] font-extrabold uppercase tracking-[0.38em] text-[#bdd630]/60">
                  MEGAKEM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scrollable Pill Selector */}
        <div className="relative z-20 pb-5 px-4 flex justify-center">
          <div className="inline-flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full rounded-full bg-[#041220]/80 backdrop-blur-xl border border-white/15 p-1.5 shadow-xl">
            {showcaseProducts.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToProduct(idx)}
                className={`px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#bdd630] text-[#041220]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                0{idx + 1} {p.name.replace(/^MEGAKEM\s+/i, '').slice(0, 18)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
