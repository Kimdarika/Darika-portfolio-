import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface TypewriterHeadingProps {
  text: string;
  accentWord?: string;
  lang: 'en' | 'km';
  className?: string;
}

function segmentGraphemes(text: string, lang: 'en' | 'km'): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = Intl.Segmenter as new (
      locale?: string,
      options?: { granularity: 'grapheme' | 'word' | 'sentence' }
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
    const segmenter = new SegmenterCtor(lang === 'km' ? 'km' : 'en', {
      granularity: 'grapheme',
    });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  text,
  accentWord,
  lang,
  className = '',
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  const graphemes = useMemo(() => segmentGraphemes(text, lang), [text, lang]);

  const accentStartIndex = useMemo(() => {
    if (!accentWord) return graphemes.length;
    const rawIdx = text.indexOf(accentWord);
    if (rawIdx === -1) return graphemes.length;
    return segmentGraphemes(text.slice(0, rawIdx), lang).length;
  }, [text, accentWord, lang, graphemes.length]);

  const [typedCount, setTypedCount] = useState<number>(() =>
    shouldReduceMotion ? graphemes.length : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedCount(graphemes.length);
      return;
    }

    if (!isInView) {
      setTypedCount(0);
      return;
    }

    setTypedCount(0);
    let current = 0;
    let intervalId = 0;

    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        current += 1;
        setTypedCount(current);
        if (current >= graphemes.length) {
          window.clearInterval(intervalId);
        }
      }, 48);
    }, 120);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearInterval(intervalId);
    };
  }, [isInView, shouldReduceMotion, graphemes]);

  const visiblePrefix = graphemes.slice(0, Math.min(typedCount, accentStartIndex)).join('');
  const visibleAccent =
    typedCount > accentStartIndex ? graphemes.slice(accentStartIndex, typedCount).join('') : '';

  const ghostPrefix = graphemes.slice(0, accentStartIndex).join('');
  const ghostAccent = graphemes.slice(accentStartIndex).join('');

  return (
    <h2 ref={ref} aria-label={text} className={`relative ${className}`}>
      {/* Ghost text preserves final multi-line dimensions so typing never shifts layout */}
      <span aria-hidden="true" className="invisible select-none">
        <span>{ghostPrefix}</span>
        {ghostAccent && <span>{ghostAccent}</span>}
      </span>

      {/* Live typed overlay */}
      <span aria-hidden="true" className="absolute inset-0">
        <span>{visiblePrefix}</span>
        {visibleAccent && (
          <span className="text-primary dark:text-[#60A5FA]">{visibleAccent}</span>
        )}
        {!shouldReduceMotion && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: 0.95,
              repeat: Infinity,
              times: [0, 0.49, 0.5, 1],
            }}
            className="inline-block w-[3px] md:w-[3.5px] h-[0.82em] bg-primary dark:bg-[#7DD3FC] rounded-full align-middle ml-1 -translate-y-[0.04em]"
          />
        )}
      </span>
    </h2>
  );
};
