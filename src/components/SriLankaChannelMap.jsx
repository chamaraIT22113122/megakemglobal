import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ZoomIn, ZoomOut, MapPin, Layers, Radio, RotateCcw } from 'lucide-react';
import SRI_LANKA_MAP from '../data/sriLankaMapData';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';

const BASE_W = 450;
const BASE_H = 793;
const MIN_ZOOM = 1;
const MAX_ZOOM = 9;

// Exact calibrated SVG coordinates (viewBox 0 0 450 793) & GPS for Sri Lankan districts & towns
const TOWN_ANCHORS = {
  // Colombo & Metro
  colombo: { x: 56, y: 592, lat: 6.9271, lng: 79.8612, districtId: 'colombo' },
  athurugiriya: { x: 78, y: 598, lat: 6.8772, lng: 79.9899, districtId: 'colombo' },
  avissawella: { x: 108, y: 586, lat: 6.9522, lng: 80.2126, districtId: 'colombo' },
  kaduwela: { x: 75, y: 587, lat: 6.9357, lng: 79.9843, districtId: 'colombo' },
  maharagama: { x: 66, y: 604, lat: 6.848, lng: 79.9265, districtId: 'colombo' },
  homagama: { x: 82, y: 607, lat: 6.844, lng: 80.0024, districtId: 'colombo' },
  moratuwa: { x: 56, y: 616, lat: 6.773, lng: 79.8816, districtId: 'colombo' },
  piliyandala: { x: 65, y: 612, lat: 6.8018, lng: 79.9227, districtId: 'colombo' },
  nugegoda: { x: 61, y: 599, lat: 6.8649, lng: 79.8997, districtId: 'colombo' },
  battaramulla: { x: 66, y: 594, lat: 6.8984, lng: 79.9182, districtId: 'colombo' },
  malabe: { x: 73, y: 593, lat: 6.9061, lng: 79.9696, districtId: 'colombo' },
  padukka: { x: 96, y: 604, lat: 6.8472, lng: 80.0915, districtId: 'colombo' },
  hanwella: { x: 95, y: 592, lat: 6.9097, lng: 80.0842, districtId: 'colombo' },
  dehiwala: { x: 54, y: 605, lat: 6.8511, lng: 79.8659, districtId: 'colombo' },
  mulleriyawa: { x: 70, y: 588, lat: 6.9333, lng: 79.9333, districtId: 'colombo' },
  wellampitiya: { x: 60, y: 586, lat: 6.9394, lng: 79.8986, districtId: 'colombo' },
  makola: { x: 69, y: 576, lat: 6.972, lng: 79.947, districtId: 'gampaha' },
  // Gampaha
  gampaha: { x: 74, y: 556, lat: 7.0873, lng: 80.0144, districtId: 'gampaha' },
  kelaniya: { x: 63, y: 578, lat: 6.9553, lng: 79.922, districtId: 'gampaha' },
  kiribathgoda: { x: 65, y: 572, lat: 6.9778, lng: 79.9297, districtId: 'gampaha' },
  wattala: { x: 55, y: 568, lat: 6.9892, lng: 79.8917, districtId: 'gampaha' },
  ragama: { x: 61, y: 562, lat: 7.0274, lng: 79.922, districtId: 'gampaha' },
  kadawatha: { x: 70, y: 566, lat: 7.0047, lng: 79.9542, districtId: 'gampaha' },
  nittambuwa: { x: 88, y: 548, lat: 7.1436, lng: 80.0956, districtId: 'gampaha' },
  negombo: { x: 48, y: 534, lat: 7.2008, lng: 79.8737, districtId: 'gampaha' },
  'ja-ela': { x: 54, y: 552, lat: 7.0744, lng: 79.8919, districtId: 'gampaha' },
  kandana: { x: 56, y: 558, lat: 7.048, lng: 79.8937, districtId: 'gampaha' },
  minuwangoda: { x: 66, y: 540, lat: 7.1663, lng: 79.9533, districtId: 'gampaha' },
  delgoda: { x: 78, y: 573, lat: 6.9875, lng: 80.015, districtId: 'gampaha' },
  mudungoda: { x: 80, y: 550, lat: 7.112, lng: 80.045, districtId: 'gampaha' },
  // Kalutara
  kalutara: { x: 74, y: 658, lat: 6.5854, lng: 79.9607, districtId: 'kalutara' },
  horana: { x: 86, y: 628, lat: 6.7159, lng: 80.0626, districtId: 'kalutara' },
  panadura: { x: 62, y: 632, lat: 6.7132, lng: 79.9026, districtId: 'kalutara' },
  bandaragama: { x: 73, y: 626, lat: 6.7145, lng: 79.9889, districtId: 'kalutara' },
  // Southern
  galle: { x: 122, y: 736, lat: 6.0535, lng: 80.221, districtId: 'galle' },
  ambalangoda: { x: 96, y: 706, lat: 6.2355, lng: 80.0538, districtId: 'galle' },
  matara: { x: 174, y: 760, lat: 5.9549, lng: 80.555, districtId: 'matara' },
  kaburupitiya: { x: 180, y: 744, lat: 6.0772, lng: 80.569, districtId: 'matara' },
  // Central & Sabaragamuwa
  kandy: { x: 205, y: 528, lat: 7.2906, lng: 80.6337, districtId: 'kandy' },
  kegalle: { x: 136, y: 538, lat: 7.2513, lng: 80.3464, districtId: 'kegalle' },
  ruwanwella: { x: 126, y: 572, lat: 7.0468, lng: 80.2546, districtId: 'kegalle' },
  ratnapura: { x: 156, y: 642, lat: 6.7056, lng: 80.3847, districtId: 'ratnapura' },
  belihuloya: { x: 218, y: 642, lat: 6.7106, lng: 80.7852, districtId: 'ratnapura' },
  'nuwara eliya': { x: 222, y: 586, lat: 6.9497, lng: 80.7891, districtId: 'nuwara-eliya' },
  matale: { x: 210, y: 472, lat: 7.4675, lng: 80.6234, districtId: 'matale' },
  dambulla: { x: 212, y: 416, lat: 7.8742, lng: 80.6511, districtId: 'matale' },
  // North Western
  kurunegala: { x: 134, y: 468, lat: 7.4863, lng: 80.3647, districtId: 'kurunegala' },
  kuliyapitiya: { x: 96, y: 478, lat: 7.4688, lng: 80.0401, districtId: 'kurunegala' },
  pannala: { x: 84, y: 504, lat: 7.3269, lng: 80.0211, districtId: 'kurunegala' },
  dankotuwa: { x: 62, y: 508, lat: 7.2981, lng: 79.8825, districtId: 'puttalam' },
  polgahawela: { x: 122, y: 506, lat: 7.3333, lng: 80.3, districtId: 'kurunegala' },
  // Uva & Eastern
  badulla: { x: 274, y: 584, lat: 6.9934, lng: 81.055, districtId: 'badulla' },
  bandarawela: { x: 256, y: 614, lat: 6.8329, lng: 80.985, districtId: 'badulla' },
  welimada: { x: 248, y: 596, lat: 6.9006, lng: 80.9167, districtId: 'badulla' },
  monaragala: { x: 312, y: 632, lat: 6.8728, lng: 81.3507, districtId: 'monaragala' },
  wellawaya: { x: 280, y: 658, lat: 6.7369, lng: 81.1028, districtId: 'monaragala' },
  ampara: { x: 374, y: 532, lat: 7.2975, lng: 81.682, districtId: 'ampara' },
  pothuvil: { x: 394, y: 612, lat: 6.8736, lng: 81.8306, districtId: 'ampara' },
  trincomalee: { x: 298, y: 260, lat: 8.5874, lng: 81.2152, districtId: 'trincomalee' },
};

