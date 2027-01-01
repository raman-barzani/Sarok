import { useLanguage } from './LanguageContext';
import { ChevronRight } from 'lucide-react';
import heroImage from 'figma:asset/db0e9eb43f26d6b2d43b5d710d5f5661914b0480.png';

export function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative bg-gradient-to-br from-neutral-900 via-neutral-800 to-amber-900 text-white">
      <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${heroImage})` }}></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl" dir="ltr" style={{ marginLeft: 0, marginRight: 'auto' }}>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-6 mt-16 sm:mt-20 lg:mt-24 text-left" style={{ fontFamily: 'serif' }}>
            {t('heroTitle')}
          </h1>

        </div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 -mb-px">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path d="M0 48h1440V0c-240 48-480 48-720 48S240 48 0 0v48z" fill="currentColor" className="text-neutral-50 dark:text-neutral-900" />
        </svg>
      </div>
    </div>
  );
}
