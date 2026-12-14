import { ALL_PRODUCTS } from './allProductsData';
import { PRODUCT_CATEGORIES } from './categoriesData';
import { getCustomProducts } from './cmsStore';
import waterproofingHero from '../assets/waterproofing-hero.jpg';

const EXTRA_PRODUCTS = [
  {
    id: 'tile-megabond-std',
    name: 'MEGABOND STANDARD',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/MEGABOND-STANDERD-300x229_0d5dacbdea.png',
    hasProductPhoto: true,
    tdsUrl: null,
    description: 'High performance polymer modified cementitious tile adhesive engineered for interior and exterior ceramic wall and floor installations.',
  },
  {
    id: 'tile-megabond-super',
    name: 'MEGABOND SUPER',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/MEGABOND-SUPER-300x229_f9c597c60c.png',
    hasProductPhoto: true,
    tdsUrl: null,
    description: 'Enhanced polymer modified high-bond tile adhesive formulated for vitrified, porcelain, and large-format tiles in wet and dry zones.',
  },
  {
    id: 'tile-megabond-ultra',
    name: 'MEGABOND ULTRA',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/MEGABOND-ULTRA-300x230_ff11828128.png',
    hasProductPhoto: true,
    tdsUrl: null,
    description: 'Ultra-high-strength deformable polymer modified adhesive designed for swimming pools, marble, granite, and heavy-duty commercial tile assemblies.',
  },
  {
    id: 'tile-megacoat-skim',
    name: 'MEGACOAT Exterior Skim Coat',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/Skim-Coat-Exteripr-193x300_b950daa402.png',
    hasProductPhoto: true,
    tdsUrl: null,
    description: 'Weather-resistant polymer modified cementitious exterior skim coat and wall putty delivering a smooth, crack-resistant architectural finish.',
  },
  {
    id: 'plant-coal-beeta',
    name: 'Coal Beeta',
    category: 'Plant Protection for Plantations',
    categorySlug: 'plant-protection-for-plantations',
    image: '/assets/images/products-custom/app-plantation.jpg',
    hasProductPhoto: false,
    tdsUrl: null,
    description: 'Specialized bituminous plant protection solution formulated to seal pruning cuts and protect plantation crops against fungal ingress and weather exposure.',
  },
  {
    id: 'plant-guard',
    name: 'Plant Guard',
    category: 'Plant Protection for Plantations',
    categorySlug: 'plant-protection-for-plantations',
    image: '/assets/images/products-custom/app-plantation.jpg',
    hasProductPhoto: false,
    tdsUrl: null,
    description: 'Protective plant care barrier coating engineered for plantations across tropical climates and all-weather agricultural conditions.',
  },
  // Official Megakem Exclusive Catalogue & Google Drive Product Additions
  {
    id: 'drive-ecolastic',
    name: 'MEGAKEM ECOlastic',
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
    image: '/assets/images/products-custom/ecolastic-32kg.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '3.6 kg, 7.2 kg & 32 kg Sets',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    description: 'Two-component flexible polymer-modified cementitious waterproofing coating for bathrooms, toilets, potable water tanks, concrete roof slabs, balconies, and gutters.',
  },
  {
    id: 'drive-megaproof-hibuild',
    name: 'MEGAKEM Megaproof Hi-Build',
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
    image: '/assets/images/products-custom/megaproof-hibuild.png',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg, 4 kg, 10 kg & 20 kg Pail',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    description: 'Premium acrylic elastomeric waterproofing and UV protective coating for concrete roofs, roof tiles, metal decks, asbestos roofs, blind walls, and exterior/interior walls.',
  },
  {
    id: 'drive-megagrout-gp',
    name: 'MEGAKEM MegaGrout GP',
    category: 'Concrete Repair, Grouts & Anchoring',
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
    image: '/assets/images/products-custom/megagrout-gp.png',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg, 5 kg & 25 kg Bags',
    colors: 'Cement Grey',
    origin: 'Made in Sri Lanka',
    description: 'Shrinkage-compensated, cement-based general-purpose grout with high flowability and extended pot life for honeycomb repair, base plate grouting, and structural void filling.',
  },
  {
    id: 'drive-megamix-sbr100',
    name: 'MEGAKEM Megamix SBR 100',
    category: 'Concrete Repair, Grouts & Anchoring',
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
    image: '/assets/images/products-custom/megakure-curing.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1L, 5L, 10L & 200L',
    colors: 'Milky White Liquid',
    origin: 'Made in Sri Lanka',
    description: 'Premium quality SBR polymer bonding agent and waterproofing admixture for concrete repair mortars, renders, floor screeds, and waterproof slurries.',
  },
  {
    id: 'drive-megaseal-pu90',
    name: 'MEGAKEM MegaSeal PU 90 SP',
    category: 'Joint Sealants & Fillers',
    categorySlug: 'joint-sealants-joint-fillers',
    image: '/assets/images/products-custom/megaseal-pu90.png',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '600 ml Sausage',
    colors: 'Grey / White / Black',
    origin: 'Made in Sri Lanka',
    description: 'One-component high-performance polyurethane elastomeric joint sealant for structural movement joints, precast façade panels, and expansion joints.',
  },
  {
    id: 'drive-mega-tile-grout',
    name: 'MEGAKEM Mega Tile Grout',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/products-custom/mega-tile-grout.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg Pack',
    colors: 'Multiple Architectural Shades',
    origin: 'Made in Sri Lanka',
    description: 'Polymer-modified water-resistant tile joint grout engineered for ceramic, porcelain, vitrified, and mosaic tile joints in wet and dry zones.',
  },
  {
    id: 'drive-megaprime-sd41',
    name: 'MEGAKEM MegaPrime S-D41',
    category: 'Anticorrosive & Protective Coatings',
    categorySlug: 'anticorrosive-and-protective-coatings',
    image: '/assets/images/products-custom/megashield-cte.png',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '4L & 200L',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    description: 'Fast-drying solvent-based bituminous primer for steel and concrete surfaces prior to torch-on bituminous membranes and protective coatings.',
  },
  {
    id: 'drive-megakem-rust-remover',
    name: 'MEGAKEM Rust Remover',
    category: 'Anticorrosive & Protective Coatings',
    categorySlug: 'anticorrosive-and-protective-coatings',
    image: '/assets/images/products-custom/megakem-rust-remover.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1L, 4L & 20L',
    colors: 'Clear Technical Liquid',
    origin: 'Made in Sri Lanka',
    description: 'Industrial rust converter and steel reinforcement cleaner formulated to remove corrosion scale from exposed rebar and structural steel before priming.',
  },
  {
    id: 'drive-top-coat-sealer',
    name: 'MEGAKEM Top Coat Sealer',
    category: 'Industrial & Architectural Flooring',
    categorySlug: 'industrial-architectural-flooring',
    image: '/assets/images/products-custom/megatitanium.png',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg Pack',
    colors: 'Clear Gloss',
    origin: 'Made in Sri Lanka',
    description: 'Styrene acrylic emulsion top coat providing a durable, gloss, protective finish for MegaTitanium cut-cement wall and floor coating systems.',
  },
  {
    id: 'drive-mega-release-sb',
    name: 'MEGAKEM Mega Release SB',
    category: 'Concrete Repair, Grouts & Anchoring',
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
    image: '/assets/images/products-custom/megakure-curing.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '20L Pail & 205L Drum',
    colors: 'Amber Liquid',
    origin: 'Made in Sri Lanka',
    description: 'Solvent-based formwork shutter release agent providing clean, stain-free concrete demolding and extended formwork service life.',
  },
];

