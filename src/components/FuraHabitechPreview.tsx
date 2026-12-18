import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface FuraHabitechPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'Fura Habitech · Responsive Web Platform Showcase',
    badge: 'Figma Design',
    alt: 'Fura Habitech responsive web UI showcase in Figma displaying global real asset hero, investment governance framework, construction materials, and real estate project listing cards.',
    caption:
      'Responsive real estate investment platform designed in Figma — global hero, governance structure, material systems, and property listing cards.',
    zoomLabel: 'Expand Fura Habitech platform showcase',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'Fura Habitech · គំរូគេហទំព័រ Responsive ពេញលេញ',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រ Fura Habitech Responsive ក្នុង Figma បង្ហាញទំព័រដើម ក្របខ័ណ្ឌអភិបាលកិច្ច សម្ភារៈសំណង់ និងកាតបញ្ជីគម្រោងអចលនទ្រព្យ។',
    caption:
      'គេហទំព័រវិនិយោគអចលនទ្រព្យ Responsive រចនាក្នុង Figma — ទំព័រដើម ក្របខ័ណ្ឌវិនិយោគ សម្ភារៈសំណង់ និងកាតបញ្ជីលំនៅដ្ឋាន។',
    zoomLabel: 'ពង្រីករូបភាពគេហទំព័រ Fura Habitech',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const FuraHabitechPreview: React.FC<FuraHabitechPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/fura-habitech-white.png"
      darkSrc="/assets/fura-habitech-dark.png"
      frameBgClass="bg-white dark:bg-[#111A2E]"
      compact={compact}
      {...copy}
    />
  );
};
