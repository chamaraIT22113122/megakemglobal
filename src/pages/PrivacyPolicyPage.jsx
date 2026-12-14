import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { BRAND } from '../data/siteData';

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        subtitle="Megakem Lanka (Private) Limited & Megakem Engineering (Private) Limited"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        backgroundImage="/assets/images/services/03-structural-diagnostics.jpg"
      />
      <HydroSection className="py-16 bg-[#f8fafd]">
        <Reveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-6">
            <img
              src="/assets/images/WhatsApp-Image-2026-09-03-at-12.02_77c4433af5.jpg"
              alt="Megakem Official Document"
              className="w-full rounded-2xl border border-slate-100"
            />
            <p className="text-sm text-slate-600 leading-relaxed">
              For any privacy or data inquiries regarding Megakem Lanka (Pvt) Ltd or Megakem Engineering (Pvt) Ltd, please contact{' '}
              <a href={`mailto:${BRAND.email}`} className="font-bold text-[#194da0] underline">
                {BRAND.email}
              </a>{' '}
              or call {BRAND.hotline}.
            </p>
          </div>
        </Reveal>
      </HydroSection>
    </div>
  );
}
