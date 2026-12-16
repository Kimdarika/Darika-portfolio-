/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { RouteView } from './data/portfolioData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ThemeToggle, ThemeMode } from './components/ThemeToggle';
import { PortfolioHome } from './pages/PortfolioHome';
import { SoryaCaseStudy } from './pages/SoryaCaseStudy';
import { AbaCaseStudy } from './pages/AbaCaseStudy';
import { FuraHabitechCaseStudy } from './pages/FuraHabitechCaseStudy';
import { WinCleanCaseStudy } from './pages/WinCleanCaseStudy';

const THEME_STORAGE_KEY = 'darika-portfolio-theme';

function getViewFromHash(): RouteView {
  const hash = window.location.hash;
  if (hash === '#/case-study/sorya-ai') return 'sorya-ai';
  if (hash === '#/case-study/aba') return 'aba';
  if (hash === '#/case-study/fura-habitech') return 'fura-habitech';
  if (hash === '#/case-study/win-clean') return 'win-clean';
  return 'home';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function AppShell() {
  const [currentView, setCurrentView] = useState<RouteView>(() => getViewFromHash());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const { lang } = useLanguage();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(getViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const brand = lang === 'km' ? 'ដារីកា គីម' : 'Darika Kim';
    if (currentView === 'sorya-ai') {
      document.title = `Sorya AI · ${brand}`;
    } else if (currentView === 'aba') {
      document.title = `ABA · ${brand}`;
    } else if (currentView === 'fura-habitech') {
      document.title = `Fura Habitech · ${brand}`;
    } else if (currentView === 'win-clean') {
      document.title = `WIN CLEAN Cambodia · ${brand}`;
    } else {
      document.title =
        lang === 'km'
          ? 'ដារីកា គីម — អ្នករចនា UI/UX និងអ្នកអភិវឌ្ឍន៍ Frontend'
          : 'Darika Kim — UI/UX Designer & Frontend Developer';
    }
  }, [currentView, lang]);

  const handleNavigate = (view: RouteView, sectionId?: string) => {
    if (view === 'sorya-ai') {
      window.location.hash = '#/case-study/sorya-ai';
      setCurrentView('sorya-ai');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (view === 'aba') {
      window.location.hash = '#/case-study/aba';
      setCurrentView('aba');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (view === 'fura-habitech') {
      window.location.hash = '#/case-study/fura-habitech';
      setCurrentView('fura-habitech');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (view === 'win-clean') {
      window.location.hash = '#/case-study/win-clean';
      setCurrentView('win-clean');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const wasSubPage = currentView !== 'home';
    if (wasSubPage) {
      window.location.hash = sectionId ? `#${sectionId}` : '#home';
      setCurrentView('home');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, wasSubPage ? 220 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-200">
        <Header currentView={currentView} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentView === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <PortfolioHome onOpenCaseStudy={(view) => handleNavigate(view)} />
              </motion.div>
            )}
            {currentView === 'sorya-ai' && (
              <motion.div
                key="sorya-ai"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <SoryaCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            )}
            {currentView === 'aba' && (
              <motion.div
                key="aba"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <AbaCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            )}
            {currentView === 'fura-habitech' && (
              <motion.div
                key="fura-habitech"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <FuraHabitechCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            )}
            {currentView === 'win-clean' && (
              <motion.div
                key="win-clean"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <WinCleanCaseStudy onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <ThemeToggle theme={theme} onToggle={setTheme} />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
