import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface WinCleanPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'WIN CLEAN Cambodia · Corporate Website Showcase',
    badge: 'Figma Design',
    alt: 'WIN Clean Cambodia multilingual corporate website Figma showcase displaying hero, company history, cleaning and property management services, industries served, why choose Win Clean, latest news, and mobile layouts.',
    caption:
      'Full multilingual corporate website designed in Figma — desktop and mobile views covering hero, services, industries served, company timeline, news, and quote flow.',
    zoomLabel: 'Expand WIN CLEAN website showcase',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'WIN CLEAN កម្ពុជា · គំរូគេហទំព័រសាជីវកម្មពេញលេញ',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រសាជីវកម្មពហុភាសា WIN Clean Cambodia ក្នុង Figma បង្ហាញទំព័រដើម ប្រវត្តិក្រុមហ៊ុន សេវាកម្ម វិស័យអតិថិជន ព័ត៌មានថ្មីៗ និងទិដ្ឋភាពទូរស័ព្ទ។',
    caption:
      'គេហទំព័រសាជីវកម្មពហុភាសាពេញលេញរចនាក្នុង Figma — ទិដ្ឋភាពកុំព្យូទ័រ និងទូរស័ព្ទ រួមមានទំព័រដើម សេវាកម្ម វិស័យអតិថិជន ព័ត៌មាន និងផ្លូវស្នើតម្លៃ។',
    zoomLabel: 'ពង្រីករូបភាពគេហទំព័រ WIN CLEAN',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const WinCleanPreview: React.FC<WinCleanPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_5639550a.png"
      darkSrc="/assets/win-clean-dark.png"
      frameBgClass="bg-white dark:bg-[#111A2E]"
      compact={compact}
      {...copy}
    />
  );
};
