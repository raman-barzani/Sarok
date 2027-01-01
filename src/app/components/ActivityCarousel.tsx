import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useLanguage } from './LanguageContext';
import { Calendar, ChevronLeft, ChevronRight, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getActivities } from '../utils/activitiesApi';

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
    const kurdishDate = `${day} ${kurdishMonth} ${kurdishYear}`;
    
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

export function ActivityCarousel() {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch activities from database
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await getActivities();
        setActivities(data.slice(0, 5));
      } catch {
        setActivities([]);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const getActivityTitle = (activity: any) => {
    switch (language) {
      case 'ar': return activity.titleAr;
      case 'ckb': return activity.titleCkb;
      case 'ku': return activity.titleKu;
      default: return activity.titleEn;
    }
  };

  const getActivityDescription = (activity: any) => {
    switch (language) {
      case 'ar': return activity.descriptionAr;
      case 'ckb': return activity.descriptionCkb;
      case 'ku': return activity.descriptionKu;
      default: return activity.descriptionEn;
    }
  };

  const hasContentInLanguage = (activity: any) => {
    switch (language) {
      case 'ar': return activity.titleAr && activity.titleAr.trim() !== '';
      case 'ckb': return activity.titleCkb && activity.titleCkb.trim() !== '';
      case 'ku': return activity.titleKu && activity.titleKu.trim() !== '';
      default: return activity.titleEn && activity.titleEn.trim() !== '';
    }
  };

  // Filter activities to only show those with content in current language - using useMemo
  const filteredActivities = useMemo(() => 
    activities.filter(hasContentInLanguage),
    [activities, language]
  );

  // Auto-scroll every 5 seconds
  useEffect(() => {
    if (filteredActivities.length === 0) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) =>
        prevIndex === filteredActivities.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex, filteredActivities.length]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) =>
      prevIndex === filteredActivities.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? filteredActivities.length - 1 : prevIndex - 1
    );
  };

  const currentActivity = filteredActivities[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  // Show loading state
  if (loading) {
    return (
      <section className="py-12 sm:py-16 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </section>
    );
  }

  // Show empty state if no activities in current language
  if (filteredActivities.length === 0) {
    return (
      <section className="py-12 sm:py-16 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl text-neutral-900 dark:text-white mb-8" style={{ fontFamily: 'serif' }}>
            {t('latestActivities')}
          </h2>
          <div className="text-center py-12">
            <p className="text-neutral-600 dark:text-neutral-400">
              {t('noActivitiesYet')}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-neutral-900 overflow-hidden transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl text-neutral-900 dark:text-white mb-2" style={{ fontFamily: 'serif' }}>
              {t('latestActivities')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400"></div>
          </div>
          <Link 
            to="/activities"
            className="hidden sm:flex items-center gap-2 text-amber-700 dark:text-amber-500 hover:text-amber-800 dark:hover:text-amber-400 transition-colors"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="grid lg:grid-cols-2 gap-6 items-center"
            >
              {/* Image */}
              <div className="aspect-[16/10] rounded-xl overflow-hidden">
                <img
                  src={currentActivity.imageUrl || currentActivity.image}
                  alt={getActivityTitle(currentActivity)}
                  className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setLightboxOpen(true)}
                />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <Calendar className="w-5 h-5" />
                  <span>
                    {formatDateWithBothCalendars(currentActivity.date, language)}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl text-neutral-900 dark:text-white" style={{ fontFamily: 'serif' }}>
                  {getActivityTitle(currentActivity)}
                </h3>

                <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                  {getActivityDescription(currentActivity)}
                </p>

                <Link
                  to={`/activity/${currentActivity.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-all hover:shadow-lg text-sm"
                >
                  <span>{t('readMore')}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 bg-neutral-100 dark:bg-neutral-800 hover:bg-amber-600 hover:text-white rounded-full flex items-center justify-center transition-all text-neutral-900 dark:text-white"
              aria-label="Previous activity"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {filteredActivities.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`transition-all ${
                    index === currentIndex
                      ? 'w-8 h-3 bg-amber-600 rounded-full'
                      : 'w-3 h-3 bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500 rounded-full'
                  }`}
                  aria-label={`Go to activity ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 bg-neutral-100 dark:bg-neutral-800 hover:bg-amber-600 hover:text-white rounded-full flex items-center justify-center transition-all text-neutral-900 dark:text-white"
              aria-label="Next activity"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile View All Link */}
        <div className="sm:hidden mt-8 text-center">
          <Link 
            to="/activities"
            className="inline-flex items-center gap-2 text-amber-700 dark:text-amber-500 hover:text-amber-800 dark:hover:text-amber-400 transition-colors"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={currentActivity.imageUrl || currentActivity.image}
              alt={getActivityTitle(currentActivity)}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
