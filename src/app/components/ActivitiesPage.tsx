import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { getActivities } from '../utils/activitiesApi';
import { hasLanguage, pick, formatDateShort, categoryLabel } from '../lib/content';
import { PageHeader, Loader, ForwardArrow } from './site/shared';
import { NewsCard, imageOf } from './site/NewsCard';

export function ActivitiesPage() {
  const { language, t } = useLanguage();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const category = location.pathname.includes('/messages')
    ? 'Messages'
    : location.pathname.includes('/condolences')
      ? 'Condolences'
      : null;

  useEffect(() => {
    setLoading(true);
    getActivities()
      .then(setItems)
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => setQuery(''), [location.pathname]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((a) => hasLanguage(a, language))
      .filter((a) => !category || a.category === category)
      .filter((a) => {
        if (!q) return true;
        return (
          pick(a, 'title', language).toLowerCase().includes(q) ||
          pick(a, 'description', language).toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [items, language, category, query]);

  const title = category === 'Messages' ? t('messages') : category === 'Condolences' ? t('condolences') : t('activities');
  const subtitle =
    category === 'Messages' ? t('messagesDesc') : category === 'Condolences' ? t('condolencesDesc') : t('activitiesPageSubtitle');

  const tabs = [
    { to: '/activities', label: t('all') },
    { to: '/messages', label: t('messages') },
    { to: '/condolences', label: t('condolences') },
  ];

  const showFeatured = !query && filtered.length > 3;
  const [featured, ...rest] = showFeatured ? filtered : [null, ...filtered];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader eyebrow={t('newsAndStatements')} title={title} subtitle={subtitle} />

      {/* Filter bar */}
      <div className="sticky top-[109px] z-30 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 py-3">
          <nav className="flex gap-1 overflow-x-auto -mx-1" aria-label={t('newsAndStatements')}>
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `whitespace-nowrap px-4 py-2.5 eyebrow !text-[12px] transition-colors ${
                    isActive ? 'bg-navy-900 text-white' : 'text-navy-900 hover:bg-stone-100'
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
          <div className="relative w-full md:w-80">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full border border-stone-200 bg-stone-50 ps-10 pe-9 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none focus:border-navy-900 focus:bg-white"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-soft" aria-label={t('close')}>
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl text-navy-900">{t(failed ? 'contentUnavailable' : query ? 'noResults' : 'noActivitiesYet')}</p>
          </div>
        ) : (
          <>
            {query && (
              <p className="mb-8 text-sm text-ink-soft">
                {filtered.length} {t('results')}
              </p>
            )}

            {featured && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Link to={`/activity/${featured.id}`} className="group grid lg:grid-cols-2 gap-8 lg:gap-12 items-center pb-14 mb-14 border-b border-stone-200">
                  <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                    <img src={imageOf(featured)} alt="" className="zoom-img h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="eyebrow text-gold-600">{t('featured')}</span>
                      {featured.category && (
                        <>
                          <span className="h-3 w-px bg-stone-200" />
                          <span className="eyebrow text-ink-soft">{categoryLabel(featured.category, language)}</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-navy-900">
                      <span className="link-line">{pick(featured, 'title', language)}</span>
                    </h2>
                    <time className="mt-4 block text-sm text-ink-soft">{formatDateShort(featured.date, language)}</time>
                    <p className="mt-5 text-lg leading-relaxed text-ink-soft font-body line-clamp-4">
                      {pick(featured, 'description', language)}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 eyebrow text-navy-900 group-hover:text-gold-600">
                      {t('readMore')} <ForwardArrow />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}

            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                >
                  <NewsCard activity={a} />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
