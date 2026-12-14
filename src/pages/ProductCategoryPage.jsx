import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileDown, ArrowRight, ArrowLeft, Phone, Layers, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { BRAND } from '../data/siteData';

export default function ProductCategoryPage() {
  const { slug } = useParams();

  const category = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.slug === slug) || PRODUCT_CATEGORIES[0],
    [slug]
  );

  // Extract clean filename label from TDS PDF URL
  const getTdsName = (url, index) => {
    try {
      const clean = decodeURIComponent(url.split('/').pop() || '')
        .replace(/\.pdf$/i, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      return clean || `Technical Data Sheet ${index + 1}`;
    } catch {
      return `Technical Data Sheet ${index + 1}`;
    }
  };

  // Deduplicate TDS URLs
  const uniqueTds = useMemo(() => {
    const seen = new Set();
    return category.tdsLinks.filter((t) => {
      if (seen.has(t.url)) return false;
      seen.add(t.url);
      return true;
    });
  }, [category.tdsLinks]);

  // Filter valid image extensions for product gallery
  const validGallery = useMemo(
    () => category.productImages.filter((src) => /\.(png|jpe?g|webp|gif)$/i.test(src)),
    [category.productImages]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Products & Systems"
        title={category.title}
        subtitle={category.summary}
        breadcrumbs={[
          { label: 'Our Products', to: '/our-products' },
          { label: category.shortTitle },
        ]}
        backgroundImage={category.heroImage}
      />

      <HydroSection className="py-16 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Hero visual banner */}
            <Reveal>
              <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm">
                <img
                  src={category.heroImage}
                  alt={category.title}
                  className="w-full max-h-[380px] object-cover"
                />
              </div>
            </Reveal>

            {/* Product Packaging & Application Gallery */}
            {validGallery.length > 0 && (
              <Reveal>
                <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#194da0]">
                        Product Range
                      </span>
                      <h2 className="text-xl font-extrabold text-[#0d446c] mt-1">
                        Featured Products &amp; Systems
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#0d446c]/5 px-3 py-1 text-xs font-bold text-[#0d446c]">
                      {validGallery.length} Items
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {validGallery.map((imgSrc, i) => {
                      const label = imgSrc
                        .split('/')
                        .pop()
                        ?.replace(/-\d+x\d+_[a-f0-9]+\.[a-z]+$/i, '')
                        .replace(/_[a-f0-9]+\.[a-z]+$/i, '')
                        .replace(/[-_]+/g, ' ')
                        .trim();
                      return (
                        <div
                          key={imgSrc}
                          className="group rounded-2xl border border-slate-100 bg-slate-50/70 p-3 flex flex-col items-center text-center hover:bg-white hover:shadow-md transition-all"
                        >
                          <div className="w-full aspect-square rounded-xl bg-white flex items-center justify-center p-2 overflow-hidden">
                            <img
                              src={imgSrc}
                              alt={label || `Product ${i + 1}`}
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                              loading="lazy"
                            />
                          </div>
                          {label && (
                            <span className="mt-2.5 text-[11px] font-bold text-[#0d446c] line-clamp-2 leading-tight">
                              {label}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Technical Data Sheets (TDS) Downloads */}
            {uniqueTds.length > 0 && (
              <Reveal>
                <div className="hydro-sheen rounded-[28px] bg-hydro-deep text-white p-7 sm:p-8 shadow-xl border border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#bdd630]">
                        Technical Documentation
                      </span>
                      <h2 className="text-xl font-extrabold mt-1">
                        Download Technical Data Sheets (TDS)
                      </h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {uniqueTds.map((tds, idx) => (
                      <a
                        key={tds.url}
                        href={tds.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.08] hover:bg-white/15 border border-white/15 px-4 py-3.5 transition-all"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            {getTdsName(tds.url, idx)}
                          </div>
                          <div className="text-[10px] text-[#bdd630] font-semibold mt-0.5">
                            Download TDS (PDF)
                          </div>
                        </div>
                        <FileDown className="w-4 h-4 text-[#bdd630] shrink-0 group-hover:translate-y-0.5 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Complete Verbatim Information & Specifications */}
            <Reveal>
              <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#194da0]">
                    Complete Specifications &amp; Applications
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0d446c] mt-1">
                    {category.title}
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {category.paragraphs.map((line, i) => {
                    const isHeading = line.length < 75 && !line.endsWith('.') && !line.includes(':');
                    const isBulletSpec = line.includes('–') || /^[A-Z][A-Za-z0-9\s/-]+:/.test(line);
                    if (isHeading) {
                      return (
                        <h3
                          key={i}
                          className="pt-3 text-base font-extrabold text-[#0d446c] flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#bdd630] shrink-0" />
                          <span>{line}</span>
                        </h3>
                      );
                    }
                    if (isBulletSpec) {
                      return (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#194da0] mt-0.5 shrink-0" />
                          <span>{line}</span>
                        </div>
                      );
                    }
                    return (
                      <p key={i} className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {line}
                      </p>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <div className="pt-2">
              <Link
                to="/our-products"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d446c] hover:text-[#194da0]"
              >
                <ArrowLeft className="w-4 h-4" /> Back to All Products
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar: All 10 Categories + Quick Technical Support */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-32 space-y-6">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d446c] mb-4">
                  <Layers className="w-4 h-4 text-[#194da0]" />
                  <span>All Solution Categories</span>
                </div>
                <nav className="space-y-1.5">
                  {PRODUCT_CATEGORIES.map((item) => {
                    const active = item.slug === category.slug;
                    return (
                      <Link
                        key={item.slug}
                        to={`/products/${item.slug}`}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#0d446c] text-[#bdd630] shadow-sm'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-[#0d446c]'
                        }`}
                      >
                        <span className="line-clamp-1">{item.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="rounded-3xl bg-[#07263f] text-white p-6 space-y-4 shadow-lg">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#bdd630]">
                  Technical Assistance
                </span>
                <h3 className="text-lg font-extrabold leading-snug">
                  Need specification advice for your project?
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Our certified engineers and technical team are ready to recommend the ideal Megakem system.
                </p>
                <div className="space-y-2 pt-2">
                  <a
                    href={`tel:${BRAND.hotline}`}
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-[#bdd630] py-3 text-xs font-extrabold uppercase tracking-wider text-[#07263f] hover:bg-[#cbe33c] transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call {BRAND.hotline}
                  </a>
                  <Link
                    to="/contact-us"
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-white/10 border border-white/20 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </HydroSection>
    </div>
  );
}
