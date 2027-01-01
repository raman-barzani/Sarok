// Helper function to format date with both Islamic and Gregorian calendars for Arabic
export const formatDateWithBothCalendars = (date: string, language: string) => {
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
