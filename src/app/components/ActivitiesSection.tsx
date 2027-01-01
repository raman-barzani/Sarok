import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from './LanguageContext';
import { Search, Calendar, ArrowRight } from 'lucide-react';

// Helper function to format date with both Islamic and Gregorian calendars for Arabic
const formatDateWithBothCalendars = (date: string, language: string) => {
  const dateObj = new Date(date);
  
  if (language === 'ar') {
    // Islamic (Hijri) calendar
    const hijriDate = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj);
    
    // Gregorian calendar - explicitly use gregory calendar
    const gregorianDate = new Intl.DateTimeFormat('ar-EG-u-ca-gregory', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj);
    
    // Combine both: "22 شوال، 1447 هـ - 20 ديسمبر 2025م"
    return `${hijriDate} - ${gregorianDate}`;
  } else if (language === 'ckb' || language === 'ku') {
    // Kurdish calendar (Solar Hijri: add 700 years to Gregorian year)
    // Kurdish calendar starts on Newroz (March 21)
    const gregorianYear = dateObj.getFullYear();
    const month = dateObj.getMonth(); // 0-11
    const day = dateObj.getDate();
    
    // If before March 21, we're still in the previous Kurdish year
    let kurdishYear = gregorianYear + 700;
    if (month < 2 || (month === 2 && day < 21)) {
      kurdishYear--;
    }
    
    // Kurdish calendar months (starting from Newroz in March)
    const kurdishMonthsSorani = [
      'ڕێبەندان',      // Jan-Feb (month 11)
      'ڕەشەمە',        // Feb-Mar (month 12)
      'خاکەلێوە',      // Mar-Apr (month 1)
      'گوڵان',         // Apr-May (month 2)
      'جۆزەردان',      // May-Jun (month 3)
      'پووشپەڕ',       // Jun-Jul (month 4)
      'گەلاوێژ',       // Jul-Aug (month 5)
      'خەرمانان',      // Aug-Sep (month 6)
      'ڕەزبەر',        // Sep-Oct (month 7)
      'گەڵاڕێزان',     // Oct-Nov (month 8)
      'سەرماوەز',      // Nov-Dec (month 9)
      'بەفرانبار'      // Dec-Jan (month 10)
    ];
    
    const kurdishMonthsKurmanji = [
      'Rêbendan',      // Jan-Feb (month 11)
      'Reşeme',        // Feb-Mar (month 12)
      'Xakelêwe',      // Mar-Apr (month 1)
      'Gulane',        // Apr-May (month 2)
      'Cozerdan',      // May-Jun (month 3)
      'Pûşper',        // Jun-Jul (month 4)
      'Gelawêj',       // Jul-Aug (month 5)
      'Xermanan',      // Aug-Sep (month 6)
      'Rezber',        // Sep-Oct (month 7)
      'Gelarêzan',     // Oct-Nov (month 8)
      'Sermawez',      // Nov-Dec (month 9)
      'Befranbar'      // Dec-Jan (month 10)
    ];
    
    const monthNames = language === 'ckb' ? kurdishMonthsSorani : kurdishMonthsKurmanji;
    const kurdishMonth = monthNames[month];
    
    // Convert to Arabic-Indic numerals for Sorani
    const convertToArabicIndic = (num: number) => {
      const arabicIndic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      return num.toString().split('').map(digit => arabicIndic[parseInt(digit)]).join('');
    };
    
    const dayStr = language === 'ckb' ? convertToArabicIndic(day) : day.toString();
    const yearStr = language === 'ckb' ? convertToArabicIndic(kurdishYear) : kurdishYear.toString();
    const kurdishDate = `${dayStr} ${kurdishMonth} ${yearStr}`;
    
    // Gregorian calendar
    const gregorianDate = new Intl.DateTimeFormat(language === 'ckb' ? 'ckb' : 'ku', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj);
    
    // Combine both: Kurdish calendar - Gregorian calendar
    return `${kurdishDate} - ${gregorianDate}`;
  } else {
    // For other languages, use standard formatting
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
};

