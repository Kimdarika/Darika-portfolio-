import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check } from 'lucide-react';
import { LocalizedProject, getTranslations } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface SchoolProjectModalProps {
  project: LocalizedProject | null;
  onClose: () => void;
}

export const SchoolProjectModal: React.FC<SchoolProjectModalProps> = ({
  project,
  onClose,
}) => {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-navy/60 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-surface-card border border-outline rounded-[16px] p-6 md:p-8 shadow-xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-outline pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[13px] leading-[18px] font-medium text-primary">
                  {project.role}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-headline text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-on-surface"
                >
                  {project.title}
                </h3>
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                whileTap={{ scale: 0.95 }}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[8px] border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>

            <p className="font-body text-[16px] leading-[26px] text-muted-slate text-pretty">
              {project.details}
            </p>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-label text-[13px] leading-[18px] font-semibold text-on-surface">
                {t.schoolProjects.modalContributions}
              </h4>
              <ul className="flex flex-col gap-2">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 font-body text-[14px] leading-[21px] text-muted-slate"
                  >
                    <Check
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
              <div className="font-label text-[13px] leading-[18px] font-medium text-muted-slate">
                {project.tags.join(' · ')}
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-hover font-label text-[14px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
              >
                {t.schoolProjects.modalClose}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
