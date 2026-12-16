import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: (nextTheme: ThemeMode) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <div
      role="group"
      aria-label={t.theme.ariaLabel}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1 p-1 rounded-[10px] bg-surface-card/95 backdrop-blur-md border border-outline-strong shadow-card"
    >
      <button
        type="button"
        onClick={() => onToggle('light')}
        aria-pressed={theme === 'light'}
        className={`relative inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-[7px] font-label text-[13px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
          theme === 'light'
            ? 'text-on-surface'
            : 'text-muted-slate hover:text-on-surface'
        }`}
      >
        {theme === 'light' && (
          <motion.span
            layoutId="theme-toggle-indicator"
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 rounded-[7px] bg-surface-subtle border border-outline"
            aria-hidden="true"
          />
        )}
        <Sun className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
        <span className="relative z-10">{t.theme.light}</span>
      </button>

      <button
        type="button"
        onClick={() => onToggle('dark')}
        aria-pressed={theme === 'dark'}
        className={`relative inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-[7px] font-label text-[13px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
          theme === 'dark'
            ? 'text-on-surface'
            : 'text-muted-slate hover:text-on-surface'
        }`}
      >
        {theme === 'dark' && (
          <motion.span
            layoutId="theme-toggle-indicator"
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 rounded-[7px] bg-surface-subtle border border-outline"
            aria-hidden="true"
          />
        )}
        <Moon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
        <span className="relative z-10">{t.theme.dark}</span>
      </button>
    </div>
  );
};
