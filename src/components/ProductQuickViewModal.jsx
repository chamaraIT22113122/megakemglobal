import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  RotateCw,
  FileDown,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
  Scale,
} from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useTransparentProductImage } from '../hooks/useTransparentProductImage';

export default function ProductQuickViewModal({ product, onClose }) {
  const { toggleCompare, isInCompare } = useCompare();
  const [spin, setSpin] = useState(0);
  const transparentSrc = useTransparentProductImage(product?.image, Boolean(product));

  if (!product) return null;

  const whatsappUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, please share pricing and TDS details for ${product.name} (${product.category}).`
  )}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[110] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick preview of ${product.name}`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#041220]/70 backdrop-blur-md"
        />
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-3xl rounded-[28px] overflow-hidden bg-white shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick Preview"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#041220]/10 hover:bg-[#041220]/20 text-[#051627] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left 360° Spin Preview */}
          <div
            className="md:col-span-5 bg-gradient-to-br from-[#041220] via-[#0d446c] to-[#194da0] p-6 flex flex-col items-center justify-center text-white relative"
            style={{ perspective: 1200 }}
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-[#bdd630] px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#041220] mb-4">
              <ShieldCheck className="w-3 h-3" /> ISO 9001:2015
            </span>
            <motion.div
              animate={{ rotateY: spin }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setSpin((s) => s + 360)}
              className="p-2 cursor-pointer"
              title="Click to spin 360°"
            >
              <img
                src={transparentSrc}
                alt={product.name}
                className={`h-48 w-48 drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)] ${
                  product.hasProductPhoto ? 'object-contain' : 'object-cover rounded-xl'
                }`}
              />
            </motion.div>
            <button
              type="button"
              onClick={() => setSpin((s) => s + 360)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-3.5 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#bdd630] cursor-pointer transition-colors"
            >
              <RotateCw className="w-3 h-3" /> Spin 360°
            </button>
          </div>

          {/* Right Product Info */}
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-[#194da0]/10 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#194da0]">
                {product.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#051627] leading-tight pr-8">
                {product.name}
              </h3>
              {product.description && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d446c] hover:bg-[#194da0] text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                Open Full 360° Page &amp; Execution Guide
                <ArrowUpRight className="w-4 h-4 text-[#bdd630]" />
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white py-2.5 px-3 text-xs font-extrabold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs font-extrabold cursor-pointer transition-colors ${
                    isInCompare(product.id)
                      ? 'bg-[#05c3f5] border-[#05c3f5] text-[#041220]'
                      : 'bg-slate-50 border-slate-200 text-[#0d446c] hover:border-[#05c3f5]'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  {isInCompare(product.id) ? 'Comparing ✓' : 'Compare'}
                </button>
              </div>

              {product.tdsUrl && (
                <a
                  href={product.tdsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f3f7fb] hover:bg-[#e5eef8] text-[#0d446c] py-2 px-3 text-xs font-bold transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#194da0]" />
                  Download Technical Data Sheet (TDS)
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
