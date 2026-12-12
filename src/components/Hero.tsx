import { useEffect, useState, useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useSound } from '../contexts/SoundContext';
import { useMotion } from '../contexts/MotionContext';
import { TACTICAL_EASE, TACTICAL_SPRING } from './MotionPrimitives';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%';

/**
 * Decodifica carácter a carácter una cadena manteniendo la longitud constante.
 */
function useTextScramble(targetText: string, enabled: boolean, delayMs = 250) {
  const [display, setDisplay] = useState(targetText);

  useEffect(() => {
    if (!enabled) {
      setDisplay(targetText);
      return;
    }

    let frame = 0;
    let timerId = 0;
    const totalFrames = Math.max(18, Math.min(34, targetText.length));

    const startTimeout = window.setTimeout(() => {
      const step = () => {
        frame += 1;
        const progress = frame / totalFrames;
        const revealedCount = Math.floor(progress * targetText.length);

        const next = targetText
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '/' || ch === ':') return ch;
            if (idx < revealedCount) return ch;
            return SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
          })
          .join('');

        setDisplay(next);

        if (frame < totalFrames) {
          timerId = requestAnimationFrame(step);
        } else {
          setDisplay(targetText);
        }
      };

      timerId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      cancelAnimationFrame(timerId);
    };
  }, [targetText, delayMs, enabled]);

  return display;
}

/**
 * Contador numérico animado fluido al entrar al Hero.
 */
function useCountUp(end: number, enabled: boolean, durationMs = 1100, delayMs = 300) {
  const [value, setValue] = useState(enabled ? 0 : end);

  useEffect(() => {
    if (!enabled) {
      setValue(end);
      return;
    }
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * end));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [end, durationMs, delayMs, enabled]);

  return value;
}

