import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Wrench,
  CheckCircle2,
  Clock,
  Droplets,
  ShieldCheck,
  Layers,
  Sparkles,
  FlaskConical,
  PaintRoller,
  Hammer,
  ClipboardCheck,
} from 'lucide-react';

function pickStepMeta(title = '', detail = '', idx = 0) {
  const txt = `${title} ${detail}`.toLowerCase();

  if (idx === 0 || txt.includes('prep') || txt.includes('clean') || txt.includes('surface') || txt.includes('substrate')) {
    return {
      Icon: Hammer,
      duration: '30–60 mins',
      metricLabel: 'Substrate Readiness',
      metricValue: 'Clean, Sound & Damp (SSD)',
      tools: ['Pressure Washer / Wire Brush', 'Angle Fillet Trowel', 'Moisture / Surface Check'],
      proTip: 'Ensure all dust, oil, laitance, and loose concrete are removed before priming for maximum bond strength.',
    };
  }
  if (idx === 1 || txt.includes('mix') || txt.includes('prim') || txt.includes('part a') || txt.includes('slurry')) {
    return {
      Icon: FlaskConical,
      duration: '5–15 mins',
      metricLabel: 'Mixing & Priming',
      metricValue: 'Homogeneous Lump-Free Mix',
      tools: ['Slow-Speed Paddle Mixer', 'Clean Measuring Bucket', 'Priming Brush / Roller'],
      proTip: 'Use a slow-speed mechanical mixer (300–500 rpm) to prevent entrapping air bubbles and follow exact TDS ratios.',
    };
  }
  if (idx === 2 || txt.includes('apply') || txt.includes('coat') || txt.includes('trowel') || txt.includes('roll') || txt.includes('pour')) {
    return {
      Icon: PaintRoller,
      duration: '4–6 hrs Recoat',
      metricLabel: 'Application Method',
      metricValue: 'Uniform Cross-Coat Build',
      tools: ['Application Roller / Trowel', 'Reinforcing Mesh (Corners)', 'Wet Film Thickness Gauge'],
      proTip: 'Apply subsequent coats perpendicular (90°) to the previous coat to guarantee continuous pinhole-free protection.',
    };
  }
  return {
    Icon: ClipboardCheck,
    duration: '24 hrs – 7 Days Cure',
    metricLabel: 'Quality Verification',
    metricValue: 'Full Cure & Test Ready',
    tools: ['Protective Curing Sheet', '48-Hr Ponding / QA Log', '10-Year Warranty Sign-Off'],
    proTip: 'Shield freshly applied systems from direct rain, intense wind, or early foot traffic until full cure is achieved.',
  };
}

function buildStepsFromProduct(product) {
  if (Array.isArray(product?.workflow) && product.workflow.length > 0) {
    return product.workflow.map((w, idx) => {
      const meta = pickStepMeta(w.title, w.detail, idx);
      return {
        num: String(w.step || `0${idx + 1}`).padStart(2, '0'),
        title: w.title,
        summary: w.detail,
        ...meta,
      };
    });
  }

  return [
    {
      num: '01',
      title: 'Surface Preparation',
      summary: `Clean and prepare the substrate thoroughly before applying ${product?.name || 'this system'}.`,
      ...pickStepMeta('surface prep', '', 0),
    },
    {
      num: '02',
      title: 'Priming & Mixing',
      summary: `Prime the substrate and mix ${product?.name || 'the product'} strictly according to Megakem TDS guidelines.`,
      ...pickStepMeta('mixing', '', 1),
    },
    {
      num: '03',
      title: 'On-Site Application',
      summary: `Apply ${product?.name || 'the system'} evenly across the target zone and reinforce all critical joints.`,
      ...pickStepMeta('apply', '', 2),
    },
    {
      num: '04',
      title: 'Curing & Quality Verification',
      summary: 'Allow full cure and conduct site inspection / water testing before handover.',
      ...pickStepMeta('curing', '', 3),
    },
  ];
}

/**
 * Home-Page-style full-screen pinned scroll stage for Application Methodology:
 * Scrolling advances Steps 01 -> 02 -> 03 -> 04 smoothly while keeping all step info
 * cleanly visible inside the 100dvh viewport. Clicking any step scrolls directly to it.
 */
