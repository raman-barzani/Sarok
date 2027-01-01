import { Link } from 'react-router';
import { useLanguage } from '../LanguageContext';
import { pick, formatDateShort, categoryLabel } from '../../lib/content';
import { ForwardArrow } from './shared';
import fallbackImage from '../../../assets/photos/meeting-office.jpg';

export const imageOf = (activity: any) => activity?.imageUrl || activity?.image || fallbackImage;

/** Standard grid card: image, category + date, serif headline, excerpt. */
export function NewsCard({ activity, showExcerpt = true }: { activity: any; showExcerpt?: boolean }) {
  const { language, t } = useLanguage();
  return (
    <Link to={`/activity/${activity.id}`} className="group block h-full">
      <div className="aspect-[3/2] overflow-hidden bg-stone-100">
        <img
          src={imageOf(activity)}
          alt=""
          loading="lazy"
          className="zoom-img h-full w-full object-cover"
        />
      </div>
      <div className="pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
          {activity.category && (
            <span className="eyebrow text-gold-600">{categoryLabel(activity.category, language)}</span>
          )}
          {activity.category && <span className="h-3 w-px bg-stone-200" />}
          <time className="text-[13px] text-ink-soft">{formatDateShort(activity.date, language)}</time>
        </div>
        <h3 className="font-display text-xl sm:text-[1.375rem] font-semibold leading-snug text-navy-900 group-hover:text-navy-700">
          <span className="link-line">{pick(activity, 'title', language)}</span>
        </h3>
        {showExcerpt && (
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft line-clamp-3">
            {pick(activity, 'description', language)}
          </p>
        )}
        <span className="mt-4 inline-flex items-center gap-2 eyebrow text-navy-900 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {t('readMore')} <ForwardArrow className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}

/** Compact row for side lists: thumbnail + date + headline. */
export function NewsRow({ activity }: { activity: any }) {
  const { language } = useLanguage();
  return (
    <Link to={`/activity/${activity.id}`} className="group flex gap-5 py-6 first:pt-0">
      <div className="h-24 w-28 sm:h-28 sm:w-36 shrink-0 overflow-hidden bg-stone-100">
        <img src={imageOf(activity)} alt="" loading="lazy" className="zoom-img h-full w-full object-cover" />
      </div>
      <div className="min-w-0">
        {activity.category && (
          <div className="eyebrow text-gold-600 mb-2">{categoryLabel(activity.category, language)}</div>
        )}
        <h3 className="font-display text-lg font-semibold leading-snug text-navy-900 line-clamp-3">
          <span className="link-line">{pick(activity, 'title', language)}</span>
        </h3>
        <time className="mt-2 block text-[13px] text-ink-soft">{formatDateShort(activity.date, language)}</time>
      </div>
    </Link>
  );
}