// Dedicated studio packshots & authentic visuals replacing generic/duplicate category banners
const PRODUCT_IMAGE_OVERRIDES = {
  'MEGATITE BENTONITE WATERSTOP': {
    image: '/assets/images/products-custom/bentonite-waterstop-pack.jpg',
    hasProductPhoto: true,
  },
  'CONTOP S': {
    image: '/assets/images/products-custom/contop-s.png',
    hasProductPhoto: true,
  },
  'MEGATITANIUM': {
    image: '/assets/images/products-custom/megatitanium.png',
    hasProductPhoto: true,
  },
  'FLOORGARD HP': {
    image: '/assets/images/products-custom/floorgard-epoxy-pack.jpg',
    hasProductPhoto: true,
  },
  'FLOORGARD SLT': {
    image: '/assets/images/products-custom/floorgard-epoxy-pack.jpg',
    hasProductPhoto: true,
  },
  'FLOORGARD PRIMER': {
    image: '/assets/images/products-custom/floorgard-epoxy-pack.jpg',
    hasProductPhoto: true,
  },
  'MEGASHIELD CTE': {
    image: '/assets/images/products-custom/megashield-cte.png',
    hasProductPhoto: true,
  },
  'MEGASHIELD EP': {
    image: '/assets/images/products-custom/megashield-cte.png',
    hasProductPhoto: true,
  },
  'MEGAKEM BMPC': {
    image: '/assets/images/products-custom/app-anticorrosive.jpg',
    hasProductPhoto: false,
  },
  'CONCURE 200': {
    image: '/assets/images/products-custom/megakure-curing.jpg',
    hasProductPhoto: true,
  },
  'MEGASTRIKE WB': {
    image: '/assets/images/products-custom/megakure-curing.jpg',
    hasProductPhoto: true,
  },
  'CONDOUR ANCHOR': {
    image: '/assets/images/services/06-structural-retrofitting.jpg',
    hasProductPhoto: false,
  },
  'CONPATCH 675': {
    image: '/assets/images/services/02-concrete-repair-anticorrosion.jpg',
    hasProductPhoto: false,
  },
  'Conflex PS primer': {
    image: '/assets/images/products-custom/megaseal-pu90.png',
    hasProductPhoto: true,
  },
  'Bitumix Rubberized crack sealant': {
    image: '/assets/images/products-custom/megaseal-pu90.png',
    hasProductPhoto: true,
  },
  'Bitumix CEJS': {
    image: '/assets/images/products-custom/megaseal-pu90.png',
    hasProductPhoto: true,
  },
  'MEGAKEM CEJS': {
    image: '/assets/images/products-custom/megaseal-pu90.png',
    hasProductPhoto: true,
  },
  'Contite Soil stab': {
    image: '/assets/images/services/04-geotechnical-solutions.jpg',
    hasProductPhoto: false,
  },
  'BITUMEN EMULSION': {
    image: '/assets/images/products-custom/app-road-civil.jpg',
    hasProductPhoto: false,
  },
  'COLD MIX': {
    image: '/assets/images/products-custom/app-road-civil.jpg',
    hasProductPhoto: false,
  },
  'BITUMIX bituminous Marker Adhesive': {
    image: '/assets/images/products-custom/app-road-civil.jpg',
    hasProductPhoto: false,
  },
  'Oxidized Bitumen 85/25': {
    image: '/assets/images/products-custom/app-road-civil.jpg',
    hasProductPhoto: false,
  },
  'Seal Coat': {
    image: '/assets/images/products-custom/app-road-civil.jpg',
    hasProductPhoto: false,
  },
};

