import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'en' | 'ar' | 'ckb' | 'ku';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

export const LANGUAGES: { code: Language; name: string; nativeName: string; short: string }[] = [
  { code: 'ckb', name: 'Kurdish Sorani', nativeName: 'کوردی', short: 'کو' },
  { code: 'ku', name: 'Kurdish Kurmanji', nativeName: 'Kurdî', short: 'KU' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', short: 'ع' },
  { code: 'en', name: 'English', nativeName: 'English', short: 'EN' },
];

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    activities: 'Activities',
    books: 'Books',
    about: 'About',
    contact: 'Contact',
    biography: 'Biography',
    photos: 'Photos',
    messages: 'Messages',
    condolences: 'Condolences',
    heroTitle: 'President Masoud Barzani',
    heroSubtitle: 'Leader of the Kurdistan Region',
    latestActivities: 'Latest Activities',
    presidentialBooks: 'Presidential Books',
    booksSubtitle: 'A comprehensive collection of writings and publications by President Masoud Barzani',
    viewAll: 'View All',
    readMore: 'Read More',
    download: 'Download PDF',
    aboutPresident: 'About the President',
    aboutText: 'President Masoud Barzani is a respected Kurdish political leader who has dedicated his life to the service of the Kurdish people and the development of the Kurdistan Region.',
    searchPlaceholder: 'Search activities...',
    footerQuote: 'For me, the greatest and most sacred title and duty is being a Peshmerga, and I am a Peshmerga',
    noActivitiesYet: 'No activities yet',
    // Redesign
    heroEyebrow: 'President of the Kurdistan Region, 2005–2017',
    officialWebsite: 'The Official Website of President Masoud Barzani',
    officialWebsiteShort: 'Official Website',
    office: 'Barzani Headquarters',
    heroLead: 'A life devoted to the freedom, dignity and peace of the people of Kurdistan.',
    readBiography: 'Read the Biography',
    newsAndStatements: 'News & Statements',
    featured: 'Featured',
    lifeOfService: 'A Life of Service',
    m1946: 'Born in Mahabad, capital of the Republic of Kurdistan',
    m1962: 'Joined the ranks of the Peshmerga',
    m1979: 'Elected President of the Kurdistan Democratic Party',
    m2005: 'Elected President of the Kurdistan Region',
    illustration: 'Illustration',
    sections: 'The Office',
    biographyDesc: 'The life and struggle of President Masoud Barzani.',
    activitiesDesc: 'Meetings, visits and official engagements.',
    messagesDesc: 'Official messages and statements.',
    condolencesDesc: 'Messages of condolence and solidarity.',
    booksDesc: 'Writings and publications.',
    activitiesPageSubtitle: 'The latest activities, meetings and statements of President Masoud Barzani.',
    followTitle: 'Follow President Barzani',
    followText: 'Official channels for news, statements and media.',
    all: 'All',
    noResults: 'No results match your search.',
    backToNews: 'All News',
    moreNews: 'More News',
    share: 'Share',
    copyLink: 'Copy link',
    copied: 'Copied',
    pages: 'pages',
    navigation: 'Navigation',
    connect: 'Connect',
    allRights: 'All rights reserved.',
    pageNotFound: 'Page not found',
    pageNotFoundText: 'The page you are looking for does not exist or has been moved.',
    goHome: 'Return Home',
    loading: 'Loading…',
    inHisWords: 'In His Words',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    notAvailable: 'This item is not available in the selected language.',
    notFound: 'This item could not be found.',
    contentUnavailable: 'This content is temporarily unavailable. Please try again later.',
    noBooksYet: 'No books yet',
    results: 'results',
    fullBiography: 'Full Biography',
  },
  ar: {
    home: 'الرئيسية',
    activities: 'الأنشطة',
    books: 'الكتب',
    about: 'عن الرئيس',
    contact: 'اتصل بنا',
    biography: 'السيرة الذاتية',
    photos: 'الصور',
    messages: 'الرسائل',
    condolences: 'التعازي',
    heroTitle: 'الرئيس مسعود بارزاني',
    heroSubtitle: 'زعيم إقليم كردستان',
    latestActivities: 'آخر الأنشطة',
    presidentialBooks: 'كتب الرئيس',
    booksSubtitle: 'منشورات الرئيس مسعود بارزاني',
    viewAll: 'عرض الكل',
    readMore: 'اقرأ المزيد',
    download: 'تحميل PDF',
    aboutPresident: 'عن الرئيس',
    aboutText: 'الرئيس مسعود بارزاني هو زعيم سياسي كردي محترم كرس حياته لخدمة الشعب الكردي وتنمية إقليم كردستان.',
    searchPlaceholder: 'البحث في الأنشطة...',
    footerQuote: 'لي، أعظم وأقدس لقب وواجب هو كوني بيشمركة، وأنا بيشمركة',
    noActivitiesYet: 'لا توجد أنشطة حتى الآن',
    heroEyebrow: 'رئيس إقليم كوردستان ٢٠٠٥–٢٠١٧',
    officialWebsite: 'الموقع الرسمي للرئيس مسعود بارزاني',
    officialWebsiteShort: 'الموقع الرسمي',
    office: 'مقر بارزاني',
    heroLead: 'حياةٌ كُرِّست لحرية شعب كوردستان وكرامته وسلامه.',
    readBiography: 'اقرأ السيرة الذاتية',
    newsAndStatements: 'الأخبار والبيانات',
    featured: 'أبرز الأخبار',
    lifeOfService: 'مسيرة حافلة بالنضال',
    m1946: 'وُلد في مهاباد، عاصمة جمهورية كوردستان',
    m1962: 'انضم إلى صفوف البيشمركة',
    m1979: 'انتُخب رئيساً للحزب الديمقراطي الكوردستاني',
    m2005: 'انتُخب رئيساً لإقليم كوردستان',
    illustration: 'رسم توضيحي',
    sections: 'المكتب',
    biographyDesc: 'حياة الرئيس مسعود بارزاني ونضاله.',
    activitiesDesc: 'اللقاءات والزيارات والنشاطات الرسمية.',
    messagesDesc: 'الرسائل والبيانات الرسمية.',
    condolencesDesc: 'رسائل التعزية والتضامن.',
    booksDesc: 'المؤلفات والمنشورات.',
    activitiesPageSubtitle: 'آخر نشاطات ولقاءات وبيانات الرئيس مسعود بارزاني.',
    followTitle: 'تابعوا الرئيس بارزاني',
    followText: 'القنوات الرسمية للأخبار والبيانات والوسائط.',
    all: 'الكل',
    noResults: 'لا توجد نتائج مطابقة لبحثك.',
    backToNews: 'كل الأخبار',
    moreNews: 'المزيد من الأخبار',
    share: 'مشاركة',
    copyLink: 'نسخ الرابط',
    copied: 'تم النسخ',
    pages: 'صفحة',
    navigation: 'التصفح',
    connect: 'تواصل',
    allRights: 'جميع الحقوق محفوظة.',
    pageNotFound: 'الصفحة غير موجودة',
    pageNotFoundText: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    goHome: 'العودة إلى الرئيسية',
    loading: 'جارٍ التحميل…',
    inHisWords: 'بكلماته',
    menu: 'القائمة',
    close: 'إغلاق',
    language: 'اللغة',
    notAvailable: 'هذا المحتوى غير متوفر باللغة المختارة.',
    notFound: 'تعذر العثور على هذا المحتوى.',
    contentUnavailable: 'هذا المحتوى غير متاح حاليًا. يرجى المحاولة لاحقًا.',
    noBooksYet: 'لا توجد كتب حتى الآن',
    results: 'نتيجة',
    fullBiography: 'السيرة الكاملة',
  },
  ckb: {
    home: 'سەرەتا',
    activities: 'چالاکییەکان',
    books: 'کتێبەکان',
    about: 'دەربارە',
    contact: 'پەیوەندی',
    biography: 'ژیاننامە',
    photos: 'وێنەکان',
    messages: 'پەیامەکان',
    condolences: 'سەرەخۆشی',
    heroTitle: 'سەرۆک مەسعود بارزانی',
    heroSubtitle: 'سەرۆکی هەرێمی کوردستان',
    latestActivities: 'دوایین چالاکییەکان',
    presidentialBooks: 'کتێبەکانی سەرۆک',
    booksSubtitle: 'بڵاوکراوەکانی سەرۆک مەسعود بارزانی',
    viewAll: 'بینینی هەموو',
    readMore: 'زیاتر بخوێنەوە',
    download: 'داگرتنی PDF',
    aboutPresident: 'دەربارەی سەرۆک',
    aboutText: 'سەرۆک مەسعود بارزانی ڕێبەرێکی سیاسی کوردی ڕێزدارە کە ژیانی خۆی تەرخان کردووە بۆ خزمەتی گەلی کورد و گەشەپێدانی هەرێمی کوردستان.',
    searchPlaceholder: 'گەڕان لە چالاکییەکان...',
    footerQuote: 'لای من گەورەترین و پیرۆزترین ناو و ئەرک پێشمەرگایەتیە،  وە من پێشمەرگەم',
    noActivitiesYet: 'هێشتا هیچ چالاکییەک نییە',
    heroEyebrow: 'سەرۆکی هەرێمی کوردستان ٢٠٠٥–٢٠١٧',
    officialWebsite: 'ماڵپەڕی فەرمیی سەرۆک مەسعود بارزانی',
    officialWebsiteShort: 'ماڵپەڕی فەرمی',
    office: 'بارەگای بارزانی',
    heroLead: 'ژیانێک تەرخانکراو بۆ ئازادی و کەرامەت و ئاشتیی گەلی کوردستان.',
    readBiography: 'ژیاننامە بخوێنەوە',
    newsAndStatements: 'هەواڵ و ڕاگەیەندراوەکان',
    featured: 'هەواڵی دیار',
    lifeOfService: 'ژیانێک لە خەبات',
    m1946: 'لە مەهاباد، پایتەختی کۆماری کوردستان لەدایک بوو',
    m1962: 'پەیوەندی کرد بە ڕیزەکانی پێشمەرگەوە',
    m1979: 'بە سەرۆکی پارتی دیموکراتی کوردستان هەڵبژێردرا',
    m2005: 'بە سەرۆکی هەرێمی کوردستان هەڵبژێردرا',
    illustration: 'وێنەی ڕوونکەرەوە',
    sections: 'بارەگا',
    biographyDesc: 'ژیان و خەباتی سەرۆک مەسعود بارزانی.',
    activitiesDesc: 'دیدار و سەردان و چالاکییە فەرمییەکان.',
    messagesDesc: 'پەیام و ڕاگەیەندراوە فەرمییەکان.',
    condolencesDesc: 'پەیامەکانی سەرەخۆشی و هاوخەمی.',
    booksDesc: 'نووسین و بڵاوکراوەکان.',
    activitiesPageSubtitle: 'دوایین چالاکی و دیدار و ڕاگەیەندراوەکانی سەرۆک مەسعود بارزانی.',
    followTitle: 'سەرۆک بارزانی بەدوادابچن',
    followText: 'کەناڵە فەرمییەکان بۆ هەواڵ و ڕاگەیەندراو و میدیا.',
    all: 'هەموو',
    noResults: 'هیچ ئەنجامێک نەدۆزرایەوە.',
    backToNews: 'هەموو هەواڵەکان',
    moreNews: 'هەواڵی زیاتر',
    share: 'بڵاوکردنەوە',
    copyLink: 'کۆپیکردنی بەستەر',
    copied: 'کۆپی کرا',
    pages: 'لاپەڕە',
    navigation: 'ڕێنمایی',
    connect: 'پەیوەندی',
    allRights: 'هەموو مافێک پارێزراوە.',
    pageNotFound: 'پەڕەکە نەدۆزرایەوە',
    pageNotFoundText: 'ئەو پەڕەیەی بەدوایدا دەگەڕێیت بوونی نییە یان گوازراوەتەوە.',
    goHome: 'گەڕانەوە بۆ سەرەتا',
    loading: 'چاوەڕێ بکە…',
    inHisWords: 'بە وتەی خۆی',
    menu: 'لیست',
    close: 'داخستن',
    language: 'زمان',
    notAvailable: 'ئەم بابەتە بەم زمانە بەردەست نییە.',
    notFound: 'ئەم بابەتە نەدۆزرایەوە.',
    contentUnavailable: 'ئەم ناوەڕۆکە لە ئێستادا بەردەست نییە. تکایە دواتر هەوڵ بدەرەوە.',
    noBooksYet: 'هێشتا هیچ کتێبێک نییە',
    results: 'ئەنجام',
    fullBiography: 'ژیاننامەی تەواو',
  },
  ku: {
    home: 'Serî',
    activities: 'Çalakî',
    books: 'Pirtûk',
    about: 'Der barê',
    contact: 'Têkilî',
    biography: 'Jiyan',
    photos: 'Wêne',
    messages: 'Peyam',
    condolences: 'Serxweşî',
    heroTitle: 'Serok Mesûd Barzanî',
    heroSubtitle: 'Rêberê Herêma Kurdistanê',
    latestActivities: 'Çalakiyên Dawî',
    presidentialBooks: 'Pirtûkên Serok',
    booksSubtitle: 'Weşanên Serok Mesûd Barzanî',
    viewAll: 'Hemûyan Bibîne',
    readMore: 'Bêtir Bixwîne',
    download: 'PDF Dakêşe',
    aboutPresident: 'Der barê Serok',
    aboutText: 'Serok Mesûd Barzanî rêberekî siyasî yê Kurd e ku jiyana xwe ji bo xizmeta gelê Kurd û pêşveçûna Herêma Kurdistanê veqetandiye.',
    searchPlaceholder: 'Di çalakiyan de bigere...',
    footerQuote: 'Ji min re, navê herî mezin û pîroz û erk pêşmergeyî ye, û ez pêşmergem',
    noActivitiesYet: 'Hîn çalakî tune',
    heroEyebrow: 'Serokê Herêma Kurdistanê, 2005–2017',
    officialWebsite: 'Malpera Fermî ya Serok Mesûd Barzanî',
    officialWebsiteShort: 'Malpera Fermî',
    office: 'Baregayê Barzanî',
    heroLead: 'Jiyanek ji bo azadî, rûmet û aştiya gelê Kurdistanê hatiye terxankirin.',
    readBiography: 'Jiyannameyê Bixwîne',
    newsAndStatements: 'Nûçe û Daxuyanî',
    featured: 'Nûçeya Taybet',
    lifeOfService: 'Jiyaneke Têkoşînê',
    m1946: 'Li Mehabadê, paytexta Komara Kurdistanê ji dayik bû',
    m1962: 'Tevlî refên Pêşmergeyan bû',
    m1979: 'Wek Serokê Partiya Demokrat a Kurdistanê hate hilbijartin',
    m2005: 'Wek Serokê Herêma Kurdistanê hate hilbijartin',
    illustration: 'Îlustrasyon',
    sections: 'Baregeh',
    biographyDesc: 'Jiyan û têkoşîna Serok Mesûd Barzanî.',
    activitiesDesc: 'Hevdîtin, serdan û çalakiyên fermî.',
    messagesDesc: 'Peyam û daxuyaniyên fermî.',
    condolencesDesc: 'Peyamên serxweşî û hevxemiyê.',
    booksDesc: 'Nivîs û weşan.',
    activitiesPageSubtitle: 'Çalakî, hevdîtin û daxuyaniyên dawî yên Serok Mesûd Barzanî.',
    followTitle: 'Serok Barzanî Bişopînin',
    followText: 'Kanalên fermî ji bo nûçe, daxuyanî û medyayê.',
    all: 'Hemû',
    noResults: 'Ti encam nehat dîtin.',
    backToNews: 'Hemû Nûçe',
    moreNews: 'Nûçeyên Din',
    share: 'Parve bike',
    copyLink: 'Girêdanê kopî bike',
    copied: 'Hate kopîkirin',
    pages: 'rûpel',
    navigation: 'Navîgasyon',
    connect: 'Têkilî',
    allRights: 'Hemû maf parastî ne.',
    pageNotFound: 'Rûpel nehat dîtin',
    pageNotFoundText: 'Rûpela ku hûn lê digerin tune ye an hatiye guhertin.',
    goHome: 'Vegere Serî',
    loading: 'Tê barkirin…',
    inHisWords: 'Bi Gotinên Wî',
    menu: 'Menû',
    close: 'Bigire',
    language: 'Ziman',
    notAvailable: 'Ev naverok bi vî zimanî tune ye.',
    notFound: 'Ev naverok nehat dîtin.',
    contentUnavailable: 'Ev naverok niha ne berdest e. Ji kerema xwe paşê dîsa biceribînin.',
    noBooksYet: 'Hîn pirtûk tune',
    results: 'encam',
    fullBiography: 'Jiyannameya Temam',
  },
};

const STORAGE_KEY = 'barzani-lang';

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored && stored in translations) return stored;
  } catch {
    /* storage unavailable */
  }
  return 'ckb';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  };

  const t = (key: string): string => translations[language][key] ?? translations.en[key] ?? key;

  // Arabic and Kurdish Sorani are RTL languages
  const isRTL = language === 'ar' || language === 'ckb';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
