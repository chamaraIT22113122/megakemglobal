import { useState } from 'react';
import { CloudRain, ShieldCheck, AlertTriangle, Activity } from 'lucide-react';

export default function MonsoonPhysicsLab() {
  const [rainIntensity, setRainIntensity] = useState(72); // 10 - 100%
  const [crackMm, setCrackMm] = useState(1.4); // 0.0 - 2.5 mm

  const seepageDepth = Math.min(92, Math.round(rainIntensity * 0.65 + crackMm * 14));
  const corrosionRisk =
    seepageDepth > 68 ? 'CRITICAL REBAR CORROSION' : seepageDepth > 38 ? 'ACTIVE DAMP SEEPAGE' : 'SURFACE ABSORPTION';
  const crackPx = Math.max(2, Math.round(crackMm * 8));

  return (
    <section className="py-20 lg:py-24 bg-[#f5f7fa] border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#194da0]">
              <span className="w-7 h-[2px] bg-[#bdd630]" />
              <span>Interactive Waterproofing Physics Lab</span>
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#051627] tracking-tight">
              Monsoon Pressure &amp; Crack-Bridging Simulator
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Drag the sliders below to test how unprotected concrete absorbs monsoon seepage versus a Megakem elastomeric waterproofing membrane.
            </p>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="rain-slider"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d446c]"
              >
                <CloudRain className="w-4 h-4 text-[#05c3f5]" />
                Monsoon Rainfall &amp; Ponding Pressure
              </label>
              <span className="font-mono text-xs font-extrabold text-[#194da0] tabular-nums">
                {rainIntensity}%
              </span>
            </div>
            <input
              id="rain-slider"
              type="range"
              min="10"
              max="100"
              value={rainIntensity}
              onChange={(e) => setRainIntensity(Number(e.target.value))}
              className="w-full accent-[#0d446c] cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-slate-400 mt-1">
              <span>Light Drizzle</span>
              <span>Colombo Monsoon</span>
              <span>Heavy Ponding</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="crack-slider"
                className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0d446c]"
              >
                <Activity className="w-4 h-4 text-[#bdd630]" />
                Thermal Substrate Crack Movement
              </label>
              <span className="font-mono text-xs font-extrabold text-[#194da0] tabular-nums">
                {crackMm.toFixed(1)} mm
              </span>
            </div>
            <input
              id="crack-slider"
              type="range"
              min="0"
              max="2.5"
              step="0.1"
              value={crackMm}
              onChange={(e) => setCrackMm(Number(e.target.value))}
              className="w-full accent-[#0d446c] cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-slate-400 mt-1">
              <span>0.0 mm Hairline</span>
              <span>1.2 mm Thermal</span>
              <span>2.5 mm Active Crack</span>
            </div>
          </div>
        </div>

        {/* Live Side-by-Side Concrete Cross-Section Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT: Unprotected Concrete */}
          <div className="rounded-[28px] bg-white border border-red-200/80 shadow-md overflow-hidden">
            <div className="bg-red-50/90 border-b border-red-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-700 font-extrabold text-sm">
                <AlertTriangle className="w-4 h-4" />
                Unprotected Concrete Slab
              </div>
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                {corrosionRisk}
              </span>
            </div>

            <div className="p-6">
              <svg viewBox="0 0 420 220" className="w-full h-52 rounded-2xl bg-slate-900">
                {/* Rain streaks */}
                {[50, 110, 170, 210, 250, 310, 370].map((rx, i) => (
                  <line
                    key={rx}
                    x1={rx}
                    y1={8 + (i % 3) * 8}
                    x2={rx - 8}
                    y2={30 + (rainIntensity / 100) * 32}
                    stroke="#38bdf8"
                    strokeWidth={1.5 + (rainIntensity / 100) * 1.5}
                    strokeLinecap="round"
                    opacity={0.45 + (rainIntensity / 100) * 0.5}
                  />
                ))}

                {/* Concrete Slab */}
                <rect x="20" y="72" width="380" height="128" rx="6" fill="#64748b" />

                {/* Seepage damp stain spreading downward */}
                <ellipse
                  cx="210"
                  cy={78 + seepageDepth * 0.65}
                  rx={42 + seepageDepth * 1.3}
                  ry={18 + seepageDepth * 0.72}
                  fill="#0369a1"
                  opacity={0.35 + (seepageDepth / 100) * 0.5}
                />

                {/* Widening Crack */}
                <polygon
                  points={`${210 - crackPx / 2},72 ${210 + crackPx / 2},72 214,132 206,132`}
                  fill="#0f172a"
                />

                {/* Rebar Steel Bars (Rust when seepage reaches them!) */}
                {[95, 155, 210, 265, 325].map((cx) => {
                  const rusted = seepageDepth > 45 && Math.abs(cx - 210) < 120;
                  return (
                    <circle
                      key={cx}
                      cx={cx}
                      cy="148"
                      r="9"
                      fill={rusted ? '#dc2626' : '#cbd5e1'}
                      stroke={rusted ? '#fca5a5' : '#475569'}
                      strokeWidth="2.5"
                    />
                  );
                })}
              </svg>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-semibold">Water Penetration Depth</span>
                <span className="font-mono font-extrabold text-red-600 tabular-nums">
                  {seepageDepth}% Slab Saturation
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  style={{ width: `${seepageDepth}%` }}
                  className="h-full bg-gradient-to-r from-amber-500 to-red-600 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Megakem Elastomeric Waterproofed Concrete */}
          <div className="rounded-[28px] bg-white border border-[#05c3f5]/40 shadow-md overflow-hidden">
            <div className="bg-[#0d446c] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-sm">
                <ShieldCheck className="w-4 h-4 text-[#bdd630]" />
                Megakem Elastomeric System
              </div>
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#bdd630]">
                0% PENETRATION • CRACK BRIDGED
              </span>
            </div>

            <div className="p-6">
              <svg viewBox="0 0 420 220" className="w-full h-52 rounded-2xl bg-[#041220]">
                {/* Rain streaks */}
                {[50, 110, 170, 210, 250, 310, 370].map((rx, i) => (
                  <line
                    key={rx}
                    x1={rx}
                    y1={8 + (i % 3) * 8}
                    x2={rx - 8}
                    y2={30 + (rainIntensity / 100) * 28}
                    stroke="#05c3f5"
                    strokeWidth={1.5 + (rainIntensity / 100) * 1.5}
                    strokeLinecap="round"
                    opacity={0.45 + (rainIntensity / 100) * 0.5}
                  />
                ))}

                {/* Beading hydrophobic water droplets sitting ON TOP of membrane */}
                {[80, 145, 210, 275, 340].map((bx) => (
                  <ellipse
                    key={bx}
                    cx={bx}
                    cy="62"
                    rx={6 + (rainIntensity / 100) * 4}
                    ry={4 + (rainIntensity / 100) * 2.5}
                    fill="#38bdf8"
                    opacity="0.9"
                  />
                ))}

                {/* Dry Concrete Slab */}
                <rect x="20" y="76" width="380" height="124" rx="6" fill="#64748b" />

                {/* Substrate Crack Beneath Intact Membrane */}
                <polygon
                  points={`${210 - crackPx / 2},76 ${210 + crackPx / 2},76 213,120 207,120`}
                  fill="#1e293b"
                />

                {/* Elastic Megakem Membrane stretching intact over the crack */}
                <path
                  d={`M 20 71 Q 210 ${71 + crackMm * 2.2} 400 71 L 400 78 Q 210 ${78 + crackMm * 2.2} 20 78 Z`}
                  fill="#bdd630"
                />
                <rect x="20" y="67" width="380" height="4" rx="2" fill="#05c3f5" />

                {/* Clean Uncorroded Steel Rebar */}
                {[95, 155, 210, 265, 325].map((cx) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy="148"
                    r="9"
                    fill="#e2e8f0"
                    stroke="#05c3f5"
                    strokeWidth="2.5"
                  />
                ))}
              </svg>

              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-semibold">Membrane Integrity &amp; Rebar Safety</span>
                <span className="font-mono font-extrabold text-emerald-600 tabular-nums">
                  100% Dry • 0% Seepage
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-[#05c3f5] to-[#bdd630]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
