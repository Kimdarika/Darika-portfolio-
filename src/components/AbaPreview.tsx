import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FigmaShowcaseFrame } from './FigmaShowcaseFrame';

interface AbaPreviewProps {
  compact?: boolean;
}

const COPY = {
  en: {
    headerTitle: 'ABA · Banking Website Hero & Navigation',
    badge: 'Figma Design',
    alt: 'ABA website hero design featuring Personal, Business, ABA Mobile, Self-Banking, Oriental Desk, Careers, Support, Document Verification navigation, language selector, ABA Business CTA, and Banking that moves with your life headline.',
    caption: 'Desktop hero & global navigation designed in Figma — clear service categories, language switcher, and ABA Mobile download CTA.',
    zoomLabel: 'Expand ABA screenshot',
    closeLabel: 'Close expanded view',
  },
  km: {
    headerTitle: 'ABA · ទំព័រដើម និងរបាររុករកធនាគារ',
    badge: 'រចនាក្នុង Figma',
    alt: 'ការរចនាគេហទំព័រ ABA បង្ហាញម៉ឺនុយ Personal, Business, ABA Mobile, Self-Banking, Oriental Desk, Careers, Support, Document Verification ប៊ូតុងប្តូរភាសា ABA Business និងចំណងជើង Banking that moves with your life។',
    caption: 'ផ្ទៃទំព័រដើម និងរបាររុករករចនាក្នុង Figma — ប្រភេទសេវាកម្មច្បាស់លាស់ ប៊ូតុងប្តូរភាសា និងប៊ូតុងទាញយក ABA Mobile។',
    zoomLabel: 'ពង្រីករូបភាព ABA',
    closeLabel: 'បិទទិដ្ឋភាពពង្រីក',
  },
} as const;

export const AbaPreview: React.FC<AbaPreviewProps> = ({ compact = false }) => {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <FigmaShowcaseFrame
      src="/assets/aistudio/image_92beb42a.png"
      compact={compact}
      {...copy}
    />
  );
};
