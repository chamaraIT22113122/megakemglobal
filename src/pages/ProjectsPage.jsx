import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Building2, MapPin, ShieldCheck, ArrowUpRight, MessageCircle, Layers } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { PROJECTS } from '../data/siteData';
import { mergeManagedProjects, subscribeCms } from '../data/cmsStore';

export const DRIVE_PROJECTS = [
  {
    id: 'tokyo-cement-colombo-port',
    name: 'Tokyo Cement Silos — Colombo Port',
    tag: 'Industrial Infrastructure',
    region: 'Sri Lanka',
    scope:
      'Specialized marine-grade concrete rehabilitation, structural protection, and waterproof coating systems engineered for heavy industrial cement silos at Colombo Port.',
    image: '/assets/images/projects-drive/tokyo-cement-colombo-port.jpg',
  },
  {
    id: 'tokyo-cement-trinco-cfrp',
    name: 'Tokyo Cement Trincomalee — Carbon Fibre Wrapping',
    tag: 'Structural Retrofitting',
    region: 'Sri Lanka',
    scope:
      'High-tensile woven Carbon Fibre Reinforced Polymer (CFRP) structural strengthening and precision epoxy bonding executed on industrial concrete structures in Trincomalee.',
    image: '/assets/images/projects-drive/tokyo-cement-trinco-cfrp.jpg',
  },
  {
    id: 'prive-residencies-passive-fire',
    name: 'PRIVE Residencies & Damro Leisure — Passive Fire Protection',
    tag: 'Passive Fire Protection',
    region: 'Sri Lanka',
    scope:
      'Certified intumescent firestop boards, fire-rated penetration sealants, and MEP compartmentation barriers installed across high-rise residential and hospitality developments.',
    image: '/assets/images/projects-drive/passive-fire-prive.jpg',
  },
  {
    id: 'megakem-maldives-portfolio',
    name: 'Megakem Maldives — Marine & Resort Protection',
    tag: 'Megakem Maldives',
    region: 'Maldives',
    scope:
      'Comprehensive waterproofing, patented non-destructive structural scanning (MCS), and marine anti-corrosion rehabilitation delivered across luxury resorts and civil projects in the Maldives.',
    image: '/assets/images/services/00-aerial-drone-full-building.jpg',
  },
];

function inferSystemsForProject(project) {
  const txt = `${project.name} ${project.tag} ${project.scope}`.toLowerCase();
  if (txt.includes('fire')) {
    return [
      { label: 'Firestop Boards & Penetration Sealants', to: '/products/joint-sealants-joint-fillers' },
      { label: 'Passive Fire Protection Division', to: '/our-services' },
    ];
  }
  if (txt.includes('cfrp') || txt.includes('carbon') || txt.includes('retrofit')) {
    return [
      { label: 'Concrete Repair, Grouts & Anchoring', to: '/products/concrete-repair-grouts-and-anchoring' },
      { label: 'Structural Retrofitting Division', to: '/our-services' },
    ];
  }
  if (txt.includes('floor') || txt.includes('industrial')) {
    return [
      { label: 'Industrial Flooring & Epoxy Systems', to: '/products/industrial-flooring-systems' },
      { label: 'Anti-Corrosive & Protective Coatings', to: '/products/exterior-interior-protective-coatings' },
    ];
  }
  return [
    { label: 'Advanced Waterproofing & Waterstops', to: '/products/waterproofing-solutions-and-water-stops' },
    { label: 'Concrete Repair & Structural Protection', to: '/products/concrete-repair-grouts-and-anchoring' },
  ];
}

