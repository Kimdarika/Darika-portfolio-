import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { AnimatedStarfield } from './AnimatedStarfield';

export const ContactSpaceBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 24, mass: 0.9 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [1.2, -1.2]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-1.5, 1.5]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [7, -7]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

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
      className="pointer-events-none select-none hidden dark:block absolute inset-0 overflow-hidden bg-[#020511]"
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
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1.02, 1.035, 1.02],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="absolute inset-0 scale-[1.02] will-change-transform"
      >
        <img
          src="/assets/aistudio/image_639900f6.png"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[85%_75%]"
        />
      </motion.div>

      <AnimatedStarfield maxYPercent={82} />

      {/* Readability scrim keeping moon and horizon glow vibrant while keeping copy crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 85% at 24% 68%, rgba(2, 5, 17, 0.52) 0%, rgba(2, 5, 17, 0.22) 58%, rgba(2, 5, 17, 0) 100%)',
        }}
      />

      {/* Seamless blend from Projects section above and into dark Footer below */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B1120] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#020511] to-transparent" />
    </div>
  );
};
