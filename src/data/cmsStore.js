// Reactive localStorage-backed CMS store for Megakem Admin Panel (/admin)
// Syncs custom Products, Careers, Projects, and Contact/Career Submissions live across all pages.

const KEYS = {
  PRODUCTS: 'megakem_cms_products_v1',
  CAREERS: 'megakem_cms_careers_v1',
  PROJECTS: 'megakem_cms_projects_v1',
  SUBMISSIONS: 'megakem_cms_submissions_v1',
  AUTH: 'megakem_admin_auth_v1',
};

const EVENT_NAME = 'megakem-cms-updated';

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
  const next = [{ ...product, id, isCustom: true, createdAt: new Date().toISOString() }, ...list];
  writeJson(KEYS.PRODUCTS, next);
  return next;
}

export function deleteCustomProduct(id) {
  const next = getCustomProducts().filter((p) => p.id !== id);
  writeJson(KEYS.PRODUCTS, next);
  return next;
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
  const next = [
    {
      ...entry,
      id: `sub-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    },
    ...list,
  ];
  writeJson(KEYS.SUBMISSIONS, next);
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
// ADMIN AUTH & EXPORT / RESET
// ============================================================================
export function isAdminLoggedIn() {
  return readJson(KEYS.AUTH, false) === true;
}

export function setAdminLoggedIn(val) {
  writeJson(KEYS.AUTH, Boolean(val));
}

export function exportAllCmsJson() {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      customProducts: getCustomProducts(),
      careers: getCareers(),
      customProjects: getCustomProjects(),
      submissions: getSubmissions(),
    },
    null,
    2
  );
}

export function resetAllCmsData() {
  localStorage.removeItem(KEYS.PRODUCTS);
  localStorage.removeItem(KEYS.CAREERS);
  localStorage.removeItem(KEYS.PROJECTS);
  localStorage.removeItem(KEYS.SUBMISSIONS);
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { reset: true } }));
}
