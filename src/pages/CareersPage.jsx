import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  Building2,
  ArrowRight,
  CheckCircle2,
  Upload,
  Send,
  ChevronDown,
  Award,
  FlaskConical,
  HardHat,
  TrendingUp,
  Mail,
  Phone,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { BRAND } from '../data/siteData';
import { getCareers, addSubmission, subscribeCms } from '../data/cmsStore';
import waterproofingHero from '../assets/waterproofing-hero.jpg';

const CULTURE_PILLARS = [
  {
    icon: HardHat,
    title: 'Landmark Engineering Exposure',
    description:
      'Work directly on Sri Lanka’s most iconic commercial towers, hotels, hydro power plants, and national infrastructure projects.',
  },
  {
    icon: FlaskConical,
    title: 'R&D & Technical Mastery',
    description:
      'Learn alongside qualified scientists, chemists, and specialist applicators using international formulations and ISO 9001:2015 standards.',
  },
  {
    icon: TrendingUp,
    title: 'Wardena Group Career Growth',
    description:
      'Long-term career progression across Megakem Lanka (Pvt) Ltd, Megakem Engineering (Pvt) Ltd, and the diversified Wardena Venture Holdings group.',
  },
  {
    icon: Award,
    title: 'Safety & Certified Training',
    description:
      'Structured technical certification programs, site safety standards, and ongoing mentorship from senior engineering leaders.',
  },
];

const OPEN_ROLES = [
  {
    id: 'site-engineer',
    title: 'Site Engineer — Waterproofing & Structural Repair',
    department: 'Engineering & Site',
    entity: 'Megakem Engineering (Pvt) Ltd',
    location: 'Sri Jayawardenepura Kotte / Islandwide Sites',
    type: 'Full-Time',
    summary:
      'Lead on-site technical supervision, surface preparation inspection, and quality assurance for waterproofing, concrete repair, and structural retrofitting projects.',
    responsibilities: [
      'Supervise certified application crews on commercial, high-rise, and civil infrastructure sites.',
      'Ensure strict compliance with Megakem Technical Data Sheets (TDS), method statements, and safety standards.',
      'Coordinate with client engineers, consultants, and project managers on progress and testing.',
    ],
    requirements: [
      'BSc in Civil Engineering, NDT, HNDE, or equivalent qualification.',
      '1–3 years of site experience in waterproofing, concrete rehabilitation, or specialist contracting.',
      'Strong technical communication skills and willingness to travel to project sites.',
    ],
  },
  {
    id: 'technical-sales',
    title: 'Technical Sales Executive — Construction Chemicals',
    department: 'Sales & Technical',
    entity: 'Megakem Lanka (Pvt) Ltd',
    location: 'Colombo / Gampaha / Outstation',
    type: 'Full-Time',
    summary:
      'Drive specification sales and build lasting partnerships with architects, contractors, hardware dealers, and corporate project developers.',
    responsibilities: [
      'Promote Megakem’s 125+ product portfolio including waterproofing membranes, tile adhesives, repair mortars, and industrial flooring.',
      'Conduct product demonstrations, site visits, and technical presentations for project teams.',
      'Grow dealer distribution across assigned territories in coordination with our islandwide channel network.',
    ],
    requirements: [
      'Qualification in Civil/Construction Technology, Marketing, or related field.',
      'Minimum 2 years of B2B sales experience in construction chemicals, paints, or building materials.',
      'Valid riding/driving license and strong relationship-building skills.',
    ],
  },
  {
    id: 'qc-rd-chemist',
    title: 'Quality Control & R&D Chemist',
    department: 'Manufacturing & R&D',
    entity: 'Megakem Lanka (Pvt) Ltd',
    location: 'Panagoda Industrial Estate, Homagama',
    type: 'Full-Time',
    summary:
      'Support raw-material inspection, batch quality assurance, and new product formulation at Megakem’s ISO 9001:2015 certified manufacturing plant.',
    responsibilities: [
      'Conduct physical and chemical quality testing on cementitious, acrylic, epoxy, and bituminous formulations.',
      'Assist senior scientists in new product development and locally engineered construction chemical alternatives.',
      'Maintain ISO 9001:2015 and ECO Label laboratory documentation and compliance records.',
    ],
    requirements: [
      'BSc in Chemistry, Polymer Science, Chemical Engineering, or Institute of Chemistry (IChemC) qualification.',
      'Experience in construction chemicals, coatings, or polymer laboratory testing is an added advantage.',
      'High attention to detail and analytical problem-solving mindset.',
    ],
  },
  {
    id: 'quantity-surveyor',
    title: 'Quantity Surveyor — Specialist Contracting',
    department: 'Engineering & Site',
    entity: 'Megakem Engineering (Pvt) Ltd',
    location: 'Sri Jayawardenepura Kotte',
    type: 'Full-Time',
    summary:
      'Prepare accurate BOQs, tender estimations, interim valuations, and cost control reports for waterproofing and engineering contracts.',
    responsibilities: [
      'Prepare competitive quotations and technical-commercial tender submissions.',
      'Manage site measurements, subcontractor billing, variations, and final accounts.',
      'Track project budgets and material consumption alongside site engineering teams.',
    ],
    requirements: [
      'Degree or Diploma in Quantity Surveying (NCT / HNDE / BSc).',
      '2+ years of experience in commercial construction or specialist subcontracting.',
      'Proficiency in MS Excel, AutoCAD take-offs, and Sri Lankan standard methods of measurement.',
    ],
  },
  {
    id: 'applicator-supervisor',
    title: 'Waterproofing & Industrial Flooring Supervisor',
    department: 'Engineering & Site',
    entity: 'Megakem Engineering (Pvt) Ltd',
    location: 'Islandwide Project Sites',
    type: 'Full-Time',
    summary:
      'Lead hands-on application teams for torch-on membranes, elastomeric coatings, epoxy/PU industrial floors, and injection grouting.',
    responsibilities: [
      'Guide applicators on substrate preparation, mixing ratios, film thickness, and finishing quality.',
      'Enforce PPE usage and safe working practices at height and in confined basement spaces.',
      'Submit daily site progress and material usage reports to the Site Engineer.',
    ],
    requirements: [
      '3+ years of hands-on experience in waterproofing membranes or industrial epoxy/PU flooring.',
      'Proven leadership managing skilled application crews on deadline-driven sites.',
    ],
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain & Logistics Coordinator',
    department: 'Operations',
    entity: 'Megakem Lanka (Pvt) Ltd',
    location: 'Panagoda Industrial Estate, Homagama',
    type: 'Full-Time',
    summary:
      'Coordinate inventory planning, dispatch scheduling, and islandwide distribution between our Panagoda plant, sales outlets, and authorized dealers.',
    responsibilities: [
      'Manage daily dispatch schedules for project deliveries and channel network partners.',
      'Monitor raw material and finished goods stock levels to prevent production bottlenecks.',
      'Coordinate with procurement and transport partners to ensure on-time islandwide delivery.',
    ],
    requirements: [
      'Diploma or Degree in Supply Chain Management, Logistics, or Business Administration.',
      '2+ years of experience in manufacturing warehouse or distribution operations.',
    ],
  },
];

