import { useState, useMemo } from 'react';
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
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection, HydroStagger, HydroStaggerItem } from '../components/MotionReveal';
import SriLankaChannelMap, { DEALER_MAP_PINS } from '../components/SriLankaChannelMap';
import { CHANNEL_NETWORK, BRAND } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { addSubmission } from '../data/cmsStore';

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
  const [regionFilter, setRegionFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedDealer, setSelectedDealer] = useState(CHANNEL_NETWORK[0]);
  const [mapMode, setMapMode] = useState('srilanka'); // 'srilanka' | 'street' | 'split'
  const [userLoc, setUserLoc] = useState(null);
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

  const regions = useMemo(() => ['All', ...CHANNEL_NETWORK.map((d) => d.region)], []);

  const enrichedDealers = useMemo(() => {
    const list = CHANNEL_NETWORK.map((d) => {
      const pin = DEALER_MAP_PINS[d.region] || {
        num: '•',
        lat: 6.9022,
        lng: 79.8906,
        type: 'Authorized Megakem Dealer',
      };
      const coords = { lat: pin.lat, lng: pin.lng };
      const distanceKm = userLoc
        ? Math.round(haversineKm(userLoc.lat, userLoc.lng, coords.lat, coords.lng))
        : null;
      return { ...d, pinNum: pin.num, outletType: pin.type, coords, distanceKm };
    });
    if (userLoc) {
      list.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
    }
    return list;
  }, [userLoc]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedDealers.filter((d) => {
      const matchRegion = regionFilter === 'All' || d.region === regionFilter;
      const matchQuery =
        !q ||
        d.region.toLowerCase().includes(q) ||
        d.company.toLowerCase().includes(q) ||
        d.contactPerson.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q) ||
        d.phone.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [enrichedDealers, regionFilter, search]);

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
        setUserLoc(loc);
        setRegionFilter('All');
        setSearch('');
        const closest = [...CHANNEL_NETWORK]
          .map((d) => {
            const c = DEALER_MAP_PINS[d.region] || { lat: 6.9022, lng: 79.8906 };
            return { ...d, dist: haversineKm(loc.lat, loc.lng, c.lat, c.lng) };
          })
          .sort((a, b) => a.dist - b.dist)[0];
        if (closest) {
          setSelectedDealer(closest);
          setLocNote(
            `Nearest authorized dealer: ${closest.company} (${closest.region} • ~${Math.round(closest.dist)} km)`
          );
        }
        setLocating(false);
      },
      () => {
        setLocating(false);
        setLocNote('Location permission denied. Filter by region below to view your nearest dealer.');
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
      type: 'contact',
      subject: `Dealer Partnership Application — ${partnerForm.district}`,
      name: `${partnerForm.contactPerson} (${partnerForm.businessName})`,
      email: partnerForm.email || 'Not provided',
      phone: partnerForm.phone,
      message: `District: ${partnerForm.district}\nBusiness: ${partnerForm.businessName}\nDetails: ${partnerForm.notes}`,
    });
    setPartnerSubmitted(true);
  };

  const selectedPinInfo = DEALER_MAP_PINS[selectedDealer.region];
  const activeMapQuery = encodeURIComponent(
    `${selectedDealer.company}, ${selectedDealer.address}, Sri Lanka`
  );
  const stockCheckWhatsapp = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, I would like to check product availability at ${selectedDealer.company} (${selectedDealer.region}).`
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
            <div className="rounded-[30px] bg-white border border-slate-200/90 overflow-hidden shadow-[0_28px_70px_-24px_rgba(13,68,108,0.22)] grid grid-cols-1 lg:grid-cols-12">
              {/* Left 5 cols: Active Dealer Dossier & GPS Finder */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] p-7 sm:p-8 text-white flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
                      <Compass className="w-3.5 h-3.5" />
                      Pin {selectedPinInfo?.num || '01'} • {selectedDealer.region}
                    </div>
                    <span className="rounded-full bg-white/12 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold text-[#05c3f5]">
                      Authorized Outlet
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-[1.65rem] font-extrabold tracking-tight leading-snug">
                      {selectedDealer.company}
                    </h2>
                    {selectedPinInfo?.type && (
                      <div className="mt-1 text-xs font-semibold text-[#05c3f5]">
                        {selectedPinInfo.type}
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    {selectedDealer.address}
                  </p>

                  <div className="space-y-2 text-xs text-white/90 pt-3 border-t border-white/15">
                    <div className="flex items-center gap-2.5">
                      <User className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                      <span>{selectedDealer.contactPerson}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`tel:${selectedDealer.phone}`}
                        className="inline-flex items-center gap-2.5 hover:text-[#bdd630] font-bold tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                        {selectedDealer.phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('active-phone', selectedDealer.phone)}
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[10px] font-bold text-white/85 cursor-pointer"
                      >
                        {copiedId === 'active-phone' ? (
                          <>
                            <Check className="w-3 h-3 text-[#bdd630]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    {selectedDealer.email && (
                      <a
                        href={`mailto:${selectedDealer.email}`}
                        className="flex items-center gap-2.5 hover:text-[#bdd630] break-all"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#bdd630] shrink-0" />
                        <span>{selectedDealer.email}</span>
                      </a>
                    )}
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
                    dealers={CHANNEL_NETWORK}
                    selectedDealer={selectedDealer}
                    onSelectDealer={(dealer) => setSelectedDealer(dealer)}
                  />
                )}

                {mapMode === 'street' && (
                  <div className="flex-1 min-h-[450px] lg:min-h-[540px] bg-[#e9f0f8]">
                    <iframe
                      key={selectedDealer.company}
                      title={`${selectedDealer.company} Map`}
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
                      dealers={CHANNEL_NETWORK}
                      selectedDealer={selectedDealer}
                      onSelectDealer={(dealer) => setSelectedDealer(dealer)}
                    />
                    <div className="border-t md:border-t-0 md:border-l border-slate-200 bg-[#e9f0f8]">
                      <iframe
                        key={`split-${selectedDealer.company}`}
                        title={`${selectedDealer.company} Street Map`}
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

          {/* Filter Pills & Instant Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
              {regions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => {
                    setRegionFilter(reg);
                    if (reg !== 'All') {
                      const match = CHANNEL_NETWORK.find((d) => d.region === reg);
                      if (match) setSelectedDealer(match);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    regionFilter === reg
                      ? 'bg-[#0d446c] text-[#bdd630] shadow-md'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#05c3f5] hover:text-[#0d446c]'
                  }`}
                >
                  {reg === 'All' ? t('allRegions') : reg}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dealer, city, address or phone..."
                className="w-full rounded-full bg-white border border-slate-200 pl-10 pr-4 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none shadow-xs"
              />
            </div>
          </div>

          {/* Numbered Dealer Cards Grid (Cross-Referenced with Map Pins 01–08) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((dealer, idx) => {
              const isSelected = selectedDealer.company === dealer.company;
              const copyKey = `addr-${dealer.region}`;
              return (
                <Reveal key={dealer.company} variant="droplet" delay={idx * 0.04}>
                  <div
                    onClick={() => setSelectedDealer(dealer)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedDealer(dealer);
                    }}
                    className={`hydro-sheen h-full rounded-[26px] bg-white border overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer ${
                      isSelected
                        ? 'border-[#194da0] ring-2 ring-[#bdd630]'
                        : 'border-slate-200/85 hover:border-[#05c3f5]/60'
                    }`}
                  >
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                            <MapPin className="w-3 h-3" />
                            {dealer.pinNum} · {dealer.region}
                          </span>
                          {dealer.distanceKm !== null ? (
                            <span className="rounded-full bg-[#bdd630]/25 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0d446c] tabular-nums">
                              ~{dealer.distanceKm} km
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-[#194da0]">
                              {isSelected ? 'Pinned on Map ✓' : 'Locate Pin'}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-extrabold text-[#0d446c] leading-snug">
                          {dealer.company}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#194da0] mt-0.5">
                          {dealer.outletType}
                        </p>

                        <div className="mt-4 space-y-2.5 text-xs text-slate-600">
                          <div className="flex items-start gap-2.5">
                            <User className="w-4 h-4 text-[#194da0] shrink-0 mt-0.5" />
                            <span className="font-semibold text-slate-700">{dealer.contactPerson}</span>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-[#194da0] shrink-0 mt-0.5" />
                            <span>{dealer.address}</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Phone className="w-4 h-4 text-[#194da0] shrink-0" />
                            <a
                              href={`tel:${dealer.phone}`}
                              onClick={(e) => e.stopPropagation()}
                              className="font-extrabold text-[#0d446c] hover:text-[#194da0] tabular-nums"
                            >
                              {dealer.phone}
                            </a>
                          </div>
                          {dealer.email && (
                            <div className="flex items-center gap-2.5">
                              <Mail className="w-4 h-4 text-[#194da0] shrink-0" />
                              <a
                                href={`mailto:${dealer.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-slate-600 hover:text-[#194da0] break-all"
                              >
                                {dealer.email}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                            `${dealer.company}, ${dealer.address}, Sri Lanka`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white hover:bg-[#194da0]"
                        >
                          {t('getDirections')} <ExternalLink className="w-3 h-3 text-[#bdd630]" />
                        </a>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopy(copyKey, `${dealer.company} — ${dealer.address} (${dealer.phone})`);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#f3f7fb] border border-slate-200 px-3 py-1.5 text-[10px] font-bold text-[#0d446c] hover:border-[#05c3f5] cursor-pointer"
                        >
                          {copiedId === copyKey ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copy Info
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </HydroSection>

      {/* Become an Authorized Megakem Dealer Section */}
      <HydroSection className="py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] text-white p-8 sm:p-12 shadow-2xl border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal variant="slide-left" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                <Building2 className="w-3.5 h-3.5" />
                Island-Wide Expansion
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Become an Authorized Megakem Dealer
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Partner with Sri Lanka’s leading ISO 9001:2015 &amp; ECO Label certified construction chemical manufacturer. We support hardware stores, paint centers, and regional distributors across all 25 districts with factory-direct pricing, applicator training, and Megakem Loyalty Rewards.
              </p>
              <div className="space-y-2 text-xs font-bold text-white/90 pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                  <span>Direct Panagoda Factory Dispatch &amp; Merchandising Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                  <span>Priority Listing on the Official Sri Lanka Dealer Map</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                  <span>Technical Sales Support &amp; Contractor Referrals</span>
                </div>
              </div>
            </Reveal>

            <Reveal variant="slide-right" delay={0.08} className="lg:col-span-7">
              <div className="rounded-3xl bg-white text-[#0d446c] p-6 sm:p-8 shadow-xl">
                {partnerSubmitted ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#bdd630] fill-[#0d446c] mx-auto" />
                    <h3 className="text-xl font-extrabold text-[#0d446c]">
                      Partnership Inquiry Received!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <strong>{partnerForm.contactPerson}</strong>. Our Megakem Lanka Sales &amp; Distribution team will contact you shortly regarding dealership onboarding in <strong>{partnerForm.district}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPartnerSubmitted(false);
                        setPartnerForm({
                          businessName: '',
                          contactPerson: '',
                          phone: '',
                          district: '',
                          email: '',
                          notes: '',
                        });
                      }}
                      className="mt-2 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                          Hardware / Company Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={partnerForm.businessName}
                          onChange={(e) =>
                            setPartnerForm({ ...partnerForm, businessName: e.target.value })
                          }
                          placeholder="e.g. Lanka Hardware & Paint Center"
                          className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                          Contact Person *
                        </label>
                        <input
                          required
                          type="text"
                          value={partnerForm.contactPerson}
                          onChange={(e) =>
                            setPartnerForm({ ...partnerForm, contactPerson: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={partnerForm.phone}
                          onChange={(e) =>
                            setPartnerForm({ ...partnerForm, phone: e.target.value })
                          }
                          placeholder="07X XXX XXXX"
                          className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                          District / Town *
                        </label>
                        <input
                          required
                          type="text"
                          value={partnerForm.district}
                          onChange={(e) =>
                            setPartnerForm({ ...partnerForm, district: e.target.value })
                          }
                          placeholder="e.g. Kandy, Galle, Gampaha"
                          className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={partnerForm.email}
                          onChange={(e) =>
                            setPartnerForm({ ...partnerForm, email: e.target.value })
                          }
                          placeholder="shop@example.com"
                          className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                        Shop Type / Product Interest
                      </label>
                      <textarea
                        rows={2}
                        value={partnerForm.notes}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, notes: e.target.value })
                        }
                        placeholder="Hardware store, paint center, tile showroom, or regional distributor..."
                        className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-lg transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-[#bdd630]" />
                      Apply as Authorized Dealer
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </HydroSection>
    </div>
  );
}
