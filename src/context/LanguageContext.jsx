import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'megakem_lang_v1';
const CACHE_PREFIX = 'megakem_i18n_cache_v1_';

export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'si', short: 'සිං', label: 'සිංහල' },
  { code: 'ta', short: 'தமி', label: 'தமிழ்' },
];

const DICTIONARY = {
  en: {
    navHome: 'Home',
    navAbout: 'About Us',
    navProducts: 'Products',
    navServices: 'Services',
    navProjects: 'Projects',
    navNetwork: 'Network',
    navCareers: 'Careers',
    navContact: 'Contact',
    searchPlaceholder: 'Search',
    getInTouch: 'Get in Touch',
    morePages: 'More Megakem Pages',
    scrollToDescend: 'Scroll to Descend',
    autoTour: 'Auto-Tour',
    pause: 'Pause',
    explore: 'Explore',
    allProductsTitle: 'Our Products',
    allServicesTitle: 'Our Services',
    channelTitle: 'Channel Network',
    findNearestDealer: 'Find Nearest Megakem Dealer',
    locating: 'Locating you…',
    getDirections: 'Get Directions',
    callDealer: 'Call Dealer',
    allRegions: 'All Districts',
    requestSiteAudit: 'Request Site Audit',
    warrantyBanner: '10-Year Engineering Warranty',
    knowMoreAboutUs: 'Know More About Us',
    fourPillarsHeading: 'Four Pillars of Engineering Excellence',
    exploreAllServices: 'Explore All 8 Services',
    signatureProjectsHeading: 'Signature Landmark Projects',
    viewAllProjects: 'View All Projects',
    partnersHeading: 'Our Partners & Certifications',
    readyToProtectHeading: 'Ready to protect your next landmark structure?',
    contactUsCta: 'Contact Us',
    compareBtn: 'Compare',
    comparingBtn: 'Comparing',
    addToSpec: 'Add to Spec',
    inSpec: 'In Spec',
  },
  si: {
    navHome: 'මුල් පිටුව',
    navAbout: 'අප ගැන',
    navProducts: 'නිෂ්පාදන',
    navServices: 'සේවාවන්',
    navProjects: 'ව්‍යාපෘති',
    navNetwork: 'අලෙවි ජාලය',
    navCareers: 'රැකියා',
    navContact: 'අමතන්න',
    searchPlaceholder: 'සොයන්න',
    getInTouch: 'අප හා සම්බන්ධ වන්න',
    morePages: 'තවත් පිටු',
    scrollToDescend: 'පහළට ගමන් කරන්න',
    autoTour: 'ස්වයං චාරිකාව',
    pause: 'නවතන්න',
    explore: 'විමසන්න',
    allProductsTitle: 'අපගේ නිෂ්පාදන',
    allServicesTitle: 'අපගේ සේවාවන්',
    channelTitle: 'දීපව්‍යාප්ත අලෙවි ජාලය',
    findNearestDealer: 'ළඟම Megakem අලෙවි නියෝජිතයා සොයන්න',
    locating: 'ස්ථානය සොයමින්…',
    getDirections: 'මාර්ගය බලන්න',
    callDealer: 'අමතන්න',
    allRegions: 'සියලුම දිස්ත්‍රික්ක',
    requestSiteAudit: 'ස්ථාන පරීක්ෂාවක් ඉල්ලන්න',
    warrantyBanner: 'වසර 10 ඉංජිනේරු වගකීම',
    knowMoreAboutUs: 'අප ගැන වැඩිදුර දැනගන්න',
    fourPillarsHeading: 'ඉංජිනේරු විශිෂ්ටත්වයේ ප්‍රධාන කුළුණු හතර',
    exploreAllServices: 'සේවාවන් 8 ම බලන්න',
    signatureProjectsHeading: 'ප්‍රමුඛ ජාතික ව්‍යාපෘති',
    viewAllProjects: 'සියලුම ව්‍යාපෘති බලන්න',
    partnersHeading: 'අපගේ ජාත්‍යන්තර හවුල්කරුවන් හා සහතික',
    readyToProtectHeading: 'ඔබේ මීළඟ ගොඩනැගිල්ල ආරක්ෂා කිරීමට සූදානම්ද?',
    contactUsCta: 'අප අමතන්න',
    compareBtn: 'සසඳන්න',
    comparingBtn: 'සසඳමින්',
    addToSpec: 'Spec වෙත එක් කරන්න',
    inSpec: 'Spec හි ඇත',
  },
  ta: {
    navHome: 'முகப்பு',
    navAbout: 'எங்களைப் பற்றி',
    navProducts: 'தயாரிப்புகள்',
    navServices: 'சேவைகள்',
    navProjects: 'திட்டங்கள்',
    navNetwork: 'விற்பனை வலையமைப்பு',
    navCareers: 'வேலைவாய்ப்பு',
    navContact: 'தொடர்பு',
    searchPlaceholder: 'தேடு',
    getInTouch: 'தொடர்பு கொள்ள',
    morePages: 'மேலும் பக்கங்கள்',
    scrollToDescend: 'கீழே செல்லவும்',
    autoTour: 'தானியங்கி சுற்றுலா',
    pause: 'நிறுத்து',
    explore: 'ஆராய்க',
    allProductsTitle: 'எங்கள் தயாரிப்புகள்',
    allServicesTitle: 'எங்கள் சேவைகள்',
    channelTitle: 'தீவு முழுவதும் விநியோக வலையமைப்பு',
    findNearestDealer: 'அருகிலுள்ள Megakem விற்பனையாளரைக் கண்டறிக',
    locating: 'இடத்தைக் கண்டறிகிறது…',
    getDirections: 'வழிகாட்டுதல்',
    callDealer: 'அழைக்கவும்',
    allRegions: 'அனைத்து மாவட்டங்கள்',
    requestSiteAudit: 'தள ஆய்வு கோருக',
    warrantyBanner: '10 ஆண்டு பொறியியல் உத்தரவாதம்',
    knowMoreAboutUs: 'எங்களைப் பற்றி மேலும் அறிக',
    fourPillarsHeading: 'பொறியியல் சிறப்பின் நான்கு தூண்கள்',
    exploreAllServices: 'அனைத்து 8 சேவைகளையும் காண்க',
    signatureProjectsHeading: 'முக்கிய அடையாளத் திட்டங்கள்',
    viewAllProjects: 'அனைத்து திட்டங்களையும் காண்க',
    partnersHeading: 'எங்கள் கூட்டாளர்கள் & சான்றிதழ்கள்',
    readyToProtectHeading: 'உங்கள் அடுத்த கட்டிடத்தைப் பாதுகாக்க தயாரா?',
    contactUsCta: 'தொடர்பு கொள்ள',
    compareBtn: 'ஒப்பிடு',
    comparingBtn: 'ஒப்பீட்டில்',
    addToSpec: 'Spec இல் சேர்',
    inSpec: 'Spec இல் உள்ளது',
  },
};

