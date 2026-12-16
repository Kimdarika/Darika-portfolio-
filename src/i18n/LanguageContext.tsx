import React, { createContext, useContext, useEffect, useState } from 'react';

export type PortfolioLang = 'en' | 'km';

const LANG_STORAGE_KEY = 'darika-portfolio-lang';

interface LanguageContextValue {
  lang: PortfolioLang;
  setLang: (next: PortfolioLang) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLang(): PortfolioLang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'km') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<PortfolioLang>(() => getInitialLang());

  useEffect(() => {
    document.documentElement.lang = lang === 'km' ? 'km' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
