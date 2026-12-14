import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  ArrowUpRight,
  MessageCircle,
  Droplets,
  FileDown,
  RotateCcw,
} from 'lucide-react';
import { getAllProducts, getProductDetails } from '../data/productCatalog';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../data/siteData';

const WELCOME_TEXT = {
  en: 'Welcome to the Megakem Technical Advisor. Ask about any of our 77+ products, waterproofing systems, concrete repair, official office contacts, or enter an area (e.g. "1000 sq ft roof") for an instant material estimate.',
  si: 'Megakem තාක්ෂණික උපදේශක වෙත සාදරයෙන් පිළිගනිමු. අපගේ නිෂ්පාදන 77+, ජල ආරක්ෂණ පද්ධති, කොන්ක්‍රීට් අලුත්වැඩියාව, හෝ වර්ගඵලය (උදා: "1000 sq ft roof") ඇතුළත් කර ක්ෂණික තොරතුරු ලබාගන්න.',
  ta: 'Megakem தொழில்நுட்ப ஆலோசகருக்கு வரவேற்கிறோம். எங்கள் 77+ தயாரிப்புகள், நீர்ப்புகாப்பு முறைகள், கான்கிரீட் பழுதுபார்ப்பு அல்லது பரப்பளவை (எ.கா. "1000 sq ft roof") உள்ளிட்டு உடனடி விவரங்களைப் பெறுங்கள்.',
};

const QUICK_PROMPTS = {
  en: [
    'Roof slab leaking',
    '1000 sq ft waterproofing',
    'Bathroom under-tile',
    'Concrete crack & rust',
    'Head office & hotline',
  ],
  si: [
    'වහලයෙන් වතුර කාන්දු වෙනවා',
    'වර්ග අඩි 1000 ජල ආරක්ෂණය',
    'නාන කාමර ජල ආරක්ෂණය',
    'කොන්ක්‍රීට් පැලුම් හා මලකඩ',
  ],
  ta: [
    'கூரை நீர் கசிவு',
    '1000 சதுர அடி நீர்ப்புகாப்பு',
    'குளியலறை நீர்ப்புகாப்பு',
    'கான்கிரீட் விரிசல் & துரு',
  ],
};

function findProductsByTokens(products, keywords) {
  const results = [];
  for (const kw of keywords) {
    const low = kw.toLowerCase();
    const match = products.find(
      (p) =>
        p.name.toLowerCase().includes(low) ||
        p.id.toLowerCase().includes(low)
    );
    if (match && !results.some((r) => r.id === match.id)) {
      results.push(match);
    }
  }
  return results;
}

