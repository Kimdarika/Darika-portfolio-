import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink, Copy, Check, Mail } from 'lucide-react';
import {
  LINKEDIN_URL,
  PORTFOLIO_EMAIL,
  RouteView,
} from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations, LocalizedProject } from '../i18n/translations';
import { SoryaPreview } from '../components/SoryaPreview';
import { AbaPreview } from '../components/AbaPreview';
import { FuraHabitechPreview } from '../components/FuraHabitechPreview';
import { WinCleanPreview } from '../components/WinCleanPreview';
import { SchoolProjectModal } from '../components/SchoolProjectModal';
import { ProfileCard3D } from '../components/ProfileCard3D';
import { TechLogoMarquee } from '../components/TechLogoMarquee';
import { HeroSpaceBackdrop } from '../components/HeroSpaceBackdrop';
import { ContactSpaceBackdrop } from '../components/ContactSpaceBackdrop';
import { TypewriterHeading } from '../components/TypewriterHeading';

interface PortfolioHomeProps {
  onOpenCaseStudy: (view: Exclude<RouteView, 'home'>) => void;
}

type ProjectFilter = 'all' | 'design' | 'frontend' | 'data' | 'volunteer';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const PortfolioHome: React.FC<PortfolioHomeProps> = ({ onOpenCaseStudy }) => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<LocalizedProject | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % t.hero.roles.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, t.hero.roles.length]);

  const visibleProjects =
    projectFilter === 'all'
      ? t.schoolProjects.items
      : t.schoolProjects.items.filter((project) =>
          project.categories
            ? project.categories.includes(projectFilter)
            : project.category === projectFilter
        );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-outline bg-white dark:bg-[#020511] transition-colors duration-200"
      >
        <HeroSpaceBackdrop />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[84px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="h-[24px] overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${lang}-${t.hero.roles[roleIndex]}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="font-label text-[13px] md:text-[15px] leading-[20px] font-semibold text-primary dark:text-[#7DD3FC]"
                  >
                    {t.hero.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <h1
                key={`headline-${lang}`}
                aria-label={t.hero.headlineAria}
                className="font-display text-[32px] leading-[42px] tracking-[-0.6px] md:text-[54px] md:leading-[66px] md:tracking-[-1.1px] font-bold text-on-surface dark:text-white text-balance flex flex-wrap items-center gap-x-3 md:gap-x-4"
              >
                {t.hero.headlineWords.map((word, wordIndex) => {
                  const isName =
                    lang === 'en'
                      ? word === 'Darika' || word === 'Kim.'
                      : word === 'ដារីកា' || word === 'គីម។';
                  const charOffset = t.hero.headlineWords.slice(0, wordIndex).join('').length;

                  if (lang === 'km') {
                    return (
                      <motion.span
                        key={word}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0, y: 20, scale: 0.92 }
                        }
                        animate={
                          shouldReduceMotion
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 1, y: [0, -4, 0], scale: 1 }
                        }
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : {
                                y: -6,
                                scale: 1.06,
                                transition: { type: 'spring', stiffness: 400, damping: 16 },
                              }
                        }
                        transition={{
                          opacity: { duration: 0.35, delay: wordIndex * 0.08, ease: EASE_OUT_EXPO },
                          scale: { type: 'spring', stiffness: 280, damping: 20, delay: wordIndex * 0.08 },
                          y: shouldReduceMotion
                            ? undefined
                            : {
                                duration: 0.9,
                                delay: 0.9 + wordIndex * 0.14,
                                repeat: Infinity,
                                repeatDelay: 2.8,
                                ease: 'easeInOut',
                              },
                        }}
                        className={`inline-block cursor-default select-none font-khmer ${
                          isName ? 'text-primary dark:text-[#60A5FA]' : 'text-on-surface dark:text-white'
                        }`}
                      >
                        {word}
                      </motion.span>
                    );
                  }

                  return (
                    <motion.span
                      key={word}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -5, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              duration: 0.9,
                              delay: 0.9 + wordIndex * 0.14,
                              repeat: Infinity,
                              repeatDelay: 2.8,
                              ease: 'easeInOut',
                            }
                      }
                      className={`inline-flex items-baseline ${
                        isName ? 'text-primary dark:text-[#60A5FA]' : 'text-on-surface dark:text-white'
                      }`}
                    >
                      {Array.from(word).map((char, charIndex) => (
                        <motion.span
                          key={`${word}-${charIndex}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1, y: 0, scale: 1 }
                              : { opacity: 0, y: 24, scale: 0.85 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          whileHover={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  y: -6,
                                  scale: 1.12,
                                  transition: {
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 16,
                                  },
                                }
                          }
                          transition={{
                            type: 'spring',
                            stiffness: 280,
                            damping: 20,
                            delay: (charOffset + charIndex) * 0.035,
                          }}
                          className={`inline-block cursor-default select-none transition-colors duration-150 ${
                            isName
                              ? 'hover:text-primary-hover dark:hover:text-white'
                              : 'hover:text-primary dark:hover:text-[#7DD3FC]'
                          }`}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </motion.span>
                  );
                })}
                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{
                      duration: 1.05,
                      delay: 0.65,
                      repeat: Infinity,
                      times: [0, 0.49, 0.5, 1],
                    }}
                    className="inline-block w-[3px] md:w-[4px] h-[0.82em] bg-primary dark:bg-[#7DD3FC] rounded-full -ml-1.5 md:-ml-2"
                  />
                )}
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="font-body text-[16px] leading-[28px] md:text-[18px] md:leading-[30px] text-muted-slate dark:text-slate-300 max-w-prose text-pretty"
            >
              {t.hero.bioPrefix}
              <button
                type="button"
                onClick={() => onOpenCaseStudy('sorya-ai')}
                className="font-semibold text-on-surface hover:text-primary dark:text-white dark:hover:text-[#7DD3FC] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] rounded-sm"
              >
                Sorya AI
              </button>
              {t.hero.bioBetween1}
              <button
                type="button"
                onClick={() => onOpenCaseStudy('aba')}
                className="font-semibold text-on-surface hover:text-primary dark:text-white dark:hover:text-[#7DD3FC] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] rounded-sm"
              >
                ABA
              </button>
              {t.hero.bioBetween2}
              <button
                type="button"
                onClick={() => onOpenCaseStudy('fura-habitech')}
                className="font-semibold text-on-surface hover:text-primary dark:text-white dark:hover:text-[#7DD3FC] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] rounded-sm"
              >
                Fura Habitech
              </button>
              {t.hero.bioBetween3}
              <button
                type="button"
                onClick={() => onOpenCaseStudy('win-clean')}
                className="font-semibold text-on-surface hover:text-primary dark:text-white dark:hover:text-[#7DD3FC] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] rounded-sm"
              >
                WIN CLEAN Cambodia
              </button>
              {t.hero.bioSuffix}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <motion.a
                href="#featured-work"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#040814] transition-colors duration-150 ease-out shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
                />
                <span className="relative z-10">{t.hero.viewWork}</span>
                <ArrowRight
                  className="relative z-10 w-[17px] h-[17px] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[8px] bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-subtle hover:border-primary/40 dark:bg-[#0F172A]/75 dark:text-white dark:border-white/25 dark:hover:bg-[#1E293B]/90 dark:hover:border-white/45 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#040814] transition-colors duration-150 ease-out"
              >
                <Mail
                  className="w-[16px] h-[16px] text-primary dark:text-[#7DD3FC] transition-transform duration-150 group-hover:-rotate-6"
                  aria-hidden="true"
                />
                <span>{t.hero.getInTouch}</span>
              </motion.a>
            </motion.div>
          </div>

          {/* 3D Profile Portrait Card */}
          <div className="lg:col-span-5">
            <ProfileCard3D />
          </div>
        </div>
      </section>

      {/* Right-to-Left Scrolling Stack Logos */}
      <TechLogoMarquee />

      {/* Featured Work at SKAI Technology */}
      <section id="featured-work" className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[72px] flex flex-col gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-2 max-w-prose"
          >
            <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] md:text-[36px] md:leading-[46px] md:tracking-[-0.7px] font-bold text-on-surface text-balance">
              {t.featuredWork.heading}
            </h2>
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[29px] text-muted-slate text-pretty">
              {t.featuredWork.subtitle}
            </p>
          </motion.div>

          {[
            {
              id: 'sorya-ai' as const,
              num: '01',
              data: t.featuredWork.sorya,
              preview: <SoryaPreview compact />,
            },
            {
              id: 'aba' as const,
              num: '02',
              data: t.featuredWork.aba,
              preview: <AbaPreview compact />,
            },
            {
              id: 'fura-habitech' as const,
              num: '03',
              data: t.featuredWork.fura,
              preview: <FuraHabitechPreview compact />,
            },
            {
              id: 'win-clean' as const,
              num: '04',
              data: t.featuredWork.winClean,
              preview: <WinCleanPreview compact />,
            },
          ].map((project, idx) => (
            <motion.article
              key={project.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28, scale: 0.985 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: EASE_OUT_EXPO,
              }}
              className="group/card relative overflow-hidden bg-surface-card border border-outline hover:border-outline-strong rounded-[16px] p-5 md:p-6 shadow-card flex flex-col gap-5 transition-[border-color,box-shadow] duration-200"
            >
              {/* Subtle top highlight line on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-primary origin-left scale-x-0 group-hover/card:scale-x-100 transition-transform duration-300 ease-out"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT_EXPO }}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="font-label text-[13px] leading-[18px] font-semibold text-primary">
                      {project.data.role}
                    </span>
                    <span className="font-label text-[12px] leading-[16px] font-semibold text-muted-slate tabular-nums">
                      {project.num}
                    </span>
                  </motion.div>

                  <motion.h3
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: 0.1, ease: EASE_OUT_EXPO }}
                    className="font-headline text-[22px] leading-[30px] md:text-[24px] md:leading-[32px] tracking-[-0.3px] font-semibold text-on-surface"
                  >
                    {project.data.title}
                  </motion.h3>

                  <motion.p
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: 0.14, ease: EASE_OUT_EXPO }}
                    className="font-body text-[15px] leading-[24px] text-muted-slate text-pretty"
                  >
                    {project.data.summary}
                  </motion.p>

                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: 0.18, ease: EASE_OUT_EXPO }}
                    className="border-t border-outline pt-3 flex flex-col gap-1"
                  >
                    <h4 className="font-label text-[13px] leading-[18px] font-semibold text-on-surface">
                      {t.featuredWork.contributionLabel}
                    </h4>
                    <p className="font-body text-[14px] leading-[22px] text-muted-slate text-pretty">
                      {project.data.contribution}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: 0.22, ease: EASE_OUT_EXPO }}
                    className="pt-1"
                  >
                    <motion.button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.id)}
                      whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card transition-colors duration-150 ease-out"
                    >
                      <span>{t.featuredWork.viewCaseStudy}</span>
                      <ArrowRight
                        className="w-[18px] h-[18px] transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </motion.div>
                </div>

                <div className="lg:col-span-5">{project.preview}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* About & Skills */}
      <section id="about-skills" className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] md:text-[36px] md:leading-[46px] md:tracking-[-0.7px] font-bold text-on-surface text-balance">
              {t.about.heading}
            </h2>
            <p className="font-body text-[16px] leading-[28px] md:text-[18px] md:leading-[30px] text-muted-slate max-w-prose text-pretty">
              {t.about.summary}
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.about.skillGroups.map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="bg-surface-card border border-outline rounded-[12px] p-6 flex flex-col gap-3 hover:border-outline-strong transition-colors duration-150"
              >
                <h3 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  {group.title}
                </h3>
                <p className="font-body text-[14px] leading-[24px] text-muted-slate">
                  {group.items.join(' · ')}
                </p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="bg-surface-card border border-outline rounded-[12px] p-6 flex flex-col gap-4 hover:border-outline-strong transition-colors duration-150"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  {t.about.collaborationTitle}
                </h3>
                <p className="font-body text-[14px] leading-[24px] text-muted-slate">
                  {t.about.collaborationItems.join(' · ')}
                </p>
              </div>
              <div className="flex flex-col gap-2 border-t border-outline pt-3">
                <h3 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface">
                  {t.about.languagesTitle}
                </h3>
                <p className="font-body text-[14px] leading-[24px] text-muted-slate">
                  {t.about.languagesItems.join(' · ')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected School Projects */}
      <section id="projects" className="border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="flex flex-col gap-2 max-w-prose">
              <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] md:text-[36px] md:leading-[46px] md:tracking-[-0.7px] font-bold text-on-surface text-balance">
                {t.schoolProjects.heading}
              </h2>
              <p className="font-body text-[16px] leading-[26px] text-muted-slate text-pretty">
                {t.schoolProjects.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter school projects"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-subtle border border-outline rounded-[8px] self-start"
            >
              {t.schoolProjects.filters.map((tab) => {
                const isActive = projectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProjectFilter(tab.id)}
                    className={`relative px-3 py-1.5 rounded-[6px] font-label text-[13px] leading-[18px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive ? 'text-on-surface' : 'text-muted-slate hover:text-on-surface'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-indicator"
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 bg-surface-card rounded-[6px] shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(index * 0.03, 0.15),
                    ease: EASE_OUT_EXPO,
                  }}
                  className="text-left h-full overflow-hidden bg-surface-card text-on-surface-card border border-outline rounded-[12px] flex flex-col justify-between hover:border-outline-strong transition-colors duration-150 cursor-pointer"
                >
                  {project.video ? (
                    <div className="w-full overflow-hidden border-b border-outline bg-white aspect-[3/2]">
                      <video
                        src={project.video}
                        aria-label={project.videoAlt ?? project.title}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover object-center block"
                      />
                    </div>
                  ) : (
                    project.image && (
                      <div
                        className={`w-full overflow-hidden border-b border-outline ${
                          project.imageAspect === 'auto'
                            ? 'bg-white'
                            : project.imageAspect === '16/9'
                              ? 'bg-surface-subtle aspect-video'
                              : 'bg-surface-subtle aspect-[3/2]'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          decoding="async"
                          className={`w-full block ${
                            project.imageAspect === 'auto'
                              ? 'h-auto'
                              : project.imageFit === 'contain'
                                ? 'h-full object-contain'
                                : 'h-full object-cover object-top'
                          }`}
                        />
                      </div>
                    )
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-on-surface-card">
                        {project.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[22px] text-muted-slate">
                        {project.summary}
                      </p>
                    </div>

                    <div className="w-full flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3 border-t border-outline">
                      <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate">
                        {project.tags.join(' · ')}
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-label text-[12px] leading-[16px] font-semibold text-on-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px] transition-colors duration-150"
                          >
                            <span>{t.schoolProjects.liveSite}</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="font-label text-[12px] leading-[16px] font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[4px]"
                        >
                          {t.schoolProjects.details}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Experience and Education */}
      <section id="experience">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 flex flex-col gap-2"
          >
            <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] md:text-[36px] md:leading-[46px] md:tracking-[-0.7px] font-bold text-on-surface text-balance">
              {t.experience.heading}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-muted-slate text-pretty">
              {t.experience.subtitle}
            </p>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-6 border-l border-outline-strong pl-5 md:pl-8">
            {t.experience.items.map((entry, index) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08, ease: EASE_OUT_EXPO }}
                className={`relative bg-surface-card rounded-[12px] flex flex-col ${
                  entry.isCurrent
                    ? 'border border-primary rounded-[16px] p-6 md:p-8 shadow-card gap-2'
                    : 'border border-outline p-5 md:p-6 gap-1'
                }`}
              >
                <span
                  className={`hidden md:block absolute rounded-full border-surface ${
                    entry.isCurrent
                      ? '-left-[41px] top-8 w-4 h-4 bg-primary border-4'
                      : '-left-[39px] top-7 w-3 h-3 bg-outline-strong border-2'
                  }`}
                  aria-hidden="true"
                />
                {entry.isCurrent ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-[13px] leading-[18px] font-semibold text-primary">
                      {entry.type}
                    </span>
                    <span className="font-label text-[13px] leading-[18px] font-medium text-muted-slate tabular-nums">
                      {entry.period}
                    </span>
                  </div>
                ) : (
                  <span className="font-label text-[13px] leading-[18px] font-medium text-muted-slate tabular-nums">
                    {entry.period}
                  </span>
                )}

                <h3
                  className={`font-headline text-on-surface ${
                    entry.isCurrent
                      ? 'text-[20px] md:text-[24px] leading-[28px] md:leading-[32px] font-semibold tracking-[-0.3px]'
                      : 'text-[18px] leading-[26px] font-semibold tracking-[-0.1px]'
                  }`}
                >
                  {entry.title}
                </h3>

                {entry.description && (
                  <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-muted-slate max-w-prose text-pretty">
                    {entry.description}
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative overflow-hidden bg-white text-on-surface dark:bg-[#020511] dark:text-white border-t border-outline transition-colors duration-200"
      >
        <ContactSpaceBackdrop />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-[88px] flex flex-col gap-6"
        >
          <div className="flex flex-col gap-4 max-w-prose">
            <TypewriterHeading
              text={t.contact.heading}
              accentWord={lang === 'en' ? 'Together.' : 'ជាមួយគ្នា។'}
              lang={lang}
              className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] md:text-[36px] md:leading-[46px] md:tracking-[-0.7px] font-bold text-on-surface dark:text-white text-balance"
            />
            <p className="font-body text-[16px] leading-[26px] md:text-[18px] md:leading-[29px] text-muted-slate dark:text-slate-300 text-pretty">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <motion.a
              href={`mailto:${PORTFOLIO_EMAIL}`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#020511] transition-colors duration-150 ease-out"
            >
              {t.contact.sendEmail}
            </motion.a>

            <motion.a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[8px] bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-subtle hover:border-primary/40 dark:bg-[#0F172A]/75 dark:text-white dark:border-white/25 dark:hover:bg-[#1E293B]/90 dark:hover:border-white/45 font-label text-[15px] leading-[20px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] transition-colors duration-150 ease-out"
            >
              <span>{t.contact.linkedin}</span>
              <ExternalLink className="w-[18px] h-[18px]" aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[8px] border border-outline-strong text-muted-slate hover:text-on-surface hover:bg-surface-subtle dark:border-white/20 dark:text-slate-300 dark:hover:text-white dark:hover:border-white/40 dark:hover:bg-[#0F172A]/60 font-label text-[14px] leading-[20px] font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-[#7DD3FC] transition-colors duration-150 ease-out"
            >
              {emailCopied ? (
                <>
                  <Check className="w-4 h-4 text-success dark:text-[#4ADE80]" aria-hidden="true" />
                  <span className="text-on-surface dark:text-white">{t.contact.emailCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.copyEmail}</span>
                </>
              )}
            </motion.button>
          </div>

          <p className="font-body text-[14px] leading-[21px] text-muted-slate dark:text-slate-300 break-all">
            {PORTFOLIO_EMAIL}
          </p>
        </motion.div>
      </section>

      <SchoolProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};
