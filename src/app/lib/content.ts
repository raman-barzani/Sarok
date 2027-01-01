import type { Language } from '../components/LanguageContext';

const SUFFIX: Record<Language, string> = { en: 'En', ar: 'Ar', ckb: 'Ckb', ku: 'Ku' };

/** Read a localized field such as titleEn / titleCkb from an activity or publication record. */
export function pick(record: any, field: 'title' | 'description' | 'content', lang: Language): string {
  if (!record) return '';
  const value = record[`${field}${SUFFIX[lang]}`];
  if (field === 'content' && (!value || !String(value).trim())) {
    return record[`description${SUFFIX[lang]}`] ?? '';
  }
  return value ?? '';
}

export function hasLanguage(record: any, lang: Language): boolean {
  const title = record?.[`title${SUFFIX[lang]}`];
  return typeof title === 'string' && title.trim() !== '';
}

/* --------------------------------------------------------------- dates */

const KURDISH_MONTHS_CKB = [
  'خاکەلێوە', 'گوڵان', 'جۆزەردان', 'پووشپەڕ', 'گەلاوێژ', 'خەرمانان',
  'ڕەزبەر', 'گەڵاڕێزان', 'سەرماوەز', 'بەفرانبار', 'ڕێبەندان', 'ڕەشەمە',
];
const KURDISH_MONTHS_KU = [
  'Xakelêwe', 'Gulan', 'Cozerdan', 'Pûşper', 'Gelawêj', 'Xermanan',
  'Rezber', 'Gelarêzan', 'Sermawez', 'Befranbar', 'Rêbendan', 'Reşeme',
];

const ARABIC_INDIC = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export const toArabicIndic = (value: string | number) =>
  String(value).replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);

function parseDate(date: string) {
  const d = new Date(date);
  return isNaN(d.getTime()) ? null : d;
}

/** Kurdish solar calendar (months aligned with the solar Hijri calendar, year = SH + 1321). */
function kurdishDate(d: Date, lang: 'ckb' | 'ku') {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(d);
    const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
    const year = get('year') + 1321;
    const month = get('month') - 1;
    const day = get('day');
    const names = lang === 'ckb' ? KURDISH_MONTHS_CKB : KURDISH_MONTHS_KU;
    const text = `${day} ${names[month]} ${year}`;
    return lang === 'ckb' ? toArabicIndic(text) : text;
  } catch {
    return '';
  }
}

function gregorian(d: Date, lang: Language, month: 'long' | 'short' = 'long') {
  const locale = lang === 'ar' ? 'ar-IQ-u-ca-gregory' : lang === 'ckb' ? 'ckb-IQ-u-ca-gregory' : lang === 'ku' ? 'ku-u-ca-gregory' : 'en-US';
  try {
    return new Intl.DateTimeFormat(locale, { year: 'numeric', month, day: 'numeric' }).format(d);
  } catch {
    return d.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric' });
  }
}

/** Full date: Arabic shows Hijri + Gregorian, Kurdish shows Kurdish + Gregorian. */
export function formatDateFull(date: string, lang: Language): string {
  const d = parseDate(date);
  if (!d) return date ?? '';
  if (lang === 'ar') {
    const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
    return `${hijri} — ${gregorian(d, 'ar')}`;
  }
  if (lang === 'ckb' || lang === 'ku') {
    const k = kurdishDate(d, lang);
    return k ? `${k} — ${gregorian(d, lang)}` : gregorian(d, lang);
  }
  return gregorian(d, 'en');
}

/** Compact date for cards and lists. */
export function formatDateShort(date: string, lang: Language): string {
  const d = parseDate(date);
  if (!d) return date ?? '';
  if (lang === 'ckb' || lang === 'ku') return kurdishDate(d, lang) || gregorian(d, lang);
  return gregorian(d, lang, lang === 'en' ? 'long' : 'long');
}

/* ---------------------------------------------------------- categories */

const CATEGORY_LABELS: Record<string, Record<Language, string>> = {
  Messages: { en: 'Message', ar: 'رسالة', ckb: 'پەیام', ku: 'Peyam' },
  Condolences: { en: 'Condolence', ar: 'تعزية', ckb: 'سەرەخۆشی', ku: 'Serxweşî' },
  Diplomacy: { en: 'Diplomacy', ar: 'دبلوماسية', ckb: 'دیپلۆماسی', ku: 'Dîplomasî' },
  Conference: { en: 'Conference', ar: 'مؤتمر', ckb: 'کۆنفرانس', ku: 'Konferans' },
  'Bilateral Relations': { en: 'Bilateral Relations', ar: 'علاقات ثنائية', ckb: 'پەیوەندیی دوولایەنە', ku: 'Têkiliyên Dualî' },
  Political: { en: 'Political', ar: 'سياسي', ckb: 'سیاسی', ku: 'Siyasî' },
  Cultural: { en: 'Cultural', ar: 'ثقافي', ckb: 'کلتووری', ku: 'Çandî' },
  Diplomatic: { en: 'Diplomatic', ar: 'دبلوماسي', ckb: 'دیپلۆماسی', ku: 'Dîplomatîk' },
  Meeting: { en: 'Meeting', ar: 'لقاء', ckb: 'دیدار', ku: 'Hevdîtin' },
};

export function categoryLabel(category: string | undefined, lang: Language): string {
  if (!category) return '';
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}
