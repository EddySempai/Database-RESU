import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TACTICAL_EASE } from './MotionPrimitives';
import { useMotion } from '../contexts/MotionContext';

const BOOT_STORAGE_KEY = 'resu_boot_seen';

const BootPreloader: React.FC = () => {
  const { i18n } = useTranslation();
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(BOOT_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState(0);
  const [lineStep, setLineStep] = useState(0);

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const copy = useMemo(() => {
    if (lang === 'en') {
      return {
        skip: 'Skip intro',
        lines: [
          '> CONNECTING RED QUEEN TERMINAL...',
          '> INDEXING 34 OPERATIVES & 42 KEYRINGS... [OK]',
          '> SECURITY CLEARANCE VERIFIED // ACCESS GRANTED',
        ],
      };
    }
    if (lang === 'ja') {
      return {
        skip: 'スキップ',
        lines: [
          '> RED QUEEN OS に接続中...',
          '> 34名のオペレーターと42種のキーリングを展開... [OK]',
          '> アクセス承認 // 戦術ハブ起動',
        ],
      };
    }
    return {
      skip: 'Saltar intro',
      lines: [
        '> CONECTANDO CON TERMINAL RED QUEEN...',
        '> INDEXANDO 34 OPERATIVOS Y 42 LLAVEROS... [OK]',
        '> ACCESO AUTORIZADO // DESPLEGANDO HUB TÁCTICO',
      ],
    };
  }, [lang]);

  const finishBoot = () => {
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setIsVisible(false);
  };

  useEffect(() => {
    if (!isVisible) return;

    if (shouldReduceMotion) {
      finishBoot();
      return;
    }

    let rafId = 0;
    const duration = 1450;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 15) setLineStep((prev) => Math.max(prev, 1));
      if (pct >= 52) setLineStep((prev) => Math.max(prev, 2));
      if (pct >= 88) setLineStep((prev) => Math.max(prev, 3));

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(finishBoot, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="umbrella-boot-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.96,
            transition: { duration: 0.65, ease: TACTICAL_EASE },
          }}
          className="fixed inset-0 z-[10000] bg-[#040406] flex flex-col items-center justify-center px-6 select-none will-change-transform"
        >
          {/* Cuadrícula de fondo muy sutil */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #dc2626 1px, transparent 1px), linear-gradient(to bottom, #dc2626 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Contenedor central de terminal */}
          <div className="relative z-10 w-full max-w-md flex flex-col items-center">
            {/* Emblema y anillo */}
            <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-blood-red/40 border-t-neon-red"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: TACTICAL_EASE }}
                className="w-10 h-10 bg-blood-red rounded-sm flex items-center justify-center transform rotate-45 shadow-[0_0_20px_rgba(220,38,38,0.6)]"
              >
                <div className="w-7 h-7 border border-black transform -rotate-45 flex items-center justify-center">
                  <span className="font-bebas text-black text-2xl leading-none pt-1">RE</span>
                </div>
              </motion.div>
            </div>

            {/* Porcentaje y barra */}
            <div className="w-full flex items-baseline justify-between font-mono text-xs mb-2">
              <span className="text-gray-400 tracking-[0.25em] uppercase">
                UMBRELLA OS // V4.2
              </span>
              <span className="text-neon-red font-bold text-sm tabular-nums">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            <div className="w-full h-1 bg-neutral-900 border border-gray-800 overflow-hidden mb-6">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full bg-gradient-to-r from-blood-red via-neon-red to-amber-400 origin-left transition-transform duration-75"
              />
            </div>

            {/* Consola de escritura progresiva */}
            <div className="w-full bg-black/80 border border-gray-800/90 p-4 font-mono text-[11px] sm:text-xs space-y-2 min-h-[96px]">
              {copy.lines.map((line, i) => {
                const shown = lineStep > i;
                return (
                  <motion.div
                    key={line}
                    initial={false}
                    animate={{ opacity: shown ? 1 : 0, x: shown ? 0 : -6 }}
                    transition={{ duration: 0.22, ease: TACTICAL_EASE }}
                    className={
                      i === copy.lines.length - 1
                        ? 'text-emerald-400 font-semibold'
                        : 'text-gray-300'
                    }
                  >
                    {line}
                    {lineStep === i + 1 && progress < 100 && (
                      <span className="inline-block w-2 h-3.5 bg-neon-red ml-1 align-middle animate-pulse" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Botón discreto de saltar */}
          <button
            type="button"
            onClick={finishBoot}
            className="absolute bottom-8 right-8 font-mono text-[11px] uppercase tracking-widest text-gray-500 hover:text-white border border-gray-800 hover:border-gray-600 px-3 py-1.5 transition-colors cursor-pointer"
          >
            {copy.skip} →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootPreloader;
