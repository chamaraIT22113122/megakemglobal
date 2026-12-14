import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const HYDRO_EASE = [0.16, 1, 0.3, 1];

/**
 * Waterproofing-inspired scroll reveal.
 * Variants:
 *  - 'seal' (default): hydraulic rise + crystal de-mist clarity (like water clearing off a sealed glass shield)
 *  - 'membrane': horizontal waterproofing membrane unroll reveal via clip-path
 *  - 'droplet': buoyant spring rise with gentle scale
 *  - 'slide-left' / 'slide-right': architectural lateral glide
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  variant = 'seal',
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    seal: {
      initial: { opacity: 0, y: 26, scale: 0.985, filter: 'blur(3px)' },
      animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
      transition: { duration, delay, ease: HYDRO_EASE },
    },
    membrane: {
      initial: { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)', x: -14 },
      animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', x: 0 },
      transition: { duration: duration + 0.12, delay, ease: HYDRO_EASE },
    },
    droplet: {
      initial: { opacity: 0, y: 22, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: {
        type: 'spring',
        stiffness: 230,
        damping: 24,
        mass: 0.9,
        delay,
      },
    },
    'slide-left': {
      initial: { opacity: 0, x: -32, filter: 'blur(2px)' },
      animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
      transition: { duration, delay, ease: HYDRO_EASE },
    },
    'slide-right': {
      initial: { opacity: 0, x: 32, filter: 'blur(2px)' },
      animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
      transition: { duration, delay, ease: HYDRO_EASE },
    },
  };

  const preset = variants[variant] || variants.seal;

  return (
    <motion.div
      initial={preset.initial}
      whileInView={preset.animate}
      viewport={{ once: true, amount: 0.12, margin: '-40px' }}
      transition={preset.transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated waterproofing membrane seam divider between page sections.
 * Seals outward from center with a crisp cyan/lime droplet bead.
 */
export function MembraneDivider({ dark = false, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.85, ease: HYDRO_EASE }}
          style={{ originX: 0.5 }}
          className={`h-px w-full ${
            dark
              ? 'bg-gradient-to-r from-transparent via-[#05c3f5]/45 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#0d446c]/20 to-transparent'
          }`}
        />
        <motion.span
          initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.25, ease: HYDRO_EASE }}
          className={`absolute w-2 h-2 rounded-full ring-4 ${
            dark
              ? 'bg-[#bdd630] ring-[#05c3f5]/20'
              : 'bg-[#05c3f5] ring-[#05c3f5]/15'
          }`}
        />
      </div>
    </div>
  );
}

/**
 * Architectural section wrapper with an animated waterproofing meniscus line
 * that glides across the top seam as the section enters the viewport.
 */
export function HydroSection({
  children,
  className = '',
  id,
  dark = false,
  seam = true,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section id={id} className={`relative overflow-x-clip ${className}`}>
      {seam && (
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0.9 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.95, ease: HYDRO_EASE }}
          style={{ originX: 0 }}
          className={`pointer-events-none absolute top-0 inset-x-0 h-[2px] ${
            dark
              ? 'bg-gradient-to-r from-transparent via-[#05c3f5]/55 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#05c3f5]/40 to-transparent'
          }`}
        />
      )}
      {children}
    </section>
  );
}

/**
 * Staggered cascade container for grids of cards, products, services, and logos.
 */
export function HydroStagger({ children, className = '', stagger = 0.06 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08, margin: '-30px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HydroStaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.52, ease: HYDRO_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Route-change hydrophobic veil & fluid page entrance for Layout.jsx.
 * Always pointer-events-none on the veil so clicks are never blocked.
 */
export function PageHydroTransition({ pathname, children }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={`veil-${pathname}`}
          aria-hidden="true"
          initial={{ scaleY: 1, opacity: 0.85 }}
          animate={{ scaleY: 0, opacity: 0 }}
          transition={{ duration: 0.48, ease: HYDRO_EASE }}
          style={{ originY: 0 }}
          className="pointer-events-none fixed inset-x-0 top-0 h-[38vh] z-40 bg-gradient-to-b from-[#0d446c]/30 via-[#05c3f5]/12 to-transparent backdrop-blur-[2px]"
        />
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: HYDRO_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
