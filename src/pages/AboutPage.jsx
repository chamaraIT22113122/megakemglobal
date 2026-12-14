import { Link } from 'react-router-dom';
import { CheckCircle2, Eye, Target, ArrowRight, Building2, Award } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { ABOUT, SUPPLIERS, CERTIFICATIONS, BRAND } from '../data/siteData';

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Megakem"
        title="Sri Lanka’s Leading Manufacturer and Applicator of Construction Chemicals and Coatings"
        subtitle="Members of the Wardena Venture Holdings specializing in the manufacture, supply and professional application of construction chemicals and coatings."
        breadcrumbs={[{ label: 'About Us' }]}
        backgroundImage="/assets/images/services/00-aerial-drone-full-building.jpg"
      />

      {/* About Overview */}
      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#194da0]">
              Who We Are
            </span>
            <h2 className="text-3xl font-extrabold text-[#0d446c] tracking-tight">
              {ABOUT.heading}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              {ABOUT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT.focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs font-bold text-[#0d446c]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#0d446c] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src={ABOUT.heroImage}
                alt="Megakem Manufacturing and Construction Solutions"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* Why Megakem */}
      <HydroSection className="py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#194da0]">
              Our Distinction
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0d446c]">
              Why Megakem?
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT.whyMegakem.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="hydro-sheen h-full rounded-[26px] bg-white p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#38bdf8]/40 transition-all">
                  <span className="inline-flex w-10 h-10 rounded-2xl bg-[#0d446c] text-[#bdd630] font-extrabold text-sm items-center justify-center mb-5">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0d446c] mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* About Megakem Lanka & Megakem Engineering */}
      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal variant="slide-left">
            <div className="hydro-sheen h-full rounded-[28px] bg-hydro-deep text-white p-8 sm:p-10 space-y-5 shadow-xl border border-white/10">
              <span className="inline-block rounded-full bg-[#bdd630]/20 text-[#bdd630] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                {ABOUT.megakemLanka.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {ABOUT.megakemLanka.title}
              </h3>
              <div className="space-y-4 text-sm text-white/80 leading-relaxed">
                {ABOUT.megakemLanka.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.1}>
            <div className="h-full rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 space-y-5 flex flex-col justify-between">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#194da0]/10 text-[#194da0] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5" />
                  {ABOUT.megakemEngineering.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0d446c]">
                  {ABOUT.megakemEngineering.title}
                </h3>
                <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                  {ABOUT.megakemEngineering.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="pt-4">
                <Link
                  to="/megakem-engineering"
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#194da0] hover:text-[#0d446c]"
                >
                  Explore Megakem Engineering <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* Vision & Mission */}
      <HydroSection dark className="py-20 bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid opacity-35 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
              Guiding Purpose
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Vision &amp; Mission</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full rounded-3xl bg-white/[0.05] border border-white/12 p-8 sm:p-10 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#bdd630] text-[#051627] flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold">Vision</h3>
                <p className="text-white/85 leading-relaxed">{ABOUT.vision}</p>
              </div>
            </Reveal>

            <Reveal variant="slide-right" delay={0.1}>
              <div className="h-full rounded-3xl bg-white/[0.05] border border-white/12 p-8 sm:p-10 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#bdd630] text-[#051627] flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold">Mission</h3>
                <p className="text-white/85 leading-relaxed">{ABOUT.mission}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </HydroSection>

      {/* Leadership Team — Executive Board Showcase */}
      <HydroSection className="py-24 bg-[#f3f7fb] border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>Wardena Venture Holdings &amp; Megakem</span>
              <span className="w-7 h-[2px] bg-[#bdd630]" />
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0d446c] tracking-tight">
              Executive Leadership
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Guided by seasoned industry leaders driving construction chemical innovation and specialized engineering excellence across Sri Lanka and the Maldives.
            </p>
          </Reveal>

          {/* Chairman Featured Executive Card */}
          <Reveal className="mb-10">
            <div className="group relative max-w-4xl mx-auto rounded-[32px] bg-white border border-slate-200/90 overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.28)] hover:shadow-[0_34px_80px_-22px_rgba(13,68,108,0.36)] transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                {/* Left Brand Navy Editorial Panel */}
                <div className="relative md:col-span-7 bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] p-8 sm:p-11 text-white flex flex-col justify-between overflow-hidden">
                  {/* Subtle decorative white watermark in background */}
                  <img
                    src={BRAND.logoWhite}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -right-10 -bottom-10 h-48 w-auto object-contain opacity-[0.08]"
                  />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630] mb-5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#bdd630]" />
                      {ABOUT.leadership[0].role}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.08]">
                      {ABOUT.leadership[0].name}
                    </h3>
                    <div className="mt-4 w-12 h-[3px] rounded-full bg-[#bdd630]" />
                  </div>

                  <div className="relative z-10 mt-8 pt-5 border-t border-white/15 flex items-center justify-between gap-4 text-xs text-white/75">
                    <span className="font-semibold">Wardena Venture Holdings &amp; Megakem Group</span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#05c3f5]">
                      Board Chair
                    </span>
                  </div>
                </div>

                {/* Right Studio Portrait Stage */}
                <div className="relative md:col-span-5 h-72 md:h-auto min-h-[290px] bg-gradient-to-br from-[#f3f7fb] via-white to-[#eaf2fa] overflow-hidden">
                  <img
                    src={BRAND.logoColor}
                    alt=""
                    aria-hidden="true"
                    className="absolute -left-14 top-1/2 -translate-y-1/2 h-48 w-auto object-contain opacity-30 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none select-none z-0"
                  />
                  <img
                    src={ABOUT.leadership[0].image}
                    alt={ABOUT.leadership[0].name}
                    className={`relative z-10 w-full h-full mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04] ${ABOUT.leadership[0].imgClass}`}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Executive Board 3-Column Uniform Luxury Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {ABOUT.leadership.slice(1).map((leader, idx) => (
              <Reveal key={leader.name} delay={idx * 0.08}>
                <div className="group relative h-full rounded-[28px] bg-white border border-slate-200/90 overflow-hidden shadow-[0_18px_45px_-20px_rgba(13,68,108,0.2)] hover:shadow-[0_28px_65px_-20px_rgba(13,68,108,0.34)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col">
                  {/* Top subtle Megakem brand bar */}
                  <div
                    className="h-1 w-full bg-gradient-to-r from-[#0d446c] via-[#194da0] to-[#bdd630]"
                    aria-hidden="true"
                  />

                  {/* Portrait Stage: soft studio tint + half-cropped Megakem logo behind executive */}
                  <div className="relative h-72 bg-gradient-to-b from-[#f3f7fb] via-white to-[#edf4fb] overflow-hidden">
                    <img
                      src={BRAND.logoColor}
                      alt=""
                      aria-hidden="true"
                      className="absolute -left-14 top-1/2 -translate-y-1/2 h-52 w-auto object-contain opacity-30 group-hover:opacity-42 transition-opacity duration-500 pointer-events-none select-none z-0"
                    />
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className={`relative z-10 w-full h-full mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.04] ${leader.imgClass}`}
                      loading="lazy"
                    />
                  </div>

                  {/* Executive Brand Navy Nameplate */}
                  <div className="relative bg-gradient-to-br from-[#0d446c] to-[#134e84] p-6 flex-1 flex flex-col justify-center text-white">
                    <div className="w-8 h-[2.5px] rounded-full bg-[#bdd630] mb-3" />
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#bdd630] leading-snug">
                      {leader.role}
                    </div>
                    <h3 className="mt-1.5 text-xl font-extrabold text-white tracking-tight leading-tight">
                      {leader.name}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* Suppliers & Certifications Summary */}
      <HydroSection className="py-16 bg-slate-50 border-t border-slate-200/70">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#194da0]">
              <Award className="w-4 h-4" /> Our Suppliers &amp; Quality
            </span>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{SUPPLIERS.intro}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="rounded-2xl bg-white border border-slate-200 px-4 py-3 shadow-sm">
                <img src={c.image} alt={c.name} className="h-10 w-auto object-contain" />
              </div>
            ))}
            <Link
              to="/our-suppliers"
              className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#194da0] transition-colors"
            >
              Our Suppliers <ArrowRight className="w-4 h-4 text-[#bdd630]" />
            </Link>
          </div>
        </Reveal>
      </HydroSection>
    </div>
  );
}
