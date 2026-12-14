import { useRef, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileDown,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Layers,
  Wrench,
  Building2,
  Calculator,
  MessageCircle,
  ClipboardList,
  Scale,
} from 'lucide-react';
import { getProductDetails } from '../data/productCatalog';
import { BRAND } from '../data/siteData';
import { Reveal } from '../components/MotionReveal';
import { useSpecCart } from '../context/SpecCartContext';
import { useCompare } from '../context/CompareContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductDetails(id);
  const { addItem, isInSpec } = useSpecCart();
  const { toggleCompare, isInCompare } = useCompare();

  // Interactive Coverage / Material Quantity Estimator state
  const [area, setArea] = useState(100);
  const [unit, setUnit] = useState('m2');
  const [coats, setCoats] = useState(2);

  const areaInM2 = unit === 'm2' ? Math.max(0, Number(area) || 0) : Math.max(0, (Number(area) || 0) * 0.092903);
  const kgPerM2PerCoat = product?.categorySlug === 'tile-adhesives-wall-putty-and-plaster-products' ? 3.5 : 1.1;
  const totalKgEstimate = Math.ceil(areaInM2 * kgPerM2PerCoat * coats);
  const packsEstimate = Math.max(1, Math.ceil(totalKgEstimate / 20));
  const whatsappEstimateMsg = product
    ? `https://wa.me/94777535755?text=${encodeURIComponent(
        `Hello Megakem Technical Desk, I need a quotation for ${product.name} covering approx. ${area} ${
          unit === 'm2' ? 'm²' : 'sq.ft'
        } (${coats} coats, est. ~${totalKgEstimate} kg / ~${packsEstimate} packs).`
      )}`
    : BRAND.whatsappUrl;

  // Scroll-linked floating 3D animation driver for the product hero & technical dossier
  const showcaseRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  // Immersive scroll-driven floating transforms on the product packshot
  const floatY = useTransform(smoothProgress, [0, 0.5, 1], [16, -24, 12]);
  const rotateY = useTransform(smoothProgress, [0, 0.5, 1], [-12, 10, -6]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [5, -5, 3]);
  const packScale = useTransform(smoothProgress, [0, 0.45, 1], [0.95, 1.08, 1.0]);
  const shadowScale = useTransform(smoothProgress, [0, 0.5, 1], [1.02, 0.74, 0.94]);
  const shadowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.36, 0.14, 0.28]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, 120]);
  const chipParallaxLeft = useTransform(smoothProgress, [0, 1], [-10, 16]);
  const chipParallaxRight = useTransform(smoothProgress, [0, 1], [14, -14]);

  if (!product) {
    return <Navigate to="/our-products" replace />;
  }

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.overview,
    category: product.category,
    brand: { '@type': 'Brand', name: 'MEGAKEM' },
    image: product.image,
  };

  return (
    <div className="bg-white overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {/* =====================================================================
          1. COMPACT EXECUTIVE BREADCRUMB BAR (MEGAKEM BRAND NAVY)
      ===================================================================== */}
      <div className="bg-[#0d446c] text-white pt-24 pb-6 border-b border-white/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
            <Link to="/" className="hover:text-[#bdd630] transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link to="/our-products" className="hover:text-[#bdd630] transition-colors">
              Products
            </Link>
            <span className="text-white/30">/</span>
            <Link
              to={`/products/${product.categorySlug}`}
              className="hover:text-[#bdd630] transition-colors"
            >
              {product.category}
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white font-bold">{product.name}</span>
          </div>

          <Link
            to="/our-products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#bdd630] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Products
          </Link>
        </div>
      </div>

      {/* =====================================================================
          2. IMMERSIVE SCROLL-DRIVEN FLOATING PRODUCT STAGE + TECHNICAL DOSSIER
      ===================================================================== */}
      <section ref={showcaseRef} className="relative bg-gradient-to-b from-[#0d446c] via-[#124b82] to-[#f3f7fb] pt-10 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT 5 COLS: STICKY 3D FLOATING PRODUCT STAGE (Reacts to Scroll!) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div
                className="relative rounded-[32px] bg-gradient-to-br from-white via-[#f7fbff] to-[#eaf2fb] border border-white/90 shadow-[0_32px_80px_-20px_rgba(13,68,108,0.35)] overflow-hidden"
                style={{ perspective: 1100 }}
              >
                <div className="relative p-7 sm:p-9">
                {/* Subtle architectural blueprint ring rotating gently on scroll */}
                <motion.div
                  aria-hidden="true"
                  style={{ rotate: ringRotate }}
                  className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full border border-[#0d446c]/10 border-dashed"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-light-grid opacity-60"
                />

                {/* Top Credential Strip */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#bdd630]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    ISO 9001:2015
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#194da0]">
                    Scroll to Inspect
                  </span>
                </div>

                {/* Floating 3D Product Packshot + Parallax Telemetry Chips */}
                <div className="relative z-10 h-[320px] sm:h-[370px] flex flex-col items-center justify-center">
                  {/* Floating Parallax Spec Pill Left */}
                  <motion.div
                    style={{ y: chipParallaxLeft }}
                    className="hidden sm:flex absolute left-0 top-10 z-20 flex-col rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 px-3.5 py-2 shadow-lg"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-400">
                      Pack Size
                    </span>
                    <span className="text-[11px] font-extrabold text-[#051627]">
                      {product.packSize}
                    </span>
                  </motion.div>

                  {/* Floating Parallax Spec Pill Right */}
                  <motion.div
                    style={{ y: chipParallaxRight }}
                    className="hidden sm:flex absolute right-0 bottom-14 z-20 flex-col rounded-2xl bg-[#0d446c] backdrop-blur-md border border-[#05c3f5]/30 px-3.5 py-2 shadow-lg text-right"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#bdd630]">
                      Origin
                    </span>
                    <span className="text-[11px] font-bold text-white">
                      {product.origin}
                    </span>
                  </motion.div>

                  <motion.div
                    style={{
                      y: floatY,
                      rotateY,
                      rotateX,
                      scale: packScale,
                      transformStyle: 'preserve-3d',
                    }}
                    animate={{
                      translateY: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.07, rotateY: 0, rotateX: 0 }}
                    className="relative flex items-center justify-center cursor-grab active:cursor-grabbing"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`max-h-[280px] sm:max-h-[320px] max-w-full drop-shadow-[0_28px_36px_rgba(5,22,39,0.28)] select-none ${
                        product.hasProductPhoto
                          ? 'object-contain rounded-xl'
                          : 'w-72 h-64 object-cover rounded-2xl border border-slate-200'
                      }`}
                    />
                  </motion.div>

                  {/* Dynamic Floating Ground Shadow */}
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleX: shadowScale, opacity: shadowOpacity }}
                    className="mt-4 w-44 h-5 rounded-full bg-[#051627] blur-md"
                  />
                </div>

                {/* Mobile-friendly Pack Size & Origin bar (visible on < sm) */}
                <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:hidden mt-2">
                  <div className="rounded-xl bg-white/90 border border-slate-200/80 px-3 py-2">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-400">
                      Pack Size
                    </div>
                    <div className="text-[11px] font-extrabold text-[#051627] mt-0.5">
                      {product.packSize}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0d446c] px-3 py-2 text-right">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#bdd630]">
                      Origin
                    </div>
                    <div className="text-[11px] font-bold text-white mt-0.5">
                      {product.origin}
                    </div>
                  </div>
                </div>

                {/* Bottom Quick Actions Inside Sticky Stage */}
                <div className="relative z-10 mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#194da0]">
                      {product.warrantyBadge}
                    </div>
                    <div className="text-xs font-bold text-[#0d446c] mt-0.5">
                      {product.category}
                    </div>
                  </div>
                  {product.tdsUrl && (
                    <a
                      href={product.tdsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white hover:bg-[#194da0] transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#bdd630]" />
                      TDS PDF
                    </a>
                  )}
                </div>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: SCROLLING TECHNICAL DOSSIER */}
            <div className="lg:col-span-7 space-y-8">
              {/* Block A: Hero Title, Overview & Primary Actions */}
              <div className="rounded-[30px] bg-white border border-slate-200/90 p-7 sm:p-10 shadow-xl space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#194da0]/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#194da0] mb-4">
                    <Layers className="w-3.5 h-3.5" />
                    {product.category}
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0d446c] tracking-tight leading-[1.08]">
                    {product.name}
                  </h1>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {product.overview}
                  </p>
                  {product.categorySummary && product.categorySummary !== product.overview && (
                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                      {product.categorySummary}
                    </p>
                  )}
                </div>

                {/* Official Technical Specification Sheet Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
                  {[
                    { label: 'Pack Size', value: product.packSize },
                    { label: 'Color / Finish', value: product.colors },
                    { label: 'Origin', value: product.origin },
                    { label: 'Standard', value: product.standard },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl bg-[#f5f7fa] border border-slate-200/75 px-3.5 py-3"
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

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  {product.tdsUrl && (
                    <a
                      href={product.tdsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0d446c] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors shadow-lg shadow-[#0d446c]/20"
                    >
                      <FileDown className="w-4 h-4 text-[#bdd630]" />
                      Download Technical Data Sheet (TDS)
                    </a>
                  )}
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#bdd630] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d446c] hover:bg-[#cbe33c] transition-colors shadow-md"
                  >
                    Request Technical Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => addItem(product)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      isInSpec(product.id)
                        ? 'bg-[#bdd630]/25 border-[#bdd630] text-[#0d446c]'
                        : 'border-[#0d446c]/25 text-[#0d446c] hover:border-[#194da0] hover:bg-[#f3f7fb]'
                    }`}
                  >
                    <ClipboardList className="w-3.5 h-3.5 text-[#194da0]" />
                    {isInSpec(product.id) ? 'Added to Project Spec ✓' : '+ Add to Project Spec'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(product)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      isInCompare(product.id)
                        ? 'bg-[#05c3f5]/25 border-[#05c3f5] text-[#0d446c]'
                        : 'border-[#0d446c]/25 text-[#0d446c] hover:border-[#05c3f5] hover:bg-[#f3f7fb]'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5 text-[#194da0]" />
                    {isInCompare(product.id) ? 'In Comparison ✓' : 'Compare'}
                  </button>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0d446c]/25 px-5 py-3.5 text-xs font-bold text-[#0d446c] hover:border-[#194da0] hover:bg-[#f3f7fb] transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#194da0]" />
                    WhatsApp Spec Desk
                  </a>
                </div>
              </div>

              {/* Block B: Key Engineering Advantages */}
              <Reveal className="rounded-[30px] bg-white border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-6">
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                  <span className="w-6 h-[2px] bg-[#bdd630]" />
                  <span>Engineering Performance</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#051627] tracking-tight">
                  Key Advantages of {product.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.advantages.map((adv) => (
                    <div
                      key={adv.title}
                      className="rounded-2xl bg-[#f5f7fa] border border-slate-200/80 p-5 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-sm font-extrabold text-[#051627]">
                        <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#051627] shrink-0" />
                        <span>{adv.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{adv.detail}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Block C: Application Zones */}
              <Reveal className="rounded-[30px] bg-white border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-5">
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                  <span className="w-6 h-[2px] bg-[#bdd630]" />
                  <span>Recommended Application Areas</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#051627] tracking-tight">
                  Where {product.name} Is Applied
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {product.zones.map((zone) => (
                    <span
                      key={zone}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] text-white px-4 py-2 text-xs font-bold"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#bdd630]" />
                      {zone}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Block D: 4-Step On-Site Application Workflow */}
              <Reveal className="rounded-[30px] bg-white border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-6">
                <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                  <span className="w-6 h-[2px] bg-[#bdd630]" />
                  <span>Application Methodology</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#051627] tracking-tight">
                  4-Step On-Site Execution Guide
                </h2>
                <div className="space-y-3.5">
                  {product.workflow.map((w) => (
                    <div
                      key={w.step}
                      className="flex items-start gap-4 rounded-2xl bg-[#f5f7fa] border border-slate-200/75 p-4 sm:p-5"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#0d446c] text-[#bdd630] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                        {w.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#051627]">{w.title}</h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{w.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Block D2: Interactive Coverage & Material Quantity Calculator */}
              <Reveal className="rounded-[30px] bg-white border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                      <span className="w-6 h-[2px] bg-[#bdd630]" />
                      <span>Instant Quantity Estimator</span>
                    </div>
                    <h2 className="mt-2 text-2xl font-extrabold text-[#0d446c] tracking-tight">
                      Coverage Calculator for {product.name}
                    </h2>
                  </div>
                  <Calculator className="w-6 h-6 text-[#194da0] shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Surface Area
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100000"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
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
                          onClick={() => setUnit(u.id)}
                          className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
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
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Coats / Layers
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[1, 2].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCoats(c)}
                          className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                            coats === c
                              ? 'bg-[#0d446c] text-[#bdd630]'
                              : 'bg-[#f3f7fb] text-[#0d446c] border border-slate-200'
                          }`}
                        >
                          {c} {c === 1 ? 'Coat' : 'Coats'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f3f7fb] border border-[#194da0]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Est. Material
                      </div>
                      <div className="text-2xl font-extrabold text-[#0d446c] tabular-nums">
                        ~{totalKgEstimate} kg
                      </div>
                    </div>
                    <div className="w-px h-10 bg-slate-200" />
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Approx. Units (20 kg)
                      </div>
                      <div className="text-2xl font-extrabold text-[#194da0] tabular-nums">
                        {packsEstimate} {packsEstimate === 1 ? 'Pack' : 'Packs'}
                      </div>
                    </div>
                  </div>

                  <a
                    href={whatsappEstimateMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#1fb858] transition-colors shadow-md shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Estimate to WhatsApp
                  </a>
                </div>
                <p className="text-[11px] text-slate-400">
                  * Indicative engineering estimate only; actual consumption depends on substrate porosity and surface profile. Refer to official TDS or consult Megakem Technical Desk.
                </p>
              </Reveal>

              {/* Block E: Linked Megakem Engineering Service */}
              <Reveal className="rounded-[28px] bg-gradient-to-r from-[#0d446c] to-[#194da0] text-white p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    <Wrench className="w-3.5 h-3.5" />
                    Turnkey Engineering Application
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">
                    Need certified installation for {product.name}?
                  </h3>
                  <p className="text-xs text-white/80">
                    Installed with full warranty by our <strong className="text-white">{product.linkedService}</strong> division.
                  </p>
                </div>
                <Link
                  to="/our-services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0d446c] hover:bg-[#cbe33c] transition-colors shrink-0"
                >
                  View Services <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. RELATED PRODUCTS IN SAME CATEGORY
      ===================================================================== */}
      {product.related.length > 0 && (
        <section className="py-20 bg-[#f5f7fa]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                  Same System Family
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#051627] tracking-tight">
                  Related Megakem Products
                </h2>
              </div>
              <Link
                to="/our-products"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#051627] hover:text-[#194da0]"
              >
                All 67 Products <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {product.related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/product/${rel.id}`}
                  className="group rounded-[24px] bg-white border border-slate-200/90 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="h-44 bg-[#f8fafd] p-5 flex items-center justify-center border-b border-slate-100">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className={`max-h-full max-w-full transition-transform duration-500 group-hover:scale-108 ${
                        rel.hasProductPhoto ? 'object-contain' : 'w-full h-full object-cover rounded-xl'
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
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
