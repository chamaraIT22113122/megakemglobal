import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, Store, ArrowUpRight, MessageCircle } from 'lucide-react';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';
import { mergeManagedDealers, subscribeCms } from '../data/cmsStore';
import { buildOutletPins } from './SriLankaChannelMap';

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

export default function ProductWhereToBuy({ productName }) {
  const [cmsTick, setCmsTick] = useState(0);
  const [district, setDistrict] = useState('Colombo');
  const [gpsOutlets, setGpsOutlets] = useState(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => subscribeCms(() => setCmsTick((n) => n + 1)), []);

  const allPins = useMemo(
    () => buildOutletPins(mergeManagedDealers(LOYALTY_DEALERS)),
    [cmsTick]
  );

  const districts = useMemo(
    () => Array.from(new Set(allPins.map((d) => d.districtName).filter(Boolean))).sort(),
    [allPins]
  );

  const displayedOutlets = useMemo(() => {
    if (gpsOutlets) return gpsOutlets;
    return allPins.filter((d) => d.districtName === district).slice(0, 3);
  }, [allPins, district, gpsOutlets]);

  const handleFindNearest = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const sorted = [...allPins]
          .map((d) => ({
            ...d,
            distKm: Math.round(haversineKm(pos.coords.latitude, pos.coords.longitude, d.lat, d.lng)),
          }))
          .sort((a, b) => a.distKm - b.distKm)
          .slice(0, 3);
        setGpsOutlets(sorted);
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 7000 }
    );
  };

  return (
    <section className="py-12 bg-white border-t border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <Store className="w-3.5 h-3.5 text-[#bdd630]" />
              Island-Wide Stockists
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0d446c] tracking-tight">
              Where to Buy {productName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={district}
              onChange={(e) => {
                setGpsOutlets(null);
                setDistrict(e.target.value);
              }}
              aria-label="Filter stockists by district"
              className="rounded-full border border-slate-200 bg-[#f5f8fc] px-3.5 py-2 text-xs font-extrabold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
            >
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist} District
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleFindNearest}
              disabled={locating}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-4 py-2 text-xs font-extrabold text-white cursor-pointer transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-[#bdd630]" />
              {locating ? 'Locating…' : 'Nearest to Me'}
            </button>
            <Link
              to="/channel-network"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 hover:border-[#194da0] px-3.5 py-2 text-xs font-bold text-[#0d446c] transition-colors"
            >
              Full Map <ArrowUpRight className="w-3.5 h-3.5 text-[#194da0]" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {displayedOutlets.map((outlet) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${outlet.name}, ${outlet.address}, Sri Lanka`
            )}`;
            const waUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
              `Hello Megakem, I would like to check stock availability of ${productName} at ${outlet.name} (${outlet.districtName}).`
            )}`;
            return (
              <div
                key={outlet.id}
                className="rounded-2xl bg-[#f8fafd] border border-slate-200/80 p-4 flex flex-col justify-between gap-3 hover:border-[#05c3f5]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0d446c]/10 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0d446c]">
                      {outlet.districtName}
                    </span>
                    {typeof outlet.distKm === 'number' && (
                      <span className="font-mono text-[10px] font-extrabold text-emerald-700">
                        ~{outlet.distKm} km away
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold text-[#0d446c]">{outlet.name}</h3>
                  <p className="mt-1 text-xs text-slate-500 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#194da0] shrink-0 mt-0.5" />
                    <span>{outlet.address}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white border border-slate-200 hover:border-[#194da0] px-3 py-1.5 text-[11px] font-bold text-[#0d446c]"
                  >
                    Directions <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-[#25D366] hover:bg-[#1fb858] px-3 py-1.5 text-[11px] font-bold text-white"
                  >
                    <MessageCircle className="w-3 h-3" /> Stock
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
