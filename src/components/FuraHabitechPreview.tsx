import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface FuraHabitechPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'Fura Habitech · Winghouse L (Desktop & Mobile)',
    badge: 'Figma Design',
    alt: 'Fura Habitech responsive desktop and mobile UI showing Winghouse L property listing, $190k pricing, On going status badge, photo gallery grid, and Properties Detail specification table.',
    caption: 'Desktop & mobile responsive property page designed in Figma — photo gallery grid, pricing summary, and structured property details.',
    zoomLabel: 'Expand Fura Habitech screenshot',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'Fura Habitech · Winghouse L (កុំព្យូទ័រ និងទូរស័ព្ទ)',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រ Fura Habitech ទាំងកុំព្យូទ័រ និងទូរស័ព្ទ បង្ហាញបញ្ជីលំនៅដ្ឋាន Winghouse L តម្លៃ $190k វិចិត្រសាលរូបភាព និងតារាងព័ត៌មានលម្អិត Properties Detail។',
    caption: 'ទំព័រលំនៅដ្ឋាន Responsive លើកុំព្យូទ័រ និងទូរស័ព្ទរចនាក្នុង Figma — វិចិត្រសាលរូបភាព តម្លៃ និងតារាងព័ត៌មានលម្អិត។',
    zoomLabel: 'ពង្រីករូបភាព Fura Habitech',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const FuraHabitechPreview: React.FC<FuraHabitechPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_5f2248b3.png"
      compact={compact}
      {...copy}
    />
  );
};
