import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

interface TechItem {
  id: string;
  name: string;
  logo: React.ReactNode;
}

const TECH_LOGOS: TechItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path d="M8.8 2.4H12v6.4H8.8a3.2 3.2 0 1 1 0-6.4Z" fill="#F24E1E" />
        <path d="M12 2.4h3.2a3.2 3.2 0 1 1 0 6.4H12V2.4Z" fill="#FF7262" />
        <path d="M8.8 8.8H12v6.4H8.8a3.2 3.2 0 1 1 0-6.4Z" fill="#A259FF" />
        <circle cx="15.2" cy="12" r="3.2" fill="#1ABCFE" />
        <path d="M8.8 15.2H12v3.2a3.2 3.2 0 1 1-3.2-3.2Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'canva',
    name: 'Canva',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="canva-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#canva-grad)" />
        <path
          d="M15.65 14.35C14.75 15.65 13.45 16.4 11.9 16.4C9.5 16.4 8 14.65 8 12.15C8 9.25 10.1 7.1 12.8 7.1C14.35 7.1 15.45 7.75 15.85 8.7C16.05 9.18 15.78 9.68 15.28 9.8C14.78 9.92 14.32 9.65 14.08 9.22C13.78 8.68 13.3 8.42 12.65 8.42C11.02 8.42 9.85 9.92 9.85 12.02C9.85 13.82 10.8 14.95 12.22 14.95C13.2 14.95 14.05 14.42 14.62 13.52C14.9 13.08 15.45 13.02 15.78 13.35C16.05 13.62 16 14 15.65 14.35Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'html',
    name: 'HTML',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path d="M3.5 2L5.05 19.3L12 21.5L18.95 19.3L20.5 2H3.5Z" fill="#E34F26" />
        <path d="M12 3.5V19.9L17.6 18.15L18.9 3.5H12Z" fill="#EF652A" />
        <path
          d="M6.9 7.2H17.1L16.85 9.4H9.35L9.55 11.65H16.6L16.05 17.6L12 18.8L7.95 17.6L7.67 14.5H9.87L10.01 16.05L12 16.6L14 16.05L14.22 13.7H7.5L6.9 7.2Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'css',
    name: 'CSS',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path d="M3.5 2L5.05 19.3L12 21.5L18.95 19.3L20.5 2H3.5Z" fill="#1572B6" />
        <path d="M12 3.5V19.9L17.6 18.15L18.9 3.5H12Z" fill="#33A9DC" />
        <path
          d="M7 7.2H17L16.75 9.4H12L16.4 11.25L15.95 16.8L12 18L8.05 16.8L7.79 13.9H9.99L10.13 15.3L12 15.82L13.88 15.3L14.06 13.1H7.65L7.85 11.05H12.05L7.2 9.15L7 7.2Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
        <text
          x="19.5"
          y="19"
          textAnchor="end"
          fontFamily="Manrope, system-ui, sans-serif"
          fontWeight="800"
          fontSize="10"
          fill="#0F172A"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path
          d="M12 6C9.333 6 7.667 7.333 7 10C8 8.667 9.167 8.167 10.5 8.5C11.26 8.69 11.803 9.242 12.405 9.852C13.385 10.848 14.52 12 17 12C19.667 12 21.333 10.667 22 8C21 9.333 19.833 9.833 18.5 9.5C17.74 9.31 17.197 8.758 16.595 8.148C15.615 7.152 14.48 6 12 6ZM7 12C4.333 12 2.667 13.333 2 16C3 14.667 4.167 14.167 5.5 14.5C6.26 14.69 6.803 15.242 7.405 15.852C8.385 16.848 9.52 18 12 18C14.667 18 16.333 16.667 17 14C16 15.333 14.833 15.833 13.5 15.5C12.74 15.31 12.197 14.758 11.595 14.148C10.615 13.152 9.48 12 7 12Z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    logo: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FF2D20"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M3 5.2L6.5 3.3L10 5.2L6.5 7.1L3 5.2Z" />
        <path d="M3 5.2V15.4L10 19.3V11.2L6.5 9.3V7.1" />
        <path d="M10 5.2V11.2L15.2 14.1L21 10.9V7.5L17.8 5.8L14.6 7.5V10.8" />
        <path d="M14.6 7.5L17.8 9.2L21 7.5" />
        <path d="M17.8 9.2V12.6L10 16.9" />
        <path d="M10 19.3L17.8 15V12.6" />
        <path d="M6.5 7.1V13.4L10 15.3" />
      </svg>
    ),
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TechLogoMarquee: React.FC = () => {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const labelText =
    lang === 'km' ? 'បច្ចេកវិទ្យា និងឧបករណ៍សំខាន់ៗ' : 'Design & Development Stack';

  const trackItems = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <section
      aria-label={labelText}
      className="border-b border-outline bg-surface overflow-hidden"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25, ease: EASE_OUT_EXPO }}
        className="max-w-[1280px] mx-auto px-5 md:px-8 py-6 md:py-7 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.08em] font-semibold text-muted-slate">
            {labelText}
          </span>
          <span className="hidden sm:inline font-label text-[12px] leading-[16px] text-muted-slate">
            Figma · Canva · HTML · CSS · JavaScript · Tailwind CSS · Laravel
          </span>
        </div>

        {shouldReduceMotion ? (
          <div className="flex flex-wrap items-center gap-3">
            {TECH_LOGOS.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[10px] bg-surface-card border border-outline shadow-sm"
              >
                {item.logo}
                <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="group/marquee relative w-full overflow-hidden">
            {/* Soft left & right edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 z-10 bg-gradient-to-r from-surface to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 z-10 bg-gradient-to-l from-surface to-transparent"
            />

            <div className="flex w-max animate-marquee-rtl">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex items-center gap-4 pr-4 shrink-0"
                >
                  {trackItems.map((item, idx) => (
                    <div
                      key={`${dupIndex}-${item.id}-${idx}`}
                      className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[10px] bg-surface-card border border-outline hover:border-outline-strong shadow-sm transition-transform duration-200 hover:-translate-y-0.5 shrink-0"
                    >
                      {item.logo}
                      <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
