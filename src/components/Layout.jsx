import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import HydroInteractiveOverlay from './HydroInteractiveOverlay';
import SpecDrawer from './SpecDrawer';
import ProductCompareDrawer from './ProductCompareDrawer';
import MegakemAdvisorWidget from './MegakemAdvisorWidget';
import { PageHydroTransition } from './MotionReveal';
import { BRAND } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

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
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <PageHydroTransition pathname={pathname}>
          <Outlet />
        </PageHydroTransition>
      </main>
      <Footer />

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <HydroInteractiveOverlay />
      <SpecDrawer />
      <ProductCompareDrawer />
      <MegakemAdvisorWidget />

      {/* Refined Floating WhatsApp Concierge Pill */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Megakem on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 rounded-full bg-[#0d446c] backdrop-blur-xl border border-[#05c3f5]/35 text-white p-2 sm:pl-3 sm:pr-4 sm:py-2.5 shadow-[0_14px_36px_-10px_rgba(13,68,108,0.55)] hover:border-[#bdd630] hover:-translate-y-0.5 transition-all"
      >
        <span className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center shadow-sm">
          <MessageCircle className="w-4 h-4 text-white fill-white/15" />
        </span>
        <span className="hidden sm:flex flex-col leading-tight">
          <span className="text-[11px] font-extrabold tracking-wide text-white">WhatsApp</span>
          <span className="text-[9px] font-semibold text-[#bdd630]">Technical Desk</span>
        </span>
      </a>
    </div>
  );
}
