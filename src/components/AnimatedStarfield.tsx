import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface StarSpec {
  id: string;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  minOpacity: number;
  maxOpacity: number;
  tint: string;
  sparkle?: boolean;
}

const STAR_SPECS: StarSpec[] = [
  { id: 's1', x: 6, y: 12, size: 2.5, duration: 2.6, delay: 0.1, minOpacity: 0.25, maxOpacity: 0.95, tint: '#FFFFFF' },
  { id: 's2', x: 11, y: 24, size: 8, duration: 3.4, delay: 0.7, minOpacity: 0.35, maxOpacity: 1, tint: '#BAE6FD', sparkle: true },
  { id: 's3', x: 15, y: 8, size: 2, duration: 2.9, delay: 1.2, minOpacity: 0.2, maxOpacity: 0.85, tint: '#E0F2FE' },
  { id: 's4', x: 19, y: 39, size: 3, duration: 3.1, delay: 0.4, minOpacity: 0.3, maxOpacity: 0.95, tint: '#FFFFFF' },
  { id: 's5', x: 23, y: 18, size: 10, duration: 3.8, delay: 1.5, minOpacity: 0.4, maxOpacity: 1, tint: '#93C5FD', sparkle: true },
  { id: 's6', x: 27, y: 52, size: 2.2, duration: 2.4, delay: 0.9, minOpacity: 0.2, maxOpacity: 0.8, tint: '#FFFFFF' },
  { id: 's7', x: 31, y: 10, size: 2.8, duration: 3.5, delay: 0.2, minOpacity: 0.3, maxOpacity: 0.9, tint: '#DBEAFE' },
  { id: 's8', x: 35, y: 31, size: 3.2, duration: 2.7, delay: 1.9, minOpacity: 0.25, maxOpacity: 1, tint: '#FFFFFF' },
  { id: 's9', x: 39, y: 16, size: 9, duration: 4.1, delay: 0.6, minOpacity: 0.35, maxOpacity: 1, tint: '#E0F2FE', sparkle: true },
  { id: 's10', x: 42, y: 45, size: 2.5, duration: 3.0, delay: 1.1, minOpacity: 0.2, maxOpacity: 0.9, tint: '#BAE6FD' },
  { id: 's11', x: 46, y: 22, size: 2, duration: 2.5, delay: 0.3, minOpacity: 0.25, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's12', x: 49, y: 8, size: 3.2, duration: 3.6, delay: 1.7, minOpacity: 0.3, maxOpacity: 0.95, tint: '#93C5FD' },
  { id: 's13', x: 53, y: 35, size: 11, duration: 3.9, delay: 0.8, minOpacity: 0.4, maxOpacity: 1, tint: '#FFFFFF', sparkle: true },
  { id: 's14', x: 57, y: 14, size: 2.4, duration: 2.8, delay: 2.1, minOpacity: 0.2, maxOpacity: 0.85, tint: '#DBEAFE' },
  { id: 's15', x: 61, y: 48, size: 2.6, duration: 3.3, delay: 0.5, minOpacity: 0.25, maxOpacity: 0.9, tint: '#FFFFFF' },
  { id: 's16', x: 64, y: 26, size: 8, duration: 3.5, delay: 1.4, minOpacity: 0.35, maxOpacity: 1, tint: '#BAE6FD', sparkle: true },
  { id: 's17', x: 68, y: 9, size: 2.2, duration: 2.6, delay: 0.9, minOpacity: 0.25, maxOpacity: 0.9, tint: '#FFFFFF' },
  { id: 's18', x: 72, y: 41, size: 3, duration: 3.2, delay: 1.8, minOpacity: 0.3, maxOpacity: 0.95, tint: '#E0F2FE' },
  { id: 's19', x: 75, y: 19, size: 2.5, duration: 2.7, delay: 0.3, minOpacity: 0.2, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's20', x: 79, y: 54, size: 9, duration: 4.0, delay: 1.0, minOpacity: 0.35, maxOpacity: 1, tint: '#93C5FD', sparkle: true },
  { id: 's21', x: 83, y: 13, size: 3, duration: 3.1, delay: 1.6, minOpacity: 0.3, maxOpacity: 0.95, tint: '#FFFFFF' },
  { id: 's22', x: 86, y: 33, size: 2.4, duration: 2.5, delay: 0.4, minOpacity: 0.25, maxOpacity: 0.9, tint: '#DBEAFE' },
  { id: 's23', x: 90, y: 21, size: 10, duration: 3.7, delay: 2.0, minOpacity: 0.4, maxOpacity: 1, tint: '#FFFFFF', sparkle: true },
  { id: 's24', x: 94, y: 44, size: 2.5, duration: 2.9, delay: 0.7, minOpacity: 0.25, maxOpacity: 0.9, tint: '#BAE6FD' },
  { id: 's25', x: 8, y: 58, size: 2.2, duration: 3.4, delay: 1.3, minOpacity: 0.2, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's26', x: 17, y: 65, size: 8, duration: 3.9, delay: 0.5, minOpacity: 0.3, maxOpacity: 0.95, tint: '#E0F2FE', sparkle: true },
  { id: 's27', x: 33, y: 62, size: 2.5, duration: 2.8, delay: 1.7, minOpacity: 0.2, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's28', x: 51, y: 59, size: 2.6, duration: 3.2, delay: 0.8, minOpacity: 0.25, maxOpacity: 0.9, tint: '#93C5FD' },
  { id: 's29', x: 69, y: 64, size: 2.4, duration: 2.7, delay: 1.5, minOpacity: 0.25, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's30', x: 88, y: 61, size: 8, duration: 3.6, delay: 0.2, minOpacity: 0.35, maxOpacity: 1, tint: '#BAE6FD', sparkle: true },
  { id: 's31', x: 24, y: 6, size: 2.4, duration: 2.6, delay: 1.1, minOpacity: 0.25, maxOpacity: 0.9, tint: '#FFFFFF' },
  { id: 's32', x: 60, y: 5, size: 2.8, duration: 3.3, delay: 0.4, minOpacity: 0.3, maxOpacity: 0.95, tint: '#E0F2FE' },
  { id: 's33', x: 77, y: 7, size: 2.2, duration: 2.9, delay: 1.9, minOpacity: 0.2, maxOpacity: 0.85, tint: '#FFFFFF' },
  { id: 's34', x: 4, y: 34, size: 2.6, duration: 3.1, delay: 0.6, minOpacity: 0.25, maxOpacity: 0.9, tint: '#93C5FD' },
  { id: 's35', x: 96, y: 11, size: 2.4, duration: 2.7, delay: 1.4, minOpacity: 0.25, maxOpacity: 0.9, tint: '#FFFFFF' },
  { id: 's36', x: 44, y: 68, size: 2.2, duration: 3.0, delay: 0.9, minOpacity: 0.2, maxOpacity: 0.8, tint: '#DBEAFE' },
];

