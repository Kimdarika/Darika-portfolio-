import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { AnimatedStarfield } from './AnimatedStarfield';

export const AboutSpaceBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 24, mass: 0.9 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [0.8, -0.8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-1, 1]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerX.set(e.clientX / vw - 0.5);
      pointerY.set(e.clientY / vh - 0.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [pointerX, pointerY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      style={{ perspective: 1200 }}
      className="pointer-events-none select-none hidden dark:block absolute inset-0 overflow-hidden bg-[#05052B]"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="absolute inset-0 scale-[1.015] will-change-transform"
      >
        <img
          src="/assets/aistudio/image_d52a14b6.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center contrast-[1.05] saturate-[1.08]"
        />
      </motion.div>

      <AnimatedStarfield maxYPercent={92} />

      {/* Subtle left-side contrast cushion that preserves bright wave lines */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 80% at 20% 50%, rgba(5, 5, 43, 0.28) 0%, rgba(5, 5, 43, 0.08) 60%, rgba(5, 5, 43, 0) 100%)',
        }}
      />

      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0B1120] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B1120] to-transparent" />
    </div>
  );
};
