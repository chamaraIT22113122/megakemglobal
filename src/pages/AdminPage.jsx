import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Briefcase,
  Building2,
  Inbox,
  Settings,
  Plus,
  Trash2,
  LogOut,
  Lock,
  CheckCircle2,
  Eye,
  EyeOff,
  Download,
  RotateCcw,
  ArrowUpRight,
  Upload,
  SlidersHorizontal,
  Star,
  Search,
  Sparkles,
  MapPin,
  Pencil,
} from 'lucide-react';
import { BRAND, PROJECTS } from '../data/siteData';
import { DRIVE_PROJECTS } from './ProjectsPage';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { getAllProducts, getAllProductsIncludingHidden } from '../data/productCatalog';
import { getProductCutout } from '../data/cutoutMap';
import AdminProductEditorModal from '../components/AdminProductEditorModal';
import {
  getCustomProducts,
  addCustomProduct,
  deleteCustomProduct,
  deleteProduct,
  restoreProduct,
  getProductOverrides,
  resetProductOverride,
  toggleProductHidden,
  toggleProductFeatured,
  getCareers,
  addCareer,
  toggleCareerActive,
  deleteCareer,
  getCustomProjects,
  addCustomProject,
  deleteCustomProject,
  mergeManagedProjects,
  saveProject,
  deleteProject,
  restoreProject,
  resetProject,
  mergeManagedDealers,
  addCustomDealer,
  saveDealer,
  deleteDealer,
  restoreDealer,
  resetDealer,
  getSubmissions,
  updateSubmissionStatus,
  deleteSubmission,
  isAdminLoggedIn,
  setAdminLoggedIn,
  exportAllCmsJson,
  importAllCmsJson,
  resetAllCmsData,
  subscribeCms,
} from '../data/cmsStore';

