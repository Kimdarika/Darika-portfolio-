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
    alt: 'Fura Habitech responsive web UI showcase in Figma displaying global real asset hero, investment governance framework, mobile screens, and Habitech company cards.',
    caption:
      'Responsive real estate investment platform designed in Figma — global hero, governance structure, mobile layouts, and Habitech company cards.',
    zoomLabel: 'Expand Fura Habitech platform showcase',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'Fura Habitech · គំរូគេហទំព័រ Responsive ពេញលេញ',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រ Fura Habitech Responsive ក្នុង Figma បង្ហាញទំព័រដើម ក្របខ័ណ្ឌអភិបាលកិច្ច អេក្រង់ទូរស័ព្ទ និងកាតក្រុមហ៊ុន Habitech។',
    caption:
      'គេហទំព័រវិនិយោគអចលនទ្រព្យ Responsive រចនាក្នុង Figma — ទំព័រដើម ក្របខ័ណ្ឌវិនិយោគ ទិដ្ឋភាពទូរស័ព្ទ និងកាតក្រុមហ៊ុន Habitech។',
    zoomLabel: 'ពង្រីករូបភាពគេហទំព័រ Fura Habitech',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const FuraHabitechPreview: React.FC<FuraHabitechPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_2d157986.png"
      frameBgClass="bg-surface-card"
      compact={compact}
      {...copy}
    />
  );
};
