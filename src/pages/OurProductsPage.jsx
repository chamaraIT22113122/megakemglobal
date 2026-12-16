import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileDown, Package, ArrowUpRight, Scale, Eye } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import ProductQuickViewModal from '../components/ProductQuickViewModal';
import { getProductCutout } from '../data/cutoutMap';
import { getAllProducts } from '../data/productCatalog';
import { subscribeCms } from '../data/cmsStore';
import { useCompare } from '../context/CompareContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageSEO } from '../hooks/usePageSEO';

export default function OurProductsPage() {
  const { toggleCompare, isInCompare } = useCompare();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [brandFilter, setBrandFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState(() => getAllProducts());
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cardColorMap, setCardColorMap] = useState({});

  const handleCardTilt = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardReset = (e) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  useEffect(() => {
    return subscribeCms(() => setProducts(getAllProducts()));
  }, []);

  const catalogJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Megakem Construction Chemicals & Waterproofing Product Catalog',
      numberOfItems: products.length,
      itemListElement: products.slice(0, 40).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://megakemglobal.com/product/${p.id}`,
        name: p.name,
      })),
    }),
    [products]
  );

  usePageSEO({
    title: 'Our Products (77+ Waterproofing, Tile Adhesives & Construction Chemicals) — MEGAKEM',
    description:
      'Explore all Megakem construction chemicals in Sri Lanka: waterproofing membranes, Megalastic Super 540, Megaproof Hi-Build, tile adhesives, grouts, sealants, epoxy flooring & TDS PDFs.',
    keywords:
      'Megakem products, waterproofing paint Sri Lanka, Megalastic Super 540, Megaproof Hi-Build, Megabond tile adhesive, MegaTitanium, construction chemicals Sri Lanka',
    image: '/assets/images/services/07-industrial-flooring.jpg',
    canonicalPath: '/our-products',
    jsonLd: catalogJsonLd,
  });

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const brandCounts = useMemo(() => {
    const megakem = products.filter((p) => (p.brandLine || 'megakem') === 'megakem').length;
    const partner = products.length - megakem;
    return { all: products.length, megakem, partner };
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const line = p.brandLine || 'megakem';
      const matchBrand = brandFilter === 'all' || line === brandFilter;
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      return matchBrand && matchCat && matchQuery;
    });
  }, [products, brandFilter, selectedCategory, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Complete Product Catalog"
        title={t('allProductsTitle')}
        subtitle="Browse all Megakem construction chemical products, waterproofing membranes, repair mortars, grouts, sealants, tile adhesives, flooring systems, and protective coatings."
        breadcrumbs={[{ label: 'Our Products' }]}
        backgroundImage="/assets/images/services/07-industrial-flooring.jpg"
      />

      <HydroSection className="py-16 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search & Count Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any product (e.g. Megalastic Super 540, Conpatch 600, Megabond, Bitumix)..."
                className="w-full rounded-2xl bg-white border border-slate-200 pl-12 pr-4 py-3.5 text-sm text-[#0d446c] shadow-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
              />
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0d446c] bg-white border border-slate-200 rounded-full px-4 py-2.5 self-start md:self-auto">
              <Package className="w-4 h-4 text-[#194da0]" />
              <span>
                Showing {filtered.length} of {products.length} Products
              </span>
            </div>
          </div>

          {/* Brand Line Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: `All Products (${brandCounts.all})` },
              { id: 'megakem', label: `Megakem Manufactured (${brandCounts.megakem})` },
              { id: 'partner', label: `Partner & Specialty Systems (${brandCounts.partner})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBrandFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all cursor-pointer ${
                  brandFilter === tab.id
                    ? 'bg-[#194da0] text-white shadow-md ring-2 ring-[#05c3f5]/40'
                    : 'bg-white text-[#0d446c] border border-slate-200 hover:border-[#194da0]/40 hover:bg-[#194da0]/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Category Filter Pills (Smooth horizontal scroll on mobile, clean wrap on tablet/desktop) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0d446c] text-[#bdd630] shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0d446c]/40 hover:text-[#0d446c]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* All Products Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
              <p className="text-base font-bold text-[#0d446c]">No matching products found.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setBrandFilter('all');
                  setSelectedCategory('All');
                }}
                className="mt-4 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-bold text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, idx) => {
                const colors = product.colorOptions || [];
                const activeColorName = cardColorMap[product.id] || (colors[0]?.name ?? null);
                const activeColorObj = colors.find((c) => c.name === activeColorName);
                const activeColorImg =
                  activeColorObj && activeColorObj.variants && activeColorObj.variants.length > 0
                    ? activeColorObj.variants[activeColorObj.variants.length - 1].image
                    : product.image;
                const displaySrc = getProductCutout(activeColorImg || product.image);
                const hasMultiSizes = (product.sizeLineup || []).length > 1;

                return (
                <Reveal key={product.id} delay={(idx % 4) * 0.03}>
                  <div
                    onMouseMove={handleCardTilt}
                    onMouseLeave={handleCardReset}
                    style={{ transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    className="group hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#05c3f5]/70 flex flex-col will-change-transform"
                  >
                    {/* Clickable Product Packaging Image + Instant Quick View Button */}
                    <div className="relative h-52 bg-slate-50 flex items-center justify-center p-5 overflow-hidden border-b border-slate-100">
                      <Link
                        to={`/product/${product.id}`}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <img
                          src={displaySrc}
                          alt={product.name}
                          className={`max-h-full max-w-full transition-transform duration-500 group-hover:scale-108 group-hover:-translate-y-1 ${
                            product.hasProductPhoto ? 'object-contain drop-shadow-md' : 'w-full h-full object-cover rounded-xl'
                          }`}
                          loading="lazy"
                        />
                      </Link>
                      {hasMultiSizes && (
                        <span className="absolute bottom-2.5 left-3 rounded-full bg-[#0d446c]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-extrabold text-[#bdd630] shadow-xs">
                          {product.sizeLineup.length} Sizes
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        title="Instant 360° Quick Preview"
                        className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 px-2.5 py-1.5 text-[10px] font-extrabold text-[#0d446c] shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#bdd630] hover:border-[#bdd630] transition-all cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        Quick View
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#194da0] bg-[#194da0]/8 px-2.5 py-1 rounded-full mb-2.5">
                          {product.category}
                        </span>
                        <Link to={`/product/${product.id}`} className="block">
                          <h2 className="text-base font-extrabold text-[#051627] group-hover:text-[#194da0] transition-colors leading-snug">
                            {product.name}
                          </h2>
                        </Link>
                        {product.description && (
                          <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-2">
                            {product.description}
                          </p>
                        )}

                        {/* Interactive Color Swatches & Pack Sizes directly on card */}
                        {(colors.length > 0 || hasMultiSizes) && (
                          <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2">
                            {colors.length > 0 && (
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                  Colors
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {colors.map((col) => {
                                    const isActive = activeColorName === col.name;
                                    return (
                                      <button
                                        key={col.name}
                                        type="button"
                                        title={`Preview ${col.name}`}
                                        onClick={() =>
                                          setCardColorMap((prev) => ({ ...prev, [product.id]: col.name }))
                                        }
                                        className={`w-4.5 h-4.5 rounded-full border transition-transform cursor-pointer ${
                                          isActive
                                            ? 'scale-115 ring-2 ring-[#194da0] ring-offset-1 border-slate-300'
                                            : 'border-slate-300 hover:scale-110'
                                        }`}
                                        style={{ backgroundColor: col.hex }}
                                        aria-label={`Select ${col.name} shade`}
                                      />
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                            {hasMultiSizes && (
                              <div className="text-[10px] font-bold text-[#0d446c]/80 truncate">
                                Pack: <span className="font-extrabold text-[#0d446c]">{product.packSize}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          to={`/product/${product.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-3.5 py-2 text-[11px] font-extrabold text-white hover:bg-[#194da0] transition-colors"
                        >
                          View Details
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#bdd630]" />
                        </Link>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleCompare(product)}
                            title="Compare side-by-side"
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                              isInCompare(product.id)
                                ? 'bg-[#05c3f5] text-[#0d446c]'
                                : 'bg-slate-100 text-[#0d446c] hover:bg-[#05c3f5]/25'
                            }`}
                          >
                            <Scale className="w-3 h-3" />
                            <span className="hidden xl:inline">
                              {isInCompare(product.id) ? t('comparingBtn') : t('compareBtn')}
                            </span>
                          </button>

                          {product.tdsUrl && (
                            <a
                              href={product.tdsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Download ${product.name} TDS`}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-100 hover:bg-[#0d446c] hover:text-white px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] transition-colors shrink-0"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              TDS
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </HydroSection>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
