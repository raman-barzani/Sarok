import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar' | 'ckb' | 'kmr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    activities: 'Activities',
    books: 'Books',
    about: 'About',
    contact: 'Contact',
    latestActivities: 'Latest Activities',
    viewAll: 'View All Activities',
    readMore: 'Read More',
    presidentialBooks: 'Presidential Books',
    download: 'Download PDF',
    hero_title: 'Office of President Masoud Barzani',
    hero_subtitle: 'Leading the Kurdistan Region with Vision and Dedication',
    copyright: '© 2025 Office of President Masoud Barzani. All rights reserved.',
    backToActivities: 'Back to Activities',
    published: 'Published',
  },
  ar: {
    home: 'الرئيسية',
    activities: 'الأنشطة',
    books: 'الكتب',
    about: 'حول',
    contact: 'اتصل',
    latestActivities: 'أحدث الأنشطة',
    viewAll: 'عرض جميع الأنشطة',
    readMore: 'اقرأ المزيد',
    presidentialBooks: 'كتب الرئيس',
    download: 'تحميل PDF',
    hero_title: 'مكتب الرئيس مسعود بارزاني',
    hero_subtitle: 'قيادة إقليم كردستان بالرؤية والتفاني',
    copyright: '© 2025 مكتب الرئيس مسعود بارزاني. جميع الحقوق محفوظة.',
    backToActivities: 'العودة إلى الأنشطة',
    published: 'نشرت',
  },
  ckb: {
    home: 'سەرەتا',
    activities: 'چالاکییەکان',
    books: 'کتێبەکان',
    about: 'دەربارە',
    contact: 'پەیوەندی',
    latestActivities: 'تازەترین چالاکییەکان',
    viewAll: 'هەموو چالاکییەکان',
    readMore: 'زیاتر بخوێنەوە',
    presidentialBooks: 'کتێبەکانی سەرۆک',
    download: 'داگرتنی PDF',
    hero_title: 'نووسینگەی سەرۆک مەسعود بارزانی',
    hero_subtitle: 'ڕێبەرایەتی هەرێمی کوردستان بە بینین و خۆبەخشی',
    copyright: '© ٢٠٢٥ نووسینگەی سەرۆک مەسعود بارزانی. هەموو مافێک پارێزراوە.',
    backToActivities: 'گەڕانەوە بۆ چالاکییەکان',
    published: 'بڵاوکراوەتەوە',
  },
  kmr: {
    home: 'Sereke',
    activities: 'Çalakî',
    books: 'Pirtûk',
    about: 'Derbarê',
    contact: 'Têkilî',
    latestActivities: 'Çalakiyên Herî Nû',
    viewAll: 'Hemû Çalakiyan',
    readMore: 'Bêtir Bixwîne',
    presidentialBooks: 'Pirtûkên Serok',
    download: 'PDF Daxe',
    hero_title: 'Nivîsgeh a Serok Mesûd Barzanî',
    hero_subtitle: 'Rêberiya Herêma Kurdistanê bi Dîtin û Dilsoziyê',
    copyright: '© 2025 Nivîsgeh a Serok Mesûd Barzanî. Hemû maf parastî ne.',
    backToActivities: 'Vegere Çalakiyan',
    published: 'Weşandî',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
