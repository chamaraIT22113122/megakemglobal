import { Link } from 'react-router-dom';
import { Eye, Target, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { ABOUT } from '../data/siteData';

export default function EngineeringPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Megakem Engineering (Private) Limited"
        title="Megakem Engineering"
        subtitle={ABOUT.megakemEngineering.tagline}
        breadcrumbs={[{ label: 'Megakem Engineering' }]}
        backgroundImage="/assets/images/services/06-structural-retrofitting.jpg"
      />

      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#194da0]">
              {ABOUT.megakemEngineering.title}
            </span>
            <h2 className="text-3xl font-extrabold text-[#0d446c] leading-tight">
              {ABOUT.megakemEngineering.tagline}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              {ABOUT.megakemEngineering.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#194da0] transition-colors"
              >
                View Landmark Projects <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-full border border-[#0d446c]/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0d446c] hover:bg-[#0d446c]/5"
              >
                Request Engineering Consultation
              </Link>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={0.1} className="lg:col-span-6">
            <div className="rounded-[30px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.28)] border border-slate-200/90 bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f3f7fb]">
                <img
                  src={ABOUT.megakemEngineering.image}
                  alt="Megakem Engineering (Pvt) Ltd — Head Office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d446c]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    Head Office — Rajagiriya / Kotte
                  </div>
                  <div className="text-sm sm:text-base font-extrabold mt-0.5">
                    No. 600 Welikada-Nawala Road, Sri Jayawardenepura Kotte
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      <HydroSection className="py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal variant="droplet">
            <div className="hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/80 p-8 sm:p-10 space-y-4 shadow-sm hover:shadow-xl hover:border-[#38bdf8]/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0d446c]">Vision</h3>
              <p className="text-slate-600 leading-relaxed">{ABOUT.vision}</p>
            </div>
          </Reveal>

          <Reveal variant="droplet" delay={0.1}>
            <div className="hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/80 p-8 sm:p-10 space-y-4 shadow-sm hover:shadow-xl hover:border-[#38bdf8]/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0d446c]">Mission</h3>
              <p className="text-slate-600 leading-relaxed">{ABOUT.mission}</p>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* Direct Office Info */}
      <HydroSection className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="droplet">
            <div className="hydro-sheen rounded-[28px] bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-2xl border border-white/15">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/80">
                <div className="font-bold text-white mb-1">Head Office</div>
                No. 600 Welikada-Nawala Road, Sri Jayawardenepura Kotte
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/80">
                <div className="font-bold text-white mb-1">Phone &amp; Fax</div>
                Contact No : 0114320387<br />Fax No : 0112574174
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/80">
                <div className="font-bold text-white mb-1">Email</div>
                info@megakemglobal.com
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
