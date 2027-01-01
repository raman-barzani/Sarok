import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { X, Facebook, Send, MessageCircle, Link2, Check, Expand } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { getActivities, getActivity } from '../utils/activitiesApi';
import { hasLanguage, pick, formatDateFull, categoryLabel } from '../lib/content';
import { BackArrow, Loader, XIcon } from './site/shared';
import { NewsCard, imageOf } from './site/NewsCard';

export function ActivityDetail() {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activity, setActivity] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    Promise.all([getActivity(id), getActivities()])
      .then(([selected, all]) => {
        if (cancelled) return;
        setActivity(selected);
        setRelated(
          all
            .filter((item) => String(item.id) !== String(id))
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        );
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (activity && hasLanguage(activity, language)) {
      document.title = `${pick(activity, 'title', language)} — ${t('heroTitle')}`;
    }
    return () => {
      document.title = 'President Masoud Barzani';
    };
  }, [activity, language]);

  if (loading) return <Loader />;

  if (failed || !activity || !hasLanguage(activity, language)) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-semibold text-navy-900">{t(failed ? 'contentUnavailable' : !activity ? 'notFound' : 'notAvailable')}</h1>
        <Link to="/activities" className="mt-8 inline-flex items-center gap-2 eyebrow text-navy-900 hover:text-gold-600">
          <BackArrow /> {t('backToNews')}
        </Link>
      </div>
    );
  }

  const title = pick(activity, 'title', language);
  const body = pick(activity, 'content', language);
  const paragraphs = body
    .split(/\n\s*\n|\n/)
    .map((p: string) => p.trim())
    .filter(Boolean);
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const enc = encodeURIComponent;
  const shares = [
    { name: 'Facebook', Icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(pageUrl)}` },
    { name: 'X', Icon: XIcon, href: `https://x.com/intent/post?url=${enc(pageUrl)}&text=${enc(title)}` },
    { name: 'WhatsApp', Icon: MessageCircle, href: `https://wa.me/?text=${enc(`${title} ${pageUrl}`)}` },
    { name: 'Telegram', Icon: Send, href: `https://t.me/share/url?url=${enc(pageUrl)}&text=${enc(title)}` },
  ];
  const relatedVisible = related.filter((a) => hasLanguage(a, language)).slice(0, 3);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <article className="bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-[13px] text-ink-soft">
          <Link to="/" className="hover:text-navy-900">{t('home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/activities" className="hover:text-navy-900">{t('activities')}</Link>
          <span aria-hidden="true" className="hidden sm:inline">/</span>
          <span className="hidden sm:inline truncate text-navy-900">{title}</span>
        </div>
      </div>

      {/* Headline */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 text-center"
      >
        {activity.category && <div className="eyebrow text-gold-600 mb-5">{categoryLabel(activity.category, language)}</div>}
        <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.15] tracking-tight text-navy-900">
          {title}
        </h1>
        <div className="mx-auto mt-8 w-40 gold-rule text-[7px]">◆</div>
        <time className="mt-5 block text-[15px] text-ink-soft">{formatDateFull(activity.date, language)}</time>
      </motion.header>

      {/* Image */}
      <motion.figure
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="mx-auto max-w-6xl px-0 sm:px-6 lg:px-8"
      >
        <button onClick={() => setLightboxOpen(true)} className="group relative block w-full aspect-[16/9] overflow-hidden bg-stone-100" aria-label={title}>
          <img src={imageOf(activity)} alt={title} className="h-full w-full object-cover" />
          <span className="absolute bottom-4 end-4 h-10 w-10 grid place-items-center bg-white/90 text-navy-900 opacity-0 group-hover:opacity-100 transition-opacity">
            <Expand className="w-4 h-4" />
          </span>
        </button>
      </motion.figure>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="prose-diplomatic">
          {paragraphs.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Share */}
        <div className="mt-14 pt-8 border-t border-stone-200 flex flex-wrap items-center gap-3">
          <span className="eyebrow text-navy-900 me-2">{t('share')}</span>
          {shares.map(({ name, Icon, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}
              className="h-10 w-10 grid place-items-center border border-stone-200 text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
          <button onClick={copyLink}
            className="h-10 px-4 inline-flex items-center gap-2 border border-stone-200 text-sm text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors">
            {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
            {copied ? t('copied') : t('copyLink')}
          </button>
        </div>

        <Link to="/activities" className="mt-10 inline-flex items-center gap-2 eyebrow text-navy-900 hover:text-gold-600">
          <BackArrow /> {t('backToNews')}
        </Link>
      </div>

      {/* Related */}
      {relatedVisible.length > 0 && (
        <section className="bg-stone-50 border-t border-stone-200 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mb-12">{t('moreNews')}</h2>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedVisible.map((a) => (
                <NewsCard key={a.id} activity={a} showExcerpt={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/95 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button onClick={() => setLightboxOpen(false)} className="absolute top-5 end-5 h-11 w-11 grid place-items-center text-white border border-white/20 hover:border-white" aria-label={t('close')}>
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              src={imageOf(activity)}
              alt={title}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