// Persistent client-side translation memory + WeakMaps for instant revert to original English
const originalNodeText = new WeakMap();
const originalPlaceholderText = new WeakMap();
const memCaches = { si: null, ta: null };
const inFlightRequests = new Map();

function loadCache(lang) {
  if (memCaches[lang]) return memCaches[lang];
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + lang);
    memCaches[lang] = raw ? JSON.parse(raw) : {};
  } catch {
    memCaches[lang] = {};
  }
  return memCaches[lang];
}

function saveCache(lang) {
  try {
    const cache = memCaches[lang];
    if (!cache) return;
    // Keep cache compact (max ~2,500 entries)
    const keys = Object.keys(cache);
    if (keys.length > 2500) {
      const trimmed = {};
      keys.slice(-2000).forEach((k) => {
        trimmed[k] = cache[k];
      });
      memCaches[lang] = trimmed;
    }
    localStorage.setItem(CACHE_PREFIX + lang, JSON.stringify(memCaches[lang]));
  } catch {
    // ignore storage quota errors
  }
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'CODE', 'PRE', 'TEXTAREA']);
const NON_LATIN_SCRIPT = /[\u0D80-\u0DFF\u0B80-\u0BFF]/; // Already Sinhala or Tamil

function shouldSkipText(str) {
  const s = (str || '').trim();
  if (s.length < 2) return true;
  if (NON_LATIN_SCRIPT.test(s)) return true;
  if (!/[a-zA-Z]{2,}/.test(s)) return true; // numbers, punctuation, symbols only
  if (/^(https?:\/\/|mailto:|tel:|[\w.+-]+@[\w-]+\.[\w.-]+)$/i.test(s)) return true;
  if (/^(EN|SI|TA|TDS|ISO 9001:2015|MEGAKEM|© Developed by Megakem|\+?\d[\d\s\-()]+)$/i.test(s)) {
    return true;
  }
  if (/^\d+(\.\d+)?\s*(kg|g|l|ltr|ml|m²|sq\.ft|km|x|×)$/i.test(s)) return true;
  return false;
}

