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
    id: 'capcut',
    name: 'CapCut',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#111827" />
        <path
          d="M6.6 8.3C6.6 7.75 7.05 7.3 7.6 7.3H12.95L16.85 11.2L14.2 12L16.85 12.8L12.95 16.7H7.6C7.05 16.7 6.6 16.25 6.6 15.7V14.2L10.75 12L6.6 9.8V8.3Z"
          fill="#FFFFFF"
        />
        <path
          d="M14.3 9.05L17.4 7.5V16.5L14.3 14.95"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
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
  {
    id: 'git',
    name: 'Git',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path
          d="M21.4 11.1L12.9 2.6C12.4 2.1 11.6 2.1 11.1 2.6L9.3 4.4L11.5 6.6C12 6.4 12.6 6.5 13 6.9C13.4 7.3 13.5 7.9 13.3 8.4L15.5 10.6C16 10.4 16.6 10.5 17 10.9C17.6 11.5 17.6 12.4 17 13C16.4 13.6 15.5 13.6 14.9 13C14.5 12.6 14.4 11.9 14.6 11.4L12.6 9.4V14.7C12.8 14.8 12.9 14.9 13 15C13.6 15.6 13.6 16.5 13 17.1C12.4 17.7 11.5 17.7 10.9 17.1C10.3 16.5 10.3 15.6 10.9 15C11.1 14.8 11.3 14.7 11.5 14.6V9.3C11.3 9.2 11.1 9.1 10.9 8.9C10.5 8.5 10.4 7.8 10.6 7.3L8.4 5.2L2.6 11.1C2.1 11.6 2.1 12.4 2.6 12.9L11.1 21.4C11.6 21.9 12.4 21.9 12.9 21.4L21.4 12.9C21.9 12.4 21.9 11.6 21.4 11.1Z"
          fill="#F05032"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    logo: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 shrink-0 text-on-surface"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z"
        />
      </svg>
    ),
  },
  {
    id: 'vscode',
    name: 'VS Code',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path
          d="M17.55 2.25L9.2 9.88L4.95 6.65L3 7.62V16.38L4.95 17.35L9.2 14.12L17.55 21.75L21 20.08V3.92L17.55 2.25ZM17.45 16.92L11.55 12L17.45 7.08V16.92Z"
          fill="#007ACC"
        />
        <path d="M17.55 2.25L21 3.92V20.08L17.55 21.75V16.92V7.08V2.25Z" fill="#29B6F6" />
      </svg>
    ),
  },
  {
    id: 'postman',
    name: 'Postman',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FF6C37" />
        <path
          d="M15.85 7.9L10.35 13.4L8.65 11.7L7.35 13L10.35 16L17.15 9.2L15.85 7.9Z"
          fill="#FFFFFF"
        />
        <circle cx="15.4" cy="8.35" r="2.2" fill="#FFFFFF" fillOpacity="0.28" />
        <path
          d="M13.6 10.15L16.4 7.35M10.8 12.95L8.2 15.55"
          stroke="#FFFFFF"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'sql',
    name: 'SQL',
    logo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.6" fill="#0284C7" />
        <path
          d="M4.5 5.5V10.2C4.5 11.64 7.86 12.8 12 12.8C16.14 12.8 19.5 11.64 19.5 10.2V5.5C19.5 6.94 16.14 8.1 12 8.1C7.86 8.1 4.5 6.94 4.5 5.5Z"
          fill="#0EA5E9"
        />
        <path
          d="M4.5 10.5V14.6C4.5 16.04 7.86 17.2 12 17.2C16.14 17.2 19.5 16.04 19.5 14.6V10.5C19.5 11.94 16.14 13.1 12 13.1C7.86 13.1 4.5 11.94 4.5 10.5Z"
          fill="#0284C7"
        />
        <path
          d="M4.5 14.9V18.6C4.5 20.04 7.86 21.2 12 21.2C16.14 21.2 19.5 20.04 19.5 18.6V14.9C19.5 16.34 16.14 17.5 12 17.5C7.86 17.5 4.5 16.34 4.5 14.9Z"
          fill="#0369A1"
        />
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
          <span className="hidden xl:inline font-label text-[12px] leading-[16px] text-muted-slate">
            Figma · Canva · CapCut · HTML · CSS · JavaScript · Tailwind CSS · Laravel · Git · GitHub · VS Code · Postman · SQL
          </span>
        </div>

        {shouldReduceMotion ? (
          <div className="flex flex-wrap items-center gap-4">
            {TECH_LOGOS.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[10px] bg-surface-card border border-outline-strong/80 shadow-sm"
              >
                {item.logo}
                <span className="font-label text-[14px] leading-[20px] font-semibold text-on-surface whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="group/marquee relative w-full overflow-hidden py-2.5">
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
                  className="flex items-center gap-4 md:gap-5 pr-4 md:pr-5 shrink-0"
                >
                  {trackItems.map((item, idx) => (
                    <div
                      key={`${dupIndex}-${item.id}-${idx}`}
                      className="inline-flex items-center gap-3 px-4 py-2.5 rounded-[10px] bg-surface-card border border-outline-strong/80 hover:border-primary/40 shadow-sm transition-all duration-200 hover:-translate-y-0.5 shrink-0"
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
