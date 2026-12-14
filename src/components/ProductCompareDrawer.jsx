import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scale,
  X,
  FileDown,
  Plus,
  Check,
  Trash2,
  ArrowUpRight,
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useSpecCart } from '../context/SpecCartContext';

export default function ProductCompareDrawer() {
  const {
    compareItems,
    compareOpen,
    setCompareOpen,
    removeCompare,
    clearCompare,
  } = useCompare();
  const { addItem, isInSpec } = useSpecCart();

  if (compareItems.length === 0) return null;

  return (
    <>
      {/* Compact Floating Compare Tray Pill */}
      {!compareOpen && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-2 rounded-full bg-[#0d446c] text-white pl-3.5 pr-2 py-2 shadow-[0_16px_40px_-12px_rgba(13,68,108,0.65)] border border-[#05c3f5]/40"
        >
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide cursor-pointer"
          >
            <Scale className="w-4 h-4 text-[#bdd630]" />
            <span>Compare ({compareItems.length}/3)</span>
            <span className="rounded-full bg-[#bdd630] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#0d446c]">
              Matrix
            </span>
          </button>
          <button
            type="button"
            onClick={clearCompare}
            aria-label="Clear product comparison"
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}

      {/* Side-by-Side Comparison Matrix Modal */}
      <AnimatePresence>
        {compareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0d446c]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            onClick={() => setCompareOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl max-h-[88vh] rounded-[28px] bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white px-6 py-5 flex items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    <Scale className="w-3.5 h-3.5" />
                    Side-by-Side Engineering Comparison
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    Compare Megakem Products ({compareItems.length}/3)
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={clearCompare}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-bold text-white/90 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareOpen(false)}
                    aria-label="Close comparison"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Matrix Table */}
              <div className="flex-1 overflow-auto p-5 sm:p-6">
                <div
                  className={`grid gap-5 ${
                    compareItems.length === 1
                      ? 'grid-cols-1 max-w-md mx-auto'
                      : compareItems.length === 2
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1 md:grid-cols-3'
                  }`}
                >
                  {compareItems.map((prod) => {
                    const inSpec = isInSpec(prod.id);
                    const specs = prod.specs || {};
                    return (
                      <div
                        key={prod.id}
                        className="rounded-2xl border border-slate-200 bg-[#f8fafd] overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          {/* Packshot & Remove */}
                          <div className="relative h-44 bg-white border-b border-slate-100 p-4 flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => removeCompare(prod.id)}
                              aria-label={`Remove ${prod.name}`}
                              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="max-h-36 w-auto object-contain"
                            />
                          </div>

                          <div className="p-5 space-y-4">
                            <div>
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#194da0]">
                                {prod.category}
                              </span>
                              <h3 className="text-lg font-extrabold text-[#0d446c] mt-0.5">
                                {prod.name}
                              </h3>
                              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                                {prod.description}
                              </p>
                            </div>

                            {/* Technical Spec Rows */}
                            <div className="space-y-2 border-t border-slate-200/80 pt-3.5 text-xs">
                              <div className="flex justify-between gap-3">
                                <span className="font-bold text-slate-500">Packaging</span>
                                <span className="font-extrabold text-[#0d446c] text-right">
                                  {prod.packSizes || specs.packaging || 'Standard Industrial Pack'}
                                </span>
                              </div>
                              <div className="flex justify-between gap-3">
                                <span className="font-bold text-slate-500">Coverage</span>
                                <span className="font-extrabold text-[#0d446c] text-right">
                                  {prod.coverage || specs.coverage || 'Per TDS Specification'}
                                </span>
                              </div>
                              <div className="flex justify-between gap-3">
                                <span className="font-bold text-slate-500">Application</span>
                                <span className="font-extrabold text-[#0d446c] text-right">
                                  {specs.application || 'Brush / Roller / Trowel'}
                                </span>
                              </div>
                              <div className="flex justify-between gap-3">
                                <span className="font-bold text-slate-500">Standards</span>
                                <span className="font-extrabold text-[#194da0] text-right">
                                  ISO 9001:2015 • Megakem QC
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="p-4 bg-white border-t border-slate-200/80 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => addItem(prod)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                              inSpec
                                ? 'bg-[#bdd630] text-[#0d446c]'
                                : 'bg-[#0d446c] text-white hover:bg-[#194da0]'
                            }`}
                          >
                            {inSpec ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            {inSpec ? 'In Spec' : 'Add to Spec'}
                          </button>

                          {prod.tdsUrl && (
                            <a
                              href={prod.tdsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-[11px] font-extrabold text-[#0d446c] hover:border-[#194da0]"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              TDS
                            </a>
                          )}

                          <Link
                            to={`/product/${prod.id}`}
                            onClick={() => setCompareOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-2 text-[11px] font-extrabold text-[#0d446c] hover:bg-slate-200"
                          >
                            Details <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