function buildAdvisorReply(rawQuery, lang) {
  const q = rawQuery.trim().toLowerCase();
  const products = getAllProducts();

  // 1. Check for exact / strong product name match first
  const exactProductMatches = products
    .filter((p) => {
      const nameLow = p.name.toLowerCase();
      const cleanName = nameLow.replace(/^megakem\s+/i, '').trim();
      return (
        q.includes(cleanName) ||
        (q.length >= 4 && cleanName.includes(q)) ||
        (q.length >= 4 && nameLow.includes(q))
      );
    })
    .slice(0, 3);

  // 2. Check for area measurement for accurate material estimation
  const areaMatch = q.match(
    /(\d+(?:\.\d+)?)\s*(sq\.?\s*ft|sqft|ft2|square\s*feet|m2|sqm|sq\.?\s*m|වර්ග\s*අඩි|சதுர\s*அடி)/i
  );

  let calcBlock = '';
  if (areaMatch) {
    const num = parseFloat(areaMatch[1]);
    const unitRaw = areaMatch[2].toLowerCase();
    const isSqm = unitRaw.includes('m');
    const sqm = isSqm ? num : num / 10.7639;
    const sqft = isSqm ? num * 10.7639 : num;

    const isTile = /(tile|megabond|grout|ටයිල්|டைல்)/i.test(q);
    const isPrimer = /(primer|sbr|megaprime|ප්‍රයිමර්)/i.test(q);

    if (isTile) {
      const kg = Math.ceil(sqm * 3.5 * 1.1);
      const bags = Math.ceil(kg / 25);
      calcBlock = `Area: ${sqm.toFixed(1)} m² (${Math.round(sqft)} sq.ft)\n• Recommended System: Megabond Super / Ultra Tile Adhesive\n• Estimated Qty (incl. 10% wastage): ~${kg} kg (${bags} × 25 kg bags)`;
    } else if (isPrimer) {
      const liters = Math.ceil(sqm * 0.25 * 1.1);
      calcBlock = `Area: ${sqm.toFixed(1)} m² (${Math.round(sqft)} sq.ft)\n• Recommended Primer: Megamix SBR 100 / MegaPrime S-D41\n• Estimated Qty (incl. 10% wastage): ~${liters} Litres`;
    } else {
      const kgMin = Math.ceil(sqm * 1.2 * 1.1);
      const kgMax = Math.ceil(sqm * 1.5 * 1.1);
      calcBlock =
        lang === 'si'
          ? `වර්ගඵලය: ${sqm.toFixed(1)} m² (${Math.round(sqft)} sq.ft)\n• නිර්දේශිත පද්ධතිය: Megalastic Super 540 / ECOlastic (ස්ථර 2)\n• ඇස්තමේන්තුගත ප්‍රමාණය (10% අමතරව): ~${kgMin}–${kgMax} kg`
          : lang === 'ta'
          ? `பரப்பளவு: ${sqm.toFixed(1)} m² (${Math.round(sqft)} sq.ft)\n• பரிந்துரை: Megalastic Super 540 / ECOlastic (2 பூச்சு)\n• மதிப்பிடப்பட்ட அளவு (10% கூடுதல்): ~${kgMin}–${kgMax} kg`
          : `Area: ${sqm.toFixed(1)} m² (${Math.round(sqft)} sq.ft)\n• Recommended System: Megalastic Super 540 / ECOlastic (2 Coats)\n• Estimated Qty (incl. 10% wastage): ~${kgMin}–${kgMax} kg`;
    }
  }

  // If user asked specifically about a known Megakem product, give exact specs from catalog
  if (exactProductMatches.length > 0 && !areaMatch) {
    const top = exactProductMatches[0];
    const details = getProductDetails(top.id) || top;
    const summary = `${details.name} (${details.category})\n• Overview: ${details.overview || details.description}\n• Pack Size: ${details.packSize || details.packSizes || 'Standard Industrial Pack'}\n• Coverage: ${details.coverage || 'Refer to official TDS'}`;
    return {
      text: summary,
      products: exactProductMatches,
    };
  }

  // 3. Official Office, Contact, Hotline, Warranty, Dealer, Maldives queries
  if (/(contact|office|address|phone|hotline|email|location|kotte|panagoda|rajagiriya|අමත|ලිපින|தொடர்பு)/i.test(q)) {
    return {
      text:
        'Official Megakem Offices:\n• Head Office — Megakem Engineering (Pvt) Ltd: No. 600, Welikada-Nawala Road, Sri Jayawardenepura Kotte | Tel: 0114320387 | info@megakemglobal.com\n• Manufacturing Plant — Megakem Lanka (Pvt) Ltd: Stage 2, Templeburg Industrial Estate, Panagoda, Homagama | Tel: 0112752902 | sales@megakemglobal.com\n• Technical Engineering Hotlines: +94 74 310 2653 / +94 76 024 1288',
      products: [],
      quickLink: { label: 'Open Contact Page & Maps', to: '/contact-us' },
    };
  }

  if (/(dealer|shop|store|buy|hardware|district|nearest|අලෙවි|விற்பனை)/i.test(q)) {
    return {
      text:
        'Megakem products are available island-wide through our authorized dealer & hardware network. Use our GPS Dealer Locator on the Channel Network page to find the nearest authorized outlet with Google Maps directions.',
      products: [],
      quickLink: { label: 'Open Island-Wide Dealer Map', to: '/channel-network' },
    };
  }

  if (/(maldives|resort|marine|island|coastal)/i.test(q)) {
    return {
      text:
        'Megakem Maldives delivers marine-grade waterproofing, patented non-destructive concrete diagnostics (MCS), and anti-corrosion concrete rehabilitation for luxury resorts and coastal structures across the Maldives.',
      products: findProductsByTokens(products, ['ecolastic', 'megaproof', 'rust-remover']),
      quickLink: { label: 'Visit Megakem Maldives Portal', to: '/maldives' },
    };
  }

  if (/(warranty|guarantee|years|10 year|වගකී|உத்தரவாத)/i.test(q)) {
    return {
      text:
        'Megakem Engineering (Pvt) Ltd provides up to a 10-Year Engineering Warranty on approved waterproofing and specialized application systems executed by our certified applicators. Call +94 74 310 2653 to schedule a site assessment.',
      products: [],
      quickLink: { label: 'Explore 8 Engineering Services', to: '/our-services' },
    };
  }

  // 4. Problem-specific engineering recommendations
  if (/(bath|toilet|wet|shower|tile|grout|නාන|ටයිල්|குளியலறை|டைல்)/i.test(q)) {
    const matched = findProductsByTokens(products, [
      'ecolastic',
      'megabond-super',
      'mega-tile-grout',
    ]);
    const body =
      lang === 'si'
        ? 'නාන කාමර හා තෙත් ප්‍රදේශ පද්ධතිය:\n1. ටයිල් යටින් ECOlastic / Megalastic Super 540 ස්ථර 2 ක් ආලේප කරන්න.\n2. Megabond Super ටයිල් ඇලවුමෙන් ටයිල් අලවන්න.\n3. Mega Tile Grout මගින් සන්ධි ජල ආරක්ෂිත කරන්න.'
        : lang === 'ta'
        ? 'குளியலறை நீர்ப்புகாப்பு முறை:\n1. டைல்ஸின் கீழ் 2 பூச்சு ECOlastic / Megalastic Super 540 பூசவும்.\n2. Megabond Super மூலம் டைல்ஸ் ஒட்டவும்.\n3. Mega Tile Grout மூலம் இடைவெளிகளை மூடவும்.'
        : 'Recommended Bathroom & Wet Area System:\n1. Apply 2 coats of ECOlastic / Megalastic Super 540 under-tile membrane (seal pipe collars & wall-floor fillets).\n2. Fix tiles using Megabond Super or Megabond Ultra.\n3. Grout joints with water-repellent Mega Tile Grout.';
    return {
      text: calcBlock ? `${calcBlock}\n\n${body}` : body,
      products: matched,
    };
  }

  if (/(crack|rust|spall|rebar|concrete|repair|corrosion|grout|පැලුම්|මලකඩ|விரிசல்|துரு)/i.test(q)) {
    const matched = findProductsByTokens(products, [
      'rust-remover',
      'megamix-sbr100',
      'megagrout-gp',
    ]);
    const body =
      lang === 'si'
        ? 'කොන්ක්‍රීට් අලුත්වැඩියා හා මලකඩ පාලන පද්ධතිය:\n1. Megakem Rust Remover මගින් යකඩ කම්බි පිරිසිදු කරන්න.\n2. Megamix SBR 100 සම්බන්ධක ආලේපනය යොදන්න.\n3. MegaGrout GP / Conpatch මෝටාර් මගින් ශක්තිමත්ව අලුත්වැඩියා කරන්න.'
        : lang === 'ta'
        ? 'கான்கிரீட் & துரு சரிசெய்தல் முறை:\n1. Megakem Rust Remover மூலம் துருவை நீக்கவும்.\n2. Megamix SBR 100 பிணைப்பு பூச்சு இடவும்.\n3. MegaGrout GP / Conpatch கொண்டு வலுவாக சரிசெய்யவும்.'
        : 'Recommended Concrete Repair & Anti-Corrosion System:\n1. Treat corroded steel with Megakem Rust Remover.\n2. Prime concrete with Megamix SBR 100 bonding slurry.\n3. Reinstate structurally using MegaGrout GP or Conpatch repair mortars.';
    return {
      text: calcBlock ? `${calcBlock}\n\n${body}` : body,
      products: matched,
    };
  }

  if (/(basement|retaining|tank|pool|waterstop|ground|bitumen|torch|pu)/i.test(q)) {
    const matched = findProductsByTokens(products, [
      'megaprime-sd41',
      'megaseal-pu90',
      'megagrout-gp',
    ]);
    const body =
      'Recommended Basement, Tank & Sub-Grade System:\n1. Seal active leaks & joints with non-shrink MegaGrout GP / waterstops.\n2. Prime substrate with MegaPrime S-D41.\n3. Apply MegaSeal PU 90 SP or torch-on bituminous waterproofing membrane for hydrostatic pressure protection.';
    return {
      text: calcBlock ? `${calcBlock}\n\n${body}` : body,
      products: matched,
    };
  }

  if (/(floor|epoxy|warehouse|factory|industrial)/i.test(q)) {
    const matched = findProductsByTokens(products, ['floorgard', 'top-coat-sealer', 'megagrout-gp']);
    return {
      text:
        'Recommended Industrial Flooring System:\nMegakem Engineering installs heavy-duty Epoxy & PU self-leveling floor coatings, chemical-resistant toppings, and anti-slip warehouse floor systems.',
      products: matched,
      quickLink: { label: 'View Flooring Services', to: '/our-services' },
    };
  }

  if (/(fire|firestop|passive|intumescent)/i.test(q)) {
    return {
      text:
        'Megakem Engineering Division 05 provides certified Passive Fire Protection Systems — including intumescent firestop sealants, fire-rated boards, and MEP penetration barriers for high-rise buildings.',
      products: [],
      quickLink: { label: 'Explore Passive Fire Protection', to: '/our-services' },
    };
  }

  if (/(roof|terrace|slab|leak|waterproof|wall|exterior|damp|වහල|කාන්දු|ජල|கூரை|கசிவு|நீர்ப்புகா)/i.test(q) || calcBlock) {
    const matched = findProductsByTokens(products, [
      'ecolastic',
      'megaproof-hibuild',
      'megamix-sbr100',
    ]);
    const body =
      lang === 'si'
        ? 'වහල / කොන්ක්‍රීට් තට්ටු ජල ආරක්ෂණ පද්ධතිය:\n1. Megamix SBR 100 ප්‍රයිමර් ආලේපනය.\n2. ECOlastic / Megalastic Super 540 ප්‍රධාන ජල ආරක්ෂණ ස්ථර 2.\n3. UV ආරක්ෂාව සඳහා Megaproof Hi-Build අවසාන ස්ථරය.'
        : lang === 'ta'
        ? 'கூரை & தளம் நீர்ப்புகாப்பு முறை:\n1. Megamix SBR 100 பிரைமர் பூச்சு.\n2. 2 பூச்சு ECOlastic / Megalastic Super 540 நீர்ப்புகாப்பு சவ்வு.\n3. UV பாதுகாப்புக்கு Megaproof Hi-Build மேல் பூச்சு.'
        : 'Recommended Roof Slab & Terrace Waterproofing System:\n1. Prime prepared concrete with Megamix SBR 100 slurry.\n2. Apply 2 cross-coats of ECOlastic / Megalastic Super 540 elastomeric membrane.\n3. Finish with UV-resistant Megaproof Hi-Build (eligible for up to a 10-Year Engineering Warranty when applied by Megakem Engineering).';
    return {
      text: calcBlock ? `${calcBlock}\n\n${body}` : body,
      products: matched,
    };
  }

  // 5. General keyword search across all 77+ products
  const broadMatches = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    )
    .slice(0, 3);

  if (broadMatches.length > 0) {
    return {
      text: `Found ${broadMatches.length} matching Megakem product(s) for "${rawQuery}". Click any product below for full TDS specs and coverage calculator.`,
      products: broadMatches,
    };
  }

  return {
    text:
      'I can help with specific Megakem products (e.g. ECOlastic, Megaproof Hi-Build, Megabond Super, MegaGrout GP), waterproofing systems (roof, bathroom, basement, external wall), coverage math (e.g. "1200 sq ft roof"), or official office contacts. For complex site conditions, call our engineering hotline at +94 74 310 2653.',
    products: [],
    quickLink: { label: 'Browse All 77+ Products', to: '/our-products' },
  };
}