export default function ProjectsPage() {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [cmsTick, setCmsTick] = useState(0);

  useEffect(() => {
    return subscribeCms(() => setCmsTick((n) => n + 1));
  }, []);

  const allProjects = useMemo(
    () =>
      mergeManagedProjects([...DRIVE_PROJECTS, ...PROJECTS]).map((p) => ({
        ...p,
        region:
          p.region ||
          (String(p.name + p.tag + p.scope).toLowerCase().includes('maldives')
            ? 'Maldives'
            : 'Sri Lanka'),
      })),
    [cmsTick]
  );

  const tags = useMemo(
    () => ['All', ...new Set(allProjects.map((p) => p.tag))],
    [allProjects]
  );

  const visibleProjects = useMemo(
    () =>
      allProjects.filter((p) => {
        const matchRegion = selectedRegion === 'All' || p.region === selectedRegion;
        const matchTag = selectedTag === 'All' || p.tag === selectedTag;
        return matchRegion && matchTag;
      }),
    [allProjects, selectedRegion, selectedTag]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Proven Performance"
        title="Projects"
        subtitle="From the iconic Lotus Tower to major commercial high-rises, hydro power plants, and industrial complexes across Sri Lanka and the Maldives."
        breadcrumbs={[{ label: 'Projects' }]}
        backgroundImage="/assets/images/Lotus-Tower-2_3839e5a0ba.jpg"
        physicsVariant="geotechnical"
        waveFill="#f8fafd"
      />

      <HydroSection className="py-16 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Region + Sector Filter Bar */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-sm mb-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f0f5fa] p-1 border border-slate-200">
                {['All', 'Sri Lanka', 'Maldives'].map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      selectedRegion === reg
                        ? 'bg-[#0d446c] text-[#bdd630] shadow-xs'
                        : 'text-slate-600 hover:text-[#0d446c]'
                    }`}
                  >
                    {reg === 'All' ? 'All Regions' : reg}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] font-bold text-slate-500">
                Showing {visibleProjects.length} Landmark Case Studies
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-[#0d446c] text-[#bdd630] shadow-md'
                      : 'bg-[#f8fafd] text-slate-600 border border-slate-200 hover:border-[#05c3f5] hover:text-[#0d446c]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.id} delay={(idx % 3) * 0.05}>
                <article
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveProject(project);
                  }}
                  className="group hydro-sheen cursor-pointer rounded-[26px] overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl hover:border-[#05c3f5]/60 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#07263f]/85 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#bdd630]">
                        {project.tag}
                      </span>
                      <span className="rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-extrabold text-[#0d446c] inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#05c3f5]" />
                        {project.region}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0d446c] group-hover:text-[#194da0]">
                        {project.name}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.scope}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#194da0]">
                      <span className="inline-flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5" />
                        Open Case Study
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#05c3f5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* Interactive Engineering Case-Study Slide-Over Drawer (#5) */}
      <AnimatePresence>
        {activeProject && (
          <div
            className="fixed inset-0 z-[105] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.name}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-[#041220]/70 backdrop-blur-sm"
            />
            <motion.aside
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl flex flex-col overflow-y-auto overscroll-contain"
            >
              <div className="relative h-64 sm:h-72 shrink-0 bg-slate-900">
                <img
                  src={activeProject.image}
                  alt={activeProject.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041220] via-[#041220]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#041220]/80 hover:bg-[#0d446c] text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-full bg-[#bdd630] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#041220]">
                      {activeProject.tag}
                    </span>
                    <span className="rounded-full bg-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#05c3f5]" />
                      {activeProject.region}
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold leading-tight">{activeProject.name}</h3>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-6 flex-1">
                <div>
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#194da0] mb-2">
                    Engineering Scope &amp; Execution
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{activeProject.scope}</p>
                </div>

                <div className="rounded-2xl bg-[#f5f9fd] border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0d446c]">
                    <Layers className="w-3.5 h-3.5 text-[#05c3f5]" />
                    Megakem Systems Applied
                  </div>
                  <div className="space-y-2">
                    {inferSystemsForProject(activeProject).map((sys) => (
                      <Link
                        key={sys.label}
                        to={sys.to}
                        onClick={() => setActiveProject(null)}
                        className="flex items-center justify-between rounded-xl bg-white border border-slate-200 hover:border-[#05c3f5] px-4 py-3 text-xs font-extrabold text-[#0d446c] transition-colors"
                      >
                        <span>{sys.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#05c3f5]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0d446c] text-white p-5 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#bdd630] shrink-0 mt-0.5" />
                  <div className="text-xs text-white/85 leading-relaxed">
                    <strong className="text-white">ISO 9001:2015 &amp; 10-Year Engineering Warranty:</strong>{' '}
                    Delivered with Megakem Lanka certified materials and Megakem Engineering technical supervision.
                  </div>
                </div>

                <a
                  href={`https://wa.me/94777535755?text=${encodeURIComponent(
                    `Hello Megakem Engineering, I saw your "${activeProject.name}" case study and would like to discuss a similar project.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white py-3.5 px-5 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuss a Similar Project on WhatsApp
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
