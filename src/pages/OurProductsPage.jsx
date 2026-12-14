import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileDown, ArrowRight, Package, ArrowUpRight, Plus, Check, Scale } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { getAllProducts } from '../data/productCatalog';
import { subscribeCms } from '../data/cmsStore';
import { useSpecCart } from '../context/SpecCartContext';
import { useCompare } from '../context/CompareContext';
import { useLanguage } from '../context/LanguageContext';

export default function OurProductsPage() {
  const { addItem, isInSpec } = useSpecCart();
  const { toggleCompare, isInCompare } = useCompare();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState(() => getAllProducts());

  useEffect(() => {
    return subscribeCms(() => setProducts(getAllProducts()));
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, query]);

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
                  setSelectedCategory('All');
                }}
                className="mt-4 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-bold text-white"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 4) * 0.03}>
                  <div className="group hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#194da0]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    {/* Clickable Product Packaging Image */}
                    <Link
                      to={`/product/${product.id}`}
                      className="relative h-52 bg-slate-50 flex items-center justify-center p-5 overflow-hidden border-b border-slate-100"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`max-h-full max-w-full transition-transform duration-500 group-hover:scale-108 group-hover:-translate-y-1 ${
                          product.hasProductPhoto ? 'object-contain drop-shadow-md' : 'w-full h-full object-cover rounded-xl'
                        }`}
                        loading="lazy"
                      />
                    </Link>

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
                          <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {product.description}
                          </p>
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

                          <button
                            type="button"
                            onClick={() => addItem(product)}
                            title="Add to Project Spec Sheet"
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                              isInSpec(product.id)
                                ? 'bg-[#bdd630] text-[#0d446c]'
                                : 'bg-[#f3f7fb] text-[#0d446c] hover:bg-[#bdd630]'
                            }`}
                          >
                            {isInSpec(product.id) ? (
                              <>
                                <Check className="w-3 h-3" /> Spec
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" /> Spec
                              </>
                            )}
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
              ))}
            </div>
          )}
        </div>
      </HydroSection>
    </div>
  );
}