// Build exact calibrated map pins for any list of Authorized Megakem Hardware & Dealership Outlets
export function buildOutletPins(dealersList = LOYALTY_DEALERS) {
  const bucketCounts = {};
  return dealersList.map((dealer, idx) => {
    const cityKey = (dealer.city || '').toLowerCase().trim();
    const distKey = (dealer.districtName || '').toLowerCase().trim();
    const addrLower = (dealer.address || '').toLowerCase();

    let anchor = TOWN_ANCHORS[cityKey] || null;
    if (!anchor) {
      for (const [k, v] of Object.entries(TOWN_ANCHORS)) {
        if (k.length >= 5 && addrLower.includes(k)) {
          anchor = v;
          break;
        }
      }
    }
    if (!anchor) {
      anchor = TOWN_ANCHORS[distKey] || TOWN_ANCHORS.colombo;
    }

    const bKey = `${anchor.x}_${anchor.y}`;
    const n = bucketCounts[bKey] || 0;
    bucketCounts[bKey] = n + 1;

    // Gentle golden-angle spiral offset so co-located town outlets never stack invisibly
    let ox = 0;
    let oy = 0;
    if (n > 0) {
      const angle = n * 2.39996;
      const radius = Math.min(18, 3.2 + Math.sqrt(n) * 3.1);
      ox = Math.cos(angle) * radius;
      oy = Math.sin(angle) * radius;
    }

    return {
      ...dealer,
      num: String(idx + 1).padStart(2, '0'),
      x: Number((anchor.x + ox).toFixed(1)),
      y: Number((anchor.y + oy).toFixed(1)),
      lat: dealer.lat ? Number(dealer.lat) : anchor.lat,
      lng: dealer.lng ? Number(dealer.lng) : anchor.lng,
      districtId: anchor.districtId,
    };
  });
}

