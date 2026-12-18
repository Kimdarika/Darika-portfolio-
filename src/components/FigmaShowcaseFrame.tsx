import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FigmaShowcaseFrameProps {
  src: string;
  darkSrc?: string;
  alt: string;
  headerTitle: string;
  badge: string;
  caption: string;
  zoomLabel: string;
  closeLabel: string;
  compact?: boolean;
  frameBgClass?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FigmaShowcaseFrame: React.FC<FigmaShowcaseFrameProps> = ({
  src,
  darkSrc,
  alt,
  headerTitle,
  badge,
  caption,
  zoomLabel,
  closeLabel,
  compact = false,
  frameBgClass = 'bg-surface-card',
}) => {
  const { lang } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const frameRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 200, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.18) 0%, rgba(37, 99, 235, 0.08) 40%, rgba(255, 255, 255, 0) 70%)`;

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const expandText = lang === 'km' ? 'ចុចដើម្បីពង្រីក' : 'Click to expand';

  return (
    <>
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
        className={`bg-surface-subtle border border-outline rounded-[12px] flex flex-col ${
          compact ? 'p-2.5 md:p-3 gap-2' : 'p-3 md:p-4 gap-3'
        }`}
        style={{ perspective: 1000 }}
      >
        <div className="flex items-center justify-between gap-2 border-b border-outline pb-2">
          <span className="font-label text-[12px] leading-[16px] font-medium text-on-surface truncate flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-primary/80 shrink-0"
            />
            <span className="truncate">{headerTitle}</span>
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate">
              {badge}
            </span>
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              onClick={() => setExpanded(true)}
              aria-label={zoomLabel}
              className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] border border-outline bg-surface-card text-muted-slate hover:text-on-surface hover:border-outline-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        <motion.button
          ref={frameRef}
          type="button"
          onClick={() => setExpanded(true)}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={handlePointerLeave}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          aria-label={zoomLabel}
          className={`group relative block w-full overflow-hidden rounded-[8px] border border-outline ${frameBgClass} shadow-sm hover:shadow-card transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
        >
          <motion.img
            src={src}
            alt={alt}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: isHovered ? 1.02 : 1,
                  }
            }
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className={`w-full object-contain mx-auto ${
              compact ? 'h-auto max-h-[240px] md:max-h-[255px]' : 'h-auto'
            } ${darkSrc ? 'block dark:hidden' : 'block'}`}
            loading="lazy"
          />
          {darkSrc && (
            <motion.img
              src={darkSrc}
              alt={alt}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: isHovered ? 1.02 : 1,
                    }
              }
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className={`w-full object-contain mx-auto hidden dark:block ${
                compact ? 'h-auto max-h-[240px] md:max-h-[255px]' : 'h-auto'
              }`}
              loading="lazy"
            />
          )}

          {/* Dynamic pointer sheen */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBackground }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Subtle hover prompt badge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-black/70 text-white font-label text-[11px] leading-[14px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
          >
            <Maximize2 className="w-3 h-3" />
            <span>{expandText}</span>
          </span>
        </motion.button>

        {!compact && (
          <p className="font-body text-[13px] leading-[20px] text-muted-slate">
            {caption}
          </p>
        )}
      </motion.div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={headerTitle}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full bg-surface-card border border-outline rounded-[14px] p-3 md:p-4 shadow-modal flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface">
                  {headerTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label={closeLabel}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] border border-outline bg-surface-subtle text-on-surface hover:border-outline-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div
                className={`overflow-hidden rounded-[8px] border border-outline ${frameBgClass}`}
              >
                <img
                  src={src}
                  alt={alt}
                  className={`w-full h-auto max-h-[80vh] object-contain mx-auto ${
                    darkSrc ? 'block dark:hidden' : 'block'
                  }`}
                />
                {darkSrc && (
                  <img
                    src={darkSrc}
                    alt={alt}
                    className="w-full h-auto max-h-[80vh] object-contain mx-auto hidden dark:block"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