export default function MegakemAdvisorWidget() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'bot',
      text: WELCOME_TEXT[lang] || WELCOME_TEXT.en,
      products: [],
    },
  ]);

  const latestMsgRef = useRef(null);

  // Sync initial welcome message if user switches language before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], text: WELCOME_TEXT[lang] || WELCOME_TEXT.en }];
      }
      return prev;
    });
  }, [lang]);

  // Always scroll smoothly to the START of the latest bot message so the full answer is visible!
  useEffect(() => {
    if (open && latestMsgRef.current) {
      latestMsgRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [messages, open]);

  const sendQuery = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildAdvisorReply(trimmed, lang);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: reply.text,
        products: reply.products || [],
        quickLink: reply.quickLink || null,
      },
    ]);
    setInput('');
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'bot',
        text: WELCOME_TEXT[lang] || WELCOME_TEXT.en,
        products: [],
      },
    ]);
  };

  const whatsappSummaryUrl = (() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    const msg = lastUser
      ? `Hello Megakem Technical Desk, I need engineering advice regarding: "${lastUser.text}"`
      : 'Hello Megakem Technical Desk, I would like technical advice on Megakem products & waterproofing services.';
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(msg)}`;
  })();

  const prompts = QUICK_PROMPTS[lang] || QUICK_PROMPTS.en;

  return (
    <>
      {/* Floating Advisor Trigger Button (neatly stacked above WhatsApp pill, below Scroll-to-Top) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Megakem Technical Advisor"
        className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0d446c] to-[#194da0] text-white p-2 sm:pl-3 sm:pr-4 sm:py-2.5 shadow-[0_14px_34px_-10px_rgba(13,68,108,0.65)] border border-[#05c3f5]/45 hover:border-[#bdd630] hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <span className="w-8 h-8 rounded-full bg-[#bdd630] text-[#0d446c] flex items-center justify-center shadow-sm">
          {open ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        </span>
        <span className="hidden sm:flex flex-col leading-tight text-left">
          <span className="text-[11px] font-extrabold tracking-wide text-white">
            Tech Advisor
          </span>
          <span className="text-[9px] font-semibold text-[#05c3f5]">
            EN • සිං • தமி
          </span>
        </span>
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="fixed bottom-36 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[410px] h-[510px] max-h-[72vh] rounded-[26px] bg-white border border-slate-200 shadow-[0_30px_80px_-20px_rgba(13,68,108,0.45)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0d446c] via-[#0f4875] to-[#194da0] text-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#bdd630]">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold tracking-wide">
                    Megakem Technical Advisor
                  </div>
                  <div className="text-[10px] text-[#05c3f5] font-semibold">
                    77+ Products • Coverage Math • 8 Services
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={resetChat}
                    title="New conversation"
                    aria-label="Reset conversation"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close advisor"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages Area — Always scrolls cleanly to the start of the latest reply */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3.5 bg-[#f5f8fc]"
            >
              {messages.map((m, idx) => {
                const isLatest = idx === messages.length - 1;
                return (
                  <div
                    key={m.id}
                    ref={isLatest ? latestMsgRef : null}
                    className={`flex flex-col scroll-mt-3 ${
                      m.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[92%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                        m.role === 'user'
                          ? 'bg-[#0d446c] text-white rounded-br-sm font-semibold'
                          : 'bg-white text-slate-700 border border-slate-200/90 shadow-xs rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>

                    {m.quickLink && (
                      <Link
                        to={m.quickLink.to}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-4 py-1.5 text-[11px] font-extrabold text-[#bdd630] hover:bg-[#194da0] transition-colors"
                      >
                        {m.quickLink.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    {m.products && m.products.length > 0 && (
                      <div className="mt-2 w-[94%] space-y-1.5">
                        {m.products.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200/90 px-3 py-2 hover:border-[#05c3f5] transition-colors shadow-xs"
                          >
                            <Link
                              to={`/product/${p.id}`}
                              onClick={() => setOpen(false)}
                              className="min-w-0 flex-1"
                            >
                              <div className="text-[11px] font-extrabold text-[#0d446c] truncate hover:text-[#194da0]">
                                {p.name}
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                {p.category}
                              </div>
                            </Link>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {p.tdsUrl && (
                                <a
                                  href={p.tdsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Download TDS PDF"
                                  className="inline-flex items-center gap-0.5 rounded-full bg-[#f3f7fb] px-2 py-1 text-[9px] font-extrabold text-[#194da0] hover:bg-[#0d446c] hover:text-white transition-colors"
                                >
                                  <FileDown className="w-3 h-3" />
                                  TDS
                                </a>
                              )}
                              <Link
                                to={`/product/${p.id}`}
                                onClick={() => setOpen(false)}
                                aria-label={`Open ${p.name}`}
                                className="w-6 h-6 rounded-full bg-slate-100 hover:bg-[#0d446c] hover:text-white text-[#194da0] flex items-center justify-center transition-colors"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Compact Single-Row Horizontal Quick Prompts (Never hides messages!) */}
            <div className="px-3 pt-2 pb-1 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {prompts.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuery(chip)}
                  className="whitespace-nowrap rounded-full bg-[#f3f7fb] border border-slate-200 hover:border-[#05c3f5] hover:bg-white px-3 py-1 text-[10px] font-bold text-[#0d446c] transition-colors cursor-pointer shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input + WhatsApp Handoff */}
            <div className="p-3 pt-1.5 bg-white space-y-2 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendQuery(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about a product, leak, or area (e.g. 800 sq ft)..."
                  className="flex-1 rounded-full bg-[#f3f7fb] border border-slate-200 px-4 py-2 text-xs text-[#0d446c] focus:outline-none focus:border-[#194da0]"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="w-9 h-9 rounded-full bg-[#0d446c] hover:bg-[#194da0] text-[#bdd630] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="flex items-center justify-between px-1 text-[10px]">
                <span className="text-slate-400 font-semibold">
                  Official Megakem Catalog &amp; Specs
                </span>
                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-extrabold text-[#194da0] hover:text-[#0d446c]"
                >
                  <MessageCircle className="w-3 h-3 text-[#25D366]" />
                  Ask Engineer on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