export const LOYALTY_OUTLET_PINS = buildOutletPins(LOYALTY_DEALERS);

export const DEALER_MAP_PINS = {
  Colombo: { num: '01', x: 58, y: 593, districtId: 'colombo', lat: 6.9022, lng: 79.8906, type: 'Head Office & Engineering Hub' },
};

// Official 5 Megakem Distribution Zones
const ZONE_MAP = {
  1: { name: 'Zone 01 — Western Metro', districts: ['colombo', 'gampaha'], fill: '#194da0' },
  2: { name: 'Zone 02 — Southern & Coastal', districts: ['kalutara', 'galle', 'matara', 'hambantota'], fill: '#0096d7' },
  3: { name: 'Zone 03 — Central, Uva & Sabaragamuwa', districts: ['kegalle', 'kandy', 'nuwara-eliya', 'ratnapura', 'badulla', 'monaragala', 'moneragala', 'ampara'], fill: '#94b828' },
  4: { name: 'Zone 04 — North Central, North Western & East', districts: ['puttalam', 'kurunegala', 'anuradhapura', 'polonnaruwa', 'matale', 'batticaloa'], fill: '#1e4273' },
  5: { name: 'Zone 05 — Northern & East Coast', districts: ['jaffna', 'kilinochchi', 'mullaitivu', 'mannar', 'vavuniya', 'trincomalee'], fill: '#38bdf8' },
};

function getDistrictZone(districtId) {
  const id = (districtId || '').toLowerCase();
  for (const [zKey, zVal] of Object.entries(ZONE_MAP)) {
    if (zVal.districts.includes(id)) return { id: Number(zKey), ...zVal };
  }
  return null;
}

const ACTIVE_DISTRICT_IDS = new Set(LOYALTY_OUTLET_PINS.map((p) => p.districtId));

const PRESETS = {
  island: { label: 'Full Island', x: 0, y: 0, w: BASE_W, h: BASE_H },
  western: { label: 'Western', x: 14, y: 505, w: 125, h: 220 },
  metro: { label: 'Colombo Metro', x: 26, y: 540, w: 78, h: 137 },
};

