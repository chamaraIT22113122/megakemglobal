import { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  User,
  Search,
  Navigation,
  ExternalLink,
  Compass,
  Copy,
  Check,
  MessageCircle,
  Store,
  ShieldCheck,
  Truck,
  Building2,
  Send,
  CheckCircle2,
  Columns2,
  HardHat,
  Award,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection, HydroStagger, HydroStaggerItem } from '../components/MotionReveal';
import SriLankaChannelMap, { buildOutletPins } from '../components/SriLankaChannelMap';
import AuthorizedDealersDirectory from '../components/AuthorizedDealersDirectory';
import PartnerApplicatorScrollCard from '../components/PartnerApplicatorScrollCard';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';
import { CHANNEL_NETWORK, BRAND } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { addSubmission, mergeManagedDealers, subscribeCms } from '../data/cmsStore';

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const NETWORK_STATS = [
  { icon: Store, value: `${CHANNEL_NETWORK.length}`, label: 'Verified Authorized Hubs' },
  { icon: Compass, value: '5 Zones', label: 'Island-Wide Supply Coverage' },
  { icon: ShieldCheck, value: 'ISO 9001', label: 'Genuine Factory-Direct Stock' },
  { icon: Truck, value: '24–48h', label: 'Contractor Project Dispatch' },
];

