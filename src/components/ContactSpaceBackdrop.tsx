import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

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
          className="w-full h-full object-cover object-[90%_62%]"
        />
      </motion.div>

      {/* Left readability scrim for heading and buttons */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 80% at 24% 42%, rgba(2, 5, 17, 0.62) 0%, rgba(2, 5, 17, 0.25) 58%, rgba(2, 5, 17, 0) 100%)',
        }}
      />

      {/* Seamless blend into dark footer */}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#020511] to-transparent" />
    </div>
  );
};
