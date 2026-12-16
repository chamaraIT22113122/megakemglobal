// Reactive localStorage-backed CMS store for Megakem Admin Panel (/admin)
// Syncs custom Products, Careers, Projects, and Contact/Career Submissions live across all pages.

const KEYS = {
  PRODUCTS: 'megakem_cms_products_v1',
  PRODUCT_OVERRIDES: 'megakem_cms_product_overrides_v1',
  CAREERS: 'megakem_cms_careers_v1',
  PROJECTS: 'megakem_cms_projects_v1',
  PROJECT_OVERRIDES: 'megakem_cms_project_overrides_v1',
  DEALERS: 'megakem_cms_dealers_v1',
  DEALER_OVERRIDES: 'megakem_cms_dealer_overrides_v1',
  SUBMISSIONS: 'megakem_cms_submissions_v1',
  ANALYTICS: 'megakem_demand_analytics_v1',
  AUTH: 'megakem_admin_auth_v1',
  AUTH_TOKEN: 'megakem_admin_jwt_v1',
};

const EVENT_NAME = 'megakem-cms-updated';
const WEBSITE_API_URL = (import.meta.env?.VITE_WEBSITE_API_URL || '').replace(/\/+$/, '');

export function getAdminToken() {
  try {
    return localStorage.getItem(KEYS.AUTH_TOKEN) || '';
  } catch {
    return '';
  }
}

export function isRemoteBackendConfigured() {
  return Boolean(WEBSITE_API_URL);
}

function syncToIsolatedWebsiteDb(endpoint, payload, method = 'POST') {
  if (!WEBSITE_API_URL) return;
  try {
    const token = getAdminToken();
    fetch(`${WEBSITE_API_URL}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Offline / static host fallback — localStorage already saved safely
    });
  } catch {
    // ignore
  }
}

export async function authenticateAdmin(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPass = String(password || '').trim();
  if (WEBSITE_API_URL) {
    try {
      const res = await fetch(`${WEBSITE_API_URL}/api/web/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: cleanPass }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.token) {
        return { ok: false, error: data.error || 'Invalid credentials' };
      }
      localStorage.setItem(KEYS.AUTH_TOKEN, data.token);
      setAdminLoggedIn(true);
      return { ok: true, mode: 'jwt-backend' };
    } catch {
      return { ok: false, error: 'Cannot reach Megakem Web API server.' };
    }
  }
  // Local static fallback when VITE_WEBSITE_API_URL is not configured
  if (cleanEmail === 'admin@megakemglobal.com' && cleanPass === 'Megakem@2026') {
    setAdminLoggedIn(true);
    return { ok: true, mode: 'local-preview' };
  }
  return { ok: false, error: 'Invalid credentials. Use admin@megakemglobal.com / Megakem@2026' };
}

export async function hydrateCmsFromRemote() {
  if (!WEBSITE_API_URL) return false;
  try {
    const res = await fetch(`${WEBSITE_API_URL}/api/web/cms/bundle`);
    if (!res.ok) return false;
    const data = await res.json();
    if (data?.ok && data.bundle) {
      importAllCmsJson(JSON.stringify(data.bundle));
      return true;
    }
  } catch {
    // offline fallback
  }
  return false;
}

export function pushFullCmsBundleToRemote() {
  if (!WEBSITE_API_URL || !getAdminToken()) return;
  try {
    syncToIsolatedWebsiteDb('/api/web/cms/bundle', JSON.parse(exportAllCmsJson()), 'PUT');
  } catch {
    // ignore
  }
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { key } }));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function subscribeCms(callback) {
  const handler = () => callback();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener('storage', handler);
  };
}

// ============================================================================
// CUSTOM PRODUCTS (Merged seamlessly with COMPLETE_PRODUCTS)
// ============================================================================
export function getCustomProducts() {
  return readJson(KEYS.PRODUCTS, []);
}

export function addCustomProduct(product) {
  const list = getCustomProducts();
  const id = `custom-prod-${Date.now()}`;
  const record = { ...product, id, isCustom: true, createdAt: new Date().toISOString() };
  const next = [record, ...list];
  writeJson(KEYS.PRODUCTS, next);
  syncToIsolatedWebsiteDb('/api/web/cms/products', record);
  return next;
}

export function deleteCustomProduct(id) {
  const next = getCustomProducts().filter((p) => p.id !== id);
  writeJson(KEYS.PRODUCTS, next);
  return next;
}

