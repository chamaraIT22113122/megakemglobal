import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Building2,
  HardHat,
  Award,
  CheckCircle2,
  Send,
  MessageCircle,
} from 'lucide-react';
import { LOYALTY_DEALERS } from '../data/loyaltyDbExtract';
import { addSubmission } from '../data/cmsStore';

/**
 * Single pinned scroll-morphing onboarding card:
 * - Beat 0 (0%–48% scroll): Become an Authorized Megakem Dealer
 * - Beat 1 (48%–100% scroll): Become a Certified Megakem Applicator (Megakem Loyalty fields)
 * Visitors can also click the top mode pills to jump directly between Dealer & Applicator.
 */
export default function PartnerApplicatorScrollCard() {
  const stageRef = useRef(null);
  const [mode, setMode] = useState('dealer'); // 'dealer' | 'applicator'

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });
  const barScaleX = useTransform(smooth, [0, 1], [0, 1]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setMode(v >= 0.48 ? 'applicator' : 'dealer');
    });
  }, [scrollYProgress]);

  const jumpToMode = (targetMode) => {
    setMode(targetMode);
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * (targetMode === 'dealer' ? 0.1 : 0.78),
      behavior: 'smooth',
    });
  };

  // Dealer form state
  const [partnerForm, setPartnerForm] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    district: '',
    email: '',
    notes: '',
  });
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  // Certified Applicator form state (aligned with Megakem Loyalty Member schema)
  const [applicatorForm, setApplicatorForm] = useState({
    memberName: '',
    phone: '',
    whatsappNumber: '',
    nic: '',
    birthday: '',
    location: '',
    zone: 'Zone 01',
    connectedHardware: '',
    equipment: '',
    notes: '',
  });
  const [applicatorSubmitted, setApplicatorSubmitted] = useState(false);

  const loyaltyZones = useMemo(
    () => Array.from(new Set(LOYALTY_DEALERS.map((d) => d.zone))).sort(),
    []
  );

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Dealer Application',
      subject: `Dealer Partnership Application — ${partnerForm.district}`,
      name: `${partnerForm.contactPerson} (${partnerForm.businessName})`,
      email: partnerForm.email || 'Not provided',
      phone: partnerForm.phone,
      message: `District: ${partnerForm.district}\nBusiness: ${partnerForm.businessName}\nDetails: ${partnerForm.notes}`,
    });
    setPartnerSubmitted(true);
  };

  const handleApplicatorSubmit = (e) => {
    e.preventDefault();
    addSubmission({
      type: 'Applicator Application',
      subject: `Certified Applicator Registration — ${applicatorForm.location} (${applicatorForm.zone})`,
      name: applicatorForm.memberName,
      email: 'Via Megakem Loyalty Onboarding',
      phone: applicatorForm.phone,
      message: [
        `Full Name: ${applicatorForm.memberName}`,
        `Phone: ${applicatorForm.phone}`,
        `WhatsApp: ${applicatorForm.whatsappNumber || applicatorForm.phone}`,
        `NIC Number: ${applicatorForm.nic}`,
        `Date of Birth: ${applicatorForm.birthday || 'Not provided'}`,
        `Location / Town: ${applicatorForm.location}`,
        `Distribution Zone: ${applicatorForm.zone}`,
        `Connected Hardware / Dealer: ${applicatorForm.connectedHardware || 'Not specified'}`,
        `Equipment & Specialization: ${applicatorForm.equipment || 'Not specified'}`,
        applicatorForm.notes ? `Additional Notes: ${applicatorForm.notes}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    });
    setApplicatorSubmitted(true);
  };

  const isDealer = mode === 'dealer';

  return (
    <section
      ref={stageRef}
      className="relative h-[220vh] bg-white border-t border-slate-200/80"
    >
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden px-3 sm:px-6 lg:px-8 pt-16 pb-4 sm:pb-6">
        <div
          className={`relative w-full max-w-7xl max-h-[calc(100dvh-5rem)] overflow-y-auto lg:overflow-hidden lg:max-h-none rounded-[24px] sm:rounded-[32px] text-white p-5 sm:p-10 shadow-2xl border transition-colors duration-700 ${
            isDealer
              ? 'bg-gradient-to-br from-[#0d446c] via-[#0f4875] to-[#194da0] border-white/15'
              : 'bg-gradient-to-br from-[#06223d] via-[#0b3861] to-[#0f5885] border-[#05c3f5]/30'
          }`}
        >
          {/* Top Scroll-Driven Hydro Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#05c3f5] via-[#bdd630] to-[#05c3f5]"
          />

          {/* Top Interactive Mode Switcher Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 p-1">
              <button
                type="button"
                onClick={() => jumpToMode('dealer')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  isDealer ? 'bg-[#bdd630] text-[#041220] shadow-xs' : 'text-white/75 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                01 Authorized Dealer
              </button>
              <button
                type="button"
                onClick={() => jumpToMode('applicator')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  !isDealer ? 'bg-[#05c3f5] text-[#041220] shadow-xs' : 'text-white/75 hover:text-white'
                }`}
              >
                <HardHat className="w-3.5 h-3.5" />
                02 Certified Applicator
              </button>
            </div>

            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              Scroll to switch • {isDealer ? 'Next: Certified Applicator' : 'Megakem Loyalty Program'}
            </span>
          </div>

          {/* Smooth Cross-Fading Single Card Body */}
          <AnimatePresence mode="wait">
            {isDealer ? (
              <motion.div
                key="dealer-mode"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Dealer Left Copy */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#bdd630]/15 border border-[#bdd630]/35 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    <Building2 className="w-3.5 h-3.5" />
                    Island-Wide Expansion
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    Become an Authorized Megakem Dealer
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Partner with Sri Lanka’s leading ISO 9001:2015 &amp; ECO Label certified construction chemical manufacturer. We support hardware stores, paint centers, and regional distributors across all 25 districts with factory-direct pricing, applicator training, and Megakem Loyalty Rewards.
                  </p>
                  <div className="space-y-2 text-xs font-bold text-white/90 pt-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                      <span>Direct Panagoda Factory Dispatch &amp; Merchandising Support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                      <span>Priority Listing on the Official Sri Lanka Dealer Map</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#bdd630] shrink-0" />
                      <span>Technical Sales Support &amp; Contractor Referrals</span>
                    </div>
                  </div>
                </div>

                {/* Dealer Right Form */}
                <div className="lg:col-span-7">
                  <div className="rounded-3xl bg-white text-[#0d446c] p-5 sm:p-7 shadow-xl">
                    {partnerSubmitted ? (
                      <div className="py-8 text-center space-y-3">
                        <CheckCircle2 className="w-12 h-12 text-[#bdd630] fill-[#0d446c] mx-auto" />
                        <h3 className="text-xl font-extrabold text-[#0d446c]">
                          Partnership Inquiry Received!
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                          Thank you, <strong>{partnerForm.contactPerson}</strong>. Our Megakem Lanka Sales &amp; Distribution team will contact you shortly regarding dealership onboarding in <strong>{partnerForm.district}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setPartnerSubmitted(false);
                            setPartnerForm({
                              businessName: '',
                              contactPerson: '',
                              phone: '',
                              district: '',
                              email: '',
                              notes: '',
                            });
                          }}
                          className="mt-2 rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handlePartnerSubmit} className="space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Hardware / Company Name *
                            </label>
                            <input
                              required
                              type="text"
                              value={partnerForm.businessName}
                              onChange={(e) =>
                                setPartnerForm({ ...partnerForm, businessName: e.target.value })
                              }
                              placeholder="e.g. Lanka Hardware & Paint Center"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Contact Person *
                            </label>
                            <input
                              required
                              type="text"
                              value={partnerForm.contactPerson}
                              onChange={(e) =>
                                setPartnerForm({ ...partnerForm, contactPerson: e.target.value })
                              }
                              placeholder="Full name"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Phone Number *
                            </label>
                            <input
                              required
                              type="tel"
                              value={partnerForm.phone}
                              onChange={(e) =>
                                setPartnerForm({ ...partnerForm, phone: e.target.value })
                              }
                              placeholder="07X XXX XXXX"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              District / Town *
                            </label>
                            <input
                              required
                              type="text"
                              value={partnerForm.district}
                              onChange={(e) =>
                                setPartnerForm({ ...partnerForm, district: e.target.value })
                              }
                              placeholder="e.g. Kandy, Galle, Gampaha"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Email
                            </label>
                            <input
                              type="email"
                              value={partnerForm.email}
                              onChange={(e) =>
                                setPartnerForm({ ...partnerForm, email: e.target.value })
                              }
                              placeholder="shop@example.com"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                            Shop Type / Product Interest
                          </label>
                          <textarea
                            rows={2}
                            value={partnerForm.notes}
                            onChange={(e) =>
                              setPartnerForm({ ...partnerForm, notes: e.target.value })
                            }
                            placeholder="Hardware store, paint center, tile showroom, or regional distributor..."
                            className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-medium text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-7 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-lg transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5 text-[#bdd630]" />
                          Apply as Authorized Dealer
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="applicator-mode"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Applicator Left Copy */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#05c3f5]/15 border border-[#05c3f5]/40 px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#05c3f5]">
                    <HardHat className="w-3.5 h-3.5 text-[#bdd630]" />
                    Megakem Loyalty • Certified Applicators
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    Become a Certified Megakem Applicator
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Join Sri Lanka’s official Megakem Applicator Network &amp; Loyalty Rewards Program. Register with your details and connected Megakem hardware outlet to earn QR scan points, tier rewards (Bronze → Platinum), and official Certified Applicator ID accreditation.
                  </p>
                  <div className="space-y-2 text-xs font-bold text-white/90 pt-1">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#bdd630] shrink-0" />
                      <span>Earn Points &amp; Annual Tier Cash Rewards via Megakem Loyalty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#05c3f5] shrink-0" />
                      <span>Official Certified Applicator ID Card &amp; Hands-On Training</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#05c3f5] shrink-0" />
                      <span>Direct Technical Support &amp; Local Project Referrals</span>
                    </div>
                  </div>
                </div>

                {/* Applicator Right Form */}
                <div className="lg:col-span-7">
                  <div className="rounded-3xl bg-white text-[#0d446c] p-5 sm:p-7 shadow-xl">
                    {applicatorSubmitted ? (
                      <div className="py-8 text-center space-y-3">
                        <CheckCircle2 className="w-12 h-12 text-[#bdd630] fill-[#0d446c] mx-auto" />
                        <h3 className="text-xl font-extrabold text-[#0d446c]">
                          Applicator Registration Received!
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                          Thank you, <strong>{applicatorForm.memberName}</strong>. Our Megakem Loyalty &amp; Technical Onboarding team will verify your NIC and connected hardware outlet in <strong>{applicatorForm.location}</strong> ({applicatorForm.zone}).
                        </p>
                        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                          <a
                            href={`https://wa.me/94777535755?text=${encodeURIComponent(
                              `Hello Megakem Loyalty Desk, I just submitted my Certified Applicator registration (${applicatorForm.memberName}, NIC: ${applicatorForm.nic}, Town: ${applicatorForm.location}, Zone: ${applicatorForm.zone}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#1fb858]"
                          >
                            <MessageCircle className="w-4 h-4" />
                            Confirm on WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setApplicatorSubmitted(false);
                              setApplicatorForm({
                                memberName: '',
                                phone: '',
                                whatsappNumber: '',
                                nic: '',
                                birthday: '',
                                location: '',
                                zone: 'Zone 01',
                                connectedHardware: '',
                                equipment: '',
                                notes: '',
                              });
                            }}
                            className="rounded-full bg-[#0d446c] px-5 py-2.5 text-xs font-extrabold text-white cursor-pointer"
                          >
                            Register Another Applicator
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleApplicatorSubmit} className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={applicatorForm.memberName}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, memberName: e.target.value })
                              }
                              placeholder="e.g. K. A. Sunil Perera"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              NIC Number *
                            </label>
                            <input
                              type="text"
                              required
                              value={applicatorForm.nic}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, nic: e.target.value })
                              }
                              placeholder="e.g. 199012345678 or 901234567V"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              required
                              value={applicatorForm.phone}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, phone: e.target.value })
                              }
                              placeholder="07X XXX XXXX"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              WhatsApp Number
                            </label>
                            <input
                              type="tel"
                              value={applicatorForm.whatsappNumber}
                              onChange={(e) =>
                                setApplicatorForm({
                                  ...applicatorForm,
                                  whatsappNumber: e.target.value,
                                })
                              }
                              placeholder="07X XXX XXXX"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Date of Birth
                            </label>
                            <input
                              type="date"
                              value={applicatorForm.birthday}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, birthday: e.target.value })
                              }
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Location / Town *
                            </label>
                            <input
                              type="text"
                              required
                              value={applicatorForm.location}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, location: e.target.value })
                              }
                              placeholder="e.g. Homagama, Kandy"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Supply Zone *
                            </label>
                            <select
                              value={applicatorForm.zone}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, zone: e.target.value })
                              }
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3 py-2 text-xs font-bold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            >
                              {loyaltyZones.map((z) => (
                                <option key={z} value={z}>
                                  {z}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Connected Hardware
                            </label>
                            <input
                              type="text"
                              list="megakem-hardware-list-scroll"
                              value={applicatorForm.connectedHardware}
                              onChange={(e) =>
                                setApplicatorForm({
                                  ...applicatorForm,
                                  connectedHardware: e.target.value,
                                })
                              }
                              placeholder="Select or type hardware..."
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                            <datalist id="megakem-hardware-list-scroll">
                              {LOYALTY_DEALERS.map((d) => (
                                <option key={d.id} value={`${d.name} (${d.city || d.districtName})`} />
                              ))}
                            </datalist>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Specialization / Equipment
                            </label>
                            <input
                              type="text"
                              value={applicatorForm.equipment}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, equipment: e.target.value })
                              }
                              placeholder="Waterproofing, Tile Fixing, Titanium, Epoxy..."
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0d446c] mb-1">
                              Experience / Notes
                            </label>
                            <input
                              type="text"
                              value={applicatorForm.notes}
                              onChange={(e) =>
                                setApplicatorForm({ ...applicatorForm, notes: e.target.value })
                              }
                              placeholder="e.g. 5+ years waterproofing team of 4"
                              className="w-full rounded-xl bg-[#f3f7fb] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0d446c] focus:border-[#194da0] focus:outline-none"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="hydro-sheen inline-flex items-center gap-2 rounded-full bg-[#0d446c] hover:bg-[#194da0] px-7 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-lg transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5 text-[#bdd630]" />
                          Apply as Certified Applicator
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
