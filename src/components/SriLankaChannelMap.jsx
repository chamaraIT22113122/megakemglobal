import { useState, useRef, useEffect, useCallback } from 'react';
import { ZoomIn, ZoomOut, MapPin, Layers, Radio, RotateCcw } from 'lucide-react';
import SRI_LANKA_MAP from '../data/sriLankaMapData';

const BASE_W = 450;
const BASE_H = 793;
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

// Exact calibrated SVG coordinates (viewBox 0 0 450 793) & district IDs
// for every Megakem Channel Network partner location
export const DEALER_MAP_PINS = {
  Colombo: { num: '01', x: 58, y: 593, districtId: 'colombo', lat: 6.9022, lng: 79.8906, type: 'Head Office & Engineering Hub' },
  Kelaniya: { num: '02', x: 64, y: 575, districtId: 'gampaha', lat: 6.9553, lng: 79.922, type: 'Engineering & Trade Partner' },
  Maharagama: { num: '03', x: 69, y: 604, districtId: 'colombo', lat: 6.848, lng: 79.9265, type: 'Authorized Paint & Chemical Center' },
  'Sangaraja Mawatha': { num: '04', x: 47, y: 583, districtId: 'colombo', lat: 6.9355, lng: 79.8588, type: 'Colombo-12 Metal & Hardware Hub' },
  Wattala: { num: '05', x: 54, y: 565, districtId: 'gampaha', lat: 6.9892, lng: 79.8917, type: 'Authorized Paint & Chemical Center' },
  Kaluthara: { num: '06', x: 70, y: 655, districtId: 'kalutara', lat: 6.5854, lng: 79.9607, type: 'Southern Coastal Distributor' },
  'Mount Lavinia': { num: '07', x: 50, y: 607, districtId: 'colombo', lat: 6.8301, lng: 79.863, type: 'Authorized Retail & Lime Store' },
  Mulleriyawa: { num: '08', x: 74, y: 586, districtId: 'colombo', lat: 6.9333, lng: 79.9333, type: 'Authorized Hardware & Supply Hub' },
};

// Official 5 Megakem Distribution Zones (from Megakem Loyalty App)
const ZONE_MAP = {
  1: { name: 'Zone 1 — Western Metro', districts: ['colombo', 'gampaha'], fill: '#194da0' },
  2: { name: 'Zone 2 — Southern & Coastal', districts: ['kalutara', 'galle', 'matara', 'hambantota'], fill: '#0096d7' },
  3: { name: 'Zone 3 — Central, Uva & Sabaragamuwa', districts: ['kegalle', 'kandy', 'nuwara-eliya', 'ratnapura', 'badulla', 'monaragala', 'moneragala', 'ampara'], fill: '#94b828' },
  4: { name: 'Zone 4 — North Central, North Western & East', districts: ['puttalam', 'kurunegala', 'anuradhapura', 'polonnaruwa', 'matale', 'batticaloa'], fill: '#1e4273' },
  5: { name: 'Zone 5 — Northern', districts: ['jaffna', 'kilinochchi', 'mullaitivu', 'mannar', 'vavuniya', 'trincomalee'], fill: '#38bdf8' },
};

function getDistrictZone(districtId) {
  const id = (districtId || '').toLowerCase();
  for (const [zKey, zVal] of Object.entries(ZONE_MAP)) {
    if (zVal.districts.includes(id)) return { id: Number(zKey), ...zVal };
  }
  return null;
}

const ACTIVE_DISTRICT_IDS = new Set(['colombo', 'gampaha', 'kalutara']);
const HEAD_OFFICE_PIN = DEALER_MAP_PINS.Colombo;

