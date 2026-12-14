import { useState, useMemo, useEffect } from 'react';
import { X, Building2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { PROJECTS } from '../data/siteData';
import { getCustomProjects, subscribeCms } from '../data/cmsStore';

const DRIVE_PROJECTS = [
  {
    id: 'tokyo-cement-colombo-port',
    name: 'Tokyo Cement Silos — Colombo Port',
    tag: 'Industrial Infrastructure',
    scope:
      'Specialized marine-grade concrete rehabilitation, structural protection, and waterproof coating systems engineered for heavy industrial cement silos at Colombo Port.',
    image: '/assets/images/projects-drive/tokyo-cement-colombo-port.jpg',
  },
  {
    id: 'tokyo-cement-trinco-cfrp',
    name: 'Tokyo Cement Trincomalee — Carbon Fibre Wrapping',
    tag: 'Structural Retrofitting',
    scope:
      'High-tensile woven Carbon Fibre Reinforced Polymer (CFRP) structural strengthening and precision epoxy bonding executed on industrial concrete structures in Trincomalee.',
    image: '/assets/images/projects-drive/tokyo-cement-trinco-cfrp.jpg',
  },
  {
    id: 'prive-residencies-passive-fire',
    name: 'PRIVE Residencies & Damro Leisure — Passive Fire Protection',
    tag: 'Passive Fire Protection',
    scope:
      'Certified intumescent firestop boards, fire-rated penetration sealants, and MEP compartmentation barriers installed across high-rise residential and hospitality developments.',
    image: '/assets/images/projects-drive/passive-fire-prive.jpg',
  },
  {
    id: 'megakem-maldives-portfolio',
    name: 'Megakem Maldives — Marine & Resort Protection',
    tag: 'Megakem Maldives',
    scope:
      'Comprehensive waterproofing, patented non-destructive structural scanning (MCS), and marine anti-corrosion rehabilitation delivered across luxury resorts and civil projects in the Maldives.',
    image: '/assets/images/services/00-aerial-drone-full-building.jpg',
  },
];

export default function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [customProjects, setCustomProjects] = useState(() => getCustomProjects());

  useEffect(() => {
    return subscribeCms(() => setCustomProjects(getCustomProjects()));
  }, []);

  const allProjects = useMemo(
    () => [...customProjects, ...DRIVE_PROJECTS, ...PROJECTS],
    [customProjects]
  );

  const tags = useMemo(
    () => ['All', ...new Set(allProjects.map((p) => p.tag))],
    [allProjects]
  );

  const visibleProjects = useMemo(
    () => (selectedTag === 'All' ? allProjects : allProjects.filter((p) => p.tag === selectedTag)),
    [allProjects, selectedTag]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Proven Performance"
        title="Projects"
        subtitle="From the iconic Lotus Tower to major commercial high-rises, hydro power plants, and industrial complexes across Sri Lanka."
        breadcrumbs={[{ label: 'Projects' }]}
        backgroundImage="/assets/images/Lotus-Tower-2_3839e5a0ba.jpg"
        physicsVariant="geotechnical"
        waveFill="#f8fafd"
      />

      <HydroSection className="py-16 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-2 mb-12">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedTag === tag
                    ? 'bg-[#0d446c] text-[#bdd630] shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0d446c]/40 hover:text-[#0d446c]'
                }`}
              >
                {tag}
              </button>
            ))}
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
                  className="group hydro-sheen cursor-pointer rounded-[26px] overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl hover:border-[#38bdf8]/45 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#07263f]/85 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#bdd630]">
                      {project.tag}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0d446c] group-hover:text-[#194da0]">
                        {project.name}
                      </h2>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {project.scope}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#194da0]">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>View Project Details</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#07263f]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-w-2xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#07263f]/80 text-white flex items-center justify-center hover:bg-[#07263f]"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-slate-100">
              <img
                src={activeProject.image}
                alt={activeProject.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-7">
              <span className="inline-block rounded-full bg-[#bdd630]/30 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-3">
                {activeProject.tag}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0d446c]">{activeProject.name}</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{activeProject.scope}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
