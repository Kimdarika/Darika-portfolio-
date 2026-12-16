import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { RouteView } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';

interface HeaderProps {
  currentView: RouteView;
  onNavigate: (view: RouteView, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  const navItems = [
    { label: t.nav.home, sectionId: 'home' },
    { label: t.nav.about, sectionId: 'about-skills' },
    { label: t.nav.projects, sectionId: 'featured-work' },
    { label: t.nav.experience, sectionId: 'experience' },
    { label: t.nav.contact, sectionId: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate('home', sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-headline text-[18px] leading-[26px] font-semibold tracking-[-0.1px] text-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-1 transition-opacity duration-150 hover:opacity-80"
        >
          {t.brandName}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => {
            const isActive =
              (currentView === 'home' && item.sectionId === 'home') ||
              (currentView !== 'home' && item.sectionId === 'featured-work');

            return (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                className={`font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-2 transition-colors duration-150 ease-out ${
                  isActive ? 'text-on-surface' : 'text-muted-slate'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action / Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 rounded-[8px] bg-surface-subtle border border-outline shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 rounded-[6px] font-label text-[12px] leading-[16px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                lang === 'en'
                  ? 'bg-surface-card text-primary shadow-xs'
                  : 'text-muted-slate hover:text-on-surface'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              lang="km"
              onClick={() => setLang('km')}
              aria-pressed={lang === 'km'}
              className={`px-2.5 py-1.5 rounded-[6px] font-khmer text-[12px] leading-[16px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                lang === 'km'
                  ? 'bg-surface-card text-primary shadow-xs'
                  : 'text-muted-slate hover:text-on-surface'
              }`}
            >
              ខ្មែរ
            </button>
          </div>

          <motion.a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-colors duration-150 ease-out"
          >
            {t.nav.cta}
          </motion.a>

          <motion.button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[8px] bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ease-out"
          >
            {mobileMenuOpen ? (
              <X className="w-[22px] h-[22px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[22px] h-[22px]" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-outline bg-surface-card px-5 py-3 flex flex-col gap-1"
          >
            {navItems.map((item) => {
              const isActive =
                (currentView === 'home' && item.sectionId === 'home') ||
                (currentView !== 'home' && item.sectionId === 'featured-work');
              return (
                <a
                  key={item.sectionId}
                  href={`#${item.sectionId}`}
                  onClick={(e) => handleLinkClick(e, item.sectionId)}
                  className={`min-h-[44px] flex items-center font-label text-[15px] leading-[20px] font-semibold px-2 rounded-[8px] hover:bg-surface-subtle transition-colors duration-150 ${
                    isActive ? 'text-on-surface' : 'text-muted-slate'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