const activitiesData = [
  {
    id: 1,
    titleEn: 'President Barzani Receives UN Special Representative',
    titleAr: 'استقبل الرئيس مسعود بارزاني الممثل الخاص للأمين العام للأمم المتحدة',
    titleCkb: 'سەرۆک بارزانی پێشوازی لە نوێنەری تایبەتی سکرتێری گشتیی نەتەوە یەکگرتووەکان دەکات',
    titleKu: 'Serok Barzanî Nûnerê Taybetî yê NY pêşwazî dike',
    date: '2025-12-23',
    descriptionEn: 'On Tuesday 23rd December 2025 in Pirmam, President Masoud Barzani welcomed Mr. Mohammed Al-Hassan, the special representative of the general secretary of the United Nations and the head of UNAMI mission in Iraq.',
    descriptionAr: 'استقبل الرئيس مسعود بارزاني، اليوم الثلاثاء ، 23 كانون الأول 2025، في بيرمام، السيد محمد الحسّان، الممثل الخاص للأمين العام للأمم المتحدة، ورئيس بعثة يونامي في العراق.',
    descriptionCkb: 'رۆژی سێشەممە 23ی کانوونی یەکەمی 2025 لە پیرمام، سەرۆک مەسعود بارزانی پێشوازی لە بەڕێز محەممەد ئەلحەسسان، نوێنەری تایبەتی سکرتێری گشتیی نەتەوە یەکگرتووەکان و سەرۆکی نێردەی یۆنامی لە عێراق کرد.',
    descriptionKu: 'Roja Sêşemiyê, 23yê Kanûna Yekem a 2025an, li Pîrmamê, Serok Mesûd Barzanî pêşwaziyê li birêz Muhammed El-Hassan, Nûnerê Taybetî yê Sekreterê Giştî yê Neteweyên Yekbûyî û Serokê Nûnertiya UNAMI li Iraqê kir',
    image: 'figma:asset/e3b5cae4aab07c0f12318cf030a88475370f5502.png',
  },
  {
    id: 8,
    titleEn: 'President Barzani Receives Iraqi Minister of Trade',
    titleAr: 'الرئيس بارزانی يستقبل وزير التجارة العراقي',
    titleCkb: 'سەرۆک بارزانی پێشوازی لە وەزیری بازرگانی عێراق دەکات',
    titleKu: 'Serok Barzanî pêşwaziya Wezîrê Bazirganiyê Iraqê Kir',
    date: '2025-12-20',
    descriptionEn: 'President Masoud Barzani received Mr. Atheer Dawood Al-Ghurairi, the Iraqi Minister of Trade, in Pirmam on Saturday, December 20, 2025.\n\nDuring the meeting, they discussed the political situation in Iraq and the region in general, as well as focusing on relations between Erbil and Baghdad.',
    descriptionAr: 'استقبل الرئيس مسعود بارزاني، اليوم السبت، 20 كانون الأول 2025، في پیرمام، السيد أثير داود الغريري، معالي وزير التجارة العراقي.\n\nوجری خلال اللقاء بحثُ الأوضاع السياسية في العراق والمنطقة بشكل عام، إلى جانب تسليط الضوء على العلاقات بين أربيل وبغداد.',
    descriptionCkb: 'رۆژی شەممە 20ی کانوونی یەکەمی 2025 لە پیرمام، سەرۆک مەسعود بارزانی پێشوازی لە بەڕێز ئەسیر داود غەریری وەزیری بازرگانی عێراق کرد.\n\nلە دیدارەکەدا بارودۆخی سیاسیی عێراق و ناوچەکە بە گشتی و پەیوەندییەکانی نێوان هەولێر و بەغدا خرنە بەرباس و گفتوگۆ.',
    descriptionKu: 'Roja Şemiyê, 20.12.2025an, li Pîrmamê, Serok Mesd Barzanî pêşwaziya birêz Esîr Dawud Xerîrî, Wezîrê Bazirganiyê yê Iraqê kir.\n\nDi hevdîtinê de, rewşa siyasî ya Iraqê û herêmê bi giştî, herwiha têkiliyên di navbera Hewlêr û Bexdayê de hatin gotûbêjkirin.',
    image: 'https://images.unsplash.com/photo-1752159684779-0639174cdfac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBtZWV0aW5nJTIwaGFuZHNoYWtlfGVufDF8fHx8MTc2NzEyNDc2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    titleEn: 'Meeting with International Delegates',
    titleAr: 'اجتماع مع المندوبين الدوليين',
    titleCkb: 'دیداری لەگەڵ نوێنەرانی نێودەوڵەتی',
    titleKu: 'Civîna bi Nûnerên Navneteweyî',
    date: '2024-12-15',
    descriptionEn: 'President Barzani met with international delegates to discuss regional cooperation and peace initiatives.',
    descriptionAr: 'التقى الرئيس بارزاني بمندوبين دوليين لمناقشة التعاون الإقليمي ومبادرات السلام.',
    descriptionCkb: 'سەرۆک بارزانی دیداری لەگەڵ نوێنەرانی نێودەوڵەتی کرد بۆ گفتوگۆ لەسەر هاوکاری هەرێمی و پڕۆژەکانی ئاشتی.',
    descriptionKu: 'Serok Barzanî bi nûnerên navneteweyî re civiya da ku li ser hevkariya herêmî û projeyên aştiyê bişopînin.',
    image: 'https://images.unsplash.com/photo-1758138258458-64ee0fbdef4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXBsb21hdGljJTIwbWVldGluZ3xlbnwxfHx8fDE3NjY5NjI1ODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    titleEn: 'Conference on Regional Stability',
    titleAr: 'مؤتمر حول الاستقرار الإقليمي',
    titleCkb: 'کۆنفرانس لەسەر سەقامگیری هەرێمی',
    titleKu: 'Konferansa li ser Stabilîteya Herêmî',
    date: '2024-12-10',
    descriptionEn: 'A comprehensive conference addressing the challenges and opportunities for regional stability and development.',
    descriptionAr: 'مؤتمر شامل يعالج التحديات والفرص المتعلقة بالاستقرار والتنمية الإقليمية.',
    descriptionCkb: 'کۆنفرانسێکی گشتگیر کە چارەسەری استەنگ و دەرفەتەکان بۆ سەقامگیری و گەشەپێدانی هەرێمی دەکات.',
    descriptionKu: 'Konferansa giştgir ku li ser asteng û derfetên stabilîte û pêşveçûna herêmî rawestiya.',
    image: 'https://images.unsplash.com/photo-1625685312782-3c2dbc537199?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBjb25mZXJlbmNlJTIwaGFsbHxlbnwxfHx8fDE3NjY5NjMxNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    titleEn: 'Cultural Heritage Preservation Initiative',
    titleAr: 'مبادرة الحفاظ على التراث الثقافي',
    titleCkb: 'هەنگاوی پاراستنی میراتی کلتووری',
    titleKu: 'Pêşniyara Parastina Mîrata Çandî',
    date: '2024-12-05',
    descriptionEn: 'President Barzani launched a new initiative to preserve and promote Kurdish cultural heritage.',
    descriptionAr: 'أطلق الرئيس بارزاني مبادرة جديدة للحفاظ على التراث الثقافي الكردي وتعزيزه.',
    descriptionCkb: 'سەرۆک بارزانی هەنگاوێکی نوێی دەستپێکرد بۆ پاراستن و بەرزکردنەوەی میراتی کلتووری کوردی.',
    descriptionKu: 'Serok Barzanî pêşniyareke nû dest pê kir ji bo parastina û pêşvebirina mîrata çandî ya Kurdî.',
    image: 'https://images.unsplash.com/photo-1573181759662-1c146525b21f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY2OTQ1Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    titleEn: 'Youth Leadership Summit',
    titleAr: 'قمة القيادة الشبابية',
    titleCkb: 'کۆنگری ڕێبەری گەنجان',
    titleKu: 'Civîna Rêberiya Ciwanan',
    date: '2024-11-28',
    descriptionEn: 'An inspiring summit bringing together young leaders to discuss the future of the Kurdistan Region.',
    descriptionAr: 'قمة ملهمة تجمع القادة الشباب لمناقشة مستقبل إقليم كردستان.',
    descriptionCkb: 'کۆنگرەیەکی هانبەخش کە ڕێبەرە گەنجەکان کۆدەکاتەوە بۆ گفتوگۆ لەسەر داهاتووی هەرێمی کوردستان.',
    descriptionKu: 'Civîneke hêzbexş ku rêberên ciwanan berhev dike ji bo nîqaşkirina pêşerojê ya Herêma Kurdistanê.',
    image: 'https://images.unsplash.com/photo-1675716823435-054de29a2402?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFkZXJzaGlwJTIwc3BlY29mJTIwY2hpbGRyZW4lMjB0cmF2ZWxzfGVufDF8fHx8MTc2Njk2MzE0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    titleEn: 'Economic Development Forum',
    titleAr: 'منتدى التنمية الاقتصادية',
    titleCkb: 'فۆرمی گەشەپێدانی ئابووری',
    titleKu: 'Foruma Pêşveçûna Aborî',
    date: '2024-11-20',
    descriptionEn: 'Forum focused on economic strategies and investment opportunities in the Kurdistan Region.',
    descriptionAr: 'منتدى يركز على الاستراتيجيات الاقتصادية وفرص الاستثمار في إقليم كردستان.',
    descriptionCkb: 'فۆرم کە گرنگی بە ستراتیژە ئابووریەکان و دەرفەتەکانی وەبەرهێنان لە هەرێمی کوردستان دەدات.',
    descriptionKu: 'Forum ku li ser stratejiyên aborî û derfetên veberhênanê li Herêma Kurdistanê bisekinî.',
    image: 'https://images.unsplash.com/photo-1761933803074-be4de34e071e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3JtYWwlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjY5NjMxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    titleEn: 'Educational Reform Discussion',
    titleAr: 'مناقشة الإصلاح التعليمي',
    titleCkb: 'گفتوگۆی چاککردنی پەروەردە',
    titleKu: 'Nîqaşa Reformkirina Perwerdehiyê',
    date: '2024-11-15',
    descriptionEn: 'Important discussions on modernizing the educational system and creating opportunities for students.',
    descriptionAr: 'مناقشات مهمة حول تحديث النظام التعليمي وخلق فرص للطلاب.',
    descriptionCkb: 'گفتوگۆی گرنگ لەسەر نوێکردنەوەی سیستەمی پەروەردە و دروستکردنی دەرفەت بۆ قوتابیان.',
    descriptionKu: 'Nîqaşên girîng li ser nûkirina sîstema perwerdehiyê û çêkirina derfedan ji bo xwendekaran.',
    image: 'https://images.unsplash.com/photo-1573181759662-1c146525b21f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY2OTQ1Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ActivitiesSection() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const getActivityTitle = (activity: typeof activitiesData[0]) => {
    switch (language) {
      case 'ar': return activity.titleAr;
      case 'ckb': return activity.titleCkb;
      case 'ku': return activity.titleKu;
      default: return activity.titleEn;
    }
  };

  const getActivityDescription = (activity: typeof activitiesData[0]) => {
    switch (language) {
      case 'ar': return activity.descriptionAr;
      case 'ckb': return activity.descriptionCkb;
      case 'ku': return activity.descriptionKu;
      default: return activity.descriptionEn;
    }
  };

  const filteredActivities = activitiesData.filter(activity => {
    const title = getActivityTitle(activity).toLowerCase();
    const description = getActivityDescription(activity).toLowerCase();
    return title.includes(searchQuery.toLowerCase()) || description.includes(searchQuery.toLowerCase());
  });

  return (
    <section id="activities" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-neutral-900 mb-4" style={{ fontFamily: 'serif' }}>
            {t('latestActivities')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mb-8"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredActivities.map((activity) => (
            <Link
              key={activity.id}
              to={`/activity/${activity.id}`}
              className="group bg-white border border-neutral-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                <img
                  src={activity.image}
                  alt={getActivityTitle(activity)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-neutral-600 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDateWithBothCalendars(activity.date, language)}</span>
                </div>
                
                <h3 className="text-xl text-neutral-900 mb-3 group-hover:text-amber-700 transition-colors">
                  {getActivityTitle(activity)}
                </h3>
                
                <p className="text-neutral-600 mb-4 line-clamp-3">
                  {getActivityDescription(activity)}
                </p>
                
                <div className="flex items-center gap-2 text-amber-700 group-hover:gap-3 transition-all">
                  <span>{t('readMore')}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12 text-neutral-500">
            No activities found matching your search.
          </div>
        )}
      </div>
    </section>
  );
}

export { activitiesData };