const Hero = () => {
  const { t, i18n } = useTranslation();
  const { soundEnabled, playHover, playClick } = useSound();
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.2,
  });

  // 3 planos de profundidad Parallax (GPU transform + opacity puros)
  const reticleY = useTransform(smoothScroll, [0, 1], [0, 85]);
  const reticleScale = useTransform(smoothScroll, [0, 1], [1, 1.24]);
  const reticleRotate = useTransform(smoothScroll, [0, 1], [0, 28]);
  const reticleOpacity = useTransform(smoothScroll, [0, 0.75, 1], [0.35, 0.22, 0]);

  const foregroundY = useTransform(smoothScroll, [0, 1], [0, -65]);
  const foregroundOpacity = useTransform(smoothScroll, [0, 0.7, 1], [1, 0.55, 0.1]);

  const telemetryY = useTransform(smoothScroll, [0, 1], [0, -32]);

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const decodedTag = useTextScramble(t('hero.tag'), animationsEnabled, 220);

  const opCount = useCountUp(34, animationsEnabled, 1100, 350);
  const keyCount = useCountUp(42, animationsEnabled, 1150, 420);
  const subCount = useCountUp(96, animationsEnabled, 1200, 480);
  const prestigeCount = useCountUp(10, animationsEnabled, 950, 520);

  const telemetryLabels = useMemo(() => {
    if (lang === 'en') {
      return {
        ops: 'Operatives',
        keys: 'Keyrings',
        subs: 'Sub-stats',
        mansion: 'Mansion Tiers',
        scroll: 'Explore sections',
      };
    }
    if (lang === 'ja') {
      return {
        ops: 'オペレーター',
        keys: 'キーリング',
        subs: 'サブ効果',
        mansion: '邸宅プレステージ',
        scroll: 'スクロールして探索',
      };
    }
    return {
      ops: 'Operativos',
      keys: 'Llaveros',
      subs: 'Sub-stats',
      mansion: 'Prestigios Mansión',
      scroll: 'Explorar secciones',
    };
  }, [lang]);

  return (
    <section
      id="sector-hero"
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden z-10 pt-24 sm:pt-28 pb-8"
    >
      {/* Background Video o imagen estática ligera en Modo Rendimiento */}
      <div
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
        className="absolute inset-0 z-0 opacity-50 pointer-events-none"
      >
        {animationsEnabled ? (
          <video
            autoPlay
            loop
            muted={!soundEnabled}
            playsInline
            poster="/hero_bg.webp"
            className="w-full h-full object-cover object-center"
          >
            <source src="/hero_bg.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/hero_bg.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          />
        )}
      </div>
      <div className="absolute inset-0 z-0 bg-radial-vignette opacity-80 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-44 bg-gradient-to-t from-umbrella-black to-transparent z-0 pointer-events-none" />

      {/* Plano Profundo Parallax: Retícula Táctica y Mira */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: reticleY, scale: reticleScale, rotate: reticleRotate, opacity: reticleOpacity }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 will-change-transform"
      >
        <div className="w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] md:w-[660px] md:h-[660px] rounded-full border border-blood-red/30 relative flex items-center justify-center">
          <div className="w-[76%] h-[76%] rounded-full border border-dashed border-neon-red/25" />
          <div className="w-[46%] h-[46%] rounded-full border border-white/[0.06]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-5 bg-neon-red/60" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-5 bg-neon-red/60" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-neon-red/60" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-neon-red/60" />
        </div>
      </motion.div>

      {/* Plano Medio Parallax: Center Stage */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: foregroundY, opacity: foregroundOpacity }}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        className="relative z-10 my-auto text-center flex flex-col items-center px-4 sm:px-6 max-w-4xl mx-auto w-full py-8 will-change-transform"
      >
        {/* Major Update Banner Pill */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: TACTICAL_EASE } },
          }}
          className="mb-4"
        >
          <Link
            to="/noticias/gran-actualizacion-3-fases-wiki"
            onMouseEnter={playHover}
            onClick={playClick}
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 hover:border-emerald-400 hover:bg-emerald-500/20 text-emerald-300 font-mono text-[10px] sm:text-xs transition-colors shadow-[0_0_15px_rgba(16,185,129,0.25)]"
          >
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold tracking-wide uppercase">
              {lang === 'ja'
                ? '⚡ 超大型アップデート：全3大戦術フェーズ配備（邸宅、換算機、キーリング）'
                : lang === 'en'
                ? '⚡ MAJOR EXPANSION: All 3 Tactical Phases Deployed (Mansion, Converters & Keyrings)'
                : '⚡ MEGA-ACTUALIZACIÓN: Despliegue de las 3 Fases (Mansión, Conversores y Llaveros)'}
            </span>
            <ChevronRight size={13} className="group-hover:translate-x-1 transition-transform text-emerald-400 shrink-0" />
          </Link>
        </motion.div>

        {/* Etiqueta decodificada con Text Scramble */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: TACTICAL_EASE } },
          }}
          className="font-mono text-neon-red text-[11px] sm:text-xs md:text-sm tracking-wider sm:tracking-[0.2em] uppercase mb-5 border border-neon-red/30 bg-black/80 px-3.5 py-1.5 rounded-sm max-w-[92vw] text-center shadow-[0_0_12px_rgba(255,42,42,0.15)] leading-tight"
        >
          <span>{decodedTag}</span>
          <span className="inline-block w-1.5 h-3.5 bg-neon-red ml-1.5 align-middle animate-pulse" />
        </motion.div>

        {/* Título Monumental */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 22, scale: 0.97 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: TACTICAL_EASE } },
          }}
          style={{ textWrap: 'balance' }}
          className="font-bebas text-5xl sm:text-7xl md:text-8xl tracking-wider sm:tracking-widest bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,42,42,0.2)] mb-3 uppercase leading-none max-w-[680px]"
        >
          RE: Survival Unit
        </motion.h1>

        {/* Línea divisoria animada */}
        <motion.div
          variants={{
            hidden: { opacity: 0, scaleX: 0 },
            visible: { opacity: 1, scaleX: 1, transition: { duration: 0.75, ease: TACTICAL_EASE } },
          }}
          className="h-[2px] w-full max-w-sm bg-gradient-to-r from-transparent via-blood-red to-transparent mb-6"
        />

        {/* Descripción clara */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: TACTICAL_EASE } },
          }}
          style={{ textWrap: 'pretty' }}
          className="font-inter text-gray-300 max-w-[680px] text-sm sm:text-base md:text-lg mb-8 leading-relaxed px-2"
        >
          {t('hero.desc')}
        </motion.p>

        {/* CTAs principales */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: TACTICAL_EASE } },
          }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full max-w-xs sm:max-w-none"
        >
          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={TACTICAL_SPRING} className="w-full sm:w-auto">
            <Link
              to="/heroes"
              onMouseEnter={playHover}
              onClick={playClick}
              className="block w-full sm:w-auto text-center bg-blood-red hover:bg-neon-red text-white font-bebas text-lg sm:text-xl tracking-widest px-7 py-3 transition-colors duration-300 shadow-[0_0_18px_rgba(220,38,38,0.4)]"
            >
              {t('hero.btn_heroes', 'Explorar Héroes')}
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={TACTICAL_SPRING} className="w-full sm:w-auto">
            <Link
              to="/tier-list"
              onMouseEnter={playHover}
              onClick={playClick}
              className="block w-full sm:w-auto text-center bg-black/70 border border-gray-600 hover:border-white text-white font-bebas text-lg sm:text-xl tracking-widest px-7 py-3 transition-colors duration-300"
            >
              {t('hero.btn_tierlist')}
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={TACTICAL_SPRING} className="w-full sm:w-auto">
            <a
              href="https://ko-fi.com/eddsempai"
              target="_blank"
              rel="noreferrer"
              className="block w-full sm:w-auto text-center bg-black/50 border border-neon-red/70 hover:bg-neon-red/10 text-neon-red font-bebas text-lg sm:text-xl tracking-widest px-7 py-3 transition-colors duration-300"
            >
              {t('hero.btn_donate')}
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Plano Primer Plano Parallax: Bottom Telemetry Strip + Scroll Indicator */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: telemetryY }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: TACTICAL_EASE }}
        className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 will-change-transform"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full sm:w-auto text-center sm:text-left">
          <div>
            <div className="font-bebas text-2xl sm:text-3xl text-white tracking-wider tabular-nums leading-none">
              {opCount}+
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mt-1">
              {telemetryLabels.ops}
            </div>
          </div>
          <div>
            <div className="font-bebas text-2xl sm:text-3xl text-white tracking-wider tabular-nums leading-none">
              {keyCount}
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mt-1">
              {telemetryLabels.keys}
            </div>
          </div>
          <div>
            <div className="font-bebas text-2xl sm:text-3xl text-neon-red tracking-wider tabular-nums leading-none">
              {subCount}
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mt-1">
              {telemetryLabels.subs}
            </div>
          </div>
          <div>
            <div className="font-bebas text-2xl sm:text-3xl text-amber-400 tracking-wider tabular-nums leading-none">
              P1–P{prestigeCount}
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mt-1">
              {telemetryLabels.mansion}
            </div>
          </div>
        </div>

        <a
          href="#resudb-overview"
          className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] text-gray-400 hover:text-white uppercase tracking-[0.2em] transition-colors"
        >
          <span>{telemetryLabels.scroll}</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="text-neon-red"
          >
            <ChevronDown size={15} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
