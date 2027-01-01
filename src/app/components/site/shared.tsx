import { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowLeft, Facebook, Instagram, Youtube, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import seal from 'figma:asset/09d6b9f24e0e9202bd5b7d63dac00b191f50f3b6.png';
import rally from '../../../assets/photos/rally.jpg';

export { seal };

/* ------------------------------------------------------------ icons */

export function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/BarzaniHQ/', Icon: Facebook },
  { name: 'X', href: 'https://x.com/masoud_barzani', Icon: XIcon },
  { name: 'Instagram', href: 'https://www.instagram.com/masoudbarzani/', Icon: Instagram },
  { name: 'YouTube', href: 'https://www.youtube.com/@MasoudBarzani/featured', Icon: Youtube },
  { name: 'Telegram', href: 'https://t.me/BarzaniHQ', Icon: Send },
  { name: 'WhatsApp', href: 'https://www.whatsapp.com/channel/0029VaPHWsn8V0thNGi5AM1o', Icon: MessageCircle },
];

/** Arrow that points "forward" in the reading direction. */
export function ForwardArrow({ className = 'w-4 h-4' }: { className?: string }) {
  const { isRTL } = useLanguage();
  return isRTL ? <ArrowLeft className={className} /> : <ArrowRight className={className} />;
}
export function BackArrow({ className = 'w-4 h-4' }: { className?: string }) {
  const { isRTL } = useLanguage();
  return isRTL ? <ArrowRight className={className} /> : <ArrowLeft className={className} />;
}

/* ------------------------------------------------------- page header */

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <img
        src={rally}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14] grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/70 to-navy-900" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 text-center">
        {eyebrow && <div className="eyebrow text-gold-400 mb-5">{eyebrow}</div>}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight">
          {title}
        </h1>
        <div className="mx-auto mt-7 mb-6 w-40 gold-rule text-[8px]">◆</div>
        {subtitle && (
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}

/* --------------------------------------------------- section heading */

export function SectionHeading({
  eyebrow,
  title,
  link,
  linkLabel,
  align = 'start',
  tone = 'light',
}: {
  eyebrow?: string;
  title: string;
  link?: string;
  linkLabel?: string;
  align?: 'start' | 'center';
  tone?: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <div
      className={`mb-10 sm:mb-14 flex flex-col gap-5 ${
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div>
        {eyebrow && <div className={`eyebrow mb-3 ${dark ? 'text-gold-400' : 'text-gold-600'}`}>{eyebrow}</div>}
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-tight ${
            dark ? 'text-white' : 'text-navy-900'
          }`}
        >
          {title}
        </h2>
      </div>
      {link && linkLabel && (
        <Link
          to={link}
          className={`group inline-flex items-center gap-2 eyebrow ${dark ? 'text-white' : 'text-navy-900'} hover:text-gold-600`}
        >
          <span className="link-line pb-1">{linkLabel}</span>
          <ForwardArrow />
        </Link>
      )}
    </div>
  );
}

/* --------------------------------------------------------- spinner */

export function Loader() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-ink-soft">
      <div className="h-9 w-9 rounded-full border-2 border-stone-200 border-t-gold-500 animate-spin" />
      <span className="text-sm">{t('loading')}</span>
    </div>
  );
}