// ============================================================================
// FULL-CATALOG PRODUCT OVERRIDES (Customize ANY of the 77+ products live)
// Stored strictly in localStorage / isolated website DB — NEVER touches Loyalty DB
// ============================================================================
export function getProductOverrides() {
  return readJson(KEYS.PRODUCT_OVERRIDES, {});
}

export function saveProductOverride(productId, patch) {
  if (!productId) return getProductOverrides();
  const map = getProductOverrides();
  const nextRecord = {
    ...(map[productId] || {}),
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  const next = { ...map, [productId]: nextRecord };
  writeJson(KEYS.PRODUCT_OVERRIDES, next);
  syncToIsolatedWebsiteDb('/api/web/cms/products', { id: productId, ...nextRecord, isOverride: true });
  return next;
}

export function resetProductOverride(productId) {
  const map = { ...getProductOverrides() };
  delete map[productId];
  writeJson(KEYS.PRODUCT_OVERRIDES, map);
  return map;
}

export function toggleProductHidden(productId) {
  const map = getProductOverrides();
  const cur = Boolean(map[productId]?.hidden);
  return saveProductOverride(productId, { hidden: !cur });
}

export function toggleProductFeatured(productId) {
  const map = getProductOverrides();
  const cur = Boolean(map[productId]?.featured);
  return saveProductOverride(productId, { featured: !cur });
}

// Delete ANY product: admin-added products are removed; built-in ones are soft-deleted (restorable)
export function deleteProduct(productId) {
  if (getCustomProducts().some((p) => p.id === productId)) {
    return deleteCustomProduct(productId);
  }
  return saveProductOverride(productId, { deleted: true });
}

export function restoreProduct(productId) {
  return saveProductOverride(productId, { deleted: false });
}

// ============================================================================
// GENERIC OVERRIDE HELPERS (Projects & Dealer Locations)
// ============================================================================
function saveOverride(key, id, patch) {
  const map = readJson(key, {});
  const next = { ...map, [id]: { ...(map[id] || {}), ...patch, updatedAt: new Date().toISOString() } };
  writeJson(key, next);
  return next;
}

function resetOverride(key, id) {
  const map = { ...readJson(key, {}) };
  delete map[id];
  writeJson(key, map);
  return map;
}

function mergeManaged(baseList, customList, overrides, includeDeleted) {
  const merged = [
    ...customList.map((c) => ({ ...c, isCustom: true })),
    ...baseList.map((b) => (overrides[b.id] ? { ...b, ...overrides[b.id], isEdited: true } : b)),
  ];
  return includeDeleted ? merged : merged.filter((x) => !x.deleted);
}

// Projects -------------------------------------------------------------------
export function getProjectOverrides() {
  return readJson(KEYS.PROJECT_OVERRIDES, {});
}

export function mergeManagedProjects(baseProjects, { includeDeleted = false } = {}) {
  return mergeManaged(baseProjects, getCustomProjects(), getProjectOverrides(), includeDeleted);
}

export function saveProject(id, patch) {
  if (getCustomProjects().some((p) => p.id === id)) {
    const next = getCustomProjects().map((p) => (p.id === id ? { ...p, ...patch } : p));
    writeJson(KEYS.PROJECTS, next);
    return next;
  }
  return saveOverride(KEYS.PROJECT_OVERRIDES, id, patch);
}

export function deleteProject(id) {
  if (getCustomProjects().some((p) => p.id === id)) return deleteCustomProject(id);
  return saveOverride(KEYS.PROJECT_OVERRIDES, id, { deleted: true });
}

export function restoreProject(id) {
  return saveOverride(KEYS.PROJECT_OVERRIDES, id, { deleted: false });
}

export function resetProject(id) {
  return resetOverride(KEYS.PROJECT_OVERRIDES, id);
}

// Dealer / Outlet Locations ---------------------------------------------------
export function getCustomDealers() {
  return readJson(KEYS.DEALERS, []);
}

export function getDealerOverrides() {
  return readJson(KEYS.DEALER_OVERRIDES, {});
}

export function mergeManagedDealers(baseDealers, { includeDeleted = false } = {}) {
  return mergeManaged(baseDealers, getCustomDealers(), getDealerOverrides(), includeDeleted);
}

export function addCustomDealer(dealer) {
  const record = { ...dealer, id: `custom-dealer-${Date.now()}`, createdAt: new Date().toISOString() };
  const next = [record, ...getCustomDealers()];
  writeJson(KEYS.DEALERS, next);
  syncToIsolatedWebsiteDb('/api/web/cms/dealers', record);
  return next;
}

export function saveDealer(id, patch) {
  if (getCustomDealers().some((d) => d.id === id)) {
    const next = getCustomDealers().map((d) => (d.id === id ? { ...d, ...patch } : d));
    writeJson(KEYS.DEALERS, next);
    return next;
  }
  return saveOverride(KEYS.DEALER_OVERRIDES, id, patch);
}

export function deleteDealer(id) {
  if (getCustomDealers().some((d) => d.id === id)) {
    const next = getCustomDealers().filter((d) => d.id !== id);
    writeJson(KEYS.DEALERS, next);
    return next;
  }
  return saveOverride(KEYS.DEALER_OVERRIDES, id, { deleted: true });
}

export function restoreDealer(id) {
  return saveOverride(KEYS.DEALER_OVERRIDES, id, { deleted: false });
}

export function resetDealer(id) {
  return resetOverride(KEYS.DEALER_OVERRIDES, id);
}

// ============================================================================
// CAREERS / OPEN POSITIONS (Initialized from defaults; fully editable in /admin)
// ============================================================================
export const DEFAULT_CAREERS = [
  {
    id: 'civil-site-engineer',
    title: 'Site Engineer — Waterproofing & Structural Repair',
    company: 'Megakem Engineering (Pvt) Ltd',
    department: 'Engineering',
    location: 'Colombo & Island-Wide Sites',
    type: 'Full-Time',
    experience: '2–5 Years',
    active: true,
    summary:
      'Lead on-site execution of waterproofing systems, concrete repair, passive fire protection, and CFRP structural retrofitting across flagship high-rise and infrastructure projects.',
    responsibilities: [
      'Supervise certified Megakem application crews and ensure strict adherence to Technical Data Sheet (TDS) standards.',
      'Conduct substrate diagnostics, moisture evaluations, and quality assurance sign-offs with project consultants.',
      'Coordinate material schedules, method statements, and safety compliance on high-rise and commercial job sites.',
    ],
    requirements: [
      'B.Sc. / NDT / HND in Civil Engineering or equivalent construction qualification.',
      'Hands-on experience in waterproofing, concrete rehabilitation, or specialist subcontracting.',
      'Strong leadership, site reporting, and client communication skills.',
    ],
  },
  {
    id: 'technical-sales-executive',
    title: 'Technical Sales Executive — Construction Chemicals',
    company: 'Megakem Lanka (Pvt) Ltd',
    department: 'Sales & Commercial',
    location: 'Colombo / Gampaha / Regional',
    type: 'Full-Time',
    experience: '2+ Years',
    active: true,
    summary:
      'Drive specification and sales of Megakem’s 125+ construction chemical products across architects, structural consultants, contractors, and our island-wide dealer channel network.',
    responsibilities: [
      'Build strong relationships with architects, quantity surveyors, contractors, and hardware channel partners.',
      'Recommend tailored Megakem waterproofing, flooring, sealant, and tile adhesive systems for new developments.',
      'Conduct product demonstrations and technical briefings alongside our technical support team.',
    ],
    requirements: [
      'Diploma or Degree in Civil Engineering, Quantity Surveying, Marketing, or related field.',
      'Proven B2B/project sales track record in building materials or construction chemicals.',
      'Valid riding/driving license and willingness to travel across assigned territories.',
    ],
  },
  {
    id: 'qa-qc-chemist',
    title: 'Quality Assurance & R&D Chemist',
    company: 'Megakem Lanka (Pvt) Ltd',
    department: 'Manufacturing & R&D',
    location: 'Panagoda Industrial Estate, Homagama',
    type: 'Full-Time',
    experience: '1–4 Years',
    active: true,
    summary:
      'Maintain ISO 9001:2015 & ECO Label compliance and drive next-generation formulation testing for polymer-modified waterproofing membranes, adhesives, and coatings.',
    responsibilities: [
      'Perform batch quality testing on raw materials and finished construction chemical products.',
      'Support R&D formulation trials for elastomeric membranes, grouts, and cementitious mortars.',
      'Maintain ISO 9001:2015 laboratory documentation and technical certification records.',
    ],
    requirements: [
      'B.Sc. in Chemistry, Chemical Engineering, Polymer Science, or Material Science.',
      'Strong analytical testing skills and attention to detail in a laboratory environment.',
    ],
  },
  {
    id: 'quantity-surveyor',
    title: 'Project Quantity Surveyor (QS)',
    company: 'Megakem Engineering (Pvt) Ltd',
    department: 'Engineering',
    location: 'Sri Jayawardenepura Kotte (Head Office)',
    type: 'Full-Time',
    experience: '2–5 Years',
    active: true,
    summary:
      'Manage tender estimations, BOQ preparations, subcontractor valuations, and commercial contract administration for specialist waterproofing and retrofitting contracts.',
    responsibilities: [
      'Prepare accurate cost estimates, technical proposals, and tender submissions for high-rise & civil projects.',
      'Handle interim payment applications (IPAs), variations, and final account settlements.',
      'Track project budgets and material consumption against site progress.',
    ],
    requirements: [
      'B.Sc. or HND in Quantity Surveying (IQSSL / RICS pathway preferred).',
      'Experience in specialist subcontracting or building construction commercial management.',
    ],
  },
  {
    id: 'ndt-diagnostics-specialist',
    title: 'Structural Diagnostics & NDT Technician',
    company: 'Megakem Engineering (Pvt) Ltd',
    department: 'Engineering',
    location: 'Sri Jayawardenepura Kotte & Field Sites',
    type: 'Full-Time',
    experience: '1–3 Years',
    active: true,
    summary:
      'Operate ultrasonic pulse velocity testers, rebar cover scanners, and moisture diagnostic instruments to evaluate structural health across towers, bridges, and marine piers.',
    responsibilities: [
      'Execute non-destructive testing (NDT) surveys and structural condition inspections on site.',
      'Compile clear diagnostic data logs, moisture maps, and photographic engineering reports.',
      'Maintain and calibrate specialized diagnostic testing equipment.',
    ],
    requirements: [
      'NCT / NDT / HND in Civil Engineering or technical trade qualification.',
      'Familiarity with concrete testing, structural drawings, and field safety standards.',
    ],
  },
  {
    id: 'supply-chain-coordinator',
    title: 'Supply Chain & Channel Logistics Coordinator',
    company: 'Megakem Lanka (Pvt) Ltd',
    department: 'Operations',
    location: 'Panagoda Industrial Estate, Homagama',
    type: 'Full-Time',
    experience: '2+ Years',
    active: true,
    summary:
      'Coordinate inventory planning, manufacturing dispatch, and island-wide delivery to Megakem dealers, project sites, and export shipments to the Maldives.',
    responsibilities: [
      'Manage finished-goods dispatch schedules and coordinate transport across our island-wide dealer network.',
      'Monitor raw material stock levels with procurement and manufacturing teams.',
      'Support export documentation and logistics for Megakem Maldives orders.',
    ],
    requirements: [
      'Degree or Diploma in Supply Chain Management, Logistics, or Business Administration.',
      'Proficiency in ERP/inventory software and strong organizational skills.',
    ],
  },
];

export function getCareers() {
  const stored = readJson(KEYS.CAREERS, null);
  return stored && Array.isArray(stored) ? stored : DEFAULT_CAREERS;
}

export function saveCareers(list) {
  writeJson(KEYS.CAREERS, list);
  return list;
}

export function addCareer(job) {
  const list = getCareers();
  const id = `job-${Date.now()}`;
  const next = [{ ...job, id, active: true }, ...list];
  writeJson(KEYS.CAREERS, next);
  return next;
}

export function toggleCareerActive(id) {
  const next = getCareers().map((j) => (j.id === id ? { ...j, active: !j.active } : j));
  writeJson(KEYS.CAREERS, next);
  return next;
}

export function deleteCareer(id) {
  const next = getCareers().filter((j) => j.id !== id);
  writeJson(KEYS.CAREERS, next);
  return next;
}

// ============================================================================
// CUSTOM PROJECTS (Merged seamlessly with official PROJECTS + Drive Projects)
// ============================================================================
export function getCustomProjects() {
  return readJson(KEYS.PROJECTS, []);
}

export function addCustomProject(project) {
  const list = getCustomProjects();
  const id = `custom-proj-${Date.now()}`;
  const next = [{ ...project, id, isCustom: true }, ...list];
  writeJson(KEYS.PROJECTS, next);
  return next;
}

export function deleteCustomProject(id) {
  const next = getCustomProjects().filter((p) => p.id !== id);
  writeJson(KEYS.PROJECTS, next);
  return next;
}

// ============================================================================
// INQUIRIES & CAREER APPLICATIONS INBOX
// ============================================================================
export function getSubmissions() {
  return readJson(KEYS.SUBMISSIONS, []);
}

export function addSubmission(entry) {
  const list = getSubmissions();
  const record = {
    ...entry,
    id: `sub-${Date.now()}`,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  const next = [record, ...list];
  writeJson(KEYS.SUBMISSIONS, next);
  syncToIsolatedWebsiteDb('/api/web/submissions', record);
  return next;
}

export function updateSubmissionStatus(id, status) {
  const next = getSubmissions().map((s) => (s.id === id ? { ...s, status } : s));
  writeJson(KEYS.SUBMISSIONS, next);
  return next;
}

export function deleteSubmission(id) {
  const next = getSubmissions().filter((s) => s.id !== id);
  writeJson(KEYS.SUBMISSIONS, next);
  return next;
}

// ============================================================================
// DEMAND & PRODUCT VIEW ANALYTICS (#10)
// ============================================================================
export function getDemandAnalytics() {
  return readJson(KEYS.ANALYTICS, { productViews: {}, lastUpdated: null });
}

export function trackProductView(product) {
  if (!product?.id) return;
  const data = getDemandAnalytics();
  const prev = data.productViews?.[product.id] || {
    id: product.id,
    name: product.name,
    category: product.category || 'Megakem System',
    views: 0,
  };
  const next = {
    productViews: {
      ...data.productViews,
      [product.id]: { ...prev, views: prev.views + 1, lastViewedAt: new Date().toISOString() },
    },
    lastUpdated: new Date().toISOString(),
  };
  writeJson(KEYS.ANALYTICS, next);
}

// ============================================================================
// ADMIN AUTH & EXPORT / RESET
// ============================================================================
export function isAdminLoggedIn() {
  return readJson(KEYS.AUTH, false) === true;
}

export function setAdminLoggedIn(val) {
  if (!val) {
    try {
      localStorage.removeItem(KEYS.AUTH_TOKEN);
    } catch {}
  }
  writeJson(KEYS.AUTH, Boolean(val));
}

export function exportAllCmsJson() {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      customProducts: getCustomProducts(),
      productOverrides: getProductOverrides(),
      careers: getCareers(),
      customProjects: getCustomProjects(),
      projectOverrides: getProjectOverrides(),
      customDealers: getCustomDealers(),
      dealerOverrides: getDealerOverrides(),
      submissions: getSubmissions(),
    },
    null,
    2
  );
}

