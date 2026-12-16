import { ALL_PRODUCTS } from './allProductsData';
import { PRODUCT_CATEGORIES } from './categoriesData';
import { getCustomProducts, getProductOverrides } from './cmsStore';
import { LOYALTY_CATALOG_PRODUCTS } from './loyaltyCatalogProducts';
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
    image: '/assets/images/products-mockups/coal-beeta.png',
    hasProductPhoto: true,
    tdsUrl: null,
    description: 'Specialized bituminous plant protection solution formulated to seal pruning cuts and protect plantation crops against fungal ingress and weather exposure.',
  },
  {
    id: 'plant-guard',
    name: 'Plant Guard',
    category: 'Plant Protection for Plantations',
    categorySlug: 'plant-protection-for-plantations',
    image: '/assets/images/products-mockups/plant-guard.png',
    hasProductPhoto: true,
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
  // Additional Official Products Extracted Read-Only from Megakem Loyalty Catalog
  {
    id: 'loyalty-megaflex-100',
    productNo: 'MKL67',
    name: 'MEGAKEM MegaFlex 100',
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
    image: '/assets/images/loyalty-products/mkl67-megaflex-100.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: 'Standard Industrial Pack',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    description: 'High-flexibility elastomeric waterproofing membrane engineered for roof slabs, terraces, balconies, and crack-bridging wet-area protection.',
  },
  {
    id: 'loyalty-megaproof-ultra',
    productNo: 'MKL61',
    name: 'MEGAKEM Megaproof Ultra',
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
    image: '/assets/images/loyalty-products/mkl61-megaproof-1-kg-ultra.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg, 4 kg, 10 kg & 20 kg (Grey & White)',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    description: 'Ultra-high-build flexible waterproofing coating in Grey and White formulated for exposed concrete roofs, parapets, and extreme Sri Lankan monsoon conditions.',
  },
  {
    id: 'loyalty-megakem-rfs',
    productNo: 'MKL68',
    name: 'MEGAKEM RFS',
    category: 'Exterior & Interior Protective Coatings',
    categorySlug: 'exterior-interior-protective-coatings',
    image: '/assets/images/loyalty-products/mkl68-megakem-rfs.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: 'Standard Pack',
    origin: 'Made in Sri Lanka',
    description: 'Specialized protective construction chemical formulation engineered by Megakem Lanka for high-durability structural and surface protection.',
  },
  {
    id: 'loyalty-mega-release',
    productNo: 'MKL19',
    name: 'MEGAKEM Mega Release',
    category: 'Concrete Admixtures & Curing Compounds',
    categorySlug: 'concrete-admixtures-and-curing-compounds',
    image: '/assets/images/loyalty-products/mkl19-mega-release-20ltr.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '20 L & 205 L Drum',
    origin: 'Made in Sri Lanka',
    description: 'High-efficiency chemical mould & shuttering release agent ensuring clean, stain-free concrete stripping and extended formwork life.',
  },
  {
    id: 'loyalty-tile-grout',
    productNo: 'MKL40',
    name: 'MEGAKEM Tile Grout',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/loyalty-products/mkl40-megakem-tile-grout-1kg.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '1 kg Pack',
    origin: 'Made in Sri Lanka',
    description: 'Polymer-modified water-repellent cementitious tile joint grout delivering smooth, crack-free, stain-resistant joints for walls and floors.',
  },
  {
    id: 'loyalty-tile-mortar',
    productNo: 'MKL76',
    name: 'MEGAKEM Tile Mortar',
    category: 'Tile Adhesives, Wall Putty & Plaster',
    categorySlug: 'tile-adhesives-wall-putty-and-plaster-products',
    image: '/assets/images/loyalty-products/mkl76-tile-motar-25kg.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '25 kg Bag',
    origin: 'Made in Sri Lanka',
    description: 'Factory-blended polymer-modified cementitious tile fixing mortar engineered for consistent bond strength and workability on interior and exterior substrates.',
  },
  {
    id: 'loyalty-pu90-normal',
    productNo: 'MKL33',
    name: 'MEGAKEM PU Sealant — PU90 Normal',
    category: 'Joint Sealants & Joint Fillers',
    categorySlug: 'joint-sealants-joint-fillers',
    image: '/assets/images/loyalty-products/mkl33-pu-sealand-pu90-normal.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: 'Standard Cartridge / Sausage',
    origin: 'Made in Sri Lanka',
    description: 'One-component moisture-curing polyurethane elastomeric joint sealant for expansion joints, precast concrete panels, and architectural perimeter sealing.',
  },
  {
    id: 'loyalty-pu90-sp',
    productNo: 'MKL32',
    name: 'MEGAKEM PU Sealant — PU90 SP',
    category: 'Joint Sealants & Joint Fillers',
    categorySlug: 'joint-sealants-joint-fillers',
    image: '/assets/images/loyalty-products/mkl32-pu-sealand-pu90-sp.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: 'Standard Cartridge / Sausage',
    origin: 'Made in Sri Lanka',
    description: 'Special-performance high-modulus polyurethane joint sealant engineered for heavy-duty structural movement joints and industrial floors.',
  },
  {
    id: 'loyalty-rust-killer',
    productNo: 'MKL75',
    name: 'MEGAKEM Rust Killer',
    category: 'Anticorrosive & Protective Coatings',
    categorySlug: 'anticorrosive-and-protective-coatings',
    image: '/assets/images/loyalty-products/mkl75-rust-killer-10l.jpg',
    hasProductPhoto: true,
    tdsUrl: null,
    packSize: '10 L Can',
    origin: 'Made in Sri Lanka',
    description: 'Fast-acting chemical rust converter and derusting treatment that neutralizes rebar and structural steel oxidation prior to anti-corrosive priming.',
  },
  {
    id: 'loyalty-top-coat-sealer',
    productNo: 'MKL36',
    name: 'MEGAKEM Top Coat Sealer',
    category: 'Exterior & Interior Protective Coatings',
    categorySlug: 'exterior-interior-protective-coatings',
    image: '/assets/images/products-custom/app-anticorrosive.jpg',
    hasProductPhoto: false,
    tdsUrl: null,
    packSize: 'Standard Pack',
    origin: 'Made in Sri Lanka',
    description: 'Clear UV-resistant protective topcoat sealer formulated to lock in architectural finishes, concrete, and masonry surfaces against moisture and staining.',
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

// Dedicated transparent 3D product mockups for items without original packaging photos
// Kept strictly inside this website (never modifies megakem-loyalty or any database)
const PRODUCT_IMAGE_OVERRIDES = {
  'Megaproof Hi-Build': {
    image: '/assets/images/loyalty-products/mkl56-megaproof-hi-build-grey-20-kg.jpg',
    hasProductPhoto: true,
  },
  'Megaproof - Ultra': {
    image: '/assets/images/loyalty-products/mkl64-megaproof-grey-20-kg-ultra.jpg',
    hasProductPhoto: true,
  },
  'MEGAKEM Top Coat Sealer': {
    image: '/assets/images/products-mockups/megakem-top-coat-sealer.png',
    hasProductPhoto: true,
  },
  'MEGATITE BENTONITE WATERSTOP': {
    image: '/assets/images/products-mockups/megatite-bentonite-waterstop.png',
    hasProductPhoto: true,
  },
  'CONTOP S': {
    image: '/assets/images/products-mockups/contop-s.png',
    hasProductPhoto: true,
  },
  'FLOORGARD HP': {
    image: '/assets/images/products-mockups/floorgard-hp.png',
    hasProductPhoto: true,
  },
  'FLOORGARD SLT': {
    image: '/assets/images/products-mockups/floorgard-slt.png',
    hasProductPhoto: true,
  },
  'FLOORGARD PRIMER': {
    image: '/assets/images/products-mockups/floorgard-primer.png',
    hasProductPhoto: true,
  },
  'MEGASHIELD CTE': {
    image: '/assets/images/products-mockups/megashield-cte.png',
    hasProductPhoto: true,
  },
  'MEGASHIELD EP': {
    image: '/assets/images/products-mockups/megashield-ep.png',
    hasProductPhoto: true,
  },
  'MEGAKEM BMPC': {
    image: '/assets/images/products-mockups/megakem-bmpc.png',
    hasProductPhoto: true,
  },
  'CONCURE 200': {
    image: '/assets/images/products-mockups/concure-200.png',
    hasProductPhoto: true,
  },
  'MEGASTRIKE WB': {
    image: '/assets/images/products-mockups/megastrike-wb.png',
    hasProductPhoto: true,
  },
  'CONDOUR ANCHOR': {
    image: '/assets/images/products-mockups/condour-anchor.png',
    hasProductPhoto: true,
  },
  'CONPATCH 675': {
    image: '/assets/images/products-mockups/conpatch-675.png',
    hasProductPhoto: true,
  },
  'Conflex PS primer': {
    image: '/assets/images/products-mockups/conflex-ps-primer.png',
    hasProductPhoto: true,
  },
  'Bitumix Rubberized crack sealant': {
    image: '/assets/images/products-mockups/bitumix-crack-sealant.png',
    hasProductPhoto: true,
  },
  'Bitumix CEJS': {
    image: '/assets/images/products-mockups/bitumix-cejs.png',
    hasProductPhoto: true,
  },
  'MEGAKEM CEJS': {
    image: '/assets/images/products-mockups/megakem-cejs.png',
    hasProductPhoto: true,
  },
  'Contite Soil stab': {
    image: '/assets/images/products-mockups/contite-soil-stab.png',
    hasProductPhoto: true,
  },
  'BITUMEN EMULSION': {
    image: '/assets/images/products-mockups/bitumen-emulsion.png',
    hasProductPhoto: true,
  },
  'COLD MIX': {
    image: '/assets/images/products-mockups/cold-mix.png',
    hasProductPhoto: true,
  },
  'BITUMIX bituminous Marker Adhesive': {
    image: '/assets/images/products-mockups/bitumix-marker-adhesive.png',
    hasProductPhoto: true,
  },
  'Oxidized Bitumen 85/25': {
    image: '/assets/images/products-mockups/oxidized-bitumen-85-25.png',
    hasProductPhoto: true,
  },
  'Seal Coat': {
    image: '/assets/images/products-mockups/seal-coat.png',
    hasProductPhoto: true,
  },
};

function normProductKey(name = '') {
  return String(name)
    .toLowerCase()
    .replace(/^megakem\s+/i, '')
    .replace(/\b\d+(\.\d+)?\s*(kg|g|l|ltr|ml|set|sets|can)\b/gi, '')
    .replace(/[^a-z0-9]+/g, '')
    .trim();
}

const EXPLICIT_DUPLICATE_NAMES = new Set([
  'MEGABOND STD/ SUPER/ ULTRA',
  'MEGACOAT',
  'Mega seal PU 90 SP',
  'MEGAPRIME S-D41',
  'CONTITE PUE100/E101',
  'CONTITE G600',
  'CONGARD ZINC – A two component zinc epoxy primer for coating rebar and steel',
]);

const LOYALTY_KEYS = LOYALTY_CATALOG_PRODUCTS.map((p) => normProductKey(p.name));

const seenKeys = new Set(LOYALTY_KEYS);

const NON_DUPLICATE_PARTNER_AND_CORE = ALL_PRODUCTS.filter((p) => {
  if (EXPLICIT_DUPLICATE_NAMES.has(p.name)) return false;
  const k = normProductKey(p.name);
  if (seenKeys.has(k)) return false;
  if (LOYALTY_KEYS.some((lk) => lk === k || (k.length >= 6 && (lk.includes(k) || k.includes(lk))))) {
    return false;
  }
  seenKeys.add(k);
  return true;
}).map((p) => {
  const override = PRODUCT_IMAGE_OVERRIDES[p.name];
  const merged = override ? { ...p, ...override } : { ...p };
  const isMegakem = /^mega/i.test(merged.name.trim());
  return {
    ...merged,
    brandLine: isMegakem ? 'megakem' : 'partner',
  };
});

const PLANTATION_EXTRAS = EXTRA_PRODUCTS.filter(
  (p) => p.id === 'plant-coal-beeta' || p.id === 'plant-guard'
).map((p) => ({
  ...p,
  brandLine: /^mega/i.test(p.name.trim()) ? 'megakem' : 'partner',
}));

const CATEGORY_FIXES = {
  'Megaproof Hi-Build': {
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  'Megalastic Super 540': {
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  'MEGAKEM Ecolastic Set': {
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  'MegaFlex 100': {
    category: 'Waterproofing Solutions & Water-Stops',
    categorySlug: 'waterproofing-solutions-and-water-stops',
  },
  'MEGAGROUT GP': {
    category: 'Concrete Repair, Grouts & Anchoring',
    categorySlug: 'concrete-repair-grouts-anchoring-and-other-auxiliary-products',
  },
};

const COLOR_PALETTE = [
  { key: 'light grey', name: 'Light Grey', hex: '#cbd5e1', textDark: true },
  { key: 'dark grey', name: 'Dark Grey', hex: '#475569', textDark: false },
  { key: 'cement grey', name: 'Cement Grey', hex: '#94a3b8', textDark: true },
  { key: 'white', name: 'White', hex: '#f8fafc', textDark: true },
  { key: 'grey', name: 'Grey', hex: '#8b95a5', textDark: false },
  { key: 'gray', name: 'Grey', hex: '#8b95a5', textDark: false },
  { key: 'black', name: 'Black', hex: '#18202c', textDark: false },
  { key: 'yellow', name: 'Yellow', hex: '#eab308', textDark: true },
  { key: 'red', name: 'Red', hex: '#dc2626', textDark: false },
  { key: 'green', name: 'Green', hex: '#16a34a', textDark: false },
  { key: 'blue', name: 'Blue', hex: '#194da0', textDark: false },
  { key: 'amber', name: 'Amber', hex: '#d97706', textDark: false },
  { key: 'clear', name: 'Clear Gloss', hex: '#e0f2fe', textDark: true },
];

export function stripHtml(raw = '') {
  if (!raw) return '';
  return String(raw)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseSizeInfo(text = '') {
  const m = String(text).match(/(\d+(?:\.\d+)?)\s*(kg|g|l|ltr|ml)\b/i);
  if (!m) return null;
  const num = parseFloat(m[1]);
  let unit = m[2].toLowerCase();
  if (unit === 'ltr') unit = 'L';
  else if (unit === 'l') unit = 'L';
  const sortValue = unit === 'g' || unit === 'ml' ? num / 1000 : num;
  return {
    sizeLabel: `${Number.isInteger(num) ? num : num} ${unit}`,
    sortValue,
    key: `${num}_${unit.toLowerCase()}`,
  };
}

function parseColorInfo(text = '') {
  const lower = String(text).toLowerCase();
  for (const c of COLOR_PALETTE) {
    if (lower.includes(c.key)) return c;
  }
  return null;
}

function buildSizeAndColorData(product, fallbackImage) {
  const rawVariants = Array.isArray(product.variants) ? product.variants : [];
  const enriched = rawVariants
    .map((v) => {
      const sz = parseSizeInfo(v.name || v.size || '');
      const col = parseColorInfo(v.name || v.color || '');
      return {
        productNo: v.productNo || null,
        name: v.name || product.name,
        sizeLabel: sz ? sz.sizeLabel : v.size || 'Standard',
        sortValue: sz ? sz.sortValue : 999,
        sizeKey: sz ? sz.key : 'std',
        colorName: col ? col.name : null,
        colorHex: col ? col.hex : null,
        colorTextDark: col ? col.textDark : false,
        image: v.image || fallbackImage,
      };
    })
    .sort((a, b) => a.sortValue - b.sortValue);

  // Deduplicated sorted size list (preferring the largest/best image for each unique size)
  const sizeMap = new Map();
  for (const v of enriched) {
    if (!sizeMap.has(v.sizeKey)) {
      sizeMap.set(v.sizeKey, v);
    }
  }
  const sizeLineup = Array.from(sizeMap.values()).sort((a, b) => a.sortValue - b.sortValue);

  // Group colors if variants contain explicit colors OR product.colors has multiple shades
  const colorMap = new Map();
  for (const v of enriched) {
    if (!v.colorName) continue;
    if (!colorMap.has(v.colorName)) {
      colorMap.set(v.colorName, {
        name: v.colorName,
        hex: v.colorHex,
        textDark: v.colorTextDark,
        variants: [],
      });
    }
    const entry = colorMap.get(v.colorName);
    if (!entry.variants.some((x) => x.sizeKey === v.sizeKey)) {
      entry.variants.push(v);
    }
  }

  // Fallback for variants without color tag when sibling variants DO have a color (e.g. Megaproof 1 kg Ultra = Grey)
  if (colorMap.size >= 1) {
    const missingColorVariants = enriched.filter((v) => !v.colorName);
    if (missingColorVariants.length > 0 && colorMap.has('Grey')) {
      const greyEntry = colorMap.get('Grey');
      for (const mv of missingColorVariants) {
        if (!greyEntry.variants.some((x) => x.sizeKey === mv.sizeKey)) {
          greyEntry.variants.push({ ...mv, colorName: 'Grey', colorHex: '#8b95a5' });
        }
      }
      greyEntry.variants.sort((a, b) => a.sortValue - b.sortValue);
    }
  }

  // Also parse static colors string if no variant colors found (e.g. "Grey / White")
  if (colorMap.size === 0 && product.colors) {
    const parts = String(product.colors)
      .split(/[/,&]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const part of parts) {
      const col = parseColorInfo(part);
      if (col && !colorMap.has(col.name)) {
        colorMap.set(col.name, {
          name: col.name,
          hex: col.hex,
          textDark: col.textDark,
          variants: sizeLineup,
        });
      }
    }
  }

  const colorOptions = Array.from(colorMap.values()).map((c) => ({
    ...c,
    variants: [...c.variants].sort((a, b) => a.sortValue - b.sortValue),
  }));

  // Build clean deduplicated packSize string
  let cleanPackSize = product.packSize;
  if (sizeLineup.length > 0 && sizeLineup.some((s) => s.sizeKey !== 'std')) {
    cleanPackSize = sizeLineup.map((s) => s.sizeLabel).join(' · ');
  } else if (product.packSize) {
    const tokens = String(product.packSize)
      .split(/[/·]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const seenSz = new Set();
    const cleanTokens = [];
    for (const tok of tokens) {
      const parsed = parseSizeInfo(tok);
      const k = parsed ? parsed.key : tok.toLowerCase();
      if (!seenSz.has(k)) {
        seenSz.add(k);
        cleanTokens.push(parsed ? parsed.sizeLabel : tok);
      }
    }
    cleanPackSize = cleanTokens.join(' · ');
  }

  return {
    cleanPackSize,
    sizeLineup: sizeLineup.filter((s) => s.sizeKey !== 'std'),
    colorOptions,
  };
}

// Merge color-split Loyalty product families (e.g., MEGATITANIUM + Light + Yellow)
// into a single unified product card with all colors & pack sizes (website-only, DB untouched)
const MERGED_LOYALTY_RAW = (() => {
  const megaTitaniumFamily = LOYALTY_CATALOG_PRODUCTS.filter((p) =>
    /^megatitanium\b/i.test(p.name.trim())
  );
  const others = LOYALTY_CATALOG_PRODUCTS.filter(
    (p) => !/^megatitanium\b/i.test(p.name.trim())
  );

  if (megaTitaniumFamily.length <= 1) return LOYALTY_CATALOG_PRODUCTS;

  const primary =
    megaTitaniumFamily.find((p) => p.name.trim().toUpperCase() === 'MEGATITANIUM') ||
    megaTitaniumFamily[0];

  const mergedVariants = megaTitaniumFamily.flatMap((p) => p.variants || []);
  const unifiedMegaTitanium = {
    ...primary,
    name: 'MEGATITANIUM',
    description:
      stripHtml(primary.description) ||
      'Polymer-modified architectural titanium cut-cement wall and floor coating system available in White, Light Grey, Grey, Black, and Yellow.',
    variants: mergedVariants,
  };

  return [...others, unifiedMegaTitanium];
})();

const TAGGED_LOYALTY_PRODUCTS = MERGED_LOYALTY_RAW.map((p) => {
  const override = PRODUCT_IMAGE_OVERRIDES[p.name];
  const catFix = CATEGORY_FIXES[p.name];
  const merged = {
    ...p,
    ...(catFix || {}),
    ...(override || {}),
    description: stripHtml(p.description),
    brandLine: 'megakem',
  };
  const { cleanPackSize, sizeLineup, colorOptions } = buildSizeAndColorData(merged, merged.image);
  return {
    ...merged,
    packSize: cleanPackSize || merged.packSize,
    sizeLineup,
    colorOptions,
  };
});

export const COMPLETE_PRODUCTS = [
  ...TAGGED_LOYALTY_PRODUCTS,
  ...NON_DUPLICATE_PARTNER_AND_CORE,
  ...PLANTATION_EXTRAS,
];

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

// Per-product official TDS specs, verified pack sizes & consumption rates (extracted directly from Megakem & partner TDS PDFs)
const PRODUCT_SPECS_MAP = {
  'Megalastic Super 540': {
    packSize: '7.2 kg · 36 kg Sets',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • 10-Year Warranty System',
    coverageRate: 1.0,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 1.0 kg/m² per coat (~0.8 mm WFT) • Apply 2 coats (2.0 kg/m² total)',
    overview:
      'Two-component flexible polymer-modified cementitious waterproofing membrane engineered for swimming pools, potable water tanks, retaining walls, stones/marbles, bridge decks, bathrooms, permanent wet areas, and extreme service class structures.',
    zones: ['Swimming Pools', 'Potable Water Tanks', 'Bathrooms & Permanent Wet Areas', 'Retaining Walls & Bridge Decks', 'Stones & Marbles'],
  },
  'MEGAKEM Ecolastic Set': {
    packSize: '3.6 kg · 7.2 kg · 32 kg Sets',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • 2K Cementitious Waterproofing',
    coverageRate: 0.92,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 0.85–1.00 kg/m² per coat (~1.0 mm WFT) • Apply 2 coats',
  },
  'Megaproof Hi-Build': {
    packSize: '1 kg · 4 kg · 10 kg · 20 kg',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • UV Acrylic Elastomeric Membrane',
    coverageRate: 0.55,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats (excl. prime coat) • Overall 1.0–1.2 kg/m² (0.5 mm DFT)',
  },
  'Megaproof - Ultra': {
    packSize: '1 kg · 4 kg · 10 kg · 20 kg',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • Ultra High-Build Elastomeric Membrane',
    coverageRate: 0.55,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats (excl. 1:3 prime coat) • Overall 1.0–1.2 kg/m² (0.5–1.5 mm DFT)',
  },
  'MegaFlex 100': {
    packSize: '450 g',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'ISO 9001:2015 • Flexible Acrylic Crack Filler & Sealant',
    coverageRate: 0.25,
    coverageUnit: 'kg',
    defaultCoats: 1,
    linearNote: '~31.5 running m per 450 g pack (2×3 mm crack)',
    coverageNote: 'Official TDS: ~70 running m/kg for 2 mm × 3 mm cracks (~31.5 m per 450 g pack) • 1 coat fill',
  },
  'MEGAKEM DPC 60': {
    packSize: '4 L · 20 L',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    standard: 'Oxidized Bitumen Damp-Proof Course',
    coverageRate: 0.4,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats • 2.5 m²/L per coat (0.40 L/m² per coat)',
  },
  'Megakem DPC 60': {
    packSize: '4 L · 20 L',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    standard: 'Oxidized Bitumen Damp-Proof Course',
    coverageRate: 0.4,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats • 2.5 m²/L per coat (0.40 L/m² per coat)',
    overview:
      'High-performance waterproofing liquid mix of oxidized bitumen and organic solvent additives engineered for damp-proof courses, substructures, and foundation protection.',
  },
  'MEGA SHIELD B 5010 CAN': {
    packSize: '1 L · 4 L · 10 L',
    colors: 'Black (Bituminous)',
    origin: 'Made in Sri Lanka',
    standard: 'Rubberized & Fibrated Bitumen Emulsion',
    coverageRate: 0.33,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 2+ coats • 2–4 m²/L per coat (3 m²/L/coat for 400 µm DFT)',
  },
  'Megashield B 5010': {
    packSize: '1 L · 4 L · 10 L',
    colors: 'Black (Bituminous)',
    origin: 'Made in Sri Lanka',
    standard: 'Rubberized & Fibrated Bitumen Emulsion',
    coverageRate: 0.33,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 2+ coats • 2–4 m²/L per coat (3 m²/L/coat for 400 µm DFT)',
    overview:
      'Rubberized and fibrated bitumen emulsion waterproofing coating formulated for concrete foundations, retaining walls, wet areas, and protective damp-proof membranes.',
  },
  'MEGA PRIME S-D41': {
    packSize: '4 L · 200 L',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    standard: 'ASTM D41 Bituminous Primer',
    coverageRate: 0.22,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 primer coat • ~4–5 m²/L on concrete/steel (4 L pail & 200 L drum)',
  },
  'Megamix SBR (New Formula)': {
    packSize: '1 L · 5 L · 10 L · 20 L · 200 L',
    colors: 'Milky White Liquid',
    origin: 'Made in Sri Lanka',
    standard: 'SBR Polymer Bonding Agent & Admixture',
    coverageRate: 0.25,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 10 L per 50 kg cement for repair mortar/screed (~0.25 L/m² as bonding coat)',
  },
  'Mega Release': {
    packSize: '20 L · 205 L',
    colors: 'Amber Liquid',
    origin: 'Made in Sri Lanka',
    standard: 'Chemical Formwork Mould Release Agent',
    coverageRate: 0.04,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 coat • 15–35 m²/L (Non-porous 30–35, Semi-porous 25–30, Porous 15–25 m²/L)',
  },
  'MEGAKEM Rust Killer': {
    packSize: '1 L · 4 L · 10 L',
    colors: 'Clear Technical Liquid',
    origin: 'Made in Sri Lanka',
    standard: 'Chemical Rust Converter & Rebar Cleaner',
    coverageRate: 0.15,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Nominal rate: 1 coat • ~6–8 m²/L depending on steel oxidation severity',
  },
  'MEGAKEM Top Coat Sealer': {
    packSize: '1 kg',
    colors: 'Clear Gloss',
    origin: 'Made in Sri Lanka',
    standard: 'UV-Resistant Styrene Acrylic Protective Sealer',
    coverageRate: 0.14,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Apply 2 spray coats (dilutable up to 20% with water) • 1 kg can',
  },
  'MEGATITANIUM': {
    packSize: '1 kg · 5 kg · 20 kg',
    colors: 'White / Light Grey / Grey / Black / Yellow',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Architectural Titanium Coating',
    coverageRate: 1.0,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 2 coats • ~1.0 kg/m² per coat (~2.0 kg/m² complete titanium finish)',
  },
  'MEGAKEM Pu Sealant - Pu90 Normal': {
    packSize: '600 ml Sausage',
    colors: 'Grey / White / Black',
    origin: 'Made in Sri Lanka',
    standard: '1K Moisture-Curing Polyurethane Joint Sealant',
    coverageRate: 0.1,
    coverageUnit: 'L',
    defaultCoats: 1,
    linearNote: '~6.0 linear m per 600 ml sausage (10×10 mm joint)',
    coverageNote: 'Official TDS: 600 ml sausage • Linear yield = 1000 / (W × D) m/L (~6 m per sausage for 10×10 mm joint)',
  },
  'MEGAKEM Pu Sealant - Pu90 Sp': {
    packSize: '600 ml Sausage',
    colors: 'Grey / White / Black',
    origin: 'Made in Sri Lanka',
    standard: 'High-Modulus Structural Polyurethane Joint Sealant',
    coverageRate: 0.1,
    coverageUnit: 'L',
    defaultCoats: 1,
    linearNote: '~6.0 linear m per 600 ml sausage (10×10 mm joint)',
    coverageNote: 'Official TDS: 600 ml sausage • Linear yield = 1000 / (W × D) m/L (~6 m per sausage for 10×10 mm joint)',
  },
  'Megabond Standard Tile Adhesive': {
    packSize: '25 kg',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'EN 12004 C1 Polymer-Modified Tile Adhesive',
    coverageRate: 6.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 notched-trowel bed • Standard 6–8 kg/m² (3–7 kg/m² by notch size, 25 kg bag)',
  },
  'Megabond Super Tile Adhesive': {
    packSize: '25 kg',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'EN 12004 C2TE Enhanced Tile Adhesive',
    coverageRate: 8.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 notched-trowel bed • Super & Ultra 8–10 kg/m² (25 kg bag)',
  },
  'Megabond Ultra Tile Adhesive': {
    packSize: '25 kg',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'EN 12004 C2TES1 Deformable Pool & Marble Adhesive',
    coverageRate: 8.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 notched-trowel bed • Super & Ultra 8–10 kg/m² (25 kg bag)',
  },
  'MEGAKEM Tile Mortar': {
    packSize: '25 kg',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Cementitious Tile Fixing Mortar',
    coverageRate: 6.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Nominal rate: 1 bed • ~6 kg/m² (~4.2 m² per 25 kg bag)',
  },
  'Megakem Tile Grout': {
    packSize: '1 kg · 5 kg',
    colors: 'White / Grey / Architectural Shades',
    origin: 'Made in Sri Lanka',
    standard: 'Water-Repellent Polymer-Modified Tile Grout',
    coverageRate: 0.143,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 pass • 70–80 sq.ft (12"×12") or 90–100 sq.ft (16"×16") per 1 kg (3 mm joints)',
  },
  'Megacoat Skim Coat': {
    packSize: '20 kg',
    colors: 'White',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Exterior/Interior Skim Coat',
    coverageRate: 1.5,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 1.5 kg/m² per 1.0 mm coat (SLS 1579:2018) • Apply 2 coats (20 kg bag)',
  },
  'MEGAGROUT GP': {
    packSize: '1 kg · 5 kg · 25 kg',
    colors: 'Cement Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Non-Shrink General Purpose Structural Grout',
    coverageRate: 18.9,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: Yield 12 L (trowellable) / 13.25 L (flowable) per 25 kg bag (~1.3 m² @ 10 mm)',
  },
  'Congrout GP': {
    packSize: '25 kg Bag',
    colors: 'Cement Grey',
    origin: 'Cormix International',
    standard: 'Non-Shrink General Purpose Grout',
    coverageRate: 18.9,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: ~74–76 × 25 kg bags/m³ (~1.3 m² per 25 kg bag @ 10 mm thickness)',
  },
  'Megakem RFS': {
    packSize: '1 kg',
    colors: 'Natural / Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Specialized Protective Construction Chemical',
    coverageRate: 0.35,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Nominal rate: 2 coats • ~0.35 kg/m² per coat',
  },
  'Contite WS2': {
    packSize: '25 kg Set',
    colors: 'Cement Grey',
    origin: 'Cormix International',
    standard: 'Flexible Polymer Cementitious Membrane',
    coverageRate: 0.9,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 0.9 kg/m² per coat at 0.5 mm • Apply 2 coats (25 kg set)',
    overview:
      'Two-component flexible polymer-modified cementitious waterproofing membrane engineered for concrete water-retaining structures, basements, wet areas, and roof slabs.',
  },
  'Contite Flex': {
    packSize: '25 kg Set',
    colors: 'Cement Grey',
    origin: 'Cormix International',
    standard: 'Flexible Polymer Modified Waterproofing',
    coverageRate: 1.6,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 1.6 kg/m² per coat (2.0 kg/m² under pressure) • Apply 2 coats (min 2.0 mm)',
  },
  'Synroof HB': {
    packSize: '20 kg Pail',
    colors: 'White / Grey',
    origin: 'Cormix • Megakem Approved',
    standard: 'Premium Acrylic Waterproof Coating',
    coverageRate: 1.0,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: ~2.0 kg/m² for 1 mm DFT • Apply 2 coats (1.0 kg/m² per coat)',
  },
  'Contite Seal': {
    packSize: '25 kg Bag',
    colors: 'Cement Grey',
    origin: 'Cormix International',
    standard: 'Crystalline Waterproofing Slurry',
    coverageRate: 0.85,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 0.75–1.0 kg/m² per coat • Apply 2 coats (yield 16.5 L per 25 kg bag)',
  },
  'Contite': {
    packSize: '25 L · 200 L',
    colors: 'Clear Liquid',
    origin: 'Cormix International',
    standard: 'Penetrating Silicate Concrete Waterproofer',
    coverageRate: 0.2,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 5 m²/L spray applied (0.20 L/m²) • 1 coat (25 L pail / 200 L drum)',
  },
  'Cormix H2O stop': {
    packSize: '25 L · 200 L / 25 kg',
    colors: 'Liquid / Powder',
    origin: 'Cormix International',
    standard: 'Integral Concrete Waterproofer',
    coverageRate: 0.25,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: Supplied in 25 L pails, 200 L drums & 25 kg bags',
  },
  'Elastoclad-white': {
    packSize: '20 L Pail',
    colors: 'White',
    origin: 'Cormix International',
    standard: 'Elastomeric Acrylic Roof & Wall Coating',
    coverageRate: 0.47,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats • 2.13 m²/L per coat (0.47 L/m² per coat)',
  },
  'ELASTOCLOTHE': {
    packSize: '20 L Pail',
    colors: 'White',
    origin: 'Cormix International',
    standard: 'Reinforced Elastomeric Waterproofing System',
    coverageRate: 0.47,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: Minimum 2 coats over mesh • 2.13 m²/L per coat',
  },
  'Condur CF HP Impregnation': {
    packSize: '15 kg Set',
    colors: 'Clear / Amber Resin',
    origin: 'Cormix International',
    standard: 'CFRP Structural Epoxy Saturant',
    coverageRate: 0.45,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 0.65 kg/m² (1st layer) + 0.25 kg/m² (2nd seal coat) • 15 kg set',
  },
  'Condur CF HP Fabric': {
    packSize: '50 m² Roll (0.5m × 100m)',
    colors: 'Carbon Black',
    origin: 'Cormix International',
    standard: 'High-Tensile 300 gsm Carbon Fiber Fabric',
    coverageRate: 1.0,
    coverageUnit: 'm²',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 0.5 m × 100 m roll (50 m²/roll) • Pair with Condur CF HP Impregnation',
  },
  'Congard Zinc': {
    packSize: '10 kg Set',
    colors: 'Grey',
    origin: 'Cormix International',
    standard: '2K Zinc-Rich Epoxy Rebar Primer',
    coverageRate: 0.18,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 11.8 m²/L @ 50 µm DFT (density 2.14 kg/L ≈ 5.5 m²/kg/coat) • 10 kg set',
  },
  'CONTOP S': {
    packSize: '25 L · 200 L',
    colors: 'Clear Liquid',
    origin: 'Cormix International',
    standard: 'Liquid Concrete Surface Hardener & Densifier',
    coverageRate: 0.17,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 6 m²/L per coat (0.17 L/m²) • 25 L pail / 200 L drum',
  },
  'FLOORGARD HP': {
    packSize: '30 kg · 50 kg Sets',
    colors: 'Industrial Grey / Custom RAL',
    origin: 'Cormix • Megakem Flooring Systems',
    standard: 'High-Performance 2K Epoxy Floor Coating',
    coverageRate: 0.31,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 2 coats (400–450 µm floors) • 3.2 m²/kg/coat (5 m²/L/coat) • 30/50 kg packs',
  },
  'FLOORGARD PRIMER': {
    packSize: '30 kg Set',
    colors: 'Clear / Amber',
    origin: 'Cormix • Megakem Flooring Systems',
    standard: 'Solvent-Free 2K Epoxy Floor Primer',
    coverageRate: 0.2,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 coat • 5 m²/L per coat (0.20 L/m²) • 30 kg Part A + B set',
  },
  'FLOORGARD SLT': {
    packSize: '5 kg · 20 kg Sets',
    colors: 'Industrial Grey / Custom RAL',
    origin: 'Megakem Flooring Systems',
    standard: 'Self-Leveling Epoxy Flooring System',
    coverageRate: 1.5,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Nominal TDS: ~1.5 kg/m² per mm thickness (2 coats / 2 mm system = ~3.0 kg/m²)',
  },
  'MEGAKEM EPICOAL EPOXY COAL TAR': {
    packSize: '1 kg 2K Set',
    colors: 'Black',
    origin: 'Made in Sri Lanka',
    standard: '2K Coal Tar Epoxy Protective Coating',
    coverageRate: 0.4,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: ~2.5 m²/L per coat (0.40 L/m²) • 2 coats • 1 kg 2K pack',
  },
  'Bitumix Rubberized crack sealant': {
    packSize: '4 L · 20 L · 200 L',
    colors: 'Black',
    origin: 'Bitumix • Megakem Approved',
    standard: 'Rubberized Bituminous Crack Sealant',
    coverageRate: 0.2,
    coverageUnit: 'L',
    defaultCoats: 1,
    linearNote: '~20 linear m per 1 L (5 mm crack)',
    coverageNote: 'Official TDS: ~20 m of 5 mm wide crack per 1 L • Available in 4 L, 20 L & 200 L drums',
  },
  'Seal Coat': {
    packSize: '20 L Pack',
    colors: 'Black',
    origin: 'Bitumix • Megakem Approved',
    standard: 'Asphalt & Concrete Resurfacer Seal Coat',
    coverageRate: 1.08,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: ~10 sq.ft/L (~0.93 m²/L) • 1 coat • 20 L pack',
  },
  'BITUMIX Wood Preservative clear': {
    packSize: '4 L · 10 L · 200 L',
    colors: 'Clear',
    origin: 'Bitumix • Megakem Approved',
    standard: 'Fungicidal & Insecticidal Wood Preservative',
    coverageRate: 0.14,
    coverageUnit: 'L',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 5–10 m²/L per coat • 2 coats • 4 L, 10 L & 200 L drums',
  },
  'Oxidized Bitumen 85/25': {
    packSize: '25 kg Bag',
    colors: 'Black',
    origin: 'Megakem Road & Civil',
    standard: 'Blown Oxidized Bitumen Grade 85/25',
    coverageRate: 1.5,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 25 kg poly bag • Hot-applied ~1.5 kg/m² per coat',
  },
  'Cormix Latex': {
    packSize: '25 L · 200 L',
    colors: 'Milky White Liquid',
    origin: 'Cormix International',
    standard: 'SBR Polymer Bonding Agent',
    coverageRate: 0.25,
    coverageUnit: 'L',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 25 L pails & 200 L drums • ~0.25 L/m² bonding coat',
  },
  'Condur SC': {
    packSize: '2 kg · 20 kg',
    colors: 'Grey',
    origin: 'Cormix International',
    standard: 'Structural Epoxy Adhesive (3:1)',
    coverageRate: 1.5,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: Mix 3:1 by volume • Supplied in 2 kg & 20 kg packs',
  },
  'Contite PU 100E/E101': {
    packSize: '2 kg · 20 kg Can',
    colors: 'Amber Resin',
    origin: 'Cormix International',
    standard: 'Polyurethane Water-Stop Injection Resin',
    coverageRate: 0.5,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 2 kg & 20 kg cans (consumption depends on crack volume)',
  },
  'Contite G600': {
    packSize: '10 kg · 20 kg Can',
    colors: 'Resin',
    origin: 'Cormix International',
    standard: 'Hydrophilic Injection Grout Resin',
    coverageRate: 0.5,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 10 kg & 20 kg cans (consumption depends on void/crack volume)',
  },
  'Bitumat Fiberlon': {
    packSize: '1m × 10m Rolls (4mm)',
    colors: 'Black / Mineral Granule',
    origin: 'Bitumat • Megakem Approved',
    standard: 'Torch-Applied Bituminous Membrane • 10-Year Warranty',
    coverageRate: 1.1,
    coverageUnit: 'm²',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 roll (1m × 10m = 10 m²) covers ~9.0 m² net allowing 10% side/end laps',
    overview:
      'High-performance torch-applied APP/SBS modified bituminous waterproofing membrane (including Bitumode Delta-P high-rise roof systems) delivering long-term protection for exposed roof slabs and landscaped terrace decks.',
  },
  'MEGABOND STANDARD': {
    packSize: '25 kg Bag',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Tile Adhesive',
    coverageRate: 6.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 bed • Standard 6–8 kg/m² (25 kg bag)',
    overview:
      'High-performance polymer-modified tile adhesive for internal and external walls and floors, terracotta, ceramic, and porcelain tiles with excellent bond strength and workability.',
    zones: ['Internal & External Walls', 'Floor Tiles', 'Terracotta', 'Ceramic & Porcelain Tiles'],
  },
  'MEGABOND SUPER': {
    packSize: '25 kg Bag',
    colors: 'Grey',
    origin: 'Made in Sri Lanka',
    standard: 'Enhanced Polymer-Modified Tile Adhesive',
    coverageRate: 8.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 bed • Super & Ultra 8–10 kg/m² (25 kg bag)',
    overview:
      'High-performance polymer-modified tile adhesive engineered for tile-on-tile applications, granite, vitrified tiles, and demanding commercial installations.',
    zones: ['Tile on Tile', 'Granite Slabs', 'Vitrified Tiles', 'Walls & Floors'],
  },
  'MEGABOND ULTRA': {
    packSize: '25 kg Bag',
    colors: 'Grey / White',
    origin: 'Made in Sri Lanka',
    standard: 'Ultra High-Strength Deformable Adhesive',
    coverageRate: 8.0,
    coverageUnit: 'kg',
    defaultCoats: 1,
    coverageNote: 'Official TDS: 1 bed • Super & Ultra 8–10 kg/m² (25 kg bag)',
    overview:
      'Ultra-high-strength polymer-modified tile adhesive specially formulated for swimming pools, glass mosaics, marble, engineered stones, and quartz installations.',
    zones: ['Swimming Pools', 'Glass & Marble', 'Engineered Stones & Quartz', 'Heavy-Duty Commercial'],
  },
  'MEGACOAT Exterior Skim Coat': {
    packSize: '20 kg Bag',
    colors: 'White',
    origin: 'Made in Sri Lanka',
    standard: 'Polymer-Modified Cementitious Skim Coat',
    coverageRate: 1.5,
    coverageUnit: 'kg',
    defaultCoats: 2,
    coverageNote: 'Official TDS: 1.5 kg/m² @ 1.0 mm coat • Apply 2 coats (20 kg bag)',
    overview:
      'Polymer-modified cementitious skim coat providing a smooth, durable, weather-resistant base for exterior and interior paint and cement-based decorative coatings.',
    zones: ['Exterior Façades', 'Interior Plastered Walls', 'Decorative Paint Base'],
  },
};

function inferCoverageDefaults(product, specOverride) {
  const packStr = String(specOverride.packSize || product.packSize || '').toLowerCase();
  const nameLower = String(product.name || '').toLowerCase();
  const isLiquidPack =
    /\b\d+(?:\.\d+)?\s*(l|ltr|ml)\b/i.test(packStr) && !/\b\d+(?:\.\d+)?\s*kg\b/i.test(packStr);
  const isLiquidName =
    /(primer|emulsion|curing|concure|corcure|release|strike|killer|remover|preservative|sbr|latex|dpc|b\s*5010|sealant|pu90)/i.test(
      nameLower
    );

  const coverageUnit =
    product.coverageUnit ||
    specOverride.coverageUnit ||
    (isLiquidPack || isLiquidName ? 'L' : 'kg');

  let defaultRate = 1.0;
  let defaultCoats = 2;

  if (product.categorySlug === 'tile-adhesives-wall-putty-and-plaster-products') {
    defaultRate = /grout/i.test(nameLower) ? 0.45 : /skim|coat|putty/i.test(nameLower) ? 1.2 : 3.5;
    defaultCoats = /skim|coat|putty/i.test(nameLower) ? 2 : 1;
  } else if (product.categorySlug === 'anticorrosive-and-protective-coatings') {
    defaultRate = 0.28;
    defaultCoats = 2;
  } else if (product.categorySlug === 'joint-sealants-joint-fillers') {
    defaultRate = 0.15;
    defaultCoats = 1;
  } else if (product.categorySlug === 'industrial-architectural-flooring') {
    defaultRate = /primer/i.test(nameLower) ? 0.25 : /contop/i.test(nameLower) ? 4.0 : 1.2;
    defaultCoats = /primer|contop/i.test(nameLower) ? 1 : 2;
  } else if (product.categorySlug === 'concrete-repair-grouts-anchoring-and-other-auxiliary-products') {
    defaultRate = isLiquidPack || isLiquidName ? 0.2 : /grout|patch|plug/i.test(nameLower) ? 16.0 : 1.0;
    defaultCoats = 1;
  } else if (product.categorySlug === 'road-civil-construction-speciality-products') {
    defaultRate = isLiquidPack || isLiquidName ? 0.45 : 1.5;
    defaultCoats = 1;
  } else if (product.categorySlug === 'plant-protection-for-plantations') {
    defaultRate = 0.2;
    defaultCoats = 1;
  }

  return {
    coverageRate: Number(product.coverageRate) || Number(specOverride.coverageRate) || defaultRate,
    coverageUnit,
    defaultCoats: Number(product.defaultCoats) || Number(specOverride.defaultCoats) || defaultCoats,
    coverageNote:
      product.coverageNote ||
      specOverride.coverageNote ||
      `Estimated nominal TDS rate ~${Number(product.coverageRate) || Number(specOverride.coverageRate) || defaultRate} ${coverageUnit}/m² per coat`,
  };
}

function applyOverride(product, overrides) {
  const ov = overrides[product.id];
  if (!ov) return product;
  return {
    ...product,
    ...ov,
    hasOverride: true,
    hasProductPhoto: ov.image ? true : product.hasProductPhoto,
  };
}

export function getAllProductsIncludingHidden() {
  const overrides = getProductOverrides();
  const base = [...getCustomProducts(), ...COMPLETE_PRODUCTS].map((p) =>
    applyOverride(p, overrides)
  );
  // Featured products float cleanly to top while preserving order
  return base.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function getAllProducts() {
  return getAllProductsIncludingHidden().filter((p) => !p.hidden && !p.deleted);
}

export function getProductDetails(productId) {
  const all = getAllProductsIncludingHidden();
  const product = all.find((p) => p.id === productId);
  if (!product) return null;

  const categoryObj = PRODUCT_CATEGORIES.find((c) => c.slug === product.categorySlug);
  const profile = CATEGORY_PROFILES[product.categorySlug] || DEFAULT_PROFILE;
  const specOverride = PRODUCT_SPECS_MAP[product.name] || {};

  const related = getAllProducts()
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const rawColors = product.colors || specOverride.colors || '';
  const hasRealProductPack =
    product.packSize && !/^standard(\s+industrial)?\s+pack/i.test(String(product.packSize).trim());
  const resolvedPackSize =
    (hasRealProductPack ? product.packSize : null) ||
    specOverride.packSize ||
    product.packSize ||
    'Standard Industrial Packaging (See TDS)';

  const enrichedSizesColors =
    product.sizeLineup || product.colorOptions
      ? {
          cleanPackSize: hasRealProductPack ? product.packSize : resolvedPackSize,
          sizeLineup: product.sizeLineup || [],
          colorOptions:
            product.colorOptions && product.colorOptions.length > 0
              ? product.colorOptions
              : buildSizeAndColorData({ ...product, colors: rawColors }, product.image).colorOptions,
        }
      : buildSizeAndColorData({ ...product, colors: rawColors }, product.image);

  const coverageDefaults = inferCoverageDefaults(product, specOverride);

  return {
    ...product,
    categorySummary: categoryObj?.summary || '',
    overview: stripHtml(product.overview || specOverride.overview || product.description || profile.overviewFallback),
    packSize: enrichedSizesColors.cleanPackSize || resolvedPackSize,
    colors: rawColors || (enrichedSizesColors.colorOptions.length > 0 ? enrichedSizesColors.colorOptions.map((c) => c.name).join(' / ') : 'Standard Technical Grade'),
    sizeLineup: enrichedSizesColors.sizeLineup,
    colorOptions: enrichedSizesColors.colorOptions,
    origin: product.origin || specOverride.origin || 'Megakem Quality Assured',
    standard: product.standard || specOverride.standard || 'ISO 9001:2015 Certified System',
    coverageRate: coverageDefaults.coverageRate,
    coverageUnit: coverageDefaults.coverageUnit,
    defaultCoats: coverageDefaults.defaultCoats,
    coverageNote: coverageDefaults.coverageNote,
    linearNote: product.linearNote || specOverride.linearNote || null,
    linkedService: product.linkedService || profile.linkedService,
    warrantyBadge: profile.warrantyBadge,
    zones: Array.isArray(product.zones) && product.zones.length > 0 ? product.zones : (specOverride.zones || profile.zones),
    advantages: Array.isArray(product.advantages) && product.advantages.length > 0 ? product.advantages : profile.advantages,
    workflow: Array.isArray(product.workflow) && product.workflow.length > 0 ? product.workflow : profile.workflow,
    applicationImages: profile.applicationImages,
    related,
  };
}
