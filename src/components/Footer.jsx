import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Printer,
  ChevronRight,
  ShieldCheck,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND, FOOTER_IMPORTANT_LINKS } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="relative bg-[#0a3454] text-white overflow-hidden">
      {/* Executive Technical Desk Strip */}
      <div className="border-b border-white/15 bg-[#0d446c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs">
            <span className="inline-flex items-center gap-2 font-bold text-white">
              <ShieldCheck className="w-4 h-4 text-[#bdd630]" />
              10-Year Engineering Warranty
            </span>
            <span className="hidden sm:inline-block w-px h-4 bg-white/15" />
            <span className="inline-flex items-center gap-2 font-semibold text-white/80">
              <Award className="w-4 h-4 text-[#bdd630]" />
              ISO 9001:2015 &amp; ECO Label Certified
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+94743102653"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-2 text-xs font-bold text-white hover:border-[#bdd630]/60 transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#bdd630]" />
              Technical Team: +94 74 310 2653
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#cbe33c] transition-colors"
            >
              Request Site Audit <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Executive Footer Grid */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: About Megakem */}
          <div className="md:col-span-1 lg:col-span-3 space-y-5">
            <img
              src={BRAND.logoWhite}
              alt="MEGAKEM White Logo"
              className="h-20 w-auto object-contain"
              loading="lazy"
            />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {BRAND.subtitle}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="w-6 h-[2px] bg-[#bdd630]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
                Wardena Venture Holdings
              </span>
            </div>
          </div>

          {/* Column 2: Important Links */}
          <div className="md:col-span-1 lg:col-span-3 space-y-5">
            <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
              Important Links
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_IMPORTANT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-start gap-2 text-sm text-white/75 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 mt-0.5 text-[#bdd630] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/60">
              <Link to="/about-us" className="hover:text-[#bdd630] transition-colors">About Us</Link>
              <Link to="/projects" className="hover:text-[#bdd630] transition-colors">Projects</Link>
              <Link to="/our-suppliers" className="hover:text-[#bdd630] transition-colors">Our Suppliers</Link>
              <Link to="/channel-network" className="hover:text-[#bdd630] transition-colors">Channel Network</Link>
              <Link to="/careers" className="hover:text-[#bdd630] transition-colors">Careers</Link>
              <Link to="/privacy-policy" className="hover:text-[#bdd630] transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Column 3: Get in Touch (Full width on tablet, 6 cols on desktop so emails never wrap awkwardly) */}
          <div className="md:col-span-2 lg:col-span-6 space-y-5">
            <h2 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
              Get in Touch
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Megakem Lanka */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/12 hover:border-[#bdd630]/40 transition-colors p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#bdd630] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-xs font-extrabold text-white">Megakem Lanka (Pvt) Ltd</h3>
                    <p className="text-xs text-white/75 mt-1 leading-relaxed">
                      Stage 2, Templeburg Industrial Estate, Panagoda, Homagama
                    </p>
                  </div>
                </div>
                <div className="text-xs text-white/80 space-y-2 pl-6 tabular-nums">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <a href="tel:0112752902" className="hover:text-white whitespace-nowrap">Contact No : 0112752902</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Printer className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <span className="whitespace-nowrap">Fax No : 0112752905</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <a href="mailto:sales@megakemglobal.com" className="hover:text-white whitespace-nowrap text-[11px] xl:text-xs">
                      sales@megakemglobal.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Megakem Engineering */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/12 hover:border-[#bdd630]/40 transition-colors p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#bdd630] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-xs font-extrabold text-white">Megakem Engineering (Pvt) Ltd</h3>
                    <p className="text-xs text-white/75 mt-1 leading-relaxed">
                      No. 600 Welikada-Nawala Road, Sri Jayawardenepura Kotte
                    </p>
                  </div>
                </div>
                <div className="text-xs text-white/80 space-y-2 pl-6 tabular-nums">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <a href="tel:0114320387" className="hover:text-white whitespace-nowrap">Contact No : 0114320387</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Printer className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <span className="whitespace-nowrap">Fax No : 0112574174</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                    <a href="mailto:info@megakemglobal.com" className="hover:text-white whitespace-nowrap text-[11px] xl:text-xs">
                      info@megakemglobal.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} MEGAKEM — Wardena Venture Holdings. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Sri Lanka &amp; Maldives • ISO 9001:2015 &amp; ECO Label Certified</span>
            <Link to="/admin" className="text-white/45 hover:text-[#bdd630] transition-colors font-semibold">
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Official Megakem 4-Color Brand Strip at Bottom of Footer */}
      <div className="h-2 w-full grid grid-cols-4" aria-hidden="true">
        <span className="bg-[#0d446c]" />
        <span className="bg-[#bdd630]" />
        <span className="bg-[#05c3f5]" />
        <span className="bg-[#0096d7]" />
      </div>
    </footer>
  );
}