interface AnimatedStarfieldProps {
  maxYPercent?: number;
}

export const AnimatedStarfield: React.FC<AnimatedStarfieldProps> = ({ maxYPercent = 76 }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STAR_SPECS.filter((star) => star.y <= maxYPercent).map((star) =>
        star.sparkle ? (
          <motion.span
            key={star.id}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            initial={{ opacity: star.minOpacity, scale: 0.75 }}
            animate={{
              opacity: [star.minOpacity, star.maxOpacity, star.minOpacity],
              scale: [0.75, 1.25, 0.75],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_0_6px_rgba(147,197,253,0.9)]">
              <path
                d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
                fill={star.tint}
              />
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key={star.id}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              backgroundColor: star.tint,
              boxShadow: `0 0 ${Math.round(star.size * 3)}px ${star.tint}`,
            }}
            initial={{ opacity: star.minOpacity, scale: 0.8 }}
            animate={{
              opacity: [star.minOpacity, star.maxOpacity, star.minOpacity],
              scale: [0.8, 1.45, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 will-change-transform"
          />
        )
      )}

      {/* Animated shooting star streaks */}
      <motion.span
        initial={{ x: '-10%', y: '18%', opacity: 0 }}
        animate={{
          x: ['18%', '46%'],
          y: ['14%', '30%'],
          opacity: [0, 0.95, 0],
        }}
        transition={{
          duration: 1.6,
          delay: 1.4,
          repeat: Infinity,
          repeatDelay: 5.5,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute left-0 top-0 w-24 h-[1.5px] rotate-[19deg] rounded-full bg-gradient-to-r from-transparent via-sky-200 to-white shadow-[0_0_8px_rgba(186,230,253,0.95)]"
      />

      <motion.span
        initial={{ x: '55%', y: '8%', opacity: 0 }}
        animate={{
          x: ['58%', '84%'],
          y: ['8%', '24%'],
          opacity: [0, 0.85, 0],
        }}
        transition={{
          duration: 1.4,
          delay: 4.8,
          repeat: Infinity,
          repeatDelay: 6.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute left-0 top-0 w-20 h-[1.5px] rotate-[21deg] rounded-full bg-gradient-to-r from-transparent via-blue-200 to-white shadow-[0_0_8px_rgba(147,197,253,0.9)]"
      />
    </div>
  );
};