const DEPARTMENTS = ['All', 'Engineering & Site', 'Manufacturing & R&D', 'Sales & Technical', 'Operations'];

export default function CareersPage() {
  const [cmsRoles, setCmsRoles] = useState(() => getCareers().filter((r) => r.active !== false));
  const [selectedDept, setSelectedDept] = useState('All');
  const [expandedRole, setExpandedRole] = useState(() => cmsRoles[0]?.id || '');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: cmsRoles[0]?.title || 'General Application',
    experience: '1–3 Years',
    coverNote: '',
  });
  const [cvFileName, setCvFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    return subscribeCms(() => {
      setCmsRoles(getCareers().filter((r) => r.active !== false));
    });
  }, []);

  const departments = useMemo(
    () => ['All', ...new Set(cmsRoles.map((r) => r.department))],
    [cmsRoles]
  );

  const filteredRoles = useMemo(
    () =>
      selectedDept === 'All'
        ? cmsRoles
        : cmsRoles.filter((role) => role.department === selectedDept),
    [cmsRoles, selectedDept]
  );

  const handleApplyClick = (roleTitle) => {
    setFormData((prev) => ({ ...prev, position: roleTitle }));
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Career Application',
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      role: formData.position,
      cvName: cvFileName || 'Not attached',
      message: `${formData.experience} experience — ${formData.coverNote}`,
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Careers at Megakem"
        title="Build Sri Lanka’s Future With Us"
        subtitle="Join Megakem Lanka (Pvt) Ltd and Megakem Engineering (Pvt) Ltd — providing a dynamic, challenging, and considerate environment for engineers, scientists, and construction professionals."
        breadcrumbs={[{ label: 'Careers' }]}
        backgroundImage="/assets/images/services/02-concrete-repair-anticorrosion.jpg"
      />

      {/* Culture & Why Megakem */}
      <HydroSection className="py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
              <span className="w-6 h-[2px] bg-[#bdd630]" />
              <span>Life at Megakem • Wardena Venture Holdings</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
              Why Grow Your Career With Megakem?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CULTURE_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl bg-[#f8fafd] border border-slate-200/80 p-7 hover:bg-white hover:shadow-lg transition-all">
                    <div className="w-11 h-11 rounded-xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#0d446c] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </HydroSection>

      {/* Current Opportunities */}
      <HydroSection className="py-20 bg-[#f8fafd] border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                <span className="w-6 h-[2px] bg-[#bdd630]" />
                <span>Open Positions</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0d446c] tracking-tight">
                Current Opportunities
              </h2>
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-[#0d446c] text-[#bdd630] shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0d446c]/40 hover:text-[#0d446c]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredRoles.map((role) => {
              const isOpen = expandedRole === role.id;
              return (
                <div
                  key={role.id}
                  className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedRole(isOpen ? '' : role.id)}
                    className="w-full px-6 sm:px-8 py-6 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#0d446c]/8 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#194da0]">
                          {role.department}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {role.entity}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0d446c]">
                        {role.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#194da0]" />
                          {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#194da0]" />
                          {role.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyClick(role.title);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.stopPropagation();
                            handleApplyClick(role.title);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white hover:bg-[#194da0] transition-colors"
                      >
                        Apply Now <ArrowRight className="w-3.5 h-3.5 text-[#bdd630]" />
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0d446c]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-7 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-6">
                      <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                        {role.summary}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0d446c] mb-3">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {role.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                                <CheckCircle2 className="w-4 h-4 text-[#bdd630] fill-[#0d446c] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0d446c] mb-3">
                            Qualifications &amp; Experience
                          </h4>
                          <ul className="space-y-2">
                            {role.requirements.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                                <CheckCircle2 className="w-4 h-4 text-[#194da0] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </HydroSection>

      {/* Application Form & Direct HR Contact */}
      <section ref={formRef} className="py-20 bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 cols: HR Contact & General Talent Pool */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194da0]">
                <span className="w-6 h-[2px] bg-[#bdd630]" />
                <span>Submit Your Application</span>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0d446c] tracking-tight">
                Apply Online or Join Our Talent Pool
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Don’t see an exact match? Submit your CV under General Application — our Human Resources team reviews applications year-round for upcoming engineering, laboratory, and commercial roles.
              </p>
            </div>

            <div className="rounded-3xl bg-[#051627] text-white p-7 space-y-5">
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#bdd630]">
                Human Resources Desk
              </div>
              <div className="space-y-3.5 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#bdd630] shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-white">Head Office — Megakem Engineering</div>
                    <div className="text-xs text-white/70 mt-0.5">
                      No. 600 Welikada-Nawala Road, Sri Jayawardenepura Kotte
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-4 h-4 text-[#bdd630] shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-white">Manufacturing Plant — Megakem Lanka</div>
                    <div className="text-xs text-white/70 mt-0.5">
                      Stage 2, Templeburg Industrial Estate, Panagoda, Homagama
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
                  <a
                    href={`mailto:${BRAND.email}?subject=Career%20Application%20—%20Megakem`}
                    className="flex items-center gap-2 text-white/85 hover:text-[#bdd630]"
                  >
                    <Mail className="w-4 h-4 text-[#bdd630]" />
                    <span>{BRAND.email}</span>
                  </a>
                  <a
                    href={`tel:${BRAND.hotline}`}
                    className="flex items-center gap-2 text-white/85 hover:text-[#bdd630]"
                  >
                    <Phone className="w-4 h-4 text-[#bdd630]" />
                    <span>{BRAND.hotlineDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right 7 cols: Application Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f8fafd] border border-slate-200/90 p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0d446c] text-[#bdd630] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0d446c]">
                    Application Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-[#0d446c]">{formData.fullName}</span>. Your application for{' '}
                    <span className="font-bold text-[#0d446c]">{formData.position}</span> has been recorded. You may also send your CV directly to{' '}
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Application: ${formData.position} — ${formData.fullName}`)}`}
                      className="font-bold text-[#194da0] underline"
                    >
                      {BRAND.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        position: cmsRoles[0]?.title || 'General Application',
                        experience: '1–3 Years',
                        coverNote: '',
                      });
                      setCvFileName('');
                    }}
                    className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0d446c] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#194da0] cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+94 7X XXX XXXX"
                        className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                        Years of Experience
                      </label>
                      <select
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                      >
                        <option>Fresh Graduate / Entry Level</option>
                        <option>1–3 Years</option>
                        <option>3–5 Years</option>
                        <option>5+ Years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                      Position Applying For *
                    </label>
                    <select
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                    >
                      {cmsRoles.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                      <option value="General Application / Future Openings">
                        General Application / Future Openings
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                      Attach CV / Resume (PDF or DOC)
                    </label>
                    <label className="flex items-center justify-between gap-3 rounded-xl bg-white border border-dashed border-slate-300 hover:border-[#194da0] px-4 py-3.5 cursor-pointer transition-colors">
                      <span className="flex items-center gap-2.5 text-sm text-slate-600 truncate">
                        <Upload className="w-4 h-4 text-[#194da0] shrink-0" />
                        <span className="truncate">
                          {cvFileName || 'Choose your CV file (PDF, DOC, DOCX)'}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-[#194da0] shrink-0">Browse</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setCvFileName(file ? file.name : '');
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0d446c] mb-2">
                      Brief Cover Note
                    </label>
                    <textarea
                      rows={4}
                      value={formData.coverNote}
                      onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                      placeholder="Tell us briefly about your engineering, technical, or industry background..."
                      className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm text-[#0d446c] focus:border-[#194da0] focus:ring-2 focus:ring-[#194da0]/15 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0d446c] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#194da0] transition-colors cursor-pointer"
                  >
                    Submit Application
                    <Send className="w-4 h-4 text-[#bdd630]" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