const SRI_LANKA_DISTRICTS = [
  'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya',
  'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar',
  'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee',
  'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla',
  'Moneragala', 'Ratnapura', 'Kegalle',
];

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'projects', label: 'Projects', icon: Building2 },
  { id: 'careers', label: 'Careers', icon: Briefcase },
  { id: 'inbox', label: 'Inbox & CVs', icon: Inbox },
  { id: 'settings', label: 'Backup & Settings', icon: Settings },
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(isAdminLoggedIn());
  const [email, setEmail] = useState('admin@megakemglobal.com');
  const [password, setPassword] = useState('Megakem@2026');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState('');

  // Reactive CMS state
  const [customProducts, setCustomProducts] = useState(getCustomProducts());
  const [productOverrides, setProductOverrides] = useState(getProductOverrides());
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogFilter, setCatalogFilter] = useState('all');
  const [editingProductId, setEditingProductId] = useState(null);
  const [careers, setCareers] = useState(getCareers());
  const [customProjects, setCustomProjects] = useState(getCustomProjects());
  const [submissions, setSubmissions] = useState(getSubmissions());
  const [inboxFilter, setInboxFilter] = useState('All');

  // New Product form
  const [prodForm, setProdForm] = useState({
    name: '',
    categorySlug: PRODUCT_CATEGORIES[0].slug,
    packSize: '25 kg Bag',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    tdsUrl: '',
    image: '',
    description: '',
  });

  // New Career form
  const [jobForm, setJobForm] = useState({
    title: '',
    company: 'Megakem Engineering (Pvt) Ltd',
    department: 'Engineering',
    location: 'Colombo, Sri Lanka',
    type: 'Full-Time',
    experience: '2–5 Years',
    summary: '',
    responsibilitiesText: '',
    requirementsText: '',
  });

  // New / Edit Project form
  const [projForm, setProjForm] = useState({
    name: '',
    tag: 'Waterproofing & Structural',
    region: 'Sri Lanka',
    scope: '',
    image: '',
  });
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectSearch, setProjectSearch] = useState('');

  // New / Edit Location (Dealer Outlet) form
  const [locForm, setLocForm] = useState({
    name: '',
    districtName: 'Colombo',
    city: '',
    zone: 'Zone 01',
    address: '',
    phone: '',
  });
  const [editingDealerId, setEditingDealerId] = useState(null);
  const [locationSearch, setLocationSearch] = useState('');
  const [cmsTick, setCmsTick] = useState(0);

  const refreshState = () => {
    setCustomProducts(getCustomProducts());
    setProductOverrides(getProductOverrides());
    setCareers(getCareers());
    setCustomProjects(getCustomProjects());
    setSubmissions(getSubmissions());
    setCmsTick((n) => n + 1);
  };

  useEffect(() => {
    document.title = 'MEGAKEM Admin Console — CMS & Operations';
    return subscribeCms(refreshState);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === 'admin@megakemglobal.com' &&
      password.trim() === 'Megakem@2026'
    ) {
      setAdminLoggedIn(true);
      setAuthed(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use admin@megakemglobal.com / Megakem@2026');
    }
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setAuthed(false);
  };

  const handleFileToDataUrl = (file, cb) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;
    const cat = PRODUCT_CATEGORIES.find((c) => c.slug === prodForm.categorySlug) || PRODUCT_CATEGORIES[0];
    addCustomProduct({
      name: prodForm.name.trim(),
      category: cat.shortTitle,
      categorySlug: cat.slug,
      packSize: prodForm.packSize.trim() || 'Standard Pack',
      colors: prodForm.colors.trim() || 'Standard',
      origin: prodForm.origin.trim() || 'Made in Sri Lanka',
      tdsUrl: prodForm.tdsUrl.trim() || null,
      image: prodForm.image.trim() || cat.heroImage,
      hasProductPhoto: Boolean(prodForm.image.trim()),
      description: prodForm.description.trim(),
    });
    setProdForm({
      name: '',
      categorySlug: PRODUCT_CATEGORIES[0].slug,
      packSize: '25 kg Bag',
      colors: 'Grey',
      origin: 'Made in Sri Lanka',
      tdsUrl: '',
      image: '',
      description: '',
    });
    refreshState();
    showToast('New product published live to /our-products!');
  };

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!jobForm.title.trim()) return;
    addCareer({
      title: jobForm.title.trim(),
      company: jobForm.company,
      department: jobForm.department,
      location: jobForm.location.trim(),
      type: jobForm.type,
      experience: jobForm.experience.trim(),
      summary: jobForm.summary.trim(),
      responsibilities: jobForm.responsibilitiesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      requirements: jobForm.requirementsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setJobForm({
      title: '',
      company: 'Megakem Engineering (Pvt) Ltd',
      department: 'Engineering',
      location: 'Colombo, Sri Lanka',
      type: 'Full-Time',
      experience: '2–5 Years',
      summary: '',
      responsibilitiesText: '',
      requirementsText: '',
    });
    refreshState();
    showToast('New career opening published live to /careers!');
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projForm.name.trim()) return;
    const payload = {
      name: projForm.name.trim(),
      tag: projForm.tag.trim() || 'Landmark Project',
      region: projForm.region || 'Sri Lanka',
      scope: projForm.scope.trim(),
      image: projForm.image.trim() || '/assets/images/services/00-aerial-drone-full-building.jpg',
    };
    if (editingProjectId) {
      saveProject(editingProjectId, payload);
      setEditingProjectId(null);
      showToast(`Updated project "${payload.name}" live on /projects!`);
    } else {
      addCustomProject(payload);
      showToast('New project published live to /projects!');
    }
    setProjForm({
      name: '',
      tag: 'Waterproofing & Structural',
      region: 'Sri Lanka',
      scope: '',
      image: '',
    });
    refreshState();
  };

  const handleSaveLocation = (e) => {
    e.preventDefault();
    if (!locForm.name.trim()) return;
    const dist = locForm.districtName || 'Colombo';
    const payload = {
      name: locForm.name.trim(),
      districtName: dist,
      districtId: dist.toLowerCase().replace(/\s+/g, '-'),
      city: locForm.city.trim() || dist,
      zone: locForm.zone || 'Zone 01',
      address: locForm.address.trim() || `${locForm.city.trim() || dist}, Sri Lanka`,
      phone: locForm.phone.trim() || '',
    };
    if (editingDealerId) {
      saveDealer(editingDealerId, payload);
      setEditingDealerId(null);
      showToast(`Updated location "${payload.name}" live on Map & Directory!`);
    } else {
      addCustomDealer(payload);
      showToast(`Added "${payload.name}" to Sri Lanka Map & Directory!`);
    }
    setLocForm({
      name: '',
      districtName: 'Colombo',
      city: '',
      zone: 'Zone 01',
      address: '',
      phone: '',
    });
    refreshState();
  };

  const handleExportJson = () => {
    const blob = new Blob([exportAllCmsJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `megakem-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // =========================================================================
  // LOGIN SCREEN
  // =========================================================================
  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0d446c] via-[#0e4273] to-[#194da0] flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-md rounded-[30px] bg-white shadow-2xl overflow-hidden border border-white/20">
          <div className="p-8 sm:p-10 space-y-6">
            <div className="text-center space-y-2">
              <img
                src={BRAND.logoColor}
                alt="MEGAKEM"
                className="h-14 w-auto mx-auto object-contain"
              />
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#194da0] pt-2">
                Executive Content Management
              </div>
              <h1 className="text-2xl font-extrabold text-[#0d446c]">Admin Panel Sign In</h1>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0d446c] mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                />
              </div>

              {authError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0d446c] py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-[#194da0] transition-colors cursor-pointer shadow-lg"
              >
                <Lock className="w-3.5 h-3.5 text-[#bdd630]" />
                Access Admin Console
              </button>
            </form>

            <div className="rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-3.5 text-[11px] text-slate-600 text-center">
              Demo Credentials: <strong className="text-[#0d446c]">admin@megakemglobal.com</strong> /{' '}
              <strong className="text-[#0d446c]">Megakem@2026</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalProductsCount = getAllProducts().length;
  const activeCareersCount = careers.filter((c) => c.active !== false).length;
  const totalProjectsCount = PROJECTS.length + 4 + customProjects.length;
  const newSubmissionsCount = submissions.filter((s) => s.status === 'New').length;

  const filteredSubmissions = submissions.filter((s) => {
    if (inboxFilter === 'All') return true;
    return s.type === inboxFilter;
  });

  // =========================================================================
  // MAIN ADMIN WORKSPACE
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#f3f7fb] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="rounded-2xl bg-[#0d446c] text-white p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div>
            <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#bdd630]">
              Megakem Global • Live CMS
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5">
              Executive Administration Panel
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
            >
              View Live Site <ArrowUpRight className="w-3.5 h-3.5 text-[#bdd630]" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#bdd630] px-4 py-2 text-xs font-extrabold text-[#0d446c] hover:bg-[#cbe33c] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Toast Banner */}
        {toast && (
          <div className="mb-5 rounded-2xl bg-[#0d446c] text-white px-5 py-3.5 flex items-center gap-2.5 text-xs font-bold shadow-lg border border-[#bdd630]/50">
            <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar bg-white rounded-2xl border border-slate-200/90 p-2.5 shadow-xs">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isSelected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center justify-between gap-2.5 rounded-xl px-4 py-3 text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 lg:shrink ${
                    isSelected
                      ? 'bg-[#0d446c] text-white shadow-md'
                      : 'text-[#0d446c]/80 hover:bg-[#f3f7fb]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#bdd630]' : 'text-[#194da0]'}`} />
                    {t.label}
                  </span>
                  {t.id === 'inbox' && newSubmissionsCount > 0 && (
                    <span className="rounded-full bg-[#bdd630] text-[#0d446c] px-2 py-0.5 text-[10px] font-extrabold">
                      {newSubmissionsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Products', value: totalProductsCount, tab: 'products' },
                    { label: 'Active Careers', value: activeCareersCount, tab: 'careers' },
                    { label: 'Landmark Projects', value: totalProjectsCount, tab: 'projects' },
                    { label: 'Inbox & CVs', value: submissions.length, tab: 'inbox' },
                  ].map((kpi) => (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={() => setActiveTab(kpi.tab)}
                      className="rounded-2xl bg-white border border-slate-200/90 p-5 text-left hover:border-[#194da0] hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {kpi.label}
                      </div>
                      <div className="mt-2 text-3xl font-extrabold text-[#0d446c] tabular-nums">
                        {kpi.value}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4">
                  <h2 className="text-lg font-extrabold text-[#0d446c]">Quick Management Actions</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Every product, career opening, or project added here updates the live Megakem website immediately across <code className="text-[#194da0]">/our-products</code>, <code className="text-[#194da0]">/product/:id</code>, <code className="text-[#194da0]">/careers</code>, and <code className="text-[#194da0]">/projects</code>. All website inquiries and job applications automatically arrive in your Inbox.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('products')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#194da0] cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#bdd630]" /> Add New Product
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('careers')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#bdd630] px-5 py-2.5 text-xs font-extrabold text-[#0d446c] hover:bg-[#cbe33c] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Post Career Opening
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="inline-flex items-center gap-2 rounded-full border border-[#0d446c]/25 px-5 py-2.5 text-xs font-extrabold text-[#0d446c] hover:bg-[#f3f7fb] cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#194da0]" /> Add Landmark Project
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. PRODUCTS MANAGER TAB (ADVANCED FULL-CATALOG CUSTOMIZER) */}
            {activeTab === 'products' && (() => {
              const allCatalog = getAllProductsIncludingHidden();
              const q = catalogSearch.trim().toLowerCase();
              const filteredCatalog = allCatalog.filter((p) => {
                const matchFilter =
                  (catalogFilter === 'all' && !p.deleted) ||
                  (catalogFilter === 'customized' && !p.deleted && Boolean(productOverrides[p.id] || p.isCustom)) ||
                  (catalogFilter === 'featured' && !p.deleted && Boolean(p.featured)) ||
                  (catalogFilter === 'hidden' && !p.deleted && Boolean(p.hidden)) ||
                  (catalogFilter === 'deleted' && Boolean(p.deleted));
                const matchSearch =
                  !q ||
                  p.name.toLowerCase().includes(q) ||
                  (p.category && p.category.toLowerCase().includes(q));
                return matchFilter && matchSearch;
              });
              const deletedCount = allCatalog.filter((p) => p.deleted).length;
              const customizedCount = Object.keys(productOverrides).length + customProducts.length;

              return (
              <div className="space-y-6">
                {/* Full-Catalog Advanced Product Customizer */}
                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-5 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#194da0]">
                        <Sparkles className="w-3.5 h-3.5 text-[#bdd630]" />
                        Advanced Catalog Customizer
                      </div>
                      <h2 className="text-lg font-extrabold text-[#0d446c] mt-0.5">
                        Customize Any Product ({allCatalog.length} Total • {customizedCount} Customized)
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Edit images, pack sizes, color swatches, technical specs, advantages, zones, or 4-step methodology on any product — live on the website without modifying Loyalty DB.
                      </p>
                    </div>
                    <Link
                      to="/our-products"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f7fb] border border-slate-200 px-4 py-2 text-xs font-extrabold text-[#0d446c] hover:border-[#194da0] shrink-0 self-start"
                    >
                      Live Catalog <ArrowUpRight className="w-3.5 h-3.5 text-[#194da0]" />
                    </Link>
                  </div>

                  {/* Search + Filter Pills */}
                  <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                    <div className="relative flex-1 max-w-md">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={catalogSearch}
                        onChange={(e) => setCatalogSearch(e.target.value)}
                        placeholder="Search any of the 77+ products to customize..."
                        className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: 'all', label: `All (${allCatalog.length - deletedCount})` },
                        { id: 'customized', label: `Customized (${customizedCount})` },
                        { id: 'featured', label: 'Featured' },
                        { id: 'hidden', label: 'Hidden' },
                        { id: 'deleted', label: `Deleted (${deletedCount})` },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setCatalogFilter(f.id)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-extrabold cursor-pointer transition-colors ${
                            catalogFilter === f.id
                              ? 'bg-[#0d446c] text-[#bdd630]'
                              : 'bg-[#f3f7fb] text-slate-600 border border-slate-200 hover:text-[#0d446c]'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Product Rows */}
                  <div className="max-h-[430px] overflow-y-auto pr-1 space-y-2">
                    {filteredCatalog.map((p) => {
                      const isOverridden = Boolean(productOverrides[p.id]);
                      return (
                        <div
                          key={p.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${
                            p.hidden
                              ? 'bg-rose-50/50 border-rose-200/80 opacity-75'
                              : isOverridden
                              ? 'bg-[#f4f9ff] border-[#05c3f5]/50'
                              : 'bg-[#f8fafd] border-slate-200/80 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={getProductCutout(p.image)}
                              alt={p.name}
                              className="w-11 h-11 rounded-lg object-contain bg-white border border-slate-200 p-1 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs sm:text-sm font-extrabold text-[#0d446c] truncate">
                                  {p.name}
                                </span>
                                {p.featured && (
                                  <span className="rounded-full bg-[#bdd630] text-[#041220] px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                    Featured
                                  </span>
                                )}
                                {isOverridden && (
                                  <span className="rounded-full bg-[#194da0] text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                    Edited
                                  </span>
                                )}
                                {p.hidden && (
                                  <span className="rounded-full bg-rose-600 text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                    Hidden
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {p.category} • {p.packSize || 'Standard Pack'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                            <button
                              type="button"
                              onClick={() => setEditingProductId(p.id)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-3.5 py-1.5 text-[11px] font-extrabold text-white cursor-pointer transition-colors"
                            >
                              <SlidersHorizontal className="w-3 h-3 text-[#bdd630]" />
                              Customize
                            </button>
                            <button
                              type="button"
                              title={p.featured ? 'Remove from Featured' : 'Pin as Featured'}
                              onClick={() => {
                                toggleProductFeatured(p.id);
                                refreshState();
                                showToast(p.featured ? `Unfeatured ${p.name}` : `Featured ${p.name} on top!`);
                              }}
                              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                                p.featured
                                  ? 'bg-[#bdd630] border-[#bdd630] text-[#041220]'
                                  : 'bg-white border-slate-200 text-slate-500 hover:text-[#0d446c]'
                              }`}
                            >
                              <Star className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              title={p.hidden ? 'Show on Website' : 'Hide from Website'}
                              onClick={() => {
                                toggleProductHidden(p.id);
                                refreshState();
                                showToast(p.hidden ? `${p.name} is now visible` : `${p.name} hidden from public catalog`);
                              }}
                              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-[#0d446c] cursor-pointer"
                            >
                              {p.hidden ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            {isOverridden && !p.deleted && (
                              <button
                                type="button"
                                title="Reset to factory default"
                                onClick={() => {
                                  resetProductOverride(p.id);
                                  refreshState();
                                  showToast(`Reset ${p.name} to default`);
                                }}
                                className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-600 hover:bg-amber-50 cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {p.deleted ? (
                              <button
                                type="button"
                                title="Restore product to website"
                                onClick={() => {
                                  restoreProduct(p.id);
                                  refreshState();
                                  showToast(`Restored ${p.name} to live catalog`);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" /> Restore
                              </button>
                            ) : (
                              <button
                                type="button"
                                title={`Delete ${p.name}`}
                                onClick={() => {
                                  if (!window.confirm(`Delete "${p.name}" from the website catalog?`)) return;
                                  deleteProduct(p.id);
                                  refreshState();
                                  showToast(`Deleted ${p.name}`);
                                }}
                                className="p-1.5 rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <form
                  onSubmit={handleAddProduct}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-5 shadow-xs"
                >
                  <h2 className="text-lg font-extrabold text-[#0d446c]">Add New Product to Catalog</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Product Name *</label>
                      <input
                        type="text"
                        required
                        value={prodForm.name}
                        onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                        placeholder="e.g. Megakem FlexiShield 600"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Category *</label>
                      <select
                        value={prodForm.categorySlug}
                        onChange={(e) => setProdForm({ ...prodForm, categorySlug: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none bg-white"
                      >
                        {PRODUCT_CATEGORIES.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Pack Size</label>
                      <input
                        type="text"
                        value={prodForm.packSize}
                        onChange={(e) => setProdForm({ ...prodForm, packSize: e.target.value })}
                        placeholder="e.g. 20 kg Pail / 36 kg Set"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Color / Finish</label>
                      <input
                        type="text"
                        value={prodForm.colors}
                        onChange={(e) => setProdForm({ ...prodForm, colors: e.target.value })}
                        placeholder="e.g. Grey / White"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Origin / Brand</label>
                      <input
                        type="text"
                        value={prodForm.origin}
                        onChange={(e) => setProdForm({ ...prodForm, origin: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">TDS PDF URL (Optional)</label>
                      <input
                        type="url"
                        value={prodForm.tdsUrl}
                        onChange={(e) => setProdForm({ ...prodForm, tdsUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">
                        Product Image URL or Upload Photo
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={prodForm.image}
                          onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                          placeholder="Paste image URL or upload file →"
                          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        />
                        <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3f7fb] border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0d446c] hover:border-[#194da0] cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5 text-[#194da0]" />
                          Upload Image
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileToDataUrl(e.target.files?.[0], (url) =>
                                setProdForm((prev) => ({ ...prev, image: url }))
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Technical Description</label>
                      <textarea
                        rows={3}
                        value={prodForm.description}
                        onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                        placeholder="Enter technical overview, key properties, and recommended substrates..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#bdd630]" /> Publish Product
                  </button>
                </form>

                {/* Custom Products List */}
                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#0d446c]">
                      Admin-Added Products ({customProducts.length})
                    </h3>
                    <Link to="/our-products" className="text-xs font-bold text-[#194da0] hover:underline">
                      View All {totalProductsCount} Products →
                    </Link>
                  </div>
                  {customProducts.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No custom products added yet. All {totalProductsCount} built-in Megakem products are live.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {customProducts.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between gap-4 rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-3.5"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-12 h-12 rounded-lg object-contain bg-white border border-slate-200 p-1 shrink-0"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/product/${p.id}`}
                                className="text-sm font-extrabold text-[#0d446c] hover:text-[#194da0] truncate block"
                              >
                                {p.name}
                              </Link>
                              <div className="text-[11px] text-slate-500">
                                {p.category} • {p.packSize}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              deleteCustomProduct(p.id);
                              refreshState();
                              showToast(`Removed ${p.name}`);
                            }}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                            aria-label={`Delete ${p.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              );
            })()}

            {/* 3. CAREERS MANAGER TAB */}
            {activeTab === 'careers' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddJob}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4"
                >
                  <h2 className="text-lg font-extrabold text-[#0d446c]">Post New Career Opening</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Job Title *</label>
                      <input
                        type="text"
                        required
                        value={jobForm.title}
                        onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                        placeholder="e.g. Senior Waterproofing Project Manager"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Company</label>
                      <select
                        value={jobForm.company}
                        onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option>Megakem Engineering (Pvt) Ltd</option>
                        <option>Megakem Lanka (Pvt) Ltd</option>
                        <option>Megakem Maldives</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Department</label>
                      <select
                        value={jobForm.department}
                        onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option>Engineering</option>
                        <option>Sales & Commercial</option>
                        <option>Manufacturing & R&D</option>
                        <option>Operations</option>
                        <option>Finance & Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Location</label>
                      <input
                        type="text"
                        value={jobForm.location}
                        onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Employment Type</label>
                      <input
                        type="text"
                        value={jobForm.type}
                        onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Experience</label>
                      <input
                        type="text"
                        value={jobForm.experience}
                        onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Role Summary</label>
                      <textarea
                        rows={2}
                        value={jobForm.summary}
                        onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">
                        Key Responsibilities (1 per line)
                      </label>
                      <textarea
                        rows={3}
                        value={jobForm.responsibilitiesText}
                        onChange={(e) => setJobForm({ ...jobForm, responsibilitiesText: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">
                        Requirements (1 per line)
                      </label>
                      <textarea
                        rows={3}
                        value={jobForm.requirementsText}
                        onChange={(e) => setJobForm({ ...jobForm, requirementsText: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#bdd630]" /> Publish Career Opening
                  </button>
                </form>

                {/* Active / Paused Careers List */}
                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-extrabold text-[#0d446c]">
                      All Career Openings ({careers.length})
                    </h3>
                    <Link to="/careers" className="text-xs font-bold text-[#194da0] hover:underline">
                      View Live Careers Page →
                    </Link>
                  </div>
                  {careers.map((job) => (
                    <div
                      key={job.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[#0d446c]">{job.title}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              job.active !== false
                                ? 'bg-[#bdd630]/30 text-[#0d446c]'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {job.active !== false ? 'Active' : 'Paused'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {job.company} • {job.department} • {job.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            toggleCareerActive(job.id);
                            refreshState();
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#0d446c] hover:border-[#194da0] cursor-pointer"
                        >
                          {job.active !== false ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          {job.active !== false ? 'Pause' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteCareer(job.id);
                            refreshState();
                            showToast(`Deleted ${job.title}`);
                          }}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3B. LOCATIONS & DEALER OUTLETS MANAGER TAB */}
            {activeTab === 'locations' && (() => {
              const allLocations = mergeManagedDealers(LOYALTY_DEALERS, { includeDeleted: true });
              const lq = locationSearch.trim().toLowerCase();
              const filteredLocs = allLocations.filter(
                (d) =>
                  !lq ||
                  (d.name || '').toLowerCase().includes(lq) ||
                  (d.districtName || '').toLowerCase().includes(lq) ||
                  (d.city || '').toLowerCase().includes(lq) ||
                  (d.address || '').toLowerCase().includes(lq) ||
                  (d.zone || '').toLowerCase().includes(lq)
              );
              const activeLocCount = allLocations.filter((d) => !d.deleted).length;

              return (
                <div className="space-y-6">
                  <form
                    onSubmit={handleSaveLocation}
                    className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-lg font-extrabold text-[#0d446c]">
                          {editingDealerId ? 'Edit Outlet Location' : 'Add Dealer / Outlet Location'}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Locations added or edited here appear immediately on the interactive Sri Lanka Map &amp; Directory on /channel-network (website-only, never modifies Loyalty DB).
                        </p>
                      </div>
                      {editingDealerId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDealerId(null);
                            setLocForm({ name: '', districtName: 'Colombo', city: '', zone: 'Zone 01', address: '', phone: '' });
                          }}
                          className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">Hardware / Outlet Name *</label>
                        <input
                          type="text"
                          required
                          value={locForm.name}
                          onChange={(e) => setLocForm({ ...locForm, name: e.target.value })}
                          placeholder="e.g. Lanka Builders Hardware"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">District *</label>
                        <select
                          value={locForm.districtName}
                          onChange={(e) => setLocForm({ ...locForm, districtName: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        >
                          {SRI_LANKA_DISTRICTS.map((dist) => (
                            <option key={dist} value={dist}>
                              {dist}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">City / Town</label>
                        <input
                          type="text"
                          value={locForm.city}
                          onChange={(e) => setLocForm({ ...locForm, city: e.target.value })}
                          placeholder="e.g. Maharagama, Kandy, Galle"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">Supply Zone</label>
                        <select
                          value={locForm.zone}
                          onChange={(e) => setLocForm({ ...locForm, zone: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        >
                          {['Zone 01', 'Zone 02', 'Zone 03', 'Zone 04', 'Zone 05'].map((z) => (
                            <option key={z} value={z}>
                              {z}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">Phone (Optional)</label>
                        <input
                          type="text"
                          value={locForm.phone}
                          onChange={(e) => setLocForm({ ...locForm, phone: e.target.value })}
                          placeholder="07X XXX XXXX"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0d446c] mb-1">Full Address</label>
                        <input
                          type="text"
                          value={locForm.address}
                          onChange={(e) => setLocForm({ ...locForm, address: e.target.value })}
                          placeholder="No. 45, High Level Rd, Maharagama"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#bdd630]" />
                      {editingDealerId ? 'Save Location Changes' : 'Add Location to Map'}
                    </button>
                  </form>

                  <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <h3 className="text-base font-extrabold text-[#0d446c]">
                        All Island-Wide Locations ({activeLocCount} Active / {allLocations.length} Total)
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="search"
                            value={locationSearch}
                            onChange={(e) => setLocationSearch(e.target.value)}
                            placeholder="Search outlet, town or district..."
                            className="rounded-xl border border-slate-200 pl-8 pr-3 py-1.5 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                          />
                        </div>
                        <Link
                          to="/channel-network"
                          className="text-xs font-bold text-[#194da0] hover:underline shrink-0"
                        >
                          View Map →
                        </Link>
                      </div>
                    </div>

                    <div className="max-h-[440px] overflow-y-auto pr-1 space-y-2">
                      {filteredLocs.map((d) => (
                        <div
                          key={d.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 ${
                            d.deleted
                              ? 'bg-rose-50/50 border-rose-200 opacity-70'
                              : d.isCustom || d.isEdited
                              ? 'bg-[#f4f9ff] border-[#05c3f5]/50'
                              : 'bg-[#f8fafd] border-slate-200/80'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-extrabold text-[#0d446c] truncate">{d.name}</span>
                              <span className="rounded-full bg-[#0d446c]/10 text-[#0d446c] px-2 py-0.5 text-[10px] font-bold">
                                {d.districtName}
                              </span>
                              {d.zone && (
                                <span className="rounded-full bg-[#194da0]/10 text-[#194da0] px-2 py-0.5 text-[10px] font-bold">
                                  {d.zone}
                                </span>
                              )}
                              {d.isCustom && (
                                <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                  Admin Added
                                </span>
                              )}
                              {d.deleted && (
                                <span className="rounded-full bg-rose-600 text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                  Deleted
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              {d.address} {d.phone ? `• ${d.phone}` : ''}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                            {!d.deleted && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingDealerId(d.id);
                                  setLocForm({
                                    name: d.name || '',
                                    districtName: d.districtName || 'Colombo',
                                    city: d.city || '',
                                    zone: d.zone || 'Zone 01',
                                    address: d.address || '',
                                    phone: d.phone || '',
                                  });
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-3 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                              >
                                <Pencil className="w-3 h-3 text-[#bdd630]" /> Edit
                              </button>
                            )}
                            {d.isEdited && !d.isCustom && !d.deleted && (
                              <button
                                type="button"
                                title="Reset to default"
                                onClick={() => {
                                  resetDealer(d.id);
                                  refreshState();
                                  showToast(`Reset ${d.name} to default`);
                                }}
                                className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-600 hover:bg-amber-50 cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {d.deleted ? (
                              <button
                                type="button"
                                onClick={() => {
                                  restoreDealer(d.id);
                                  refreshState();
                                  showToast(`Restored ${d.name}`);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" /> Restore
                              </button>
                            ) : (
                              <button
                                type="button"
                                title={`Delete ${d.name}`}
                                onClick={() => {
                                  if (!window.confirm(`Remove "${d.name}" from the website map & directory?`)) return;
                                  deleteDealer(d.id);
                                  refreshState();
                                  showToast(`Removed ${d.name}`);
                                }}
                                className="p-1.5 rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 4. PROJECTS MANAGER TAB */}
            {activeTab === 'projects' && (() => {
              const allProjectsList = mergeManagedProjects([...DRIVE_PROJECTS, ...PROJECTS], {
                includeDeleted: true,
              });
              const pq = projectSearch.trim().toLowerCase();
              const filteredProjects = allProjectsList.filter(
                (pr) =>
                  !pq ||
                  (pr.name || '').toLowerCase().includes(pq) ||
                  (pr.tag || '').toLowerCase().includes(pq) ||
                  (pr.scope || '').toLowerCase().includes(pq)
              );
              const activeProjCount = allProjectsList.filter((pr) => !pr.deleted).length;

              return (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddProject}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-extrabold text-[#0d446c]">
                      {editingProjectId ? 'Edit Landmark Project' : 'Add Landmark Project'}
                    </h2>
                    {editingProjectId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjectId(null);
                          setProjForm({ name: '', tag: 'Waterproofing & Structural', region: 'Sri Lanka', scope: '', image: '' });
                        }}
                        className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Project Name *</label>
                      <input
                        type="text"
                        required
                        value={projForm.name}
                        onChange={(e) => setProjForm({ ...projForm, name: e.target.value })}
                        placeholder="e.g. Port City Marina Residences"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Category / Tag</label>
                      <input
                        type="text"
                        value={projForm.tag}
                        onChange={(e) => setProjForm({ ...projForm, tag: e.target.value })}
                        placeholder="e.g. High-Rise Waterproofing"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Region</label>
                      <select
                        value={projForm.region}
                        onChange={(e) => setProjForm({ ...projForm, region: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                      >
                        <option value="Sri Lanka">Sri Lanka</option>
                        <option value="Maldives">Maldives</option>
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Scope of Work</label>
                      <textarea
                        rows={2}
                        value={projForm.scope}
                        onChange={(e) => setProjForm({ ...projForm, scope: e.target.value })}
                        placeholder="Describe Megakem systems and engineering services delivered..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Project Photo URL or Upload</label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={projForm.image}
                          onChange={(e) => setProjForm({ ...projForm, image: e.target.value })}
                          placeholder="Paste photo URL or upload →"
                          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                        />
                        <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3f7fb] border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0d446c] cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5 text-[#194da0]" /> Upload Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleFileToDataUrl(e.target.files?.[0], (url) =>
                                setProjForm((prev) => ({ ...prev, image: url }))
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-[#bdd630]" />
                    {editingProjectId ? 'Save Project Changes' : 'Publish Project'}
                  </button>
                </form>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-base font-extrabold text-[#0d446c]">
                      All Landmark Projects ({activeProjCount} Active / {allProjectsList.length} Total)
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="search"
                          value={projectSearch}
                          onChange={(e) => setProjectSearch(e.target.value)}
                          placeholder="Search projects..."
                          className="rounded-xl border border-slate-200 pl-8 pr-3 py-1.5 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                        />
                      </div>
                      <Link to="/projects" className="text-xs font-bold text-[#194da0] hover:underline shrink-0">
                        View Live →
                      </Link>
                    </div>
                  </div>

                  <div className="max-h-[440px] overflow-y-auto pr-1 space-y-2.5">
                    {filteredProjects.map((pr) => (
                      <div
                        key={pr.id}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 ${
                          pr.deleted
                            ? 'bg-rose-50/50 border-rose-200 opacity-70'
                            : pr.isCustom || pr.isEdited
                            ? 'bg-[#f4f9ff] border-[#05c3f5]/50'
                            : 'bg-[#f8fafd] border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={pr.image}
                            alt={pr.name}
                            className="w-16 h-11 rounded-lg object-cover shrink-0 border border-slate-200"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-extrabold text-[#0d446c] truncate">{pr.name}</span>
                              {pr.isCustom && (
                                <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                  Custom
                                </span>
                              )}
                              {pr.deleted && (
                                <span className="rounded-full bg-rose-600 text-white px-2 py-0.5 text-[9px] font-extrabold uppercase">
                                  Deleted
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {pr.tag} {pr.scope ? `• ${pr.scope}` : ''}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                          {!pr.deleted && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProjectId(pr.id);
                                setProjForm({
                                  name: pr.name || '',
                                  tag: pr.tag || 'Waterproofing & Structural',
                                  region: pr.region || 'Sri Lanka',
                                  scope: pr.scope || '',
                                  image: pr.image || '',
                                });
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="inline-flex items-center gap-1 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-3 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                            >
                              <Pencil className="w-3 h-3 text-[#bdd630]" /> Edit
                            </button>
                          )}
                          {pr.isEdited && !pr.isCustom && !pr.deleted && (
                            <button
                              type="button"
                              title="Reset to default"
                              onClick={() => {
                                resetProject(pr.id);
                                refreshState();
                                showToast(`Reset ${pr.name} to default`);
                              }}
                              className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-600 hover:bg-amber-50 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {pr.deleted ? (
                            <button
                              type="button"
                              onClick={() => {
                                restoreProject(pr.id);
                                refreshState();
                                showToast(`Restored ${pr.name}`);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Restore
                            </button>
                          ) : (
                            <button
                              type="button"
                              title={`Delete ${pr.name}`}
                              onClick={() => {
                                if (!window.confirm(`Delete project "${pr.name}" from the website?`)) return;
                                deleteProject(pr.id);
                                refreshState();
                                showToast(`Deleted ${pr.name}`);
                              }}
                              className="p-1.5 rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              );
            })()}

            {/* 5. INBOX & CVS TAB */}
            {activeTab === 'inbox' && (
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-[#0d446c]">
                    Inquiries &amp; Career Applications ({submissions.length})
                  </h2>
                  <div className="flex items-center gap-1.5">
                    {['All', 'Contact Inquiry', 'Career Application'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setInboxFilter(f)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold cursor-pointer ${
                          inboxFilter === f
                            ? 'bg-[#0d446c] text-[#bdd630]'
                            : 'bg-[#f3f7fb] text-slate-600'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredSubmissions.length === 0 ? (
                  <div className="rounded-xl bg-[#f3f7fb] p-10 text-center text-xs text-slate-500">
                    No submissions yet. Any message submitted via Contact Us or Careers will appear here immediately.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredSubmissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#0d446c] text-[#bdd630] px-2.5 py-0.5 text-[10px] font-extrabold">
                              {sub.type}
                            </span>
                            <span className="text-sm font-extrabold text-[#0d446c]">{sub.name}</span>
                            <span className="text-xs text-slate-500">({sub.email})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={sub.status}
                              onChange={(e) => {
                                updateSubmissionStatus(sub.id, e.target.value);
                                refreshState();
                              }}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#0d446c]"
                            >
                              <option>New</option>
                              <option>Reviewed</option>
                              <option>Contacted</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => {
                                deleteSubmission(sub.id);
                                refreshState();
                              }}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="text-xs text-slate-600">
                          {sub.phone && <span className="mr-3 font-semibold">Tel: {sub.phone}</span>}
                          {sub.role && <span className="mr-3 font-semibold text-[#194da0]">Role: {sub.role}</span>}
                          {sub.cvName && <span className="font-semibold text-[#0d446c]">CV: {sub.cvName}</span>}
                        </div>
                        {sub.message && (
                          <p className="text-xs text-slate-600 bg-white rounded-lg p-3 border border-slate-200/70">
                            {sub.message}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 6. BACKUP & SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-5">
                <h2 className="text-lg font-extrabold text-[#0d446c]">CMS Backup &amp; Reset</h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Export all custom products, career openings, projects, and received submissions as a JSON backup file, or reset custom entries back to factory defaults.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#194da0] cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#bdd630]" /> Export CMS Backup (JSON)
                  </button>
                  <label className="inline-flex items-center gap-2 rounded-full bg-[#194da0] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#0d446c] cursor-pointer">
                    <Upload className="w-4 h-4 text-[#bdd630]" /> Restore CMS Backup (JSON)
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          try {
                            importAllCmsJson(String(reader.result || '{}'));
                            refreshState();
                            showToast('CMS backup restored live!');
                          } catch {
                            showToast('Invalid JSON backup file.');
                          }
                        };
                        reader.readAsText(file);
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      resetAllCmsData();
                      refreshState();
                      showToast('CMS reset to factory defaults.');
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-3 text-xs font-extrabold text-red-700 hover:bg-red-100 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Reset Custom CMS Data
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {editingProductId && (
        <AdminProductEditorModal
          productId={editingProductId}
          onClose={() => setEditingProductId(null)}
          onSaved={(msg) => {
            refreshState();
            showToast(msg);
          }}
        />
      )}
    </div>
  );
}
