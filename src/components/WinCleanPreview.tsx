import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface WinCleanPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'WIN CLEAN · Property Management (Desktop & Mobile)',
    badge: 'Figma Design',
    alt: 'WIN Clean Property Management desktop and mobile Figma design showing EN and Khmer language switcher, hero headline Your building kept to the highest standard, Request a quote CTA, and property type selector.',
    caption: 'Desktop & mobile corporate website designed in Figma — EN / ខ្មែរ switcher, direct quote entry, and property-type selection.',
    zoomLabel: 'Expand WIN CLEAN screenshot',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'WIN CLEAN · ការគ្រប់គ្រងអគារ (កុំព្យូទ័រ និងទូរស័ព្ទ)',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រ WIN Clean Property Management ទាំងកុំព្យូទ័រ និងទូរស័ព្ទ បង្ហាញប៊ូតុងប្តូរភាសា EN និងខ្មែរ ចំណងជើង Your building kept to the highest standard ប៊ូតុង Request a quote និងជម្រើសប្រភេទអគារ។',
    caption: 'គេហទំព័រសាជីវកម្មលើកុំព្យូទ័រ និងទូរស័ព្ទរចនាក្នុង Figma — ប៊ូតុងប្តូរភាសា EN / ខ្មែរ ផ្លូវស្នើតម្លៃ និងការជ្រើសរើសប្រភេទអគារ។',
    zoomLabel: 'ពង្រីករូបភាព WIN CLEAN',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const WinCleanPreview: React.FC<WinCleanPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_b1bb3e17.png"
      compact={compact}
      {...copy}
    />
  );
};