export const COMPLETE_PRODUCTS = [
  ...ALL_PRODUCTS.filter((p) => p.name !== 'MEGABOND STD/ SUPER/ ULTRA' && p.name !== 'MEGACOAT'),
  ...EXTRA_PRODUCTS,
].map((p) => {
  const override = PRODUCT_IMAGE_OVERRIDES[p.name];
  return override ? { ...p, ...override } : p;
});

// Category-specific real application photography, engineering specs & linked service
const CATEGORY_PROFILES = {
  'waterproofing-solutions-and-water-stops': {
    linkedService: 'Advanced Waterproofing',
    warrantyBadge: '10-Year Engineering Warranty Eligible',
    overviewFallback:
      'Engineered to diagnose and eliminate water infiltration permanently, forming a seamless elastomeric or crystalline hydro-barrier tailored for tropical high-rise and civil structures.',
    zones: ['Roof Slabs & Terrace Decks', 'Bathrooms & Wet Areas', 'Swimming Pools & Water Tanks', 'Basements & Retaining Walls', 'Blind Walls & Exposed Façades'],
    advantages: [
      { title: 'Zero Moisture Ingress', detail: 'Forms a continuous, crack-bridging waterproof membrane resistant to positive and negative hydrostatic pressure.' },
      { title: 'Tropical UV & Thermal Stability', detail: 'Formulated specifically for Sri Lanka and Maldives coastal humidity, monsoon rain, and intense solar exposure.' },
      { title: 'High Substrate Adhesion', detail: 'Bonds tenaciously to concrete, masonry, screed, and rendered surfaces without delamination.' },
      { title: 'ISO 9001 & ECO Certified', detail: 'Manufactured under strict ISO 9001:2015 quality controls for long-term structural durability.' },
    ],
    workflow: [
      { step: '01', title: 'Substrate Diagnostics & Cleaning', detail: 'Inspect concrete slab for hairline cracks, honeycombing, and laitance; pressure-wash and achieve a clean SSD substrate.' },
      { step: '02', title: 'Detail & Joint Treatment', detail: 'Seal construction joints, pipe penetrations, and corner fillets using compatible Megakem waterstops and reinforcement mesh.' },
      { step: '03', title: 'Precision Membrane Application', detail: 'Apply specified coats at controlled wet-film thickness (or torch-apply bituminous membrane) with cross-directional coverage.' },
      { step: '04', title: 'Ponding Test & Handover', detail: 'Cure fully and perform a 48–72 hour hydrostatic flood test prior to protective screed or tile installation.' },
    ],
    applicationImages: [
      { src: waterproofingHero, caption: 'Megakem technicians applying elastomeric waterproofing membrane across a high-rise rooftop slab in Colombo.' },
      { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'Full-envelope high-rise protection covering roof decks, wet areas, and exposed external façades.' },
      { src: '/assets/images/services/08-finale-full-building-cutaway.jpg', caption: 'Integrated top-to-foundation waterproofing across rooftop pools, podium slabs, and subterranean basements.' },
    ],
  },
  'concrete-repair-grouts-anchoring-and-other-auxiliary-products': {
    linkedService: 'Concrete Repair & Anti-Corrosion Solutions',
    warrantyBadge: 'Structural Rehabilitation Grade',
    overviewFallback:
      'High-strength structural concrete repair mortar, precision non-shrink grout, or anchoring resin formulated to restore load-bearing integrity and passivate exposed steel reinforcement.',
    zones: ['Spalled Beams & Columns', 'Marine Piers & Bridges', 'Machine Baseplate Grouting', 'Structural Anchor Bolts', 'High-Rise Core Rehabilitation'],
    advantages: [
      { title: 'High Early & Ultimate Strength', detail: 'Rapid compressive and flexural strength gain restores structural capacity with minimal downtime.' },
      { title: 'Shrinkage-Compensated Matrix', detail: 'Non-shrink formulation ensures permanent monolithic bond without perimeter cracking.' },
      { title: 'Chloride & Carbonation Barrier', detail: 'Dense low-permeability microstructure shields steel rebar from marine salt and atmospheric corrosion.' },
      { title: 'Overhead & Vertical Workability', detail: 'Thixotropic trowelable or pourable rheology engineered for effortless on-site placement.' },
    ],
    workflow: [
      { step: '01', title: 'Breakout & Rebar Exposure', detail: 'Saw-cut repair perimeter neatly and chip away deteriorated concrete to expose sound substrate and corroded rebar.' },
      { step: '02', title: 'Anti-Corrosion Rebar Priming', detail: 'Mechanically clean steel reinforcement to bright metal and coat with zinc-rich anti-corrosion primer.' },
      { step: '03', title: 'Mortar / Grout Placement', detail: 'Mix to exact water-to-powder ratio and trowel or pour continuously to eliminate air voids.' },
      { step: '04', title: 'Curing & Protective Coating', detail: 'Apply curing compound or damp cure to achieve full design compressive strength and seal with protective finish.' },
    ],
    applicationImages: [
      { src: '/assets/images/services/02-concrete-repair-anticorrosion.jpg', caption: 'Megakem technicians priming exposed reinforcement and troweling structural repair mortar on a high-rise column.' },
      { src: '/assets/images/services/03-structural-diagnostics.jpg', caption: 'Pre-repair non-destructive rebar cover and ultrasonic concrete integrity evaluation.' },
      { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'Long-term structural durability for coastal towers exposed to marine air.' },
    ],
  },
  'structural-strengthening-products-and-systems': {
    linkedService: 'Structural Retrofitting',
    warrantyBadge: 'High-Tensile CFRP & Epoxy System',
    overviewFallback:
      'Advanced carbon-fiber reinforced polymer (CFRP) and structural epoxy strengthening system engineered to upgrade load capacity, shear resistance, and seismic performance.',
    zones: ['Load-Bearing Columns', 'Bridge Girders & Decks', 'Transfer Beams & Slabs', 'Seismic Shear Walls', 'Industrial Mezzanine Upgrades'],
    advantages: [
      { title: 'Ultra-High Tensile Strength', detail: 'Dramatically increases flexural and axial load capacity with minimal added dead weight.' },
      { title: 'Zero Structural Section Loss', detail: 'Thin-profile CFRP laminates preserve architectural headroom and floor space.' },
      { title: 'Seismic Confinement', detail: 'Enhances column ductility and cyclic energy dissipation under lateral seismic loads.' },
      { title: 'Corrosion-Free Reinforcement', detail: 'Non-metallic carbon fiber matrix never rusts even in aggressive coastal environments.' },
    ],
    workflow: [
      { step: '01', title: 'Structural NDT & Surface Profiling', detail: 'Grind concrete surface to CSP-3 profile, round column corners, and verify pull-off tensile strength.' },
      { step: '02', title: 'Epoxy Priming & Putty Leveling', detail: 'Apply structural epoxy primer and fair surface depressions for 100% contact.' },
      { step: '03', title: 'CFRP Saturation & Wrapping', detail: 'Impregnate woven carbon-fiber fabric with structural epoxy saturant and roll with ribbed laminating rollers.' },
      { step: '04', title: 'Curing & Pull-Off Verification', detail: 'Allow controlled ambient cure and verify bond integrity before applying architectural fire/UV topcoat.' },
    ],
    applicationImages: [
      { src: '/assets/images/services/06-structural-retrofitting.jpg', caption: 'Megakem structural specialists wrapping woven CFRP fabric and rolling epoxy saturant onto a core column.' },
      { src: '/assets/images/services/03-structural-diagnostics.jpg', caption: 'Ultrasonic structural diagnostics validating substrate readiness prior to retrofitting.' },
      { src: '/assets/images/services/08-finale-full-building-cutaway.jpg', caption: 'Core-level load strengthening integrated across multi-story high-rise frames.' },
    ],
  },
  'industrial-architectural-flooring': {
    linkedService: 'Industrial Flooring Systems',
    warrantyBadge: 'Heavy-Duty Seamless System',
    overviewFallback:
      'High-performance self-leveling epoxy, polyurethane, or dry-shake floor hardener engineered for extreme abrasion resistance, chemical exposure, and hygienic heavy-duty traffic.',
    zones: ['Commercial Podium Halls', 'Warehouses & Logistics Hubs', 'Pharmaceutical & Food Plants', 'Multi-Story Car Parks', 'Factory Production Floors'],
    advantages: [
      { title: 'Extreme Abrasion & Impact Resistance', detail: 'Withstands continuous forklift, pallet-jack, and heavy industrial mechanical loading.' },
      { title: 'Chemical & Oil Impermeability', detail: 'Seamless joint-free finish resists fuels, hydraulic oils, acids, and industrial detergents.' },
      { title: 'Hygienic Mirror-Gloss or Anti-Slip', detail: 'Easy-to-clean monolithic surface available in smooth architectural gloss or broadcast anti-slip profiles.' },
      { title: 'Rapid Return to Service', detail: 'Engineered curing kinetics minimize facility shutdown during installation.' },
    ],
    workflow: [
      { step: '01', title: 'Diamond Grinding & Shot Blasting', detail: 'Mechanically prepare concrete slab to open pores, remove laitance, and verify moisture vapor levels.' },
      { step: '02', title: 'Epoxy Moisture-Tolerant Priming', detail: 'Apply penetrating primer to seal the concrete matrix and ensure maximum pull-off adhesion.' },
      { step: '03', title: 'Self-Leveling Application & De-Airing', detail: 'Spread resin with notched squeegee at exact film thickness and back-roll with spiked de-airing rollers.' },
      { step: '04', title: 'Curing & Traffic Handover', detail: 'Protect dust-free during cure until full mechanical and chemical resistance is achieved.' },
    ],
    applicationImages: [
      { src: '/assets/images/services/07-industrial-flooring.jpg', caption: 'Megakem flooring applicators spreading mirror-gloss self-leveling epoxy across a sunlit commercial podium.' },
      { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'Podium, parking deck, and commercial lobby flooring engineered for landmark towers.' },
      { src: '/assets/images/services/08-finale-full-building-cutaway.jpg', caption: 'Multi-level industrial and architectural floor systems from basement parking to podium halls.' },
    ],
  },
  'joint-sealants-joint-fillers': {
    linkedService: 'Passive Fire Protection Systems',
    warrantyBadge: 'Movement & Fire-Rated Sealant',
    overviewFallback:
      'High-movement elastomeric joint sealant, expansion joint filler, or certified fire-rated penetration barrier engineered to accommodate thermal movement and isolate compartments.',
    zones: ['Expansion & Movement Joints', 'MEP Risers & Cable Trays', 'Precast Curtain Wall Panels', 'Water Retaining Structure Joints', 'Concrete Runway & Podium Slabs'],
    advantages: [
      { title: 'High Movement Accommodation', detail: 'Accommodates cyclic thermal expansion and structural sway without cohesive or adhesive failure.' },
      { title: 'Weather, UV & Chemical Durability', detail: 'Resists ozone, tropical sunlight, fuel spills, and submerged water pressure.' },
      { title: 'Compartment Fire & Smoke Isolation', detail: 'Fire-rated systems prevent flame and smoke migration across high-rise MEP shafts.' },
      { title: 'Non-Sag Precision Tooling', detail: 'Smooth gun-grade extrusion for crisp vertical, overhead, and horizontal joint geometry.' },
    ],
    workflow: [
      { step: '01', title: 'Joint Cleaning & Backer Rod Sizing', detail: 'Clean joint walls free of dust/oil and insert closed-cell polyethylene backer rod to control depth-to-width ratio.' },
      { step: '02', title: 'Primer Application', detail: 'Apply recommended Megakem joint primer to porous concrete or metallic edges for permanent bond.' },
      { step: '03', title: 'Sealant / Firestop Installation', detail: 'Extrude sealant continuously from the base upward or install certified intumescent firestop boards.' },
      { step: '04', title: 'Tooling & Cure Verification', detail: 'Tool immediately to a smooth concave profile and allow full elastomeric vulcanization.' },
    ],
    applicationImages: [
      { src: '/assets/images/services/05-passive-fire-protection.jpg', caption: 'Megakem technicians installing firestop boards and gun-grade sealants around vertical MEP service risers.' },
      { src: waterproofingHero, caption: 'Watertight expansion and movement joint detailing across rooftop and wet-area slabs.' },
      { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'High-rise façade, shaft, and slab joint sealing engineered for tropical weather.' },
    ],
  },
  'underground-construction-and-soil-consolidation': {
    linkedService: 'Geotechnical Solutions',
    warrantyBadge: 'Subterranean & Ground Engineering',
    overviewFallback:
      'High-performance polyurethane/hydrogel injection resin or geosynthetic ground stabilization system engineered for deep foundations, tunnels, water-bearing strata, and retaining structures.',
    zones: ['Deep Foundation Excavations', 'Tunnels & Culverts', 'Basement Leak Injection', 'Slope & Embankment Reinforcement', 'Retaining Walls & Gabions'],
    advantages: [
      { title: 'Active Leak Water Cutoff', detail: 'Reacts rapidly with flowing groundwater to seal subterranean cracks and honeycombs permanently.' },
      { title: 'Soil Bearing Consolidation', detail: 'Stabilizes loose alluvial soils and fills subterranean voids beneath slabs and foundations.' },
      { title: 'Geosynthetic Erosion Control', detail: 'Enhances embankment stability and drainage across Sri Lanka and Maldives infrastructure.' },
      { title: 'Hydrostatic & Chemical Resilience', detail: 'Inert cured matrix withstands aggressive groundwater salts and cyclic ground pressure.' },
    ],
    workflow: [
      { step: '01', title: 'Geotechnical & Leak Investigation', detail: 'Map groundwater flow paths, soil strata, or crack trajectories via site testing and borehole data.' },
      { step: '02', title: 'Packer Drilling / Subgrade Prep', detail: 'Install high-pressure mechanical injection packers or grade foundation beds for geosynthetic laying.' },
      { step: '03', title: 'Controlled Injection / Stabilization', detail: 'Pump polyurethane/hydrogel resins at calibrated pressure or deploy biaxial geogrids and gabions.' },
      { step: '04', title: 'Verification & Structural Sealing', detail: 'Confirm zero water seepage and verify ground compaction or retaining wall alignment.' },
    ],
    applicationImages: [
      { src: '/assets/images/services/04-geotechnical-solutions.jpg', caption: 'Megakem geotechnical crew deploying biaxial geogrid and geotextile stabilization beside foundation piles.' },
      { src: '/assets/images/services/03-structural-diagnostics.jpg', caption: 'Basement and subterranean pier structural moisture and integrity diagnostics.' },
      { src: '/assets/images/services/08-finale-full-building-cutaway.jpg', caption: 'Deep foundation piles, subterranean basements, and retaining protection integrated beneath the tower.' },
    ],
  },
  'tile-adhesives-wall-putty-and-plaster-products': {
    linkedService: 'Advanced Waterproofing',
    warrantyBadge: 'Polymer-Modified Architectural Finish',
    overviewFallback:
      'High-bond polymer-modified cementitious tile adhesive or exterior skim coat engineered for non-slip vertical installation, wet-area resilience, and smooth architectural finishing.',
    zones: ['Luxury Bathrooms & Wet Areas', 'Swimming Pools & Spas', 'Large-Format Porcelain & Marble', 'Exterior & Interior Plastered Walls', 'Commercial Lobbies & Terraces'],
    advantages: [
      { title: 'Superior Tensile Bond Strength', detail: 'Polymer-modified matrix anchors heavy vitrified, granite, and porcelain tiles without hollow spots.' },
      { title: 'Non-Sag Vertical Grab', detail: 'Extended open time with zero slip on vertical walls and overhead reveals.' },
      { title: 'Submerged & Tropical Durability', detail: 'Resists thermal shock and permanent water immersion in pools and bathrooms.' },
      { title: 'Smooth Architectural Finish', detail: 'Creamy workability engineered for rapid installation and hairline-crack resistance.' },
    ],
    workflow: [
      { step: '01', title: 'Substrate Dampening & Leveling', detail: 'Clean concrete or plaster substrate free of dust and oil; dampen porous surfaces prior to troweling.' },
      { step: '02', title: 'Mechanical Mixing', detail: 'Add powder into clean water and mix with a slow-speed paddle until a smooth, lump-free paste forms.' },
      { step: '03', title: 'Notched Trowel Combing', detail: 'Comb adhesive evenly onto substrate (and back-butter large-format tiles) for 100% bed contact.' },
      { step: '04', title: 'Setting & Grouting', detail: 'Press tiles firmly into place with uniform spacer joints and allow 24 hours before grouting.' },
    ],
    applicationImages: [
      { src: '/assets/images/products-custom/app-tile-adhesives.jpg', caption: 'Megakem tiler combing polymer-modified tile adhesive for large-format luxury terrace installation in Colombo.' },
      { src: waterproofingHero, caption: 'Seamless wet-area waterproofing paired beneath tile adhesive beds for zero seepage.' },
      { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'Architectural wall, pool, and interior finishes engineered for luxury high-rise living.' },
    ],
  },
  'anticorrosive-and-protective-coatings': {
    linkedService: 'Concrete Repair & Anti-Corrosion Solutions',
    warrantyBadge: 'Marine & Industrial Protection',
    overviewFallback:
      'High-build coal-tar epoxy, epoxy barrier, or bituminous protective coating engineered to shield structural steel, coastal pipelines, and concrete against severe chemical and marine corrosion.',
    zones: ['Structural Steel Bridge Girders', 'Coastal Pipelines & Marine Piles', 'Sewage & Effluent Tanks', 'Industrial Storage Vessels', 'Buried Concrete Foundations'],
    advantages: [
      { title: 'Impermeable Chemical & Salt Barrier', detail: 'Resists marine chlorides, hydrogen sulfide, sewage effluents, and aggressive industrial fumes.' },
      { title: 'High-Build Single-Coat Coverage', detail: 'Achieves protective dry film thickness rapidly by airless spray or heavy-duty roller.' },
      { title: 'Tenacious Steel & Concrete Bond', detail: 'Bonds permanently to blast-cleaned steel and primed reinforced concrete.' },
      { title: 'Long Service Life Intervals', detail: 'Extends asset maintenance cycles across Sri Lanka and Maldives coastal infrastructure.' },
    ],
    workflow: [
      { step: '01', title: 'Abrasive Blast / Substrate Cleaning', detail: 'Prepare steel to Sa 2.5 profile or clean concrete free of laitance, oil, and loose scale.' },
      { step: '02', title: 'Two-Component Mixing', detail: 'Homogenize base and hardener components thoroughly and observe induction time per TDS.' },
      { step: '03', title: 'Airless Spray or Roller Application', detail: 'Apply uniform coats at controlled wet-film thickness, paying special attention to welds and edges.' },
      { step: '04', title: 'DFT Inspection & Curing', detail: 'Verify dry film thickness and pinhole freedom before immersion or service exposure.' },
    ],
    applicationImages: [
      { src: '/assets/images/products-custom/app-anticorrosive.jpg', caption: 'Megakem industrial coatings specialist applying high-build anticorrosive barrier onto steel girders and pipelines.' },
      { src: '/assets/images/services/02-concrete-repair-anticorrosion.jpg', caption: 'Reinforcement passivation and structural anti-corrosion rehabilitation on coastal towers.' },
      { src: '/assets/images/services/03-structural-diagnostics.jpg', caption: 'Non-destructive corrosion diagnostics verifying long-term reinforcement protection.' },
    ],
  },
  'road-civil-construction-speciality-products': {
    linkedService: 'Geotechnical Solutions',
    warrantyBadge: 'Highway & Expressway Grade',
    overviewFallback:
      'Bituminous emulsion, ready-to-use cold asphalt mix, oxidized bitumen, or road seal coat formulated for rapid expressway maintenance, tack coating, and heavy-traffic pavement durability.',
    zones: ['Expressways & Highways', 'Airport Aprons & Runways', 'Bridge Deck Waterproofing', 'Pothole & Utility Trench Repair', 'Industrial Access Roads'],
    advantages: [
      { title: 'Rapid Traffic Re-Opening', detail: 'Fast-breaking emulsions and cold-mix compounds minimize road closure downtime.' },
      { title: 'Superior Aggregate Adhesion', detail: 'Locks mineral aggregates tightly against stripping under monsoon rainfall and heavy axle loads.' },
      { title: 'Thermal Rutting Resistance', detail: 'Maintains binder elasticity across intense tropical asphalt surface temperatures.' },
      { title: 'Proven Civil Specification', detail: 'Trusted across major national road and municipal infrastructure projects.' },
    ],
    workflow: [
      { step: '01', title: 'Pavement Cleaning & Sweeping', detail: 'Remove loose gravel, dust, and standing water from the road base or pothole cavity.' },
      { step: '02', title: 'Tack Coat / Emulsion Spraying', detail: 'Apply uniform bituminous emulsion tack coat at the specified spray rate.' },
      { step: '03', title: 'Placement & Compaction', detail: 'Spread cold mix or seal coat evenly and compact firmly using vibratory plate or steel roller.' },
      { step: '04', title: 'Curing & Traffic Release', detail: 'Allow emulsion break/set and reopen cleanly to vehicular traffic.' },
    ],
    applicationImages: [
      { src: '/assets/images/products-custom/app-road-civil.jpg', caption: 'Highway construction crew applying bituminous tack coat and fresh asphalt along a Sri Lankan expressway.' },
      { src: '/assets/images/services/04-geotechnical-solutions.jpg', caption: 'Subgrade geogrid stabilization and embankment reinforcement beneath major roadways.' },
      { src: '/assets/images/services/07-industrial-flooring.jpg', caption: 'Heavy-duty civil and industrial deck surfacing engineered for continuous wheel loads.' },
    ],
  },
  'plant-protection-for-plantations': {
    linkedService: 'Advanced Waterproofing',
    warrantyBadge: 'Plantation Care Formulation',
    overviewFallback:
      'Specialized bituminous and protective tree-wound barrier formulated for Sri Lanka’s rubber, tea, and highland plantations to seal pruning cuts and prevent fungal or rainwater decay.',
    zones: ['Rubber Estate Tapping Panels', 'Tea & Highland Pruning Cuts', 'Orchard & Timber Grafting Wounds', 'Tropical Estate Tree Care'],
    advantages: [
      { title: 'Waterproof Wound Seal', detail: 'Instantly seals freshly pruned bark against monsoon rain and moisture penetration.' },
      { title: 'Fungal & Pathogen Shield', detail: 'Helps protect vulnerable plant tissue from bark rot and airborne spores.' },
      { title: 'Flexible Natural Expansion', detail: 'Accommodates natural bark callus growth without cracking or peeling.' },
      { title: 'Ready-to-Brush Field Use', detail: 'Easy brush-on consistency requiring zero heating or complex mixing in estate conditions.' },
    ],
    workflow: [
      { step: '01', title: 'Clean Pruning Cut', detail: 'Ensure pruned bark or tapping panel is cleanly cut and free of loose debris.' },
      { step: '02', title: 'Stir Product Uniformly', detail: 'Stir container gently before use to achieve uniform consistency.' },
      { step: '03', title: 'Brush Even Barrier Coat', detail: 'Apply a continuous protective coat over the exposed wound and slightly onto surrounding bark.' },
      { step: '04', title: 'Air-Dry Protection', detail: 'Allow natural air-drying to form a durable weather-resistant plantation seal.' },
    ],
    applicationImages: [
      { src: '/assets/images/products-custom/app-plantation.jpg', caption: 'Plantation specialist brushing protective bituminous tree-wound sealant in a misty Sri Lankan highland estate.' },
      { src: '/assets/images/2218969793-PLANTATIONS-FOR-PLANT-PROTECTION-9-1-_3ea9bf5cf2.jpg', caption: 'Trusted estate-grade plant protection engineered for tropical highland climates.' },
      { src: '/assets/images/services/04-geotechnical-solutions.jpg', caption: 'Slope and soil erosion protection across Sri Lankan agricultural and hillside estates.' },
    ],
  },
};

