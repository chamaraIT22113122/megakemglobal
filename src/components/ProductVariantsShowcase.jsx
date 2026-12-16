import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Palette, Check, Sparkles, MessageCircle } from 'lucide-react';
import { getProductCutout } from '../data/cutoutMap';

/**
 * Full-width studio showcase rendered directly below the 360° spin stage:
 * - Displays ALL available pack sizes lined up side-by-side in proportional scale
 * - Includes an interactive Color / Shade Selector when the product comes in multiple colors
 * - Clicking any size or color highlights it and lets visitors request pricing for that exact pack
 */
export default function ProductVariantsShowcase({ product }) {
  const colorOptions = product.colorOptions || [];
  const defaultColor = colorOptions.length > 0 ? colorOptions[0].name : null;
  const [activeColor, setActiveColor] = useState(defaultColor);
  const [selectedSizeKey, setSelectedSizeKey] = useState(null);

  const activeLineup = useMemo(() => {
    if (activeColor && colorOptions.length > 0) {
      const match = colorOptions.find((c) => c.name === activeColor);
      if (match && match.variants && match.variants.length > 0) {
        return match.variants;
      }
    }
    return product.sizeLineup || [];
  }, [activeColor, colorOptions, product.sizeLineup]);

  const hasMultipleSizes = activeLineup.length > 1;
  const hasColors = colorOptions.length > 0;

  if (!hasMultipleSizes && !hasColors) return null;

  const activeItem =
    activeLineup.find((v) => v.sizeKey === selectedSizeKey) ||
    activeLineup[activeLineup.length - 1] ||
    null;

  // Proportional height scaling from smallest pack to largest pack (68% -> 100%)
  const getScaleHeight = (idx, total) => {
    if (total <= 1) return 185;
    const minH = 120;
    const maxH = 205;
    return Math.round(minH + ((maxH - minH) * idx) / (total - 1));
  };

  const whatsappPackUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, please share pricing and availability for ${product.name}${
      activeColor ? ` (${activeColor})` : ''
    }${activeItem ? ` — ${activeItem.sizeLabel} pack` : ''}.`
  )}`;

  return (
    <section className="relative bg-gradient-to-b from-[#041425] via-[#07213b] to-[#0b2f52] text-white py-16 sm:py-20 overflow-hidden border-t border-white/10">
      {/* Subtle architectural blueprint overlay */}
      <div className="absolute inset-0 bg-architectural-grid opacity-15 pointer-events-none" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[220px] rounded-full bg-[#05c3f5]/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Interactive Color Swatch Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#05c3f5]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
              <Sparkles className="w-3.5 h-3.5 text-[#05c3f5]" />
              Complete Pack &amp; Shade Range
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {hasMultipleSizes && hasColors
                ? 'All Pack Sizes & Available Shades'
                : hasMultipleSizes
                  ? 'All Available Pack Sizes'
                  : 'Available Colors & Finishes'}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {hasMultipleSizes
                ? `Compare every ${product.name} pack size side-by-side — click any container to inspect its specification or request direct pricing.`
                : `Explore the official factory-formulated color finishes available for ${product.name}.`}
            </p>
          </div>

          {/* Interactive Color Swatch Section */}
          {hasColors && (
            <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-4 sm:px-5 shadow-xl">
              <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#05c3f5] mb-3">
                <Palette className="w-3.5 h-3.5 text-[#bdd630]" />
                Available Colors ({colorOptions.length})
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {colorOptions.map((col) => {
                  const isActive = activeColor === col.name;
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => {
                        setActiveColor(col.name);
                        setSelectedSizeKey(null);
                      }}
                      className={`group inline-flex items-center gap-2.5 rounded-full pl-2 pr-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-white/18 border-[#bdd630] text-white shadow-[0_0_20px_rgba(189,214,48,0.28)]'
                          : 'bg-white/[0.05] border-white/15 text-white/75 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      <span
                        className="relative w-5 h-5 rounded-full border border-white/40 shadow-inner flex items-center justify-center shrink-0"
                        style={{ backgroundColor: col.hex }}
                      >
                        {isActive && (
                          <Check
                            className={`w-3 h-3 stroke-[3] ${
                              col.textDark ? 'text-[#041220]' : 'text-white'
                            }`}
                          />
                        )}
                      </span>
                      <span>{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ALL PACK SIZES LINED UP IN ONE STUDIO ROW */}
        {hasMultipleSizes && (
          <div className="relative rounded-[30px] bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl border border-white/15 p-6 sm:p-10 shadow-2xl overflow-hidden">
            {/* Subtle overhead studio spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-[radial-gradient(ellipse_at_top,rgba(5,195,245,0.22)_0%,transparent_72%)]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeColor || 'default'}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex items-end justify-start sm:justify-around gap-6 sm:gap-8 overflow-x-auto no-scrollbar pb-4 pt-4"
              >
                {activeLineup.map((item, idx) => {
                  const isSelected = activeItem?.sizeKey === item.sizeKey;
                  const imgHeight = getScaleHeight(idx, activeLineup.length);
                  return (
                    <motion.button
                      key={`${item.sizeKey}-${item.image}`}
                      type="button"
                      onClick={() => setSelectedSizeKey(item.sizeKey)}
                      whileHover={{ y: -8 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className={`group relative flex flex-col items-center shrink-0 min-w-[135px] sm:min-w-[155px] px-3 pt-2 pb-4 rounded-2xl transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white/[0.09] ring-1 ring-[#bdd630]/60 shadow-[0_12px_36px_rgba(5,195,245,0.18)]'
                          : 'hover:bg-white/[0.05]'
                      }`}
                    >
                      {/* Cutout Pack Image scaled proportionally */}
                      <div className="h-[215px] flex items-end justify-center w-full">
                        <img
                          src={getProductCutout(item.image)}
                          alt={`${product.name} ${item.sizeLabel}`}
                          style={{ height: `${imgHeight}px` }}
                          className="w-auto max-w-[165px] object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      {/* Contact Shadow on Shelf */}
                      <div className="w-24 h-2.5 rounded-full bg-black/55 blur-md -mt-1 mb-3" />

                      {/* Size Pill Badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide transition-colors ${
                          isSelected
                            ? 'bg-[#bdd630] text-[#041220] shadow-md'
                            : 'bg-white/10 text-white border border-white/15 group-hover:border-[#05c3f5]/60'
                        }`}
                      >
                        <Package className="w-3 h-3" />
                        {item.sizeLabel}
                      </span>

                      {item.productNo && (
                        <span className="mt-1.5 font-mono text-[10px] text-white/50 tracking-wider">
                          CODE: {item.productNo}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Illuminated Architectural Glass Shelf Line */}
            <div className="relative h-[3px] w-full rounded-full bg-gradient-to-r from-transparent via-[#05c3f5]/70 to-transparent mt-1" />

            {/* Selected Pack Action Footer */}
            {activeItem && (
              <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#05c3f5] font-bold">
                    Selected Pack:
                  </span>
                  <span className="font-extrabold text-white">
                    {product.name} — {activeItem.sizeLabel}
                    {activeColor ? ` (${activeColor})` : ''}
                  </span>
                  {activeItem.productNo && (
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#bdd630]">
                      {activeItem.productNo}
                    </span>
                  )}
                </div>

                <a
                  href={whatsappPackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb857] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg transition-all shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Inquire {activeItem.sizeLabel} Pack
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
