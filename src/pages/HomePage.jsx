import { lazy, Suspense } from 'react';
import HomeScrollShowcase from '../components/HomeScrollShowcase';
import { BRAND } from '../data/siteData';

const BuildingScrollTour = lazy(() => import('../components/BuildingScrollTour'));

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-[#041220]">
      {/* =====================================================================
          ACT 01: 420-FRAME REAL-MOTION HIGH-RISE SERVICES SCROLL TOUR
      ===================================================================== */}
      <Suspense
        fallback={
          <div className="fixed inset-0 z-[90] bg-[#041220] flex items-center justify-center">
            <div className="flex flex-col items-center gap-5">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[3px] border-white/10 border-t-[#05c3f5] border-r-[#bdd630] animate-spin" />
                <img
                  src={BRAND.logoWhite}
                  alt="Megakem"
                  className="w-16 h-16 object-contain drop-shadow-[0_4px_14px_rgba(5,195,245,0.3)]"
                />
              </div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-white/85">
                Loading Megakem…
              </span>
            </div>
          </div>
        }
      >
        <BuildingScrollTour />
      </Suspense>

      {/* =====================================================================
          ACTS 02–05: FULL-SCREEN SCROLL-DRIVEN HOME STORYTELLING
          02 Scale, About & Wardena Brand Hub
          03 Four Pillars Pinned Full-Bleed Stage
          04 Horizontal Scroll-Scrubbed Landmark Projects Cinema Gallery
          05 Global Alliances, Certifications & Executive Consultation Finale
      ===================================================================== */}
      <HomeScrollShowcase />
    </div>
  );
}
