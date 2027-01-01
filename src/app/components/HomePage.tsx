import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { getActivities } from '../utils/activitiesApi';
import { hasLanguage, pick, formatDateShort, categoryLabel } from '../lib/content';
import { SectionHeading, ForwardArrow, Loader, SOCIAL_LINKS, seal } from './site/shared';
import { NewsRow, imageOf } from './site/NewsCard';
import portrait from '../../assets/photos/portrait.jpg';
import rally from '../../assets/photos/rally.jpg';
import photoActivities from '../../assets/photos/activities-portrait.jpg';
import photoMessages from '../../assets/photos/messages-portrait.jpg';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
} as const;

/* ------------------------------------------------------------------ hero */

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-[#121419] text-white">
      {/* soft light behind the text column */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_40%,rgba(184,145,58,0.10),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 items-end lg:min-h-[min(calc(100vh-130px),720px)]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="lg:col-span-6 self-center pt-14 pb-4 sm:pt-20 lg:py-24 z-10"
        >
          <div className="eyebrow text-gold-400 mb-6">{t('heroEyebrow')}</div>
          <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.75rem] font-semibold tracking-tight">
            {t('heroTitle')}
          </h1>
          <div className="mt-8 mb-7 h-[2px] w-20 bg-gold-500" />
          <p className="max-w-lg text-lg sm:text-xl leading-relaxed text-white/75 font-body">{t('heroLead')}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/biography"
              className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-navy-950 px-7 py-4 eyebrow transition-colors"
            >
              {t('readBiography')} <ForwardArrow />
            </Link>
            <Link
              to="/activities"
              className="inline-flex items-center gap-3 border border-white/30 hover:border-white px-7 py-4 eyebrow text-white transition-colors"
            >
              {t('latestActivities')}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
          className="lg:col-span-6 relative -mx-4 sm:mx-0 lg:-me-8 mt-6 lg:mt-0 self-end"
        >
          <img
            src={portrait}
            alt={t('heroTitle')}
            className="w-full max-w-[640px] ms-auto block"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, #000 24%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 78%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskImage:
                'linear-gradient(to right, transparent 0%, #000 24%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 14%, #000 78%, transparent 100%)',
              maskComposite: 'intersect',
            }}
          />
        </motion.div>
      </div>
      <div className="relative h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
    </section>
  );
}

/* ------------------------------------------------------------------ news */

function LatestNews() {
  const { language, t } = useLanguage();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getActivities()
      .then(setItems)
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const list = useMemo(
    () =>
      items
        .filter((a) => hasLanguage(a, language))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5),
    [items, language],
  );
  const [featured, ...rest] = list;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('newsAndStatements')} title={t('latestActivities')} link="/activities" linkLabel={t('viewAll')} />

        {loading ? (
          <Loader />
        ) : !featured ? (
          <p className="py-16 text-center text-ink-soft">{t(failed ? 'contentUnavailable' : 'noActivitiesYet')}</p>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div {...fadeUp} className="lg:col-span-7">
              <Link to={`/activity/${featured.id}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img src={imageOf(featured)} alt="" className="zoom-img h-full w-full object-cover" />
                  <span className="absolute top-0 start-0 bg-navy-900 text-white eyebrow !text-[11px] px-4 py-2">
                    {t('featured')}
                  </span>
                </div>
                <div className="pt-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {featured.category && (
                      <span className="eyebrow text-gold-600">{categoryLabel(featured.category, language)}</span>
                    )}
                    <span className="h-3 w-px bg-stone-200" />
                    <time className="text-sm text-ink-soft">{formatDateShort(featured.date, language)}</time>
                  </div>
                  <h3 className="font-display text-[1.75rem] sm:text-4xl font-semibold leading-tight text-navy-900">
                    <span className="link-line">{pick(featured, 'title', language)}</span>
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-soft line-clamp-3 font-body">
                    {pick(featured, 'description', language)}
                  </p>
                </div>
              </Link>
            </motion.div>

            {rest.length > 0 && (
              <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="lg:col-span-5">
                <div className="border-t-2 border-navy-900 pt-6 divide-y divide-stone-200">
                  {rest.map((a) => (
                    <NewsRow key={a.id} activity={a} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ milestones */

function Milestones() {
  const { t } = useLanguage();
  const items = [
    { year: '1946', text: t('m1946') },
    { year: '1962', text: t('m1962') },
    { year: '1979', text: t('m1979') },
    { year: '2005', text: t('m2005') },
  ];
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <img src={rally} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/85 to-navy-950" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <SectionHeading eyebrow={t('biography')} title={t('lifeOfService')} align="center" tone="dark" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {items.map((m, i) => (
            <motion.div
              key={m.year}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className={`pt-8 pb-10 sm:px-8 ${i > 0 ? 'lg:border-s border-white/15' : ''} ${i % 2 === 1 ? 'sm:border-s lg:border-s' : ''}`}
            >
              <div className="font-display text-5xl sm:text-6xl font-semibold text-gold-400 tabular-nums" dir="ltr">
                {m.year}
              </div>
              <div className="mt-4 mb-4 h-px w-10 bg-gold-500/70" />
              <p className="text-base sm:text-lg leading-relaxed text-white/85 font-body">{m.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/biography"
            className="inline-flex items-center gap-3 border border-gold-400/60 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 px-7 py-4 eyebrow text-gold-400 transition-colors"
          >
            {t('fullBiography')} <ForwardArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- office tiles */

function OfficeSections() {
  const { t } = useLanguage();
  const tiles = [
    { to: '/biography', title: t('biography'), desc: t('biographyDesc'), img: portrait, pos: 'center 20%' },
    { to: '/activities', title: t('activities'), desc: t('activitiesDesc'), img: photoActivities, pos: 'center top' },
    { to: '/messages', title: t('messages'), desc: t('messagesDesc'), img: photoMessages, pos: 'center top' },
    { to: '/books', title: t('books'), desc: t('booksDesc'), img: null, pos: '' },
  ];
  return (
    <section className="bg-stone-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('officialWebsiteShort')} title={t('sections')} />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {tiles.map((tile, i) => (
            <motion.div key={tile.to} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
              <Link to={tile.to} className="group relative block aspect-[4/5] lg:aspect-square xl:aspect-[4/5] overflow-hidden bg-navy-900">
                {tile.img ? (
                  <img src={tile.img} alt="" loading="lazy" className="zoom-img absolute inset-0 h-full w-full object-cover" style={{ objectPosition: tile.pos }} />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-navy-900">
                    <div className="absolute inset-5 border border-gold-500/40" />
                    <BookOpen className="w-16 h-16 text-gold-400/80 -mt-16" strokeWidth={1.2} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <div className="h-[2px] w-10 bg-gold-500 mb-5 transition-all duration-500 group-hover:w-20" />
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold">{tile.title}</h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">{tile.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 eyebrow text-gold-400">
                    <ForwardArrow />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- follow */

function Follow() {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-20 sm:py-24 border-t border-stone-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <img src={seal} alt="" className="mx-auto h-16 w-16 rounded-full ring-1 ring-stone-200" />
        <h2 className="mt-6 font-display text-3xl sm:text-4xl font-semibold text-navy-900">{t('followTitle')}</h2>
        <p className="mt-3 text-ink-soft">{t('followText')}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {SOCIAL_LINKS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-stone-200 hover:border-navy-900 hover:bg-navy-900 hover:text-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors"
              dir="ltr"
            >
              <Icon className="w-4 h-4" /> {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div>
      <Hero />
      <LatestNews />
      <Milestones />
      <OfficeSections />
      <Follow />
    </div>
  );
}
