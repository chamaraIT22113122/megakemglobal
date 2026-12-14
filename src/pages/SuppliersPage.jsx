import PageHeader from '../components/PageHeader';
import { Reveal, HydroSection } from '../components/MotionReveal';
import { SUPPLIERS } from '../data/siteData';

export default function SuppliersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Global & Wardena Group Supply Chain"
        title="Our Suppliers"
        subtitle={SUPPLIERS.intro}
        breadcrumbs={[{ label: 'Our Suppliers' }]}
        backgroundImage="/assets/images/products-custom/app-anticorrosive.jpg"
      />

      <HydroSection className="py-20 bg-[#f8fafd]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUPPLIERS.items.map((sup, idx) => (
              <Reveal key={sup.name} variant="droplet" delay={idx * 0.08}>
                <div className="hydro-sheen h-full rounded-[28px] bg-white border border-slate-200/85 p-8 shadow-sm hover:shadow-xl hover:border-[#38bdf8]/40 transition-all flex flex-col gap-6">
                  <div className="h-24 rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center justify-center">
                    <img
                      src={sup.logo}
                      alt={sup.name}
                      className="max-h-16 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-[#0d446c] mb-3">{sup.name}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{sup.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </HydroSection>
    </div>
  );
}
