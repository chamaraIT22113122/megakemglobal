import { Link } from 'react-router-dom';
import {
  Eye,
  Target,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Printer,
  Factory,
  Award,
  CheckCircle2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { ABOUT, CERTIFICATIONS } from '../data/siteData';
import megakemLankaLogo from '../assets/logos/megakem-lanka.png';

const LANKA_HIGHLIGHTS = [
  'ISO 9001:2015 Certified Manufacturing Facility at Panagoda Industrial Estate',
  'ECO Label Certified Construction Chemicals & Waterproofing Formulations',
  '125+ Construction Chemical & Coating Solutions Manufactured & Supplied',
  'Dedicated In-House R&D Laboratory & Strict Batch Quality Control',
  'Island-Wide Authorized Dealer Channel Network & Maldives Export Supply',
];

export default function MegakemLankaPage() {
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Megakem Lanka (Private) Limited"
        title="Megakem Lanka"
        subtitle="Sri Lanka’s leading manufacturer and supplier of ISO 9001:2015 & ECO Label certified construction chemicals, waterproofing membranes, adhesives, and protective coatings."
        breadcrumbs={[{ label: 'Megakem Lanka' }]}
        backgroundImage="/assets/images/services/00-aerial-drone-full-building.jpg"
      />

      {/* Overview & Real Facility Building Showcase */}
      <HydroSection className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={megakemLankaLogo}
                alt="Megakem Lanka (Pvt) Ltd"
                className="h-12 w-auto object-contain"
              />
            </div>
            <span className="inline-block font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              Manufacturing &amp; Chemical Supply Division
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d446c] leading-tight">
              {ABOUT.subheading}
            </h2>
            <div className="space-y-4 text-slate-600 text-[15px] leading-relaxed">
              {ABOUT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="space-y-2.5 pt-2">
              {LANKA_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0d446c]">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#0d446c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/our-products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors shadow-lg"
              >
                Explore All Products <ArrowRight className="w-4 h-4 text-[#bdd630]" />
              </Link>
              <Link
                to="/channel-network"
                className="inline-flex items-center gap-2 rounded-full border border-[#0d446c]/25 px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0d446c] hover:bg-[#f3f7fb] transition-colors"
              >
                Islandwide Dealer Network
              </Link>
            </div>
          </Reveal>

          {/* Real Building Photo Showcase */}
          <Reveal variant="slide-right" delay={0.1} className="lg:col-span-6">
            <div className="rounded-[30px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.28)] border border-slate-200/90 bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f3f7fb]">
                <img
                  src="/assets/images/services/00-aerial-drone-full-building.jpg"
                  alt="Megakem Lanka (Pvt) Ltd — Panagoda Manufacturing Facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d446c]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 text-white">
                  <div>
                    <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                      Manufacturing Plant &amp; Operations
                    </div>
                    <div className="text-sm sm:text-base font-extrabold mt-0.5">
                      Stage 2, Templeburg Industrial Estate, Panagoda
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0">
                    <Factory className="w-5 h-5 text-[#bdd630]" />
                  </span>
                </div>
              </div>

              <div className="p-5 bg-[#f3f7fb] flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0d446c]">
                  <Award className="w-4 h-4 text-[#194da0]" />
                  <span>Certified Manufacturing Quality</span>
                </div>
                <div className="flex items-center gap-2">
                  {CERTIFICATIONS.map((c) => (
                    <img
                      key={c.name}
                      src={c.image}
                      alt={c.name}
                      className="h-7 w-auto object-contain bg-white rounded-md px-2 py-0.5 border border-slate-200"
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* Vision & Mission */}
      <HydroSection className="py-20 bg-[#f3f7fb] border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal variant="droplet">
            <div className="hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/80 p-8 sm:p-10 space-y-4 shadow-sm hover:shadow-xl hover:border-[#194da0]/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0d446c]">Vision</h3>
              <p className="text-slate-600 leading-relaxed">{ABOUT.vision}</p>
            </div>
          </Reveal>

          <Reveal variant="droplet" delay={0.1}>
            <div className="hydro-sheen h-full rounded-[26px] bg-white border border-slate-200/80 p-8 sm:p-10 space-y-4 shadow-sm hover:shadow-xl hover:border-[#194da0]/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0d446c]">Mission</h3>
              <p className="text-slate-600 leading-relaxed">{ABOUT.mission}</p>
            </div>
          </Reveal>
        </div>
      </HydroSection>

      {/* Direct Megakem Lanka Office & Plant Contact */}
      <HydroSection className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="droplet">
            <div className="hydro-sheen rounded-[28px] bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-2xl border border-white/15">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/85">
                <div className="font-extrabold text-white mb-1">Megakem Lanka (Pvt) Ltd</div>
                Stage 2, Templeburg Industrial Estate, Panagoda - Embulagama Road, Homagama
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/85 tabular-nums">
                <div className="font-extrabold text-white mb-1">Phone &amp; Fax</div>
                <a href="tel:0112752902" className="hover:text-[#bdd630] block">Contact No : 0112752902</a>
                <span className="inline-flex items-center gap-1 mt-0.5">
                  <Printer className="w-3 h-3 text-[#bdd630]" /> Fax No : 0112752905
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-white/85">
                <div className="font-extrabold text-white mb-1">Sales Desk</div>
                <a href="mailto:sales@megakemglobal.com" className="hover:text-[#bdd630]">
                  sales@megakemglobal.com
                </a>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