const DEFAULT_PROFILE = {
  linkedService: 'Advanced Waterproofing',
  warrantyBadge: 'ISO 9001:2015 Certified System',
  overviewFallback:
    'Specialized Megakem construction chemical formulation engineered for superior bond strength, environmental resilience, and long-term architectural performance across Sri Lanka and the Maldives.',
  zones: ['High-Rise Developments', 'Commercial & Hospitality Projects', 'Industrial Infrastructure', 'Residential & Architectural Finishes'],
  advantages: [
    { title: 'Proven Field Performance', detail: 'Trusted across Sri Lanka’s most demanding landmark towers, hotels, and civil engineering projects.' },
    { title: 'Tropical Climate Formulation', detail: 'Engineered specifically for high humidity, coastal salt exposure, and intense UV radiation.' },
    { title: 'Consistent Batch Quality', detail: 'Manufactured and quality-verified under ISO 9001:2015 laboratory standards.' },
    { title: 'Full Technical Support', detail: 'Backed by Megakem Engineering’s certified on-site technical inspection and application teams.' },
  ],
  workflow: [
    { step: '01', title: 'Surface Preparation', detail: 'Ensure substrate is structurally sound, clean, and free of dust, grease, or loose particles.' },
    { step: '02', title: 'Precision Mixing', detail: 'Follow official Technical Data Sheet (TDS) mixing ratios using a slow-speed mechanical mixer.' },
    { step: '03', title: 'Controlled Application', detail: 'Apply evenly using recommended trowels, rollers, or spray equipment at specified coverage rates.' },
    { step: '04', title: 'Curing & Inspection', detail: 'Protect fresh application from rain or traffic until full design performance is reached.' },
  ],
  applicationImages: [
    { src: waterproofingHero, caption: 'Certified Megakem Engineering applicators delivering precision on-site installation.' },
    { src: '/assets/images/services/02-concrete-repair-anticorrosion.jpg', caption: 'Strict on-site quality control across structural concrete and architectural substrates.' },
    { src: '/assets/images/services/00-aerial-drone-full-building.jpg', caption: 'Engineered protection trusted on flagship high-rise developments across Colombo.' },
  ],
};

