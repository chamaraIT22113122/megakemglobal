import { useEffect, useMemo, useState } from 'react';
import { MapPin, Search, Navigation, MessageCircle, Store, ShieldCheck } from 'lucide-react';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';
import { mergeManagedDealers, subscribeCms } from '../data/cmsStore';

export default function AuthorizedDealersDirectory({ selectedOutletId, onLocateOnMap }) {
  const [zoneFilter, setZoneFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [cmsTick, setCmsTick] = useState(0);

  useEffect(() => subscribeCms(() => setCmsTick((n) => n + 1)), []);

  const activeDealers = useMemo(() => mergeManagedDealers(LOYALTY_DEALERS), [cmsTick]);

  const zones = useMemo(
    () => ['All', ...Array.from(new Set(activeDealers.map((d) => d.zone).filter(Boolean))).sort()],
    [activeDealers]
  );

  const districts = useMemo(
    () => ['All', ...Array.from(new Set(activeDealers.map((d) => d.districtName).filter(Boolean))).sort()],
    [activeDealers]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeDealers.filter((d) => {
      const matchZone = zoneFilter === 'All' || d.zone === zoneFilter;
      const matchDistrict = districtFilter === 'All' || d.districtName === districtFilter;
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q) ||
        d.districtName.toLowerCase().includes(q);
      return matchZone && matchDistrict && matchQuery;
    });
  }, [activeDealers, zoneFilter, districtFilter, query]);

  const visible = showAll ? filtered : filtered.slice(0, 12);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
            <span className="w-7 h-[2px] bg-[#bdd630]" />
            <span>Verified Island-Wide Stockists</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#051627] tracking-tight">
            Authorized Megakem Hardware &amp; Dealership Outlets
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
            Official retail hardware partners and stockists across {districts.length - 1} Sri Lankan districts. Search by town, hardware name, or Megakem distribution zone.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-4 py-2 text-xs font-extrabold text-white self-start lg:self-auto">
          <ShieldCheck className="w-4 h-4 text-[#bdd630]" />
          {filtered.length} Matching Outlets
        </div>
      </div>

      {/* Filters & Search */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAll(false);
              }}
              placeholder="Search hardware store name, town, road, or district..."
              className="w-full rounded-xl bg-[#f8fafd] border border-slate-200 pl-10 pr-4 py-2.5 text-xs font-semibold text-[#051627] focus:border-[#05c3f5] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={districtFilter}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setShowAll(false);
              }}
              aria-label="Filter by District"
              className="w-full rounded-xl bg-[#f8fafd] border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-[#0d446c] focus:border-[#05c3f5] focus:outline-none"
            >
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist === 'All' ? 'All Districts (15)' : dist}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={zoneFilter}
              onChange={(e) => {
                setZoneFilter(e.target.value);
                setShowAll(false);
              }}
              aria-label="Filter by Megakem Zone"
              className="w-full rounded-xl bg-[#f8fafd] border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-[#0d446c] focus:border-[#05c3f5] focus:outline-none"
            >
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z === 'All' ? 'All Zones (01–05)' : z}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Authorized Dealer Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
          No dealerships matched your filter. Try clearing the search or selecting All Districts.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((dealer) => {
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${dealer.name}, ${dealer.address}`
              )}`;
              const waUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
                `Hello Megakem Desk, please confirm Megakem product stock availability at authorized dealer: ${dealer.name} (${dealer.districtName} — ${dealer.address}).`
              )}`;
              const isPinned = selectedOutletId === dealer.id;
              return (
                <div
                  key={dealer.id}
                  onClick={() => onLocateOnMap && onLocateOnMap(dealer)}
                  className={`rounded-2xl bg-white border p-5 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                    isPinned
                      ? 'border-[#194da0] ring-2 ring-[#bdd630]'
                      : 'border-slate-200/90 hover:border-[#05c3f5]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                        {dealer.zone}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#194da0]">
                        <MapPin className="w-3 h-3 text-[#05c3f5]" />
                        {isPinned ? `${dealer.districtName} • Pinned ✓` : dealer.districtName}
                      </span>
                    </div>

                    <h3 className="text-sm font-extrabold text-[#051627] flex items-start gap-2 leading-snug">
                      <Store className="w-4 h-4 text-[#194da0] shrink-0 mt-0.5" />
                      <span>{dealer.name}</span>
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{dealer.address}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f3f7fb] hover:bg-[#0d446c] hover:text-white text-[#0d446c] py-2 px-3 text-[11px] font-extrabold transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Directions
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/12 hover:bg-[#25D366] text-[#15803d] hover:text-white py-2 px-3 text-[11px] font-extrabold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Check Stock
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length > 12 && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md transition-colors cursor-pointer"
              >
                {showAll
                  ? 'Show Fewer Outlets'
                  : `Show All ${filtered.length} Authorized Dealerships`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
