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
} from 'lucide-react';
import { BRAND, PROJECTS } from '../data/siteData';
import { PRODUCT_CATEGORIES } from '../data/categoriesData';
import { getAllProducts } from '../data/productCatalog';
import {
  getCustomProducts,
  addCustomProduct,
  deleteCustomProduct,
  getCareers,
  addCareer,
  toggleCareerActive,
  deleteCareer,
  getCustomProjects,
  addCustomProject,
  deleteCustomProject,
  getSubmissions,
  updateSubmissionStatus,
  deleteSubmission,
  isAdminLoggedIn,
  setAdminLoggedIn,
  exportAllCmsJson,
  resetAllCmsData,
  subscribeCms,
} from '../data/cmsStore';

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'careers', label: 'Careers', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Building2 },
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

  // New Project form
  const [projForm, setProjForm] = useState({
    name: '',
    tag: 'Waterproofing & Structural',
    scope: '',
    image: '',
  });

  const refreshState = () => {
    setCustomProducts(getCustomProducts());
    setCareers(getCareers());
    setCustomProjects(getCustomProjects());
    setSubmissions(getSubmissions());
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
    addCustomProject({
      name: projForm.name.trim(),
      tag: projForm.tag.trim() || 'Landmark Project',
      scope: projForm.scope.trim(),
      image: projForm.image.trim() || '/assets/images/services/00-aerial-drone-full-building.jpg',
    });
    setProjForm({
      name: '',
      tag: 'Waterproofing & Structural',
      scope: '',
      image: '',
    });
    refreshState();
    showToast('New project published live to /projects!');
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

            {/* 2. PRODUCTS MANAGER TAB */}
            {activeTab === 'products' && (
              <div className="space-y-6">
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
            )}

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

            {/* 4. PROJECTS MANAGER TAB */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddProject}
                  className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4"
                >
                  <h2 className="text-lg font-extrabold text-[#0d446c]">Add Landmark Project</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        placeholder="e.g. High-Rise Waterproofing • Maldives"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0d446c] mb-1">Scope of Work</label>
                      <textarea
                        rows={2}
                        value={projForm.scope}
                        onChange={(e) => setProjForm({ ...projForm, scope: e.target.value })}
                        placeholder="Describe Megakem systems and engineering services delivered..."
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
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
                    <Plus className="w-4 h-4 text-[#bdd630]" /> Publish Project
                  </button>
                </form>

                <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-[#0d446c]">
                      Admin-Added Projects ({customProjects.length})
                    </h3>
                    <Link to="/projects" className="text-xs font-bold text-[#194da0] hover:underline">
                      View All Projects →
                    </Link>
                  </div>
                  {customProjects.length === 0 ? (
                    <p className="text-xs text-slate-500">No custom projects added yet.</p>
                  ) : (
                    customProjects.map((pr) => (
                      <div
                        key={pr.id}
                        className="flex items-center justify-between gap-4 rounded-xl bg-[#f3f7fb] border border-slate-200/80 p-3.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={pr.image}
                            alt={pr.name}
                            className="w-14 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-[#0d446c] truncate">{pr.name}</div>
                            <div className="text-[11px] text-slate-500">{pr.tag}</div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            deleteCustomProject(pr.id);
                            refreshState();
                            showToast(`Deleted ${pr.name}`);
                          }}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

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
    </div>
  );
}