// Per-product official specs extracted verbatim from Megakem Drive Exclusive Catalogue & Brochures
const PRODUCT_SPECS_MAP = {
  'Megalastic Super 540': {
    packSize: '7.2 kg & 36 kg Sets',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • 10-Year Warranty System',
    overview:
      'Two-component flexible polymer-modified cementitious waterproofing membrane engineered for swimming pools, potable water tanks, retaining walls, stones/marbles, bridge decks, bathrooms, permanent wet areas, and extreme service class structures.',
    zones: ['Swimming Pools', 'Potable Water Tanks', 'Bathrooms & Permanent Wet Areas', 'Retaining Walls & Bridge Decks', 'Stones & Marbles'],
  },
  'Megashield B5010': {
    packSize: '1L, 4L & 10L Pails',
    colors: 'Black (Bituminous)',
    origin: 'Made in Sri Lanka',
    standard: 'Rubberized & Fibrated Bitumen Emulsion',
    overview:
      'Rubberized and fibrated bitumen emulsion waterproofing coating formulated for concrete foundations, retaining walls, wet areas, and protective damp-proof membranes.',
  },
  'Megakem DPC60': {
    packSize: '20L Pail',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    standard: 'Oxidized Bitumen Damp-Proof Course',
    overview:
      'High-performance waterproofing liquid mix of oxidized bitumen and organic solvent additives engineered for damp-proof courses, substructures, and foundation protection.',
  },
  'Bitumat Fiberlon': {
    packSize: '1m × 10m Rolls (4mm)',
    colors: 'Black / Mineral Granule',
    origin: 'Bitumat • Megakem Approved',
    standard: 'Torch-Applied Bituminous Membrane • 10-Year Warranty',
    overview:
      'High-performance torch-applied APP/SBS modified bituminous waterproofing membrane (including Bitumode Delta-P high-rise roof systems) delivering long-term protection for exposed roof slabs and landscaped terrace decks.',
  },
  'Contite WS2': {
    packSize: '25 kg + Liquid Set',
    colors: 'Cement Grey',
    origin: 'Cormix International',
    standard: 'Flexible Polymer Cementitious Membrane',
    overview:
      'Two-component flexible polymer-modified cementitious waterproofing membrane engineered for concrete water-retaining structures, basements, wet areas, and roof slabs.',
  },
  'MEGABOND STANDARD': {
    packSize: '25 kg Bag',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Tile Adhesive',
    overview:
      'High-performance polymer-modified tile adhesive for internal and external walls and floors, terracotta, ceramic, and porcelain tiles with excellent bond strength and workability.',
    zones: ['Internal & External Walls', 'Floor Tiles', 'Terracotta', 'Ceramic & Porcelain Tiles'],
  },
  'MEGABOND SUPER': {
    packSize: '25 kg Bag',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Enhanced Polymer-Modified Tile Adhesive',
    overview:
      'High-performance polymer-modified tile adhesive engineered for tile-on-tile applications, granite, vitrified tiles, and demanding commercial installations.',
    zones: ['Tile on Tile', 'Granite Slabs', 'Vitrified Tiles', 'Walls & Floors'],
  },
  'MEGABOND ULTRA': {
    packSize: '25 kg Bag',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'Ultra High-Strength Deformable Adhesive',
    overview:
      'Ultra-high-strength polymer-modified tile adhesive specially formulated for swimming pools, glass mosaics, marble, engineered stones, and quartz installations.',
    zones: ['Swimming Pools', 'Glass & Marble', 'Engineered Stones & Quartz', 'Heavy-Duty Commercial'],
  },
  'MEGACOAT Exterior Skim Coat': {
    packSize: '20 kg Bag',
    colors: 'White',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Cementitious Skim Coat',
    overview:
      'Polymer-modified cementitious skim coat providing a smooth, durable, weather-resistant base for exterior and interior paint and cement-based decorative coatings.',
    zones: ['Exterior Façades', 'Interior Plastered Walls', 'Decorative Paint Base'],
  },
};

