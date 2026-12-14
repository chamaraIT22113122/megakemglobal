import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'megakem_lang_v1';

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

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => DICTIONARY.en[k] || k,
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
  }, [lang]);

  const t = (key) => DICTIONARY[lang]?.[key] || DICTIONARY.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