export function importAllCmsJson(rawJson) {
  const parsed = JSON.parse(rawJson);
  if (Array.isArray(parsed.customProducts)) writeJson(KEYS.PRODUCTS, parsed.customProducts);
  if (parsed.productOverrides && typeof parsed.productOverrides === 'object') {
    writeJson(KEYS.PRODUCT_OVERRIDES, parsed.productOverrides);
  }
  if (Array.isArray(parsed.careers)) writeJson(KEYS.CAREERS, parsed.careers);
  if (Array.isArray(parsed.customProjects)) writeJson(KEYS.PROJECTS, parsed.customProjects);
  if (parsed.projectOverrides && typeof parsed.projectOverrides === 'object') {
    writeJson(KEYS.PROJECT_OVERRIDES, parsed.projectOverrides);
  }
  if (Array.isArray(parsed.customDealers)) writeJson(KEYS.DEALERS, parsed.customDealers);
  if (parsed.dealerOverrides && typeof parsed.dealerOverrides === 'object') {
    writeJson(KEYS.DEALER_OVERRIDES, parsed.dealerOverrides);
  }
  if (Array.isArray(parsed.submissions)) writeJson(KEYS.SUBMISSIONS, parsed.submissions);
  return true;
}

export function resetAllCmsData() {
  localStorage.removeItem(KEYS.PRODUCTS);
  localStorage.removeItem(KEYS.PRODUCT_OVERRIDES);
  localStorage.removeItem(KEYS.CAREERS);
  localStorage.removeItem(KEYS.PROJECTS);
  localStorage.removeItem(KEYS.PROJECT_OVERRIDES);
  localStorage.removeItem(KEYS.DEALERS);
  localStorage.removeItem(KEYS.DEALER_OVERRIDES);
  localStorage.removeItem(KEYS.SUBMISSIONS);
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { reset: true } }));
}