export function getAllProducts() {
  return [...getCustomProducts(), ...COMPLETE_PRODUCTS];
}

export function getProductDetails(productId) {
  const all = getAllProducts();
  const product = all.find((p) => p.id === productId);
  if (!product) return null;

  const categoryObj = PRODUCT_CATEGORIES.find((c) => c.slug === product.categorySlug);
  const profile = CATEGORY_PROFILES[product.categorySlug] || DEFAULT_PROFILE;
  const specOverride = PRODUCT_SPECS_MAP[product.name] || {};

  const related = all.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  return {
    ...product,
    categorySummary: categoryObj?.summary || '',
    overview: specOverride.overview || product.description || profile.overviewFallback,
    packSize: product.packSize || specOverride.packSize || 'Standard Industrial Packaging (See TDS)',
    colors: product.colors || specOverride.colors || 'Standard Technical Grade',
    origin: product.origin || specOverride.origin || 'Megakem Quality Assured',
    standard: specOverride.standard || 'ISO 9001:2015 Certified System',
    linkedService: profile.linkedService,
    warrantyBadge: profile.warrantyBadge,
    zones: specOverride.zones || profile.zones,
    advantages: profile.advantages,
    workflow: profile.workflow,
    applicationImages: profile.applicationImages,
    related,
  };
}
