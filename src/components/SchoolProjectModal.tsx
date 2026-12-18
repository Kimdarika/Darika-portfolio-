import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const photos = useMemo(() => {
    if (!project) return [];
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    if (project.image) {
      return [{ src: project.image, alt: project.imageAlt ?? project.title }];
    }
    return [];
  }, [project]);

  useEffect(() => {
    setActiveIndex(0);
    setIsLightboxOpen(false);
  }, [project?.id]);

  const activePhoto = photos[activeIndex] ?? photos[0] ?? null;

  const handlePrev = () => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (photos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (photos.length > 1) {
        if (e.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
        } else if (e.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % photos.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, isLightboxOpen, photos.length, onClose]);

  return (
    <>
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
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-card border border-outline rounded-[16px] p-6 md:p-8 shadow-xl flex flex-col gap-5"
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
                  aria-label={t.schoolProjects.modalClose}
                  className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[8px] border border-outline bg-surface-card text-on-surface hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.button>
              </div>

              {activePhoto && (
                <div className="flex flex-col gap-3">
                  <div className="relative group w-full overflow-hidden rounded-[12px] border border-outline bg-surface-subtle">
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      aria-label={t.schoolProjects.modalViewImage}
                      className="w-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-zoom-in"
                    >
                      <img
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        className="w-full h-auto max-h-[380px] object-contain mx-auto block"
                      />
                    </button>

                    {photos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous photo"
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy/75 text-white hover:bg-primary backdrop-blur-[4px] shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next photo"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy/75 text-white hover:bg-primary backdrop-blur-[4px] shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-navy/80 text-white font-label text-[12px] font-medium backdrop-blur-[4px] shadow-sm hover:bg-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t.schoolProjects.modalViewImage}
                        {photos.length > 1 ? ` (${activeIndex + 1}/${photos.length})` : ''}
                      </span>
                    </button>
                  </div>

                  {photos.length > 1 && (
                    <div className="grid grid-cols-4 gap-2.5">
                      {photos.map((photo, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Photo ${idx + 1}: ${photo.alt}`}
                            className={`overflow-hidden rounded-[8px] border aspect-[3/2] bg-surface-subtle transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              isSelected
                                ? 'border-primary ring-2 ring-primary/40 opacity-100'
                                : 'border-outline opacity-75 hover:opacity-100 hover:border-outline-strong'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt=""
                              aria-hidden="true"
                              className="w-full h-full object-cover object-top block"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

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

      <AnimatePresence>
        {activePhoto && isLightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/88 backdrop-blur-[4px]"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label={t.schoolProjects.modalCloseImage}
              className="absolute top-4 right-4 md:top-6 md:right-6 inline-flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/10 text-white hover:bg-white/20 border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150"
                >
                  <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-150"
                >
                  <ChevronRight className="w-6 h-6" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] w-auto h-auto rounded-[12px] shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
