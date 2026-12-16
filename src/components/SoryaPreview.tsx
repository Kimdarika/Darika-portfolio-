import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface SoryaPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'Sorya AI · Your Files & Project Folders',
    badge: 'Figma Design',
    alt: 'Sorya AI desktop interface showing sidebar project navigation, file search, upload and generate actions, error notification banner, and project folders table.',
    caption: 'Desktop UI designed in Figma — project sidebar, folder table, upload actions, and inline error state.',
    zoomLabel: 'Expand Sorya AI screenshot',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'Sorya AI · ឯកសារ និងថតគម្រោង',
    badge: 'រចនាក្នុង Figma',
    alt: 'ផ្ទៃប្រើប្រាស់ Sorya AI បង្ហាញរបារចំហៀងគម្រោង ការស្វែងរកឯកសារ ប៊ូតុងផ្ទុក និងបង្កើត សារកំហុស និងតារាងថតគម្រោង។',
    caption: 'ផ្ទៃប្រើប្រាស់កុំព្យូទ័ររចនាក្នុង Figma — របារគម្រោង តារាងថតឯកសារ ប៊ូតុងផ្ទុក និងស្ថានភាពជូនដំណឹងកំហុស។',
    zoomLabel: 'ពង្រីករូបភាព Sorya AI',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const SoryaPreview: React.FC<SoryaPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_ca7d02d0.png"
      compact={compact}
      {...copy}
    />
  );
};
