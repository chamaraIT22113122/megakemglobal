import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  Menu,
  X,
  ArrowUpRight,
  Search,
  Droplets,
} from 'lucide-react';
import { BRAND } from '../data/siteData';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';

const PRIMARY_NAV_ITEMS = [
  { id: 'home', key: 'navHome', to: '/', match: (p) => p === '/' },
  {
    id: 'products',
    key: 'navProducts',
    to: '/our-products',
    match: (p) => p === '/our-products' || p.startsWith('/products/') || p.startsWith('/product/'),
  },
  { id: 'services', key: 'navServices', to: '/our-services', match: (p) => p === '/our-services' },
  { id: 'contact', key: 'navContact', to: '/contact-us', match: (p) => p.startsWith('/contact') },
];

const DESKTOP_NAV_ITEMS = [
  { id: 'home', key: 'navHome', to: '/', match: (p) => p === '/' },
  { id: 'about', key: 'navAbout', to: '/about-us', match: (p) => p === '/about-us' },
  {
    id: 'products',
    key: 'navProducts',
    to: '/our-products',
    match: (p) => p === '/our-products' || p.startsWith('/products/') || p.startsWith('/product/'),
  },
  { id: 'services', key: 'navServices', to: '/our-services', match: (p) => p === '/our-services' },
  { id: 'projects', key: 'navProjects', to: '/projects', match: (p) => p === '/projects' },
  { id: 'network', key: 'navNetwork', to: '/channel-network', match: (p) => p === '/channel-network' },
  { id: 'careers', key: 'navCareers', to: '/careers', match: (p) => p === '/careers' },
  { id: 'contact', key: 'navContact', to: '/contact-us', match: (p) => p.startsWith('/contact') },
];

const SECONDARY_DRAWER_ITEMS = [
  { label: 'About Us & Leadership', to: '/about-us' },
  { label: 'Megakem Lanka', to: '/megakem-lanka' },
  { label: 'Megakem Engineering', to: '/megakem-engineering' },
  { label: 'Projects (Sri Lanka & Maldives)', to: '/projects' },
  { label: 'Channel Network', to: '/channel-network' },
  { label: 'Our Suppliers', to: '/our-suppliers' },
  { label: 'Careers', to: '/careers' },
];

