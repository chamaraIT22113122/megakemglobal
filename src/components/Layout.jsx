import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import HydroInteractiveOverlay from './HydroInteractiveOverlay';
import ProductCompareDrawer from './ProductCompareDrawer';
import { PageHydroTransition } from './MotionReveal';
import { BRAND } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  // Global Cmd+K / Ctrl+K shortcut for Executive Technical Search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Silky-smooth Lenis inertial scroll synced directly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    ScrollTrigger.refresh();

    const titles = {
      '/': 'MEGAKEM — Where Trust Meets Excellence | Construction Chemicals & Waterproofing',
      '/about-us': 'About Us & Leadership — MEGAKEM',
      '/megakem-lanka': 'Megakem Lanka (Pvt) Ltd — Manufacturing & Construction Chemicals',
      '/megakem-engineering': 'Megakem Engineering (Pvt) Ltd — Specialized Waterproofing & Structural Solutions',
      '/maldives': 'Megakem Maldives — Marine Waterproofing & Resort Protection',
      '/our-products': 'Our Products (77+ Construction Chemicals & TDS) — MEGAKEM',
      '/estimator': 'Multi-Surface Pack-Size Estimator — MEGAKEM',
      '/our-services': '8 Core Engineering Services — MEGAKEM Engineering',
      '/projects': 'Signature Landmark Projects (Sri Lanka & Maldives) — MEGAKEM',
      '/our-suppliers': 'Global Technology Partners & Suppliers — MEGAKEM',
      '/careers': 'Careers at Megakem — Wardena Venture Holdings',
      '/channel-network': 'Island-Wide Channel Network — MEGAKEM',
      '/contact-us': 'Contact Us — MEGAKEM Lanka & Engineering',
      '/privacy-policy': 'Privacy Policy — MEGAKEM',
      '/admin': 'Admin Console — MEGAKEM CMS',
    };
    document.title = titles[pathname] || 'MEGAKEM — Where Trust Meets Excellence';
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141e30]">
      {/* Hydro-Meniscus Reading Progress Bar (#8) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: readingProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] origin-left bg-gradient-to-r from-[#05c3f5] via-[#bdd630] to-[#05c3f5] pointer-events-none"
      />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <PageHydroTransition pathname={pathname}>
          <Outlet />
        </PageHydroTransition>
      </main>
      <Footer />

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <HydroInteractiveOverlay />
      <ProductCompareDrawer />

      {/* Official Circular Floating WhatsApp Icon (hidden on mobile product pages where the bottom sticky bar already includes WhatsApp) */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with Megakem on WhatsApp"
        aria-label="Chat with Megakem on WhatsApp"
        className={`${pathname.startsWith('/product/') ? 'hidden md:flex' : 'flex'} fixed bottom-8 right-4 sm:bottom-9 sm:right-6 z-40 group w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1fb858] border-2 border-white/85 text-white items-center justify-center shadow-[0_12px_28px_-8px_rgba(37,211,102,0.65)] hover:-translate-y-0.5 hover:scale-105 transition-all`}
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-white"
          aria-hidden="true"
        >
          <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72c1.87 1.02 3.98 1.56 6.22 1.56 7.06 0 12.8-5.74 12.8-12.8s-5.74-12.64-12.8-12.64zm0 23.22c-1.97 0-3.89-.53-5.57-1.53l-.4-.24-3.91 1.02 1.04-3.81-.26-.41a10.42 10.42 0 0 1-1.6-5.55c0-5.78 4.7-10.48 10.48-10.48 2.8 0 5.43 1.09 7.41 3.07a10.42 10.42 0 0 1 3.07 7.41c0 5.78-4.7 10.52-10.26 10.52zm5.75-7.86c-.31-.16-1.86-.92-2.15-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-.99 1.23-.18.21-.37.24-.68.08-.31-.16-1.33-.49-2.53-1.56-.94-.84-1.57-1.87-1.75-2.19-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.44.21 1.99.13.61-.09 1.86-.76 2.12-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37z" />
        </svg>
      </a>

      {/* Floating Bottom-Right Megakem Watermark */}
      <div
        aria-hidden="true"
        data-no-translate="true"
        className="fixed bottom-1 right-2.5 sm:bottom-1.5 sm:right-3 z-40 pointer-events-none select-none text-[9px] font-medium tracking-wide text-slate-400/70 mix-blend-difference"
      >
        © Developed by Megakem
      </div>
    </div>
  );
}
