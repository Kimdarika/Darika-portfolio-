import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { RouteView } from '../data/portfolioData';
import { WinCleanPreview } from '../components/WinCleanPreview';
import { FigmaShowcaseFrame } from '../components/FigmaShowcaseFrame';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';

interface WinCleanCaseStudyProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const WinCleanCaseStudy: React.FC<WinCleanCaseStudyProps> = ({ onNavigate }) => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const c = t.caseStudies.winClean;

  return (
    <>
      {/* Case Study Hero */}
      <section className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] flex flex-col gap-6">
          <motion.button
            type="button"
            onClick={() => onNavigate('home', 'featured-work')}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
            className="inline-flex self-start items-center gap-1.5 font-label text-[13px] leading-[18px] font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>{t.caseStudies.backToPortfolio}</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-2 max-w-prose"
          >
            <span className="font-label text-[13px] leading-[18px] font-semibold text-primary">
              {c.kicker}
            </span>
            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-bold text-on-surface text-balance">
              {c.title}
            </h1>
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[29px] text-muted-slate text-pretty">
              {c.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-outline pt-6"
          >
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate">
                {t.caseStudies.roleLabel}
              </span>
              <span className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                {c.roleValue}
              </span>
              <span className="font-body text-[14px] leading-[21px] text-muted-slate">
                {c.roleNote}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate">
                {c.scopeLabel}
              </span>
              <span className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                {c.scopeValue}
              </span>
              <span className="font-body text-[14px] leading-[21px] text-muted-slate">
                {c.scopeNote}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate">
                {c.focusLabel}
              </span>
              <span className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                {c.focusValue}
              </span>
              <span className="font-body text-[14px] leading-[21px] text-muted-slate">
                {c.focusNote}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview & Role */}
      <section className="border-b border-outline">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-6 flex flex-col gap-4 max-w-prose">
            <h2 className="font-headline text-[24px] leading-[32px] tracking-[-0.3px] font-semibold text-on-surface">
              {t.caseStudies.overviewHeading}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-muted-slate text-pretty">
              {c.overview}
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4 max-w-prose">
            <h2 className="font-headline text-[24px] leading-[32px] tracking-[-0.3px] font-semibold text-on-surface">
              {t.caseStudies.contributionHeading}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-muted-slate text-pretty">
              {c.contribution}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Key Design Decisions */}
      <section className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] flex flex-col gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] md:text-[36px] md:leading-[44px] md:tracking-[-0.7px] font-bold text-on-surface"
          >
            {t.caseStudies.decisionsHeading}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.decisions.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                className="bg-surface-card border border-outline rounded-[12px] p-6 flex flex-col gap-2 hover:border-outline-strong transition-colors duration-150"
              >
                <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-[14px] leading-[21px] text-muted-slate text-pretty">
                  {item.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Screens & Localization */}
      <section className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-1"
          >
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] md:text-[36px] md:leading-[44px] md:tracking-[-0.7px] font-bold text-on-surface">
              {c.screensHeading}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-muted-slate">
              {c.screensSubheading}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="bg-surface-card border border-outline rounded-[16px] p-6 md:p-8 shadow-card flex flex-col gap-6"
          >
            <WinCleanPreview />
            <FigmaShowcaseFrame
              src="/assets/aistudio/image_b1bb3e17.png"
              headerTitle={
                lang === 'km'
                  ? 'WIN CLEAN · ទិដ្ឋភាពកុំព្យូទ័រ និងទូរស័ព្ទលម្អិត'
                  : 'WIN CLEAN · Desktop & Mobile Hero Detail'
              }
              badge={lang === 'km' ? 'រចនាក្នុង Figma' : 'Figma Design'}
              alt={
                lang === 'km'
                  ? 'ទិដ្ឋភាពលម្អិតនៃទំព័រដើម WIN Clean Property Management ទាំងកុំព្យូទ័រ និងទូរស័ព្ទ។'
                  : 'WIN Clean Property Management desktop and mobile hero view showing EN and Khmer language switcher and quote CTA.'
              }
              caption={
                lang === 'km'
                  ? 'ទំព័រដើមលើកុំព្យូទ័រ និងទូរស័ព្ទ រួមមានប៊ូតុងប្តូរភាសា EN / ខ្មែរ និងជម្រើសប្រភេទអគារ។'
                  : 'Desktop & mobile hero view with EN / ខ្មែរ switcher, direct quote entry, and property-type selector.'
              }
              zoomLabel={
                lang === 'km' ? 'ពង្រីករូបភាពលម្អិត WIN CLEAN' : 'Expand WIN CLEAN detail view'
              }
              closeLabel={lang === 'km' ? 'បិទទិដ្ឋភាពពង្រីក' : 'Close expanded view'}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="bg-surface-card border border-outline rounded-[16px] p-6 shadow-card flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline pb-2">
              <span className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                {c.khmerSampleHeading}
              </span>
              <span className="font-label text-[12px] leading-[16px] font-medium text-primary">
                EN / ខ្មែរ
              </span>
            </div>
            <div className="bg-surface-subtle border border-outline rounded-[12px] p-6 flex flex-col gap-2">
              <p lang="km" className="font-khmer text-[18px] leading-[28px] font-semibold text-on-surface">
                សេវាកម្មសម្អាត និងសន្តិសុខសម្រាប់អគារនៅភ្នំពេញ
              </p>
              <p lang="km" className="font-khmer text-[14px] leading-[24px] text-muted-slate">
                ស្វែងយល់ពីសេវាកម្មសម្អាតការិយាល័យ និងសន្តិសុខអគារ រួចស្នើសុំសម្រង់តម្លៃបានយ៉ាងងាយស្រួល។
              </p>
            </div>
          </motion.div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('fura-habitech')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[8px] border border-outline-strong bg-surface-card text-on-surface hover:bg-surface-subtle font-label text-[14px] font-semibold transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{c.prevLabel}</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('home', 'featured-work')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[14px] font-semibold transition-colors duration-150"
            >
              <span>{t.caseStudies.backToPortfolio}</span>
            </motion.button>
          </div>
        </div>
      </section>
    </>
  );
};
