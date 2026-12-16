import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Globe2, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { SUPPLIERS, PARTNERS, CERTIFICATIONS } from '../data/siteData';

export default function SuppliersPage() {
  const [activePartner, setActivePartner] = useState(PARTNERS[0]);
  const [activeCert, setActiveCert] = useState(CERTIFICATIONS[0]);

  return (
    <div>
      <PageHeader
        eyebrow="Global & Wardena Group Supply Chain"
        title="Our Suppliers"
        subtitle={SUPPLIERS.intro}
        breadcrumbs={[{ label: 'Our Suppliers' }]}
        backgroundImage="/assets/images/products-custom/app-anticorrosive.jpg"
      />

      {/* Principal Suppliers */}
      <HydroSection className="py-20 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUPPLIERS.items.map((sup, idx) => (
              <Reveal key={sup.name} variant="droplet" delay={idx * 0.08}>
                <div className="hydro-sheen h-full rounded-[28px] bg-white border border-slate-200/85 p-8 shadow-sm hover:shadow-xl hover:border-[#05c3f5]/60 transition-all flex flex-col gap-6">
                  <div className="h-24 rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center justify-center">
                    <img
                      src={sup.logo}
                      alt={sup.name}
                      className="max-h-16 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#0d446c] mb-3">{sup.name}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{sup.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Interactive Global Partner & Certification Explorer (#7) */}
          <div className="rounded-[32px] bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white p-6 sm:p-10 shadow-2xl border border-white/15 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
                  <Globe2 className="w-3.5 h-3.5" />
                  Interactive Global Alliances Explorer
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Click Any Partner or Certification to Inspect
                </h2>
              </div>
              <Link
                to="/our-products"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#041220] hover:bg-[#cbe33c] self-start md:self-auto"
              >
                Browse Products <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Interactive Partner Logos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {PARTNERS.map((partner) => {
                const isSelected = activePartner?.name === partner.name;
                return (
                  <button
                    key={partner.name}
                    type="button"
                    onClick={() => setActivePartner(partner)}
                    className={`rounded-2xl bg-white p-4 h-24 flex items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-4 ring-[#bdd630] shadow-2xl scale-[1.03]'
                        : 'opacity-85 hover:opacity-100 hover:-translate-y-0.5'
                    }`}
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-13 w-auto object-contain"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Partner & Certification Detail Deck */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <AnimatePresence mode="wait">
                {activePartner && (
                  <motion.div
                    key={activePartner.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="lg:col-span-7 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                  >
                    <div className="w-24 h-20 rounded-xl bg-white p-3 flex items-center justify-center shrink-0">
                      <img
                        src={activePartner.logo}
                        alt={activePartner.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                        Global Chemical &amp; Engineering Alliance
                      </div>
                      <h3 className="text-xl font-extrabold text-white mt-1">
                        {activePartner.name}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                        Trusted international raw-material &amp; specialist construction technology partner supporting Megakem’s ISO 9001:2015 manufacturing and high-rise engineering systems across Sri Lanka and the Maldives.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive ISO / ECO Certification Switcher */}
              <div className="lg:col-span-5 rounded-2xl bg-[#041220]/55 border border-white/15 p-5 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((cert) => {
                    const isCurrent = activeCert?.name === cert.name;
                    return (
                      <button
                        key={cert.name}
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-[#bdd630] text-[#041220]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {cert.name}
                      </button>
                    );
                  })}
                </div>
                {activeCert && (
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                      <img
                        src={activeCert.image}
                        alt={activeCert.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="text-xs text-white/85 leading-relaxed">
                      <div className="font-extrabold text-white flex items-center gap-1.5 mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#bdd630]" />
                        {activeCert.name} Verified
                      </div>
                      Audited quality and environmental compliance covering Megakem Lanka manufacturing and Megakem Engineering field installations.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </HydroSection>
    </div>
  );
}