export default function ProductExecutionGuide({ product }) {
  const sectionRef = useRef(null);
  const steps = buildStepsFromProduct(product);
  const [activeIdx, setActiveIdx] = useState(0);
  const [checkedTools, setCheckedTools] = useState({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });
  const barScaleX = useTransform(smooth, [0, 1], [0, 1]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const idx = Math.min(steps.length - 1, Math.floor(v * steps.length));
      setActiveIdx(idx);
    });
  }, [scrollYProgress, steps.length]);

  const jumpToStep = (idx) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const target = (idx + 0.15) / steps.length;
    window.scrollTo({ top: top + scrollable * target, behavior: 'smooth' });
  };

  const safeIdx = Math.min(activeIdx, steps.length - 1);
  const active = steps[safeIdx];
  const ActiveIcon = active.Icon;

  const toggleTool = (tool) => {
    const key = `${active.num}-${tool}`;
    setCheckedTools((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="section-methodology"
      ref={sectionRef}
      className="relative py-12 lg:py-0 lg:h-[280vh] bg-[#f5f7fa] border-y border-slate-200/80"
    >
      <div className="lg:sticky lg:top-0 lg:h-[100dvh] w-full lg:overflow-hidden flex flex-col justify-center lg:pt-16 lg:pb-6">
        {/* Top Scroll-Driven Hydro Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#05c3f5] via-[#194da0] to-[#bdd630]"
        />

        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
                <span className="w-6 h-[2px] bg-[#bdd630]" />
                <span>Act 02 • Application Methodology</span>
              </div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#051627] tracking-tight">
                4-Step On-Site Execution Guide
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-4 py-1.5 text-xs font-extrabold text-white self-start sm:self-auto shadow-md">
              <Layers className="w-3.5 h-3.5 text-[#bdd630]" />
              Step {active.num} of 0{steps.length}
            </div>
          </div>

          {/* 4-Step Interactive Timeline Pills */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {steps.map((step, idx) => {
              const StepIcon = step.Icon;
              const isCurrent = idx === safeIdx;
              const isDone = idx < safeIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className={`group text-left rounded-2xl p-3 sm:p-4 border transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0d446c] text-white border-[#0d446c] shadow-lg shadow-[#0d446c]/25 scale-[1.01]'
                      : isDone
                      ? 'bg-white text-[#0d446c] border-[#bdd630] hover:border-[#05c3f5]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#05c3f5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        isCurrent
                          ? 'bg-[#bdd630] text-[#041220]'
                          : isDone
                          ? 'bg-[#eef8d6] text-[#0d446c]'
                          : 'bg-[#f0f5fa] text-[#194da0]'
                      }`}
                    >
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <span
                      className={`font-mono text-[10px] font-extrabold ${
                        isCurrent ? 'text-[#bdd630]' : 'text-slate-400'
                      }`}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold leading-snug line-clamp-1">
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Full-Viewport Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.num}
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.985 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[28px] bg-white border border-slate-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Narrative */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] text-[#bdd630] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider">
                      <ActiveIcon className="w-3.5 h-3.5" />
                      Stage {active.num}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f7fb] border border-slate-200 px-3 py-1 text-[11px] font-bold text-[#0d446c]">
                      <Clock className="w-3.5 h-3.5 text-[#194da0]" />
                      {active.duration}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#051627] tracking-tight">
                    {active.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {active.summary}
                  </p>

                  <div className="rounded-2xl bg-[#f3f8fc] border border-[#05c3f5]/30 p-4 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#194da0] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
                        Megakem Field Pro Tip
                      </div>
                      <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                        {active.proTip}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-400 pt-2 border-t border-slate-100">
                  <span>Scroll to advance stages</span>
                  <span className="text-[#194da0] font-extrabold">
                    {safeIdx + 1} / {steps.length}
                  </span>
                </div>
              </div>

              {/* Right Interactive Site Tools & Metric */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#07213b] via-[#0d446c] to-[#194da0] text-white p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5">
                    <div className="flex items-center gap-2 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                      <Droplets className="w-3.5 h-3.5" />
                      {active.metricLabel}
                    </div>
                    <div className="mt-1 text-base font-extrabold text-white">
                      {active.metricValue}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5] mb-2.5">
                      <Wrench className="w-3.5 h-3.5" />
                      Interactive Site Tools Checklist
                    </div>
                    <div className="space-y-2">
                      {active.tools.map((tool) => {
                        const key = `${active.num}-${tool}`;
                        const isChecked = !!checkedTools[key];
                        return (
                          <button
                            key={tool}
                            type="button"
                            onClick={() => toggleTool(tool)}
                            className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold border transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-[#bdd630]/20 border-[#bdd630] text-white'
                                : 'bg-white/10 border-white/15 text-white/90 hover:bg-white/15'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isChecked ? 'text-[#bdd630]' : 'text-white/40'
                              }`}
                            />
                            <span className={isChecked ? 'line-through opacity-80' : ''}>
                              {tool}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-white/75 border-t border-white/15 pt-3">
                  <ShieldCheck className="w-4 h-4 text-[#bdd630] shrink-0" />
                  <span>Always verify site conditions against official Megakem TDS.</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
