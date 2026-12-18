import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { PenTool } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ProfileCard3D: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [portraitError, setPortraitError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.28) 0%, rgba(147, 197, 253, 0.14) 38%, rgba(255, 255, 255, 0) 70%)`;

  const backplateX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const backplateY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, y: 0, scale: 1 }
          : {
              opacity: 1,
              y: isHovered ? 0 : [0, -5, 0],
              scale: 1,
            }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }
          : {
              opacity: { duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO },
              scale: { duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO },
              y: isHovered
                ? { duration: 0.25, ease: EASE_OUT_EXPO }
                : { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            }
      }
      className="relative py-2"
      style={{ perspective: 1100 }}
    >
      {/* Sculpted 3D Backplate for layered depth */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: backplateX,
                y: backplateY,
              }
        }
        className="absolute inset-x-3 inset-y-4 rounded-[20px] bg-gradient-to-br from-primary-tint/75 via-surface-subtle/70 to-outline/50 dark:from-[#1E3A8A]/30 dark:via-[#0B1426]/40 dark:to-white/5 backdrop-blur-md border border-outline-strong/70 dark:border-white/15 -rotate-2 shadow-[0_24px_48px_-20px_rgba(37,99,235,0.22)] dark:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.35)] pointer-events-none"
      />

      {/* Interactive 3D Card */}
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
        className="relative bg-surface-card/90 dark:bg-[#0B1426]/55 backdrop-blur-xl border border-outline-strong/80 dark:border-white/15 rounded-[18px] p-6 md:p-8 flex flex-col justify-between gap-6 md:min-h-[360px] shadow-[0_28px_60px_-20px_rgba(15,23,42,0.18),0_10px_24px_-10px_rgba(37,99,235,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_28px_60px_-20px_rgba(2,6,23,0.75),0_10px_24px_-10px_rgba(59,130,246,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]"
      >
        {/* Specular Light Sheen Overlay */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            animate={{ opacity: isHovered ? 1 : 0.35 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 rounded-[18px] z-20"
          />
        )}

        {/* Top Header Layer */}
        <div
          style={shouldReduceMotion ? undefined : { transform: 'translateZ(20px)' }}
          className="relative z-10 flex items-center justify-between gap-4 border-b border-outline dark:border-white/15 pb-4"
        >
          <span className="font-label text-[13px] leading-[18px] font-medium text-muted-slate dark:text-slate-300">
            {t.profileCard.location}
          </span>
          <span className="font-label text-[12px] leading-[16px] font-semibold text-primary dark:text-[#60A5FA] whitespace-nowrap shrink-0">
            {t.profileCard.roleBadge}
          </span>
        </div>

        {/* Center 3D Portrait Stage */}
        <div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  transform: 'translateZ(42px)',
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative z-10 flex items-center justify-center py-2"
        >
          {!portraitError ? (
            <div className="relative">
              {/* Soft 3D recessed shadow frame behind portrait */}
              <div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { transform: 'translateZ(-14px)' }}
                className="absolute -inset-2 rounded-[16px] bg-gradient-to-b from-surface-subtle/85 to-primary-tint/45 dark:from-white/10 dark:to-primary/15 backdrop-blur-sm border border-outline dark:border-white/15"
              />

              {/* Elevated Portrait Frame */}
              <div className="relative w-48 sm:w-52 aspect-[3/4] rounded-[14px] overflow-hidden border border-outline-strong bg-surface-subtle shadow-[0_22px_38px_-14px_rgba(15,23,42,0.28),0_4px_12px_-4px_rgba(37,99,235,0.16)]">
                <img
                  src="/assets/aistudio/image_1670871c.png"
                  alt="Portrait of Darika Kim, UI/UX Designer and Frontend Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/40 dark:ring-white/15"
                />
              </div>

              {/* Floating 3D Design Accent Tile */}
              <div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { transform: 'translateZ(24px)' }}
                className="absolute -bottom-3 -right-3 w-11 h-11 rounded-[12px] bg-primary flex items-center justify-center text-on-primary border-2 border-surface-card shadow-[0_12px_24px_-6px_rgba(37,99,235,0.55)]"
              >
                <PenTool className="w-[18px] h-[18px]" />
              </div>
            </div>
          ) : (
            <div className="relative flex items-center justify-center w-36 h-36 md:w-44 md:h-44 rounded-[24px] bg-surface-subtle border border-outline shadow-[0_18px_32px_-12px_rgba(15,23,42,0.18)]">
              <span className="font-display text-[40px] md:text-[56px] leading-none font-bold text-on-surface tracking-tight select-none">
                DK
              </span>
              <span
                style={shouldReduceMotion ? undefined : { transform: 'translateZ(20px)' }}
                className="absolute -bottom-3 -right-3 w-10 h-10 rounded-[10px] bg-primary flex items-center justify-center text-on-primary shadow-[0_12px_24px_-6px_rgba(37,99,235,0.55)]"
                aria-hidden="true"
              >
                <PenTool className="w-[18px] h-[18px]" />
              </span>
            </div>
          )}
        </div>

        {/* Bottom Metadata Layer */}
        <div
          style={shouldReduceMotion ? undefined : { transform: 'translateZ(22px)' }}
          className="relative z-10 grid grid-cols-2 gap-4 border-t border-outline dark:border-white/15 pt-4"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate dark:text-slate-300">
              {t.profileCard.focusLabel}
            </span>
            <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface dark:text-white">
              {t.profileCard.focusValue}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] font-medium text-muted-slate dark:text-slate-300">
              {t.profileCard.languagesLabel}
            </span>
            <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface dark:text-white">
              {t.profileCard.languagesValue}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
