import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Printer, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { CONTACT } from '../data/siteData';
import { addSubmission } from '../data/cmsStore';

const OFFICES = [
  {
    key: 'engineering',
    locationIndex: 0,
    badge: 'Head Office — Rajagiriya / Kotte',
    title: 'Head Office — Megakem Engineering (Pvt) Ltd',
  },
  {
    key: 'lanka',
    locationIndex: 1,
    badge: 'Manufacturing & Operations — Panagoda',
    title: 'Megakem Lanka (Pvt) Ltd',
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const officeParam = searchParams.get('office') || searchParams.get('branch');
  const [formState, setFormState] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!officeParam) return;
    const target = document.getElementById(`office-${officeParam}`);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [officeParam]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Contact Inquiry',
      name: `${formState.firstName} ${formState.lastName}`.trim(),
      email: formState.email,
      phone: formState.phone,
      message: formState.message,
    });
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Head Office (Megakem Engineering) • Megakem Lanka"
        title="Contact Us"
        subtitle={CONTACT.introText}
        breadcrumbs={[{ label: 'Contact Us' }]}
        backgroundImage="/assets/images/services/08-finale-full-building-cutaway.jpg"
      />

      <HydroSection className="py-16 bg-[#f3f7fb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Direct Contact Details Banner (Brand Navy) */}
          <Reveal>
            <div className="hydro-sheen rounded-[28px] bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-xl border border-white/15">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#bdd630]">
                  Contact Details (Gampaha &amp; Direct)
                </div>
                <div className="text-sm font-semibold">Tel/ Fax : {CONTACT.gampaha.telFax}</div>
                <div className="text-sm font-semibold">Mobile : {CONTACT.gampaha.mobile}</div>
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#bdd630]">
                  Official Email
                </div>
                {CONTACT.gampaha.emails.map((em) => (
                  <a key={em} href={`mailto:${em}`} className="block text-sm font-semibold hover:text-[#bdd630]">
                    {em}
                  </a>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#bdd630]">
                  Hotline
                </div>
                <a href="tel:+94777535755" className="text-xl font-extrabold text-white hover:text-[#bdd630]">
                  +94 777 535 755
                </a>
                <div className="text-xs text-white/75">Technical &amp; Sales Support</div>
              </div>
            </div>
          </Reveal>

          {/* 2 Official Offices — Head Office (Megakem Engineering) & Megakem Lanka WITH Live Embedded Google Maps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {OFFICES.map((office, idx) => {
              const loc = CONTACT.locations[office.locationIndex];
              const isHighlighted = officeParam === office.key;
              return (
                <Reveal key={office.key} delay={idx * 0.08}>
                  <div
                    id={`office-${office.key}`}
                    className={`h-full rounded-[28px] bg-white border overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between ${
                      isHighlighted
                        ? 'border-[#194da0] ring-2 ring-[#bdd630] shadow-xl'
                        : 'border-slate-200/90 hover:border-[#194da0]/40'
                    }`}
                  >
                    {/* Live Embedded Interactive Google Map */}
                    <div className="relative h-64 w-full bg-[#e9f0f8] border-b border-slate-200/80 overflow-hidden">
                      <iframe
                        title={`${loc.company} Map`}
                        src={`https://maps.google.com/maps?q=${loc.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                        className="w-full h-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <span className="inline-block rounded-full bg-[#0d446c] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                          {office.badge}
                        </span>
                        <h2 className="text-xl font-extrabold text-[#0d446c] leading-snug">
                          {office.title}
                        </h2>
                        <div className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                          <MapPin className="w-4 h-4 text-[#194da0] mt-1 shrink-0" />
                          <span>{loc.address}</span>
                        </div>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
                        <div className="flex items-center gap-2 font-semibold">
                          <Phone className="w-4 h-4 text-[#194da0]" />
                          <a href={`tel:${loc.phone}`} className="hover:text-[#194da0]">
                            Contact No : {loc.phone}
                          </a>
                        </div>
                        {loc.landline && (
                          <div className="flex items-center gap-2 font-semibold">
                            <Phone className="w-4 h-4 text-[#194da0]" />
                            <span>Land No : {loc.landline}</span>
                          </div>
                        )}
                        {loc.fax && (
                          <div className="flex items-center gap-2">
                            <Printer className="w-4 h-4 text-[#194da0]" />
                            <span>Fax No : {loc.fax}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-[#194da0]" />
                          <a href={`mailto:${loc.email}`} className="hover:text-[#194da0] break-all">
                            {loc.email}
                          </a>
                        </div>
                        {loc.altEmail && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#194da0]" />
                            <a href={`mailto:${loc.altEmail}`} className="hover:text-[#194da0] break-all">
                              {loc.altEmail}
                            </a>
                          </div>
                        )}
                        <div className="pt-3">
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${loc.mapQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-4 py-2 text-xs font-bold text-white hover:bg-[#194da0] transition-colors"
                          >
                            Open in Google Maps <ExternalLink className="w-3.5 h-3.5 text-[#bdd630]" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive Inquiry Form */}
          <Reveal>
            <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 shadow-sm max-w-3xl mx-auto">
              <h2 className="text-2xl font-extrabold text-[#0d446c]">Send Us a Message</h2>
              <p className="mt-2 text-sm text-slate-600">{CONTACT.introText}</p>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-emerald-900">Thank you for your inquiry!</h3>
                    <p className="mt-1 text-sm text-emerald-800">
                      Our technical &amp; sales team has received your message and will respond promptly. For immediate assistance, call +94 777 535 755.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
                      }}
                      className="mt-4 text-xs font-bold text-[#0d446c] underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1.5">First Name *</label>
                      <input
                        required
                        type="text"
                        value={formState.firstName}
                        onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Last Name *</label>
                      <input
                        required
                        type="text"
                        value={formState.lastName}
                        onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Email *</label>
                      <input
                        required
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Contact Number</label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Comment or Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/20 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#194da0] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg hover:bg-[#0d446c] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#bdd630]" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </HydroSection>
    </div>
  );
}
