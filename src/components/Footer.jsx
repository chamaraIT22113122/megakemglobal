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
      {/* Compact Executive Technical Strip */}
      <div className="border-b border-white/12 bg-[#0d446c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#bdd630]" />
              10-Year Engineering Warranty
            </span>
            <span className="hidden sm:inline-block w-px h-3.5 bg-white/15" />
            <span className="inline-flex items-center gap-1.5 font-semibold text-white/80">
              <Award className="w-3.5 h-3.5 text-[#bdd630]" />
              ISO 9001:2015 &amp; ECO Label Certified
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="tel:+94743102653"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-[11px] font-bold text-white hover:border-[#bdd630]/60 transition-colors tabular-nums"
            >
              <Phone className="w-3 h-3 text-[#bdd630]" />
              +94 74 310 2653
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-1 rounded-full bg-[#bdd630] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#041220] hover:bg-[#cbe33c] transition-colors"
            >
              Request Site Audit <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Compact Main Footer Grid */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-white/10">
          {/* Column 1: About Megakem */}
          <div className="md:col-span-1 lg:col-span-3 space-y-2.5">
            <img
              src={BRAND.logoWhite}
              alt="MEGAKEM White Logo"
              className="h-11 w-auto object-contain"
              loading="lazy"
            />
            <p className="text-xs text-white/70 leading-relaxed line-clamp-2 max-w-xs">
              {BRAND.subtitle}
            </p>
            <div className="flex items-center gap-2">
              <span className="w-4 h-[2px] bg-[#bdd630]" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                Wardena Venture Holdings
              </span>
            </div>
          </div>

          {/* Column 2: Compact Two-Column Links */}
          <div className="md:col-span-1 lg:col-span-3 space-y-2.5">
            <h2 className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
              Quick Links
            </h2>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              {FOOTER_IMPORTANT_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="group inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors truncate"
                >
                  <ChevronRight className="w-3 h-3 text-[#bdd630] shrink-0" />
                  <span className="truncate">{link.label}</span>
                </Link>
              ))}
              <Link to="/about-us" className="text-white/65 hover:text-[#bdd630] transition-colors">About Us</Link>
              <Link to="/projects" className="text-white/65 hover:text-[#bdd630] transition-colors">Projects</Link>
              <Link to="/channel-network" className="text-white/65 hover:text-[#bdd630] transition-colors">Channel Network</Link>
              <Link to="/our-suppliers" className="text-white/65 hover:text-[#bdd630] transition-colors">Suppliers</Link>
              <Link to="/careers" className="text-white/65 hover:text-[#bdd630] transition-colors">Careers</Link>
              <Link to="/privacy-policy" className="text-white/65 hover:text-[#bdd630] transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Column 3: Compact Office Cards */}
          <div className="md:col-span-2 lg:col-span-6 space-y-2.5">
            <h2 className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
              Get in Touch
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Megakem Lanka */}
              <div className="rounded-xl bg-white/[0.05] border border-white/12 hover:border-[#bdd630]/40 transition-colors p-3.5 space-y-1.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#bdd630] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-[11px] font-extrabold text-white">Megakem Lanka (Pvt) Ltd</h3>
                    <p className="text-[11px] text-white/70 leading-snug">
                      Stage 2, Templeburg Industrial Estate, Panagoda, Homagama
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/80 pl-5 tabular-nums">
                  <a href="tel:0112752902" className="inline-flex items-center gap-1 hover:text-white">
                    <Phone className="w-3 h-3 text-[#bdd630]" /> 0112752902
                  </a>
                  <span className="inline-flex items-center gap-1 text-white/65">
                    <Printer className="w-3 h-3 text-[#bdd630]" /> 0112752905
                  </span>
                  <a href="mailto:sales@megakemglobal.com" className="inline-flex items-center gap-1 hover:text-white">
                    <Mail className="w-3 h-3 text-[#bdd630]" /> sales@megakemglobal.com
                  </a>
                </div>
              </div>

              {/* Megakem Engineering */}
              <div className="rounded-xl bg-white/[0.05] border border-white/12 hover:border-[#bdd630]/40 transition-colors p-3.5 space-y-1.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#bdd630] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-[11px] font-extrabold text-white">Megakem Engineering (Pvt) Ltd</h3>
                    <p className="text-[11px] text-white/70 leading-snug">
                      No. 600 Welikada-Nawala Road, Sri Jayawardenepura Kotte
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/80 pl-5 tabular-nums">
                  <a href="tel:0114320387" className="inline-flex items-center gap-1 hover:text-white">
                    <Phone className="w-3 h-3 text-[#bdd630]" /> 0114320387
                  </a>
                  <span className="inline-flex items-center gap-1 text-white/65">
                    <Printer className="w-3 h-3 text-[#bdd630]" /> 0112574174
                  </span>
                  <a href="mailto:info@megakemglobal.com" className="inline-flex items-center gap-1 hover:text-white">
                    <Mail className="w-3 h-3 text-[#bdd630]" /> info@megakemglobal.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slim Copyright Bar */}
        <div className="pt-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
          <p>© {new Date().getFullYear()} MEGAKEM — Wardena Venture Holdings. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span>Sri Lanka &amp; Maldives • ISO 9001:2015</span>
            <Link to="/admin" className="text-white/45 hover:text-[#bdd630] transition-colors font-semibold">
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Official Megakem 4-Color Brand Strip */}
      <div className="h-1.5 w-full grid grid-cols-4" aria-hidden="true">
        <span className="bg-[#0d446c]" />
        <span className="bg-[#bdd630]" />
        <span className="bg-[#05c3f5]" />
        <span className="bg-[#0096d7]" />
      </div>
    </footer>
  );
}
