import { Link } from 'react-router';
import { useLanguage } from './LanguageContext';
import { seal, SOCIAL_LINKS } from './site/shared';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const primary = [
    { to: '/', label: t('home') },
    { to: '/biography', label: t('biography') },
    { to: '/activities', label: t('activities') },
    { to: '/books', label: t('books') },
  ];
  const secondary = [
    { to: '/messages', label: t('messages') },
    { to: '/condolences', label: t('condolences') },
  ];

  return (
    <footer className="bg-navy-950 text-white/75">
      {/* Quote band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="font-display text-6xl leading-none text-gold-500 select-none" aria-hidden="true">“</div>
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-snug text-white mt-2">
            {t('footerQuote')}
          </blockquote>
          <div className="mx-auto mt-8 w-32 gold-rule text-[7px]">◆</div>
          <div className="eyebrow text-gold-400 mt-5">{t('heroTitle')}</div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link to="/" className="flex items-center gap-4">
            <img src={seal} alt="" className="h-16 w-16 rounded-full ring-2 ring-white/10" />
            <div>
              <div className="eyebrow text-gold-400 !text-[11px]">{t('office')}</div>
              <div className="font-display text-xl font-semibold text-white">{t('heroTitle')}</div>
            </div>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{t('aboutText')}</p>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow text-white mb-5">{t('navigation')}</div>
          <ul className="space-y-3 text-sm">
            {primary.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow text-white mb-5">{t('newsAndStatements')}</div>
          <ul className="space-y-3 text-sm">
            {secondary.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold-400">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow text-white mb-5">{t('connect')}</div>
          <div className="grid grid-cols-6 md:grid-cols-3 lg:grid-cols-6 gap-1.5 w-fit">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="h-10 w-10 grid place-items-center border border-white/15 text-white/80 hover:border-gold-400 hover:text-gold-400 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="tricolor opacity-90" />
      <div className="bg-black/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {year} {t('heroTitle')}. {t('allRights')}</p>
          <p>{t('officialWebsite')}</p>
        </div>
      </div>
    </footer>
  );
}
