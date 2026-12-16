import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Download,
  MessageCircle,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { addSubmission } from '../data/cmsStore';

const SERVICE_TYPES = [
  'Roof / Terrace Waterproofing Inspection',
  'Bathroom / Wet Area / Pool Leakage',
  'Concrete Repair & Rebar Anti-Corrosion',
  'Passive Fire Protection Systems',
  'CFRP Structural Retrofitting',
  'Industrial Epoxy Flooring Deck',
  'Structural Diagnostics (NDT / Ultrasonic)',
  'Geotechnical / Basement / Foundation',
];

const DISTRICT_ROUTING = [
  { district: 'Colombo', zone: 'Head Office — Sri Jayawardenepura Kotte', phone: '+94 74 310 2653' },
  { district: 'Gampaha', zone: 'Western Regional Desk — Peliyagoda / Kotte', phone: '+94 777 535 755' },
  { district: 'Kalutara', zone: 'Panagoda Factory & South-West Team', phone: '+94 777 535 755' },
  { district: 'Kandy / Central Province', zone: 'Central Zone Engineering Team', phone: '+94 777 535 755' },
  { district: 'Galle / Matara / Southern', zone: 'Southern Zone Engineering Team', phone: '+94 777 535 755' },
  { district: 'Kurunegala / North Western', zone: 'North Western Regional Team', phone: '+94 777 535 755' },
  { district: 'Jaffna / Northern / Eastern', zone: 'Northern & Eastern Regional Team', phone: '+94 777 535 755' },
  { district: 'Maldives (Malé & Resorts)', zone: 'Megakem Maldives Engineering Desk', phone: '+94 777 535 755' },
];

const TIME_SLOTS = [
  { id: '09:00', label: '09:00 AM – 11:00 AM', startHour: 9, endHour: 11 },
  { id: '11:30', label: '11:30 AM – 01:30 PM', startHour: 11, endHour: 13 },
  { id: '14:00', label: '02:00 PM – 04:00 PM', startHour: 14, endHour: 16 },
];