async function fetchGoogleTranslateSingle(text, targetLang) {
  const key = `${targetLang}::${text}`;
  if (inFlightRequests.has(key)) return inFlightRequests.get(key);

  const p = fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(text)}`
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!Array.isArray(data) || !Array.isArray(data[0])) return text;
      return data[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('') || text;
    })
    .catch(() => text)
    .finally(() => inFlightRequests.delete(key));

  inFlightRequests.set(key, p);
  return p;
}

async function translateBatch(strings, targetLang) {
  const cache = loadCache(targetLang);
  const missing = strings.filter((s) => !cache[s]);
  if (missing.length === 0) return cache;

  // Group into safe ~1100-char batches separated by a numeric sentinel that survives translation
  const SEP = '\n[[[999]]]\n';
  const batches = [];
  let cur = [];
  let curLen = 0;

  for (const s of missing) {
    if (cur.length >= 18 || curLen + s.length > 1100) {
      if (cur.length > 0) batches.push(cur);
      cur = [s];
      curLen = s.length;
    } else {
      cur.push(s);
      curLen += s.length + SEP.length;
    }
  }
  if (cur.length > 0) batches.push(cur);

  // Process up to 3 batches concurrently
  const CONCURRENCY = 3;
  for (let i = 0; i < batches.length; i += CONCURRENCY) {
    const slice = batches.slice(i, i + CONCURRENCY);
    await Promise.all(
      slice.map(async (batch) => {
        if (batch.length === 1) {
          cache[batch[0]] = await fetchGoogleTranslateSingle(batch[0], targetLang);
          return;
        }
        const joined = batch.join(SEP);
        const translatedJoined = await fetchGoogleTranslateSingle(joined, targetLang);
        const parts = translatedJoined.split(/\s*\[\[\[999\]\]\]\s*/);
        if (parts.length === batch.length) {
          batch.forEach((orig, idx) => {
            cache[orig] = parts[idx].trim() || orig;
          });
        } else {
          // Graceful per-item fallback if sentinel count changed
          await Promise.all(
            batch.map(async (orig) => {
              cache[orig] = await fetchGoogleTranslateSingle(orig, targetLang);
            })
          );
        }
      })
    );
  }

  saveCache(targetLang);
  return cache;
}

function collectTranslatableNodes(root) {
  const textNodes = [];
  const inputs = [];
  if (!root) return { textNodes, inputs };

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.closest('[data-no-translate="true"]')) return NodeFilter.FILTER_REJECT;
      const orig = originalNodeText.has(node) ? originalNodeText.get(node) : node.nodeValue;
      if (shouldSkipText(orig)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let n;
  while ((n = walker.nextNode())) {
    textNodes.push(n);
  }

  root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
    if (el.closest('[data-no-translate="true"]')) return;
    const orig = originalPlaceholderText.has(el)
      ? originalPlaceholderText.get(el)
      : el.getAttribute('placeholder');
    if (!shouldSkipText(orig)) inputs.push(el);
  });

  return { textNodes, inputs };
}

function restoreEnglishDom(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (originalNodeText.has(n)) {
      const orig = originalNodeText.get(n);
      if (n.nodeValue !== orig) n.nodeValue = orig;
    }
  }
  root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
    if (originalPlaceholderText.has(el)) {
      el.setAttribute('placeholder', originalPlaceholderText.get(el));
    }
  });
}

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => DICTIONARY.en[k] || k,
  translating: false,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved && DICTIONARY[saved] ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [translating, setTranslating] = useState(false);

  const setLang = (code) => {
    if (!DICTIONARY[code]) return;
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    const root = document.getElementById('root');
    if (!root) return undefined;

    if (lang === 'en') {
      setTranslating(false);
      restoreEnglishDom(root);
      return undefined;
    }

    let cancelled = false;
    let timer = null;
    let applying = false;

    const runTranslationPass = async () => {
      if (cancelled || applying) return;
      const { textNodes, inputs } = collectTranslatableNodes(root);
      const uniqueStrings = new Set();

      textNodes.forEach((node) => {
        if (!originalNodeText.has(node)) originalNodeText.set(node, node.nodeValue);
        const trimmed = originalNodeText.get(node).trim();
        if (trimmed) uniqueStrings.add(trimmed);
      });
      inputs.forEach((el) => {
        if (!originalPlaceholderText.has(el)) {
          originalPlaceholderText.set(el, el.getAttribute('placeholder') || '');
        }
        const trimmed = originalPlaceholderText.get(el).trim();
        if (trimmed) uniqueStrings.add(trimmed);
      });

      const list = Array.from(uniqueStrings);
      if (list.length === 0) return;

      const cache = loadCache(lang);
      const needsFetch = list.some((s) => !cache[s]);
      if (needsFetch) setTranslating(true);

      const resolved = await translateBatch(list, lang);
      if (cancelled) return;

      applying = true;
      textNodes.forEach((node) => {
        const orig = originalNodeText.get(node);
        if (!orig) return;
        const trimmed = orig.trim();
        const tr = resolved[trimmed];
        if (tr && tr !== trimmed) {
          const leading = orig.match(/^\s*/)?.[0] || '';
          const trailing = orig.match(/\s*$/)?.[0] || '';
          const nextVal = `${leading}${tr}${trailing}`;
          if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
        }
      });

      inputs.forEach((el) => {
        const orig = originalPlaceholderText.get(el);
        if (!orig) return;
        const tr = resolved[orig.trim()];
        if (tr && el.getAttribute('placeholder') !== tr) {
          el.setAttribute('placeholder', tr);
        }
      });
      applying = false;
      setTranslating(false);
    };

    // Initial pass after React settles current route
    timer = setTimeout(runTranslationPass, 80);

    // Watch dynamic route transitions, modals, filters & lazy sections
    const observer = new MutationObserver(() => {
      if (applying || cancelled) return;
      clearTimeout(timer);
      timer = setTimeout(runTranslationPass, 220);
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang]);

  const t = (key) => {
    const table = DICTIONARY[lang] || DICTIONARY.en;
    return table[key] || DICTIONARY.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, translating }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
