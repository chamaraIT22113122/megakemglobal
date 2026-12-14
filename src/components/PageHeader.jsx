import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HYDRO_BEADS = [
  { top: '22%', right: '14%', size: 10, delay: '0s' },
  { top: '58%', right: '8%', size: 16, delay: '1.4s' },
  { top: '34%', right: '26%', size: 7, delay: '2.6s' },
  { top: '72%', right: '22%', size: 12, delay: '0.8s' },
];

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  backgroundImage,
}) {
  const headerRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = headerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={headerRef}
      onMouseMove={handleMouseMove}
      className="hydro-nav-glass relative overflow-hidden bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/15"
    >
      {backgroundImage && (
        <div className="absolute inset-0 pointer-events-none">
          <motion.img
            src={backgroundImage}
            alt=""
            initial={{ scale: 1.1, opacity: 0.25 }}
            animate={{ scale: 1.03, opacity: 0.42 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d446c]/95 via-[#0d446c]/78 to-[#194da0]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d446c]/80 via-transparent to-[#0d446c]/55" />
        </div>
      )}
      <div className="absolute inset-0 bg-architectural-grid opacity-30 pointer-events-none" />

      {/* Delicate floating hydrophobic water-droplet beads */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {HYDRO_BEADS.map((b, i) => (
          <span
            key={i}
            style={{
              top: b.top,
              right: b.right,
              width: b.size,
              height: b.size,
              animationDelay: b.delay,
            }}
            className="absolute rounded-full bg-gradient-to-br from-white/75 via-[#05c3f5]/45 to-transparent border border-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_4px_12px_rgba(5,195,245,0.28)] animate-hydro-bead"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-4 py-1.5 text-[11px] text-white/75 backdrop-blur-md"
          >
            <Link to="/" className="hover:text-[#bdd630] transition-colors font-medium">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#bdd630]" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#bdd630] transition-colors font-medium">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-bold">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#bdd630] mb-4">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-8 h-[2px] bg-[#bdd630]"
              />
              <span>{eyebrow}</span>
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.08] text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Animated hydrophobic sealing meniscus along the bottom hero edge */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#05c3f5] via-[#bdd630]/80 to-transparent"
      />
    </section>
  );
}
