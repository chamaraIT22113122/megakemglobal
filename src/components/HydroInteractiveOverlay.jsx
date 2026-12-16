import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

// Subtle, executive waterproofing micro-interactions across all pages:
// 1. Delicate concentric hydrophobic water-droplet ripple on click
// 2. Circular hydro-gauge scroll-to-top button with live progress ring
export default function HydroInteractiveOverlay() {
  const [ripples, setRipples] = useState([]);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      setScrollPct(pct);
      setShowTop(y > 420);
    };

    const onPointerDown = (e) => {
      if (prefersReduced) return;
      // Ignore clicks inside inputs/textareas/selects
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const id = Date.now() + Math.random();
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 700);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollPct / 100) * circumference;

  return (
    <>
      {/* Delicate Hydrophobic Click Ripples */}
      <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block w-14 h-14 rounded-full border border-[#05c3f5]/65 animate-hydro-click-ring" />
            <span
              className="absolute inset-0 block w-14 h-14 rounded-full border border-[#bdd630]/55 animate-hydro-click-ring"
              style={{ animationDelay: '90ms' }}
            />
          </span>
        ))}
      </div>

      {/* Circular Hydro-Gauge Back-to-Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-[5.5rem] right-4 sm:bottom-[5.75rem] sm:right-6 z-40 group w-11 h-11 rounded-full bg-[#0d446c]/95 backdrop-blur-xl text-white shadow-[0_12px_28px_-8px_rgba(13,68,108,0.6)] flex items-center justify-center hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="2"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="url(#hydroGaugeGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
              <defs>
                <linearGradient id="hydroGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#05c3f5" />
                  <stop offset="100%" stopColor="#bdd630" />
                </linearGradient>
              </defs>
            </svg>
            <ArrowUp className="relative z-10 w-4 h-4 text-[#bdd630] group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
