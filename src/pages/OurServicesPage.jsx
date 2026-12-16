import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Paintbrush } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { MEGAKEM_SERVICES_LAB } from '../components/ServiceMotionLab';
import { useLanguage } from '../context/LanguageContext';
import { usePageSEO } from '../hooks/usePageSEO';
import { SERVICE_ADVANTAGES, BRAND } from '../data/siteData';

const EXTERNAL_WALL_SERVICE = {
  id: 'external-wall-coating',
  number: '08',
  shortName: 'External Wall Coatings',
  title: 'ADVANCED EXTERNAL WALL COATING SYSTEMS',
  tagline: '3-Coat, 5-Coat & Project-Specific Elastomeric Façade Protection',
  metric: 'Weather & UV Shield',
  icon: Paintbrush,
  description:
    'High-performance external wall coating systems, including 3-coat, 5-coat and project-specific applications, designed for flexible elastomeric waterproofing, crack-bridging & long-term weather resistance.',
  systems: ['Megaproof Hi-Build', '3-Coat Elastomeric System', '5-Coat Façade System', 'Crack-Bridging Coatings'],
  image: '/assets/images/services/00-aerial-drone-full-building.jpg',
  categorySlug: 'waterproofing-solutions-and-water-stops',
};

export default function OurServicesPage() {
  const { t } = useLanguage();
  const allServices = useMemo(() => [...MEGAKEM_SERVICES_LAB, EXTERNAL_WALL_SERVICE], []);
  const flagship = allServices[0];

  const servicesJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: 'Megakem Engineering Services — Sri Lanka & Maldives',
          itemListElement: allServices.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Service',
              name: s.title,
              serviceType: s.shortName,
              description: s.description,
              provider: {
                '@type': 'Organization',
                name: 'Megakem Engineering (Pvt) Ltd',
                url: 'https://megakemglobal.com',
              },
              areaServed: ['Sri Lanka', 'Maldives'],
            },
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What waterproofing and structural engineering services does Megakem offer in Sri Lanka and the Maldives?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Megakem Engineering delivers 8 specialized divisions: Advanced Waterproofing, Concrete Repair & Anti-Corrosion, Structural Diagnostics (MCS), Geotechnical Solutions, Passive Fire Protection, CFRP Structural Retrofitting, Industrial Epoxy Flooring, and External Wall Coatings with up to 10-year engineering warranties.',
              },
            },
          ],
        },
      ],
    }),
    [allServices]
  );

  usePageSEO({
    title: '8 Core Waterproofing & Engineering Services — MEGAKEM Sri Lanka & Maldives',
    description:
      'ISO 9001:2015 certified waterproofing, concrete repair, CFRP retrofitting, industrial flooring, passive fire protection & geotechnical engineering across Sri Lanka and the Maldives.',
    keywords:
      'waterproofing services Sri Lanka, roof waterproofing Colombo, concrete repair Sri Lanka, industrial epoxy flooring, passive fire protection, CFRP retrofitting, Megakem Engineering',
    image: '/assets/images/services/01-advanced-waterproofing.jpg',
    canonicalPath: '/our-services',
    jsonLd: servicesJsonLd,
  });

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Megakem Engineering Services"
        title={t('allServicesTitle')}
        subtitle="Waterproofing leadership & 8 specialized engineering application divisions delivered by Megakem’s certified professionals across Sri Lanka and the Maldives."
        breadcrumbs={[{ label: 'Our Services' }]}
        backgroundImage="/assets/images/services/01-advanced-waterproofing.jpg"
      />

      {/* Flagship Waterproofing Spotlight — Clean Real Photography */}
      <HydroSection className="py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-left" className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <span className="w-6 h-[2px] bg-[#bdd630]" />
              <span>Core Specialty • Division 01</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight leading-[1.12]">
              Sri Lanka’s Flagship Waterproofing Specialists
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {flagship.description}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {flagship.systems.map((sys) => (
                <div key={sys} className="flex items-center gap-2 text-xs font-bold text-[#0d446c]">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#0d446c] shrink-0" />
                  <span>{sys}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors"
              >
                Book Waterproofing Audit <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
              <Link
                to="/products/waterproofing-solutions-and-water-stops"
                className="inline-flex items-center gap-2 rounded-full border border-[#0d446c]/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0d446c] hover:bg-slate-50 transition-colors"
              >
                Waterproofing Products
              </Link>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.08} className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 shadow-[0_24px_60px_-24px_rgba(5,22,39,0.22)]">
              <img
                src={flagship.image}
                alt={flagship.title}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* All 8 Official Megakem Services — Clean Editorial Cards */}
      <HydroSection className="py-20 bg-[#f8fafd] border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                <span className="w-6 h-[2px] bg-[#bdd630]" />
                <span>8 Core Service Divisions</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
                Specialized Engineering &amp; Application Services
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
              <a
                href="tel:+94743102653"
                className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#194da0] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#bdd630]" />
                +94 74 310 2653
              </a>
              <a
                href="tel:+94760241288"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0d446c]/25 px-4 py-2.5 text-xs font-extrabold text-[#0d446c] hover:border-[#194da0] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#194da0]" />
                +94 76 024 1288
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allServices.map((service, idx) => (
              <Reveal key={service.id} variant="droplet" delay={(idx % 2) * 0.06}>
                <div className="group hydro-sheen h-full rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#051627]/65 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-[#bdd630] px-3 py-1 text-xs font-black text-[#051627]">
                      {service.number}
                    </span>
                    <span className="absolute bottom-3.5 left-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">
                      {service.metric}
                    </span>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#194da0]">
                        {service.tagline}
                      </div>
                      <h3 className="mt-1.5 text-xl font-extrabold text-[#0d446c] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#194da0] hover:text-[#0d446c]"
                      >
                        Request Service Quote <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/products/${service.categorySlug}`}
                        className="text-xs font-bold text-slate-500 hover:text-[#0d446c]"
                      >
                        Related Products →
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* 9 Verbatim Service Guarantees */}
      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <span className="w-6 h-[2px] bg-[#bdd630]" />
              <span>Why Choose Megakem Services</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
              Our Service Guarantee
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_ADVANTAGES.map((adv, idx) => (
              <Reveal key={adv.title} variant="droplet" delay={(idx % 3) * 0.05}>
                <div className="hydro-sheen h-full rounded-2xl bg-[#f8fafd] border border-slate-200/80 p-7 hover:bg-white hover:border-[#05c3f5]/45 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3 mb-3.5">
                    <span className="w-8 h-8 rounded-lg bg-[#0d446c] text-[#bdd630] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <h3 className="text-base font-extrabold text-[#0d446c]">{adv.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="droplet" className="mt-16 rounded-3xl bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                Megakem Engineering (Pvt) Ltd
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                Need certified applicators for your project?
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Contact our engineering team for site assessment, technical specifications, and warranty-backed application.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${BRAND.hotline}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#051627] hover:bg-[#cbe33c] transition-colors"
              >
                <Phone className="w-4 h-4" /> Call {BRAND.hotline}
              </a>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
