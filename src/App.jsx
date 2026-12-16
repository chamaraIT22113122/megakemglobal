import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import { LanguageProvider } from './context/LanguageContext';
import { CompareProvider } from './context/CompareContext';
import { BRAND } from './data/siteData';
import { hydrateCmsFromRemote } from './data/cmsStore';

// Route-level code splitting (vercel-react-best-practices: bundle-dynamic-imports)
const AboutPage = lazy(() => import('./pages/AboutPage'));
const OurProductsPage = lazy(() => import('./pages/OurProductsPage'));
const OurServicesPage = lazy(() => import('./pages/OurServicesPage'));
const ProductCategoryPage = lazy(() => import('./pages/ProductCategoryPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const EngineeringPage = lazy(() => import('./pages/EngineeringPage'));
const MegakemLankaPage = lazy(() => import('./pages/MegakemLankaPage'));
const MegakemMaldivesPage = lazy(() => import('./pages/MegakemMaldivesPage'));
const SuppliersPage = lazy(() => import('./pages/SuppliersPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ChannelNetworkPage = lazy(() => import('./pages/ChannelNetworkPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const EstimatorPage = lazy(() => import('./pages/EstimatorPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));

function RouteLoader() {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-white/95 backdrop-blur-md">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-[3px] border-slate-200 border-t-[#194da0] border-r-[#05c3f5] animate-spin" />
          <img
            src={BRAND.logoColor}
            alt="Megakem"
            className="w-16 h-16 object-contain"
          />
        </div>
        <span className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#0d446c]">
          Loading Megakem…
        </span>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    hydrateCmsFromRemote();
  }, []);

  return (
    <LanguageProvider>
      <CompareProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about-us" element={<AboutPage />} />
              <Route path="/our-products" element={<OurProductsPage />} />
              <Route path="/our-services" element={<OurServicesPage />} />
              <Route path="/products/:slug" element={<ProductCategoryPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/megakem-engineering" element={<EngineeringPage />} />
              <Route path="/megakem-lanka" element={<MegakemLankaPage />} />
              <Route path="/maldives" element={<MegakemMaldivesPage />} />
              <Route path="/our-suppliers" element={<SuppliersPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/channel-network" element={<ChannelNetworkPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/contact-us" element={<ContactPage />} />
              <Route path="/estimator" element={<EstimatorPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
      </CompareProvider>
    </LanguageProvider>
  );
}