const PRESETS = {
  island: { label: 'Full Island', x: 0, y: 0, w: BASE_W, h: BASE_H },
  western: { label: 'Western', x: 14, y: 515, w: 120, h: 211 },
  metro: { label: 'Colombo Metro', x: 26, y: 540, w: 72, h: 127 },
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
  dealers = [],
  selectedDealer,
  onSelectDealer,
}) {
  const [cam, setCam] = useState(PRESETS.island);
  const [showZones, setShowZones] = useState(true);
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, startCam: null });

  const zoom = BASE_W / cam.w;
  const isZoomed = zoom > 1.35;
  const scaleFactor = 1 / Math.pow(zoom, 0.78);

  const selectedPin = DEALER_MAP_PINS[selectedDealer?.region];
  const hoveredDealer = dealers.find((d) => d.region === hoveredRegion);
  const hoveredZoneInfo = hoveredDistrict ? getDistrictZone(hoveredDistrict.id) : null;

  // Zoom centered around a given SVG point (anchorX, anchorY)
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

  // Native non-passive wheel listener so scroll-to-zoom works smoothly without scrolling the page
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

      // Smooth proportional zoom factor (works with mouse wheel & trackpad pinch)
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

  // Pointer drag-to-pan handlers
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

  const handleZoomStep = (direction) => {
    const centerX = cam.x + cam.w / 2;
    const centerY = cam.y + cam.h / 2;
    zoomAtPoint(direction === 'in' ? 0.72 : 1.38, centerX, centerY);
  };

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative h-full min-h-[450px] lg:min-h-[540px] bg-gradient-to-br from-[#eaf3fc] via-[#f7fbff] to-[#e0eefb] flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : isZoomed ? 'cursor-grab' : 'cursor-default'
      }`}
    >
      {/* Subtle architectural coordinate grid behind the island */}
      <div className="absolute inset-0 bg-light-grid opacity-60 pointer-events-none" />

      {/* Top Presets & 5-Zone Toggle */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 p-1 shadow-sm">
          {Object.entries(PRESETS).map(([key, preset]) => {
            const active = Math.abs(cam.w - preset.w) < 6 && Math.abs(cam.x - preset.x) < 12;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCam(preset)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                    : 'text-[#0d446c]/75 hover:text-[#0d446c]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowZones((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider border transition-all cursor-pointer shadow-xs ${
            showZones
              ? 'bg-[#0d446c] text-[#bdd630] border-[#0d446c]'
              : 'bg-white/95 text-[#0d446c] border-slate-200 hover:border-[#05c3f5]'
          }`}
        >
          <Layers className="w-3 h-3" />
          5 Zones {showZones ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Right-Side Interactive Scroll/Button Zoom Controls */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-1.5 shadow-md"
      >
        <button
          type="button"
          onClick={() => handleZoomStep('in')}
          title="Zoom In (or scroll up)"
          aria-label="Zoom in map"
          className="w-8 h-8 rounded-xl bg-[#f3f7fb] hover:bg-[#0d446c] text-[#0d446c] hover:text-[#bdd630] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <span className="font-mono text-[9px] font-extrabold text-[#0d446c] tabular-nums py-0.5">
          {zoom.toFixed(1)}×
        </span>
        <button
          type="button"
          onClick={() => handleZoomStep('out')}
          title="Zoom Out (or scroll down)"
          aria-label="Zoom out map"
          className="w-8 h-8 rounded-xl bg-[#f3f7fb] hover:bg-[#0d446c] text-[#0d446c] hover:text-[#bdd630] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        {isZoomed && (
          <button
            type="button"
            onClick={() => setCam(PRESETS.island)}
            title="Reset to Full Sri Lanka"
            aria-label="Reset map zoom"
            className="w-8 h-8 rounded-xl bg-[#bdd630]/25 hover:bg-[#bdd630] text-[#0d446c] flex items-center justify-center transition-colors cursor-pointer mt-0.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Official Sri Lanka 25-District SVG Map (from Megakem Loyalty Project) */}
      <svg
        ref={svgRef}
        viewBox={`${cam.x.toFixed(2)} ${cam.y.toFixed(2)} ${cam.w.toFixed(2)} ${cam.h.toFixed(2)}`}
        className="relative z-10 w-full max-w-[350px] sm:max-w-[400px] h-[390px] sm:h-[465px] drop-shadow-[0_22px_40px_rgba(13,68,108,0.2)]"
        role="img"
        aria-label="Interactive Sri Lanka 25-District Map with Megakem Channel Network pins"
      >
        {/* 25 Official Sri Lanka Districts */}
        <g>
          {SRI_LANKA_MAP.locations.map((loc) => {
            const isSelectedDistrict = selectedPin?.districtId === loc.id;
            const hasDealers = ACTIVE_DISTRICT_IDS.has(loc.id);
            const zone = getDistrictZone(loc.id);

            let fill = '#cfe0f0';
            if (isSelectedDistrict) {
              fill = '#0d446c';
            } else if (showZones && zone) {
              fill = hasDealers ? zone.fill : `${zone.fill}38`;
            } else if (hasDealers) {
              fill = '#194da0';
            }

            return (
              <path
                key={loc.id}
                id={loc.id}
                d={loc.path}
                fill={fill}
                stroke="#ffffff"
                strokeWidth={Math.max(0.3, 1.35 * scaleFactor)}
                onMouseEnter={() => setHoveredDistrict(loc)}
                onMouseLeave={() => setHoveredDistrict(null)}
                className="transition-colors duration-200 hover:opacity-90"
              >
                <title>{loc.name} District</title>
              </path>
            );
          })}
        </g>

        {/* Distribution Network Supply Lines from Head Office (Kotte) to each Dealer */}
        <g className="pointer-events-none">
          {dealers.map((dealer) => {
            const pin = DEALER_MAP_PINS[dealer.region];
            if (!pin || dealer.region === 'Colombo') return null;
            const isSelected = selectedDealer?.region === dealer.region;
            return (
              <line
                key={`line-${dealer.region}`}
                x1={HEAD_OFFICE_PIN.x}
                y1={HEAD_OFFICE_PIN.y}
                x2={pin.x}
                y2={pin.y}
                stroke={isSelected ? '#bdd630' : '#05c3f5'}
                strokeWidth={(isSelected ? 2.4 : 1.2) * scaleFactor}
                strokeDasharray={`${4 * scaleFactor} ${3 * scaleFactor}`}
                opacity={isSelected ? 0.95 : 0.45}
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
              { name: 'Trincomalee', x: 298, y: 260 },
              { name: 'Kurunegala', x: 128, y: 468 },
              { name: 'Kandy', x: 205, y: 530 },
              { name: 'Batticaloa', x: 372, y: 428 },
              { name: 'Galle', x: 126, y: 742 },
            ].map((lbl) => (
              <text
                key={lbl.name}
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                fontSize={10.5 * scaleFactor}
                fontWeight="700"
                fill="#0d446c"
                opacity="0.65"
              >
                {lbl.name}
              </text>
            ))}
          </g>
        )}

        {/* Exact Pinned Channel Network Locations */}
        <g>
          {dealers.map((dealer) => {
            const pin = DEALER_MAP_PINS[dealer.region];
            if (!pin) return null;
            const isSelected = selectedDealer?.region === dealer.region;
            const isHovered = hoveredRegion === dealer.region;
            const rOuter = (isSelected ? 11.5 : 8) * scaleFactor;
            const rInner = (isSelected ? 6.2 : 4.5) * scaleFactor;

            return (
              <g
                key={dealer.region}
                transform={`translate(${pin.x}, ${pin.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!dragRef.current.moved) {
                    onSelectDealer(dealer);
                  }
                }}
                onMouseEnter={() => setHoveredRegion(dealer.region)}
                onMouseLeave={() => setHoveredRegion(null)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    r={rOuter * 1.75}
                    fill="#bdd630"
                    opacity="0.38"
                    className="animate-ping"
                    style={{ transformOrigin: '0px 0px', animationDuration: '2s' }}
                  />
                )}

                <circle
                  r={rOuter}
                  fill={isSelected ? '#bdd630' : isHovered ? '#05c3f5' : '#ffffff'}
                  stroke="#0d446c"
                  strokeWidth={2 * scaleFactor}
                />

                <circle
                  r={rInner}
                  fill={isSelected ? '#0d446c' : '#05c3f5'}
                />

                {/* Label Callout when Zoomed (>=1.8x) or Selected */}
                {(zoom >= 1.8 || isSelected) && (
                  <g transform={`translate(${14 * scaleFactor}, ${3.5 * scaleFactor})`}>
                    <rect
                      x={-2 * scaleFactor}
                      y={-11 * scaleFactor}
                      width={(dealer.region.length * 6.8 + 26) * scaleFactor}
                      height={16 * scaleFactor}
                      rx={6 * scaleFactor}
                      fill={isSelected ? '#0d446c' : 'rgba(255,255,255,0.95)'}
                      stroke={isSelected ? '#bdd630' : '#0d446c'}
                      strokeWidth={0.9 * scaleFactor}
                    />
                    <text
                      x={4 * scaleFactor}
                      y={0.5 * scaleFactor}
                      fontSize={9.5 * scaleFactor}
                      fontWeight="800"
                      fill={isSelected ? '#bdd630' : '#0d446c'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {pin.num} · {dealer.region}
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
          {hoveredDealer ? (
            <>
              <MapPin className="w-3.5 h-3.5 text-[#194da0] shrink-0" />
              <span className="font-extrabold text-[#0d446c] truncate">{hoveredDealer.company}</span>
              <span className="text-slate-400">•</span>
              <span className="font-bold text-[#194da0] shrink-0">{hoveredDealer.region}</span>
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
              <span className="font-extrabold text-[#0d446c] truncate">{selectedDealer?.company}</span>
              <span className="text-slate-400">•</span>
              <span className="font-bold text-[#194da0] shrink-0">{selectedDealer?.region}</span>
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