export default function ChannelNetworkPage() {
  const { t } = useLanguage();
  const [cmsTick, setCmsTick] = useState(0);
  useEffect(() => subscribeCms(() => setCmsTick((n) => n + 1)), []);

  const outletPins = useMemo(
    () => buildOutletPins(mergeManagedDealers(LOYALTY_DEALERS)),
    [cmsTick]
  );
  const [selectedOutlet, setSelectedOutlet] = useState(() => outletPins[0]);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [mapMode, setMapMode] = useState('srilanka'); // 'srilanka' | 'street' | 'split'
  const [locating, setLocating] = useState(false);
  const [locNote, setLocNote] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Become an Authorized Dealer form state (delivers to /admin Inbox)
  const [partnerForm, setPartnerForm] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    district: '',
    email: '',
    notes: '',
  });
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  // Certified Applicator Registration Form (aligned with Megakem Loyalty Member schema)
  const [applicatorForm, setApplicatorForm] = useState({
    memberName: '',
    phone: '',
    whatsappNumber: '',
    nic: '',
    birthday: '',
    location: '',
    zone: 'Zone 01',
    connectedHardware: '',
    equipment: '',
    notes: '',
  });
  const [applicatorSubmitted, setApplicatorSubmitted] = useState(false);

  const loyaltyZones = useMemo(
    () => Array.from(new Set(outletPins.map((d) => d.zone).filter(Boolean))).sort(),
    [outletPins]
  );

  const handleLocateOnMap = (outlet) => {
    const pin = outletPins.find((p) => p.id === outlet.id) || outlet;
    setSelectedOutlet(pin);
    setFocusTrigger((n) => n + 1);
    const el = document.getElementById('srilanka-map-hub');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleFindNearest = () => {
    if (!navigator.geolocation) {
      setLocNote('Geolocation is not supported by your browser. Select your district below.');
      return;
    }
    setLocating(true);
    setLocNote('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const closest = [...outletPins]
          .map((d) => ({ ...d, dist: haversineKm(loc.lat, loc.lng, d.lat, d.lng) }))
          .sort((a, b) => a.dist - b.dist)[0];
        if (closest) {
          setSelectedOutlet(closest);
          setFocusTrigger((n) => n + 1);
          setLocNote(
            `Nearest authorized outlet: ${closest.name} (${closest.districtName} • ~${Math.round(closest.dist)} km)`
          );
        }
        setLocating(false);
      },
      () => {
        setLocating(false);
        setLocNote('Location permission denied. Filter by district below to view your nearest outlet.');
      },
      { timeout: 8000 }
    );
  };

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Dealer Application',
      subject: `Dealer Partnership Application — ${partnerForm.district}`,
      name: `${partnerForm.contactPerson} (${partnerForm.businessName})`,
      email: partnerForm.email || 'Not provided',
      phone: partnerForm.phone,
      message: `District: ${partnerForm.district}\nBusiness: ${partnerForm.businessName}\nDetails: ${partnerForm.notes}`,
    });
    setPartnerSubmitted(true);
  };

  const handleApplicatorSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Applicator Application',
      subject: `Certified Applicator Registration — ${applicatorForm.location} (${applicatorForm.zone})`,
      name: applicatorForm.memberName,
      email: 'Via Megakem Loyalty Onboarding',
      phone: applicatorForm.phone,
      message: [
        `Full Name: ${applicatorForm.memberName}`,
        `Phone: ${applicatorForm.phone}`,
        `WhatsApp: ${applicatorForm.whatsappNumber || applicatorForm.phone}`,
        `NIC Number: ${applicatorForm.nic}`,
        `Date of Birth: ${applicatorForm.birthday || 'Not provided'}`,
        `Location / Town: ${applicatorForm.location}`,
        `Distribution Zone: ${applicatorForm.zone}`,
        `Connected Hardware / Dealer: ${applicatorForm.connectedHardware || 'Not specified'}`,
        `Equipment & Specialization: ${applicatorForm.equipment || 'Not specified'}`,
        applicatorForm.notes ? `Additional Notes: ${applicatorForm.notes}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    });
    setApplicatorSubmitted(true);
  };

  const activeMapQuery = encodeURIComponent(
    `${selectedOutlet.name}, ${selectedOutlet.address}, Sri Lanka`
  );
  const stockCheckWhatsapp = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, I would like to check product availability at ${selectedOutlet.name} (${selectedOutlet.districtName} — ${selectedOutlet.address}).`
  )}`;

  return (
    <div>
      <PageHeader
        eyebrow="Islandwide Distribution • 5 Supply Zones"
        title={t('channelTitle')}
        subtitle="Explore our interactive Sri Lanka dealer map, locate your nearest authorized Megakem outlet with live GPS distance, or apply to join our island-wide distribution network."
        breadcrumbs={[{ label: 'Channel Network' }]}
        backgroundImage="/assets/images/products-custom/app-road-civil.jpg"
      />

      {/* Executive Network KPI Strip */}
      <HydroSection dark className="bg-[#0d446c] text-white border-b border-white/15">
        <HydroStagger className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {NETWORK_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <HydroStaggerItem key={stat.label} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 text-[#bdd630] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-white/75 font-medium">{stat.label}</div>
                </div>
              </HydroStaggerItem>
            );
          })}
        </HydroStagger>
      </HydroSection>

      {/* Main Interactive Map Command Center & Directory */}
      <HydroSection className="py-16 bg-[#f3f7fb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Sri Lanka Dealer Command Center */}
          <Reveal>
            <div
              id="srilanka-map-hub"
              className="rounded-[30px] bg-white border border-slate-200/90 overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.22)] grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left 5 cols: Active Authorized Outlet Dossier & GPS Finder */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] p-7 sm:p-8 text-white flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
                      <Compass className="w-3.5 h-3.5" />
                      {selectedOutlet.zone} • {selectedOutlet.districtName}
                    </div>
                    <span className="rounded-full bg-white/12 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-[#05c3f5]">
                      Authorized Stockist
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-[1.65rem] font-extrabold tracking-tight leading-snug">
                      {selectedOutlet.name}
                    </h2>
                    <div className="mt-1 text-xs font-semibold text-[#05c3f5]">
                      Verified Megakem Hardware &amp; Dealership Outlet
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    {selectedOutlet.address}
                  </p>

                  <div className="space-y-2 text-xs text-white/90 pt-3 border-t border-white/15">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                      <span>
                        {selectedOutlet.city ? `${selectedOutlet.city}, ` : ''}
                        {selectedOutlet.districtName} District
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2.5 text-white/85 font-semibold">
                        <Store className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                        Pin #{selectedOutlet.num} on Sri Lanka Map
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy('active-addr', `${selectedOutlet.name} — ${selectedOutlet.address}`)
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[10px] font-bold text-white/85 cursor-pointer"
                      >
                        {copiedId === 'active-addr' ? (
                          <>
                            <Check className="w-3 h-3 text-[#bdd630]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy Address
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleFindNearest}
                    disabled={locating}
                    className="hydro-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#bdd630] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0d446c] hover:bg-[#cbe33c] transition-colors cursor-pointer shadow-lg"
                  >
                    <Navigation className="w-4 h-4" />
                    {locating ? t('locating') : t('findNearestDealer')}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${activeMapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/12 border border-white/20 px-3.5 py-2.5 text-[11px] font-bold text-white hover:bg-white/20 transition-colors"
                    >
                      {t('getDirections')} <ExternalLink className="w-3.5 h-3.5 text-[#bdd630]" />
                    </a>
                    <a
                      href={stockCheckWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/45 px-3.5 py-2.5 text-[11px] font-bold text-white hover:bg-[#25D366]/35 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      Check Stock
                    </a>
                  </div>

                  {locNote && (
                    <div className="rounded-xl bg-white/12 border border-[#bdd630]/35 px-3.5 py-2 text-[11px] text-[#bdd630] font-semibold">
                      {locNote}
                    </div>
                  )}
                </div>
              </div>

              {/* Right 7 cols: Sri Lanka Pin Map / Street Map / Split View */}
              <div className="lg:col-span-7 relative flex flex-col bg-[#eef5fc]">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white border-b border-slate-200/80">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c]">
                    Sri Lanka Channel Map
                  </span>
                  <div className="inline-flex rounded-full bg-[#f3f7fb] p-0.5 border border-slate-200">
                    {[
                      { id: 'srilanka', label: 'Sri Lanka Pins' },
                      { id: 'street', label: 'Street Map' },
                      { id: 'split', label: 'Split View', icon: Columns2, desktopOnly: true },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMapMode(tab.id)}
                        className={`${
                          tab.desktopOnly ? 'hidden sm:inline-flex' : 'inline-flex'
                        } items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                          mapMode === tab.id
                            ? 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                            : 'text-[#0d446c]/70 hover:text-[#0d446c]'
                        }`}
                      >
                        {tab.icon && <tab.icon className="w-3 h-3" />}
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {mapMode === 'srilanka' && (
                  <SriLankaChannelMap
                    outlets={outletPins}
                    selectedOutlet={selectedOutlet}
                    onSelectOutlet={(outlet) => setSelectedOutlet(outlet)}
                    focusTrigger={focusTrigger}
                  />
                )}

                {mapMode === 'street' && (
                  <div className="flex-1 min-h-[450px] lg:min-h-[540px] bg-[#e9f0f8]">
                    <iframe
                      key={selectedOutlet.id}
                      title={`${selectedOutlet.name} Map`}
                      src={`https://maps.google.com/maps?q=${activeMapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-full min-h-[450px] lg:min-h-[540px] border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                )}

                {mapMode === 'split' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 flex-1 min-h-[460px] lg:min-h-[540px]">
                    <SriLankaChannelMap
                      outlets={outletPins}
                      selectedOutlet={selectedOutlet}
                      onSelectOutlet={(outlet) => setSelectedOutlet(outlet)}
                      focusTrigger={focusTrigger}
                    />
                    <div className="border-t md:border-t-0 md:border-l border-slate-200 bg-[#e9f0f8]">
                      <iframe
                        key={`split-${selectedOutlet.id}`}
                        title={`${selectedOutlet.name} Street Map`}
                        src={`https://maps.google.com/maps?q=${activeMapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                        className="w-full h-full min-h-[360px] border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Verified Island-Wide Stockists — Authorized Megakem Hardware & Dealership Outlets */}
          <Reveal className="pt-4">
            <AuthorizedDealersDirectory
              selectedOutletId={selectedOutlet?.id}
              onLocateOnMap={handleLocateOnMap}
            />
          </Reveal>
        </div>
      </HydroSection>

      {/* Single Pinned Scroll-Morphing Dealer <-> Applicator Card */}
      <PartnerApplicatorScrollCard />
    </div>
  );
}
