import React from 'react';
import { ExternalLink } from 'lucide-react';
import { LINKEDIN_URL, RouteView } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';

interface FooterProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const footerLinks = [
    { label: t.nav.home, sectionId: 'home' },
    { label: t.nav.about, sectionId: 'about-skills' },
    { label: t.nav.projects, sectionId: 'featured-work' },
    { label: t.nav.experience, sectionId: 'experience' },
    { label: t.nav.contact, sectionId: 'contact' },
  ];

  const handleNav = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigate('home', sectionId);
  };

  return (
    <footer className="bg-white text-on-surface border-t border-outline dark:bg-[#020511] dark:text-white dark:border-white/15 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[18px] leading-[26px] font-semibold tracking-[-0.1px] text-on-surface dark:text-white">
            {t.brandName}
          </span>
          <span className="font-body text-[14px] leading-[21px] text-muted-slate dark:text-slate-400">
            {t.brandTagline}
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              onClick={(e) => handleNav(e, link.sectionId)}
              className="font-label text-[13px] leading-[18px] font-medium text-muted-slate hover:text-on-surface dark:text-slate-300 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label text-[13px] leading-[18px] font-medium text-muted-slate hover:text-on-surface dark:text-slate-300 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-white rounded-sm"
          >
            <span>{t.contact.linkedin}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        <span className="font-body text-[14px] leading-[21px] text-muted-slate dark:text-slate-400 tabular-nums">
          {t.footer.copyright}
        </span>
      </div>
    </footer>
  );
};