export default function Navbar({ onOpenSearch }) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const barRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleMouseMove = (e) => {
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const isAdmin = location.pathname.startsWith('/admin');
  const hasDarkHero = !isAdmin;
  const useLightText = hasDarkHero && !scrolled;

  return (
    <header
      className={`${
        hasDarkHero ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        ref={barRef}
        onMouseMove={handleMouseMove}
        className={`hydro-nav-glass relative mx-auto transition-all duration-500 ${
          scrolled
            ? 'max-w-7xl rounded-2xl bg-white/88 backdrop-blur-2xl border border-[#0d446c]/12 shadow-[0_18px_48px_-14px_rgba(13,68,108,0.22)]'
            : hasDarkHero
            ? 'max-w-full bg-gradient-to-b from-[#0d446c]/80 via-[#0d446c]/35 to-transparent backdrop-blur-md border-b border-white/12'
            : 'max-w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/80'
        }`}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Official Brand Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group focus:outline-none">
            <img
              src={useLightText ? BRAND.logoWhite : BRAND.logoColor}
              alt="MEGAKEM — Where Trust Meets Excellence"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </Link>

          {/* FULL DESKTOP NAVIGATION (lg+) — Direct links, zero dropdown */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredNav(null)}
            className={`hidden lg:flex items-center gap-0.5 rounded-full p-1 border transition-colors ${
              useLightText
                ? 'bg-white/10 border-white/15 backdrop-blur-md'
                : 'bg-[#f3f7fb]/95 border-[#0d446c]/10 shadow-inner'
            }`}
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = item.match(location.pathname);
              const isHighlighted = hoveredNav ? hoveredNav === item.id : isActive;
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className={`relative px-3 xl:px-3.5 py-2 text-xs xl:text-[13px] font-bold tracking-wide whitespace-nowrap rounded-full transition-colors duration-200 ${
                    isActive
                      ? useLightText
                        ? 'text-[#0d446c]'
                        : 'text-[#bdd630]'
                      : isHighlighted
                      ? useLightText
                        ? 'text-white'
                        : 'text-[#0d446c]'
                      : useLightText
                      ? 'text-white/85'
                      : 'text-[#0d446c]/75'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="megakemActiveLiquidPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        useLightText
                          ? 'bg-[#bdd630] shadow-[0_4px_16px_rgba(189,214,48,0.45)]'
                          : 'bg-gradient-to-r from-[#0d446c] to-[#194da0] shadow-[0_6px_18px_-4px_rgba(13,68,108,0.45)]'
                      }`}
                    />
                  )}
                  {!isActive && hoveredNav === item.id && (
                    <motion.span
                      layoutId="megakemHoverLiquidPill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className={`absolute inset-0 rounded-full -z-20 ${
                        useLightText ? 'bg-white/14' : 'bg-white shadow-xs'
                      }`}
                    />
                  )}
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          {/* TABLET & MOBILE MAIN NAVIGATION BAR (< lg) — Main options always visible, others in 3-line menu */}
          <nav
            aria-label="Main Quick Navigation"
            className={`flex lg:hidden items-center gap-0.5 sm:gap-1 rounded-full p-1 border overflow-x-auto no-scrollbar ${
              useLightText
                ? 'bg-white/10 border-white/15 backdrop-blur-md'
                : 'bg-[#f3f7fb]/95 border-[#0d446c]/10'
            }`}
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = item.match(location.pathname);
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? useLightText
                        ? 'bg-[#bdd630] text-[#0d446c]'
                        : 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                      : useLightText
                      ? 'text-white/90 hover:text-white'
                      : 'text-[#0d446c]/80 hover:text-[#0d446c]'
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility: Tri-Lingual EN/SI/TA + Search + CTA + 3-Line Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Tri-Lingual Language Switcher (EN | සිං | தமி) */}
            <div
              role="group"
              aria-label="Select Language"
              className={`hidden sm:inline-flex items-center rounded-full p-0.5 border text-[10px] font-extrabold ${
                useLightText
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-[#f3f7fb] border-[#0d446c]/12 text-[#0d446c]'
              }`}
            >
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                    lang === l.code
                      ? useLightText
                        ? 'bg-[#bdd630] text-[#0d446c]'
                        : 'bg-[#0d446c] text-[#bdd630]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {l.short}
                </button>
              ))}
            </div>
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search products, services, and projects"
                className={`group inline-flex items-center gap-2 rounded-full p-2 xl:px-3 xl:py-2 text-xs font-bold border transition-all cursor-pointer ${
                  useLightText
                    ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    : 'bg-[#f3f7fb] border-[#0d446c]/12 text-[#0d446c] hover:border-[#05c3f5] hover:bg-white'
                }`}
              >
                <Search
                  className={`w-3.5 h-3.5 transition-colors ${
                    useLightText
                      ? 'text-[#bdd630] group-hover:text-white'
                      : 'text-[#194da0] group-hover:text-[#05c3f5]'
                  }`}
                />
                <span className="hidden xl:inline text-[11px] font-bold">Search</span>
                <kbd
                  className={`hidden xl:inline-block font-mono text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    useLightText
                      ? 'bg-white/15 text-white/80'
                      : 'bg-white border border-slate-200 text-slate-400'
                  }`}
                >
                  ⌘K
                </kbd>
              </button>
            )}

            <a
              href={`tel:${BRAND.hotline}`}
              className={`hidden 2xl:inline-flex items-center gap-1.5 text-xs font-bold transition-colors tabular-nums ${
                useLightText ? 'text-white/90 hover:text-[#bdd630]' : 'text-[#0d446c]/80 hover:text-[#194da0]'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#05c3f5]" />
              <span>{BRAND.hotlineDisplay}</span>
            </a>

            <Link
              to="/contact-us"
              className={`hydro-sheen hidden md:inline-flex items-center gap-1.5 rounded-full px-4 lg:px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] transition-all ${
                useLightText
                  ? 'bg-[#bdd630] text-[#0d446c] hover:bg-[#cbe33c] shadow-[0_8px_24px_-6px_rgba(189,214,48,0.65)]'
                  : 'bg-gradient-to-r from-[#0d446c] to-[#194da0] text-white hover:shadow-[0_10px_28px_-6px_rgba(25,77,160,0.55)]'
              }`}
            >
              <Droplets className={`w-3.5 h-3.5 ${useLightText ? 'text-[#0d446c]' : 'text-[#05c3f5]'}`} />
              {t('getInTouch')}
              <ArrowUpRight className={`w-3.5 h-3.5 ${useLightText ? 'text-[#0d446c]' : 'text-[#bdd630]'}`} />
            </Link>

            {/* 3-Line Menu Icon for Secondary Pages on Tablet & Mobile */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open more navigation options'}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border transition-colors cursor-pointer ${
                useLightText
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#0d446c]/15 text-[#0d446c] hover:bg-[#f3f7fb]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile 3-Line Drawer — Secondary Navigation & Quick Actions */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 mx-2 sm:mx-4 rounded-2xl bg-white/98 backdrop-blur-2xl border border-[#0d446c]/12 shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <div className="p-4 space-y-3">
              {/* Mobile Language Selector */}
              <div className="flex sm:hidden items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Language
                </span>
                <div className="inline-flex items-center gap-1">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLang(l.code)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${
                        lang === l.code
                          ? 'bg-[#0d446c] text-[#bdd630]'
                          : 'bg-[#f3f7fb] text-[#0d446c]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400 px-2">
                {t('morePages')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {SECONDARY_DRAWER_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0d446c] hover:bg-[#f3f7fb]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={`tel:${BRAND.hotline}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3f7fb] border border-slate-200 px-4 py-2.5 text-xs font-extrabold text-[#0d446c] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#194da0]" />
                  {BRAND.hotlineDisplay}
                </a>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0d446c] to-[#194da0] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white"
                >
                  Get in Touch
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#bdd630]" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
