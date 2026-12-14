import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  X,
  ArrowUpRight,
  FileDown,
  Layers,
  ShieldCheck,
  Building2,
  Compass,
} from 'lucide-react';
import { COMPLETE_PRODUCTS } from '../data/productCatalog';
import { PROJECTS } from '../data/siteData';
import { MEGAKEM_SERVICES_LAB } from './ServiceMotionLab';

const QUICK_PAGES = [
  { label: 'All 67 Products & TDS Library', to: '/our-products', group: 'Pages' },
  { label: '7 Core Engineering Services', to: '/our-services', group: 'Pages' },
  { label: 'Megakem Engineering Division', to: '/megakem-engineering', group: 'Pages' },
  { label: 'About Megakem & Leadership', to: '/about-us', group: 'Pages' },
  { label: 'Signature Landmark Projects', to: '/projects', group: 'Pages' },
  { label: 'Channel Network & Dealers', to: '/channel-network', group: 'Pages' },
  { label: 'Careers at Megakem', to: '/careers', group: 'Pages' },
  { label: 'Contact Head Office & Branches', to: '/contact-us', group: 'Pages' },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allProducts = useMemo(() => {
    return COMPLETE_PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      slug: p.categorySlug,
      url: p.tdsUrl,
    }));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        pages: QUICK_PAGES.slice(0, 6),
        services: MEGAKEM_SERVICES_LAB.slice(0, 4),
        products: allProducts.slice(0, 6),
        projects: PROJECTS.slice(0, 3),
      };
    }

    return {
      pages: QUICK_PAGES.filter((p) => p.label.toLowerCase().includes(q)),
      services: MEGAKEM_SERVICES_LAB.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.systems.some((sys) => sys.toLowerCase().includes(q))
      ),
      products: allProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
        .slice(0, 10),
      projects: PROJECTS.filter(
        (pr) =>
          pr.name.toLowerCase().includes(q) ||
          pr.scope.toLowerCase().includes(q) ||
          pr.tag.toLowerCase().includes(q)
      ).slice(0, 5),
    };
  }, [query, allProducts]);

  const hasAnyResult =
    results.pages.length > 0 ||
    results.services.length > 0 ||
    results.products.length > 0 ||
    results.projects.length > 0;

  const go = (to) => {
    onClose();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-4 sm:pt-[10vh] px-3 sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Global Megakem Search"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#041220]/75 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-[0_32px_90px_-15px_rgba(4,18,32,0.65)] border border-slate-200/90 overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200/80 bg-[#f8fafd]">
              <Search className="w-5 h-5 text-[#194da0] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 67 products, TDS sheets, 7 services, or landmark projects..."
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#0d446c] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-[#0d446c] hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[62vh] overflow-y-auto p-4 space-y-5">
              {!hasAnyResult && (
                <div className="py-12 text-center">
                  <p className="text-sm font-bold text-[#0d446c]">
                    No matching products, services, or projects found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try searching &ldquo;Megalastic&rdquo;, &ldquo;Waterproofing&rdquo;, &ldquo;Epoxy&rdquo;, or &ldquo;Lotus Tower&rdquo;.
                  </p>
                </div>
              )}

              {/* Products & TDS */}
              {results.products.length > 0 && (
                <div>
                  <div className="px-2.5 mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                    <Layers className="w-3.5 h-3.5 text-[#194da0]" />
                    <span>Products &amp; Technical Data Sheets</span>
                  </div>
                  <div className="space-y-1">
                    {results.products.map((prod) => (
                      <div
                        key={prod.id}
                        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-[#f5f7fa] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => go(`/product/${prod.id}`)}
                          className="flex-1 text-left cursor-pointer"
                        >
                          <div className="text-xs sm:text-sm font-bold text-[#0d446c] group-hover:text-[#194da0]">
                            {prod.name}
                          </div>
                          <div className="text-[11px] text-slate-500">{prod.category}</div>
                        </button>
                        {prod.url && (
                          <a
                            href={prod.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#0d446c]/8 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] hover:bg-[#bdd630] hover:text-[#041220] transition-colors shrink-0"
                          >
                            <FileDown className="w-3 h-3" /> TDS
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services */}
              {results.services.length > 0 && (
                <div>
                  <div className="px-2.5 mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#194da0]" />
                    <span>Engineering Services</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {results.services.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => go('/our-services')}
                        className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left hover:bg-[#f5f7fa] transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-extrabold text-[#0d446c] group-hover:text-[#194da0]">
                            {svc.number} • {svc.shortName}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1">
                            {svc.tagline}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0d446c] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Landmark Projects */}
              {results.projects.length > 0 && (
                <div>
                  <div className="px-2.5 mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                    <Building2 className="w-3.5 h-3.5 text-[#194da0]" />
                    <span>Signature Projects</span>
                  </div>
                  <div className="space-y-1">
                    {results.projects.map((pr) => (
                      <button
                        key={pr.id}
                        type="button"
                        onClick={() => go('/projects')}
                        className="group w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-[#f5f7fa] transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#0d446c] group-hover:text-[#194da0]">
                            {pr.name}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1">{pr.scope}</div>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#194da0] shrink-0">
                          {pr.tag}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Navigation */}
              {results.pages.length > 0 && (
                <div>
                  <div className="px-2.5 mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">
                    <Compass className="w-3.5 h-3.5 text-[#194da0]" />
                    <span>Quick Navigation</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {results.pages.map((p) => (
                      <button
                        key={p.to}
                        type="button"
                        onClick={() => go(p.to)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#0d446c] hover:bg-[#f5f7fa] hover:text-[#194da0] transition-colors cursor-pointer"
                      >
                        <span>{p.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#194da0]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer hint */}
            <div className="px-5 py-2.5 bg-[#f8fafd] border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
              <span>MEGAKEM Technical Index — 67 Products • 7 Divisions</span>
              <span className="font-mono text-[10px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-500">
                ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
