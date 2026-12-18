import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { AnimatedStarfield } from './AnimatedStarfield';

export const HeroSpaceBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 24, mass: 0.9 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  // Gentle 3D perspective parallax responding to cursor position
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [1.4, -1.4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-1.8, 1.8]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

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
          src="/assets/aistudio/image_290befe6.png"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-[100%_64%]"
        />
      </motion.div>

      <AnimatedStarfield maxYPercent={68} />

      {/* Subtle left-sky readability scrim so headline and buttons stay crisp without dulling the horizon glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 24% 40%, rgba(2, 5, 17, 0.58) 0%, rgba(2, 5, 17, 0.22) 55%, rgba(2, 5, 17, 0) 100%)',
        }}
      />
    </div>
  );
};