function clampCamera({ x, y, w, h }) {
  const cw = Math.max(BASE_W / MAX_ZOOM, Math.min(BASE_W / MIN_ZOOM, w));
  const ch = (cw / BASE_W) * BASE_H;
  const maxX = BASE_W - cw;
  const maxY = BASE_H - ch;
  return {
    x: Math.max(-20, Math.min(maxX + 20, x)),
    y: Math.max(-20, Math.min(maxY + 20, y)),
    w: cw,
    h: ch,
  };
}

export default function SriLankaChannelMap({
  outlets = LOYALTY_OUTLET_PINS,
  selectedOutlet,
  onSelectOutlet,
  focusTrigger = 0,
}) {
  const [cam, setCam] = useState(PRESETS.island);
  const [showZones, setShowZones] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, startCam: null });

  const zoom = BASE_W / cam.w;
  const scaleFactor = 1 / Math.pow(zoom, 0.78);

  const activePin = useMemo(
    () => outlets.find((o) => o.id === selectedOutlet?.id) || outlets[0],
    [outlets, selectedOutlet]
  );
  const hoveredOutlet = useMemo(
    () => outlets.find((o) => o.id === hoveredId) || null,
    [outlets, hoveredId]
  );
  const hoveredZoneInfo = hoveredDistrict ? getDistrictZone(hoveredDistrict.id) : null;

  // Smoothly focus camera when user clicks "Locate on Map" from the directory below
  useEffect(() => {
    if (!focusTrigger || !activePin) return;
    const targetW = BASE_W / 3.4;
    const targetH = (targetW / BASE_W) * BASE_H;
    setCam(
      clampCamera({
        x: activePin.x - targetW / 2,
        y: activePin.y - targetH / 2,
        w: targetW,
        h: targetH,
      })
    );
  }, [focusTrigger, activePin]);

  const zoomAtPoint = useCallback((factor, anchorX, anchorY) => {
    setCam((prev) => {
      const nextW = Math.max(BASE_W / MAX_ZOOM, Math.min(BASE_W / MIN_ZOOM, prev.w * factor));
      const nextH = (nextW / BASE_W) * BASE_H;
      const ratio = nextW / prev.w;
      const nextX = anchorX - (anchorX - prev.x) * ratio;
      const nextY = anchorY - (anchorY - prev.y) * ratio;
      return clampCamera({ x: nextX, y: nextY, w: nextW, h: nextH });
    });
  }, []);

  // Native non-passive wheel listener for smooth scroll-to-zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const delta = Math.max(-120, Math.min(120, e.deltaY));
      const factor = delta > 0 ? 1.14 : 0.88;

      setCam((prev) => {
        const anchorX = prev.x + relX * prev.w;
        const anchorY = prev.y + relY * prev.h;
        const nextW = Math.max(BASE_W / MAX_ZOOM, Math.min(BASE_W / MIN_ZOOM, prev.w * factor));
        const nextH = (nextW / BASE_W) * BASE_H;
        const ratio = nextW / prev.w;
        const nextX = anchorX - (anchorX - prev.x) * ratio;
        const nextY = anchorY - (anchorY - prev.y) * ratio;
        return clampCamera({ x: nextX, y: nextY, w: nextW, h: nextH });
      });
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startCam: cam,
    };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active || !svgRef.current) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.hypot(dx, dy) > 4) {
      d.moved = true;
      setIsDragging(true);
    }
    if (!d.moved) return;

    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = d.startCam.w / rect.width;
    const scaleY = d.startCam.h / rect.height;

    setCam(
      clampCamera({
        x: d.startCam.x - dx * scaleX,
        y: d.startCam.y - dy * scaleY,
        w: d.startCam.w,
        h: d.startCam.h,
      })
    );
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const viewBox = `${cam.x.toFixed(1)} ${cam.y.toFixed(1)} ${cam.w.toFixed(1)} ${cam.h.toFixed(1)}`;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative w-full h-[500px] sm:h-[580px] bg-gradient-to-br from-[#f2f8fd] via-[#f7fbff] to-[#ebf4fb] overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Blueprint Coordinate Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(13,68,108,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,68,108,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top-Left Camera Presets */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3.5 left-3.5 z-20 flex flex-wrap items-center gap-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 p-1 shadow-sm"
      >
        {Object.entries(PRESETS).map(([key, preset]) => {
          const isCurrent = Math.abs(cam.w - preset.w) < 6 && Math.abs(cam.x - preset.x) < 6;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setCam(preset)}
              className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[#0d446c] text-[#bdd630]'
                  : 'text-[#0d446c] hover:bg-slate-100'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Top-Right Zoom & Zone Controls */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5"
      >
        <button
          type="button"
          onClick={() => setShowZones((z) => !z)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm transition-all cursor-pointer ${
            showZones
              ? 'bg-[#0d446c] border-[#0d446c] text-[#bdd630]'
              : 'bg-white/95 border-slate-200 text-[#0d446c] hover:border-[#05c3f5]'
          }`}
        >
          <Layers className="w-3 h-3" />
          <span className="hidden sm:inline">Zones</span>
        </button>

        <div className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 p-0.5 shadow-sm">
          <button
            type="button"
            onClick={() => zoomAtPoint(0.75, cam.x + cam.w / 2, cam.y + cam.h / 2)}
            aria-label="Zoom in"
            className="p-1.5 rounded-full text-[#0d446c] hover:bg-slate-100 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <span className="px-1.5 font-mono text-[10px] font-extrabold text-[#0d446c] tabular-nums">
            {zoom.toFixed(1)}×
          </span>
          <button
            type="button"
            onClick={() => zoomAtPoint(1.33, cam.x + cam.w / 2, cam.y + cam.h / 2)}
            aria-label="Zoom out"
            className="p-1.5 rounded-full text-[#0d446c] hover:bg-slate-100 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setCam(PRESETS.island)}
            aria-label="Reset map view"
            className="p-1.5 rounded-full text-slate-500 hover:text-[#0d446c] hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Interactive Sri Lanka SVG Map */}
      <svg
        ref={svgRef}
        viewBox={viewBox}
        className="relative z-10 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="sl-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0d446c" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* District Polygons */}
        <g filter="url(#sl-shadow)">
          {SRI_LANKA_MAP.locations.map((loc) => {
            const id = loc.id.toLowerCase();
            const isActiveDist = ACTIVE_DISTRICT_IDS.has(id);
            const isSelectedDist = activePin?.districtId === id;
            const isHovered = hoveredDistrict?.id === loc.id;
            const zone = getDistrictZone(id);

            let fill = '#dbe8f4';
            if (isSelectedDist) {
              fill = '#0d446c';
            } else if (showZones && zone) {
              fill = isActiveDist ? zone.fill : `${zone.fill}55`;
            } else if (isActiveDist) {
              fill = '#194da0';
            }

            return (
              <path
                key={loc.id}
                d={loc.path}
                fill={fill}
                fillOpacity={isHovered ? 0.95 : isSelectedDist ? 0.96 : isActiveDist ? 0.82 : 0.45}
                stroke="#ffffff"
                strokeWidth={1.15 * scaleFactor}
                onMouseEnter={() => setHoveredDistrict(loc)}
                onMouseLeave={() => setHoveredDistrict(null)}
                className="transition-opacity duration-200"
              />
            );
          })}
        </g>

        {/* Subtle Island City Labels when zoomed out */}
        {zoom < 2.1 && (
          <g className="pointer-events-none select-none" fontFamily="Plus Jakarta Sans, sans-serif">
            {[
              { name: 'Jaffna', x: 96, y: 54 },
              { name: 'Anuradhapura', x: 185, y: 318 },
              { name: 'Trincomalee', x: 298, y: 244 },
              { name: 'Kurunegala', x: 132, y: 452 },
              { name: 'Kandy', x: 205, y: 514 },
              { name: 'Batticaloa', x: 372, y: 428 },
              { name: 'Galle', x: 124, y: 754 },
            ].map((lbl) => (
              <text
                key={lbl.name}
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                fontSize={10 * scaleFactor}
                fontWeight="700"
                fill="#0d446c"
                opacity="0.7"
              >
                {lbl.name}
              </text>
            ))}
          </g>
        )}

        {/* All 89 Verified Authorized Megakem Hardware & Dealership Outlet Pins */}
        <g>
          {outlets.map((outlet) => {
            const isSelected = activePin?.id === outlet.id;
            const isHovered = hoveredId === outlet.id;
            const rOuter = (isSelected ? 9.5 : isHovered ? 7.5 : 5.4) * scaleFactor;
            const rInner = (isSelected ? 4.8 : 2.9) * scaleFactor;

            return (
              <g
                key={outlet.id}
                transform={`translate(${outlet.x}, ${outlet.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!dragRef.current.moved && onSelectOutlet) {
                    onSelectOutlet(outlet);
                  }
                }}
                onMouseEnter={() => setHoveredId(outlet.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    r={rOuter * 1.9}
                    fill="#bdd630"
                    opacity="0.42"
                    className="animate-ping"
                    style={{ transformOrigin: '0px 0px', animationDuration: '2s' }}
                  />
                )}

                <circle
                  r={rOuter}
                  fill={isSelected ? '#bdd630' : isHovered ? '#05c3f5' : '#ffffff'}
                  stroke="#0d446c"
                  strokeWidth={(isSelected ? 2 : 1.35) * scaleFactor}
                />

                <circle
                  r={rInner}
                  fill={isSelected ? '#0d446c' : '#05c3f5'}
                />

                {/* Label Callout for Active or Hovered Outlet */}
                {(isSelected || isHovered) && (
                  <g transform={`translate(${12 * scaleFactor}, ${3.5 * scaleFactor})`} className="pointer-events-none">
                    <rect
                      x={-2 * scaleFactor}
                      y={-11 * scaleFactor}
                      width={(Math.min(26, outlet.name.length) * 6.2 + 18) * scaleFactor}
                      height={16 * scaleFactor}
                      rx={6 * scaleFactor}
                      fill={isSelected ? '#0d446c' : 'rgba(255,255,255,0.96)'}
                      stroke={isSelected ? '#bdd630' : '#0d446c'}
                      strokeWidth={0.9 * scaleFactor}
                    />
                    <text
                      x={5 * scaleFactor}
                      y={0.5 * scaleFactor}
                      fontSize={9 * scaleFactor}
                      fontWeight="800"
                      fill={isSelected ? '#bdd630' : '#0d446c'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {outlet.name.slice(0, 26)}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Bottom Live Readout & Scroll-to-Zoom Hint */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="inline-flex items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 px-3.5 py-2 shadow-sm text-[11px] max-w-full">
          {hoveredOutlet ? (
            <>
              <MapPin className="w-3.5 h-3.5 text-[#194da0] shrink-0" />
              <span className="font-extrabold text-[#0d446c] truncate">{hoveredOutlet.name}</span>
              <span className="text-slate-400">•</span>
              <span className="font-bold text-[#194da0] shrink-0">{hoveredOutlet.districtName}</span>
            </>
          ) : hoveredDistrict ? (
            <>
              <Radio className="w-3.5 h-3.5 text-[#05c3f5] shrink-0" />
              <span className="font-extrabold text-[#0d446c]">{hoveredDistrict.name} District</span>
              {hoveredZoneInfo && (
                <>
                  <span className="text-slate-400">•</span>
                  <span className="font-bold text-[#194da0] truncate">{hoveredZoneInfo.name}</span>
                </>
              )}
            </>
          ) : (
            <>
              <MapPin className="w-3.5 h-3.5 text-[#194da0] shrink-0" />
              <span className="font-extrabold text-[#0d446c] truncate">{activePin?.name}</span>
              <span className="text-slate-400">•</span>
              <span className="font-bold text-[#194da0] shrink-0">{activePin?.districtName}</span>
            </>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/95 border border-slate-200/80 px-3 py-1.5 text-[10px] font-bold text-slate-600 shadow-xs">
          <span>Scroll to zoom • Drag to pan</span>
        </div>
      </div>
    </div>
  );
}
