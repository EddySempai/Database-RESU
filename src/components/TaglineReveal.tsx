import React, { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useMotion } from '../contexts/MotionContext';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}

const RevealWord: React.FC<WordProps> = ({ word, progress, range, highlight }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.28em] will-change-[opacity] ${
        highlight ? 'text-neon-red' : 'text-white'
      }`}
    >
      {word}
    </motion.span>
  );
};

const TaglineReveal: React.FC = () => {
  const { i18n } = useTranslation();
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'center 0.38'],
  });

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const copy = useMemo(() => {
    if (lang === 'en') {
      return {
        eyebrow: 'BUILT FOR EVERY COMMANDER',
        text: 'Plan every upgrade, compare squads head to head, and dominate every event without wasting a single resource.',
        highlights: ['upgrade,', 'compare', 'dominate'],
      };
    }
    if (lang === 'ja') {
      return {
        eyebrow: 'ALL COMMANDERS // TACTICAL CLARITY',
        text: 'すべての強化を正確に計画し、部隊を直接比較して、資源を無駄にせず全イベントを制覇しよう。',
        highlights: ['正確に計画し、', '直接比較して、', '制覇しよう。'],
      };
    }
    return {
      eyebrow: 'PRECISIÓN TÁCTICA EN CADA DECISIÓN',
      text: 'Planifica cada mejora, compara operativos cara a cara y domina cada evento sin desperdiciar recursos.',
      highlights: ['mejora,', 'compara', 'domina'],
    };
  }, [lang]);

  const words = useMemo(() => copy.text.split(' '), [copy.text]);

  return (
    <section
      id="sector-manifesto"
      ref={containerRef}
      className="relative z-10 py-24 sm:py-32 px-6 max-w-5xl mx-auto text-center"
    >
      <span className="inline-block font-mono text-[11px] uppercase tracking-[0.25em] text-neon-red mb-6 border border-blood-red/30 bg-black/70 px-3 py-1">
        {copy.eyebrow}
      </span>

      <h2
        style={{ textWrap: 'balance' }}
        className="font-bebas text-4xl sm:text-5xl md:text-6xl tracking-wide leading-[1.08] max-w-4xl mx-auto uppercase"
      >
        {words.map((word, idx) => {
          const isHighlight = copy.highlights.includes(word.toLowerCase()) || copy.highlights.includes(word);
          if (shouldReduceMotion) {
            return (
              <span
                key={`${word}-${idx}`}
                className={`inline-block mr-[0.28em] ${isHighlight ? 'text-neon-red' : 'text-white'}`}
              >
                {word}
              </span>
            );
          }

          const start = idx / words.length;
          const end = Math.min(1, start + 1.35 / words.length);
          return (
            <RevealWord
              key={`${word}-${idx}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              highlight={isHighlight}
            />
          );
        })}
      </h2>
    </section>
  );
};

export default TaglineReveal;
