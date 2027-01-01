import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage, LANGUAGES } from './LanguageContext';
import { seal, SOCIAL_LINKS } from './site/shared';

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setNewsOpen(false);
  }, [location.pathname]);

  // Lock scroll behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const newsLinks = [
    { to: '/activities', label: t('activities'), desc: t('activitiesDesc') },
    { to: '/messages', label: t('messages'), desc: t('messagesDesc') },
    { to: '/condolences', label: t('condolences'), desc: t('condolencesDesc') },
  ];
  const newsActive = ['/activities', '/messages', '/condolences'].some((p) => location.pathname.startsWith(p)) ||
    location.pathname.startsWith('/activity/');

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 eyebrow transition-colors hover:text-gold-600 ${
      isActive ? 'text-navy-900 after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-gold-500' : 'text-navy-900/80'
    }`;

  const openNews = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setNewsOpen(true);
  };
  const closeNews = () => {
    closeTimer.current = setTimeout(() => setNewsOpen(false), 200);
  };

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? 'shadow-[0_8px_30px_-12px_rgba(10,31,60,0.25)]' : ''}`}>
      <div className="tricolor" />

      {/* Utility bar */}
      <div className="bg-navy-950 text-white/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[12px]">
          <span className="hidden sm:block truncate">{t('officialWebsite')}</span>
          <span className="sm:hidden truncate">{t('officialWebsiteShort')}</span>
          <div className="flex items-center" role="group" aria-label={t('language')}>
            {LANGUAGES.map((lang, i) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                lang={lang.code}
                aria-pressed={language === lang.code}
                className={`px-2.5 py-1 transition-colors ${i > 0 ? 'border-s border-white/15' : ''} ${
                  language === lang.code ? 'text-gold-400 font-semibold' : 'hover:text-white'
                }`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-stone-200">
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all ${scrolled ? 'h-[68px]' : 'h-20 sm:h-[88px]'}`}>
          <Link to="/" className="flex items-center gap-3.5 min-w-0" aria-label={t('heroTitle')}>
            <img
              src={seal}
              alt=""
              className={`shrink-0 rounded-full object-cover ring-1 ring-stone-200 transition-all ${scrolled ? 'h-11 w-11' : 'h-12 w-12 sm:h-14 sm:w-14'}`}
            />
            <div className="min-w-0 leading-tight">
              <div className="eyebrow text-gold-600 !text-[10px] sm:!text-[11px] truncate">{t('office')}</div>
              <div className="font-display text-lg sm:text-[1.35rem] font-semibold text-navy-900 truncate">{t('heroTitle')}</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
            <NavLink to="/" end className={navClass}>{t('home')}</NavLink>
            <NavLink to="/biography" className={navClass}>{t('biography')}</NavLink>
            <div className="relative" onMouseEnter={openNews} onMouseLeave={closeNews}>
              <button
                onClick={() => setNewsOpen((v) => !v)}
                aria-expanded={newsOpen}
                className={`relative flex items-center gap-1.5 py-2 eyebrow transition-colors hover:text-gold-600 ${
                  newsActive ? 'text-navy-900 after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-gold-500' : 'text-navy-900/80'
                }`}
              >
                {t('activities')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${newsOpen ? 'rotate-180' : ''}`} />
              </button>
              {newsOpen && (
                <div className={`absolute top-full pt-5 ${isRTL ? 'right-0' : 'left-0'}`}>
                  <div className="w-80 bg-white border border-stone-200 border-t-2 border-t-gold-500 shadow-xl py-2">
                    {newsLinks.map((l) => (
                      <Link key={l.to} to={l.to} className="group block px-5 py-3.5 hover:bg-stone-50">
                        <div className="font-display text-lg font-semibold text-navy-900 group-hover:text-gold-600">{l.label}</div>
                        <div className="text-[13px] text-ink-soft mt-0.5">{l.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/books" className={navClass}>{t('books')}</NavLink>
          </nav>

          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden -me-2 p-2 text-navy-900"
            aria-label={t('menu')}
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-navy-950 text-white flex flex-col lg:hidden">
          <div className="tricolor" />
          <div className="flex items-center justify-between px-4 sm:px-6 h-20 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img src={seal} alt="" className="h-11 w-11 rounded-full" />
              <span className="font-display text-lg font-semibold">{t('heroTitle')}</span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="p-2 -me-2" aria-label={t('close')}>
              <X className="w-7 h-7" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 sm:px-6 py-8">
            {[
              { to: '/', label: t('home') },
              { to: '/biography', label: t('biography') },
              ...newsLinks,
              { to: '/books', label: t('books') },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="flex items-center justify-between py-4 border-b border-white/10 font-display text-2xl font-semibold hover:text-gold-400"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-10">
              <div className="eyebrow text-gold-400 mb-4">{t('language')}</div>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`py-3 px-4 border text-start transition-colors ${
                      language === lang.code ? 'border-gold-400 text-gold-400' : 'border-white/15 text-white/80'
                    }`}
                  >
                    <div className="font-semibold">{lang.nativeName}</div>
                    <div className="text-xs opacity-60">{lang.name}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-10 flex gap-3">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                  className="h-11 w-11 grid place-items-center border border-white/15 hover:border-gold-400 hover:text-gold-400">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