function buildIcsContent({ bookingId, service, district, zone, date, slot, address, name }) {
  const cleanDate = date.replace(/-/g, '');
  const pad = (n) => String(n).padStart(2, '0');
  const dtStart = `${cleanDate}T${pad(slot.startHour)}0000`;
  const dtEnd = `${cleanDate}T${pad(slot.endHour)}0000`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const esc = (s) => String(s || '').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MEGAKEM//Site Inspection Scheduler//EN',
    'BEGIN:VEVENT',
    `UID:${bookingId}@megakemglobal.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${esc(`MEGAKEM Site Inspection — ${service}`)}`,
    `LOCATION:${esc(`${address}, ${district}`)}`,
    `DESCRIPTION:${esc(
      `Booking Ref: ${bookingId}\nClient: ${name}\nAssigned Team: ${zone}\nHotline: +94 74 310 2653 / +94 777 535 755\nEmail: info@megakemglobal.com`
    )}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export default function SiteInspectionScheduler() {
  const defaultDate = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    service: SERVICE_TYPES[0],
    district: DISTRICT_ROUTING[0].district,
    date: defaultDate,
    slotId: TIME_SLOTS[0].id,
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const [confirmed, setConfirmed] = useState(null);

  const routed =
    DISTRICT_ROUTING.find((d) => d.district === form.district) || DISTRICT_ROUTING[0];
  const selectedSlot = TIME_SLOTS.find((s) => s.id === form.slotId) || TIME_SLOTS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = `MK-VISIT-${String(Date.now()).slice(-6)}`;
    addSubmission({
      type: 'site-inspection',
      name: form.name,
      phone: form.phone,
      subject: `Site Inspection: ${form.service} (${form.district})`,
      message: `Ref: ${bookingId} | Date: ${form.date} (${selectedSlot.label}) | Routed: ${routed.zone} | Address: ${form.address}${
        form.notes ? ` | Notes: ${form.notes}` : ''
      }`,
    });
    setConfirmed({
      bookingId,
      ...form,
      zone: routed.zone,
      slot: selectedSlot,
    });
  };

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const ics = buildIcsContent(confirmed);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${confirmed.bookingId.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const whatsappConfirmUrl = confirmed
    ? `https://wa.me/94777535755?text=${encodeURIComponent(
        `Hello Megakem Engineering, I booked a Certified Site Inspection:\n\nRef: ${confirmed.bookingId}\nService: ${confirmed.service}\nDistrict: ${confirmed.district} (${confirmed.zone})\nPreferred Date: ${confirmed.date} (${confirmed.slot.label})\nName: ${confirmed.name}\nPhone: ${confirmed.phone}\nSite Address: ${confirmed.address}${
          confirmed.notes ? `\nNotes: ${confirmed.notes}` : ''
        }`
      )}`
    : '#';

  return (
    <div
      id="site-inspection"
      className="scroll-mt-28 rounded-[32px] overflow-hidden bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] text-white shadow-2xl border border-white/15"
    >
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/40 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Megakem Engineering • 10-Year Warranty
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Book a Certified Site Inspection
          </h2>

          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Schedule an on-site moisture, crack, or structural evaluation with a Megakem engineer.
            Your booking auto-routes to the nearest regional engineering team and generates an
            instant calendar invite.
          </p>

          {/* Auto-Routed Regional Zone Card */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2">
            <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5]">
              Auto-Routed Engineering Desk
            </div>
            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-[#bdd630] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-extrabold text-white">{routed.zone}</div>
                <div className="text-xs text-white/75 mt-0.5 tabular-nums">
                  Direct Hotline: {routed.phone}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form / Confirmation Card */}
        <div className="lg:col-span-7 rounded-3xl bg-white text-[#051627] p-6 sm:p-7 shadow-xl">
          {confirmed ? (
            <div className="space-y-5 py-2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#eef8d6] text-[#0d446c] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#0d446c]" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#194da0]">
                    Booking Logged • {confirmed.bookingId}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#051627]">
                    Site Inspection Scheduled
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl bg-[#f8fafd] border border-slate-200 p-4 text-xs space-y-1.5 text-slate-700">
                <div>
                  <strong>Service:</strong> {confirmed.service}
                </div>
                <div>
                  <strong>Routed Desk:</strong> {confirmed.zone}
                </div>
                <div>
                  <strong>Date &amp; Slot:</strong> {confirmed.date} ({confirmed.slot.label})
                </div>
                <div>
                  <strong>Site Address:</strong> {confirmed.address}, {confirmed.district}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d446c] hover:bg-[#194da0] text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 text-[#bdd630]" />
                  Download Calendar (.ics)
                </button>
                <a
                  href={whatsappConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm on WhatsApp
                </a>
              </div>

              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="text-xs font-bold text-[#194da0] hover:underline cursor-pointer"
              >
                ← Schedule another site visit
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                    Engineering Service / Issue
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-bold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                  >
                    {SERVICE_TYPES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                    <MapPin className="w-3 h-3 inline mr-1 text-[#05c3f5]" />
                    District / Region
                  </label>
                  <select
                    value={form.district}
                    onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-bold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                  >
                    {DISTRICT_ROUTING.map((d) => (
                      <option key={d.district} value={d.district}>
                        {d.district}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                    <Calendar className="w-3 h-3 inline mr-1 text-[#05c3f5]" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-bold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                    <Clock className="w-3 h-3 inline mr-1 text-[#05c3f5]" />
                    Time Window
                  </label>
                  <select
                    value={form.slotId}
                    onChange={(e) => setForm((f) => ({ ...f, slotId: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3 py-2.5 text-xs font-bold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  placeholder="Your Name / Company *"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-[#f8fafd] px-3.5 py-2.5 text-xs font-semibold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile / WhatsApp Number *"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-[#f8fafd] px-3.5 py-2.5 text-xs font-semibold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
                />
              </div>

              <input
                type="text"
                required
                placeholder="Site Address / Landmark *"
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3.5 py-2.5 text-xs font-semibold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
              />

              <textarea
                rows={2}
                placeholder="Optional: Approximate area (sq ft) or leak/crack details..."
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-[#f8fafd] px-3.5 py-2.5 text-xs font-semibold text-[#051627] focus:border-[#05c3f5] focus:outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d446c] hover:bg-[#194da0] text-white py-3.5 px-5 text-xs font-extrabold uppercase tracking-[0.14em] shadow-lg transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#bdd630]" />
                Schedule Site Inspection &amp; Get .ICS Invite
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
