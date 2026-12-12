import React, { useEffect, useState } from 'react';
import { motion, useSpring, useReducedMotion, type Variants } from 'framer-motion';

/**
 * Curvas y resortes tácticos estándar para Resident Evil: Survival Unit (resudb.com).
 * Diseñados para transiciones rápidas, precisas y aceleradas por GPU.
 */
export const TACTICAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const TACTICAL_EXIT_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const TACTICAL_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const TACTICAL_SOFT_SPRING = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 26,
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: TACTICAL_EASE,
    },
  },
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  once?: boolean;
}

/**
 * Contenedor con aparición escalonada al entrar en el viewport.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  once = true,
}) => (
  <motion.div
    variants={staggerContainerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once, amount: 0.1 }}
    className={className}
  >
    {children}
  </motion.div>
);

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
}) => (
  <motion.div variants={staggerItemVariants} className={className}>
    {children}
  </motion.div>
);

interface TacticalTabPanelProps {
  children: React.ReactNode;
  panelKey: string;
  className?: string;
}

/**
 * Panel animado para contenido de pestañas dentro de AnimatePresence mode="wait".
 */
export const TacticalTabPanel: React.FC<TacticalTabPanelProps> = ({
  children,
  panelKey,
  className = '',
}) => (
  <motion.div
    key={panelKey}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.22, ease: TACTICAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  format?: (val: number) => string;
}

/**
 * Contador numérico animado con física de resorte para KPIs, CP, EXP y recursos.
 */
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
  format,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const safeTarget = Number.isFinite(value) ? value : 0;
  const spring = useSpring(safeTarget, { stiffness: 180, damping: 24, mass: 0.6 });
  const [display, setDisplay] = useState<number>(safeTarget);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(safeTarget);
      return;
    }
    spring.set(safeTarget);
  }, [safeTarget, spring, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(latest);
    });
    return unsubscribe;
  }, [spring, shouldReduceMotion]);

  const formatted = format
    ? format(display)
    : decimals > 0
      ? display.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(display).toLocaleString();

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface TacticalRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  accentLine?: 'red' | 'amber' | 'cyan' | 'emerald' | 'purple';
  once?: boolean;
}

const ACCENT_LINE_STYLES: Record<NonNullable<TacticalRevealProps['accentLine']>, string> = {
  red: 'from-blood-red via-neon-red to-transparent',
  amber: 'from-amber-500 via-yellow-300 to-transparent',
  cyan: 'from-cyan-500 via-sky-300 to-transparent',
  emerald: 'from-emerald-500 via-teal-300 to-transparent',
  purple: 'from-purple-500 via-fuchsia-400 to-transparent',
};

/**
 * Bloque con entrada llamativa al entrar en viewport + barrido láser opcional.
 */
export const TacticalReveal: React.FC<TacticalRevealProps> = ({
  children,
  className = '',
  delay = 0,
  accentLine,
  once = true,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 26, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once, amount: 0.12 }}
    transition={{ duration: 0.45, delay, ease: TACTICAL_EASE }}
    className={className}
  >
    {children}
    {accentLine && (
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once, amount: 0.2 }}
        transition={{ duration: 0.65, delay: delay + 0.12, ease: TACTICAL_EASE }}
        className={`h-[2px] w-full origin-left bg-gradient-to-r ${ACCENT_LINE_STYLES[accentLine]} mt-2`}
      />
    )}
  </motion.div>
);

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
  hoverLift?: boolean;
}

/**
 * Tarjeta interactiva con brillo radial que sigue al cursor y elevación táctil en GPU.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(239, 68, 68, 0.22)',
  onClick,
  hoverLift = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      onClick={onClick}
      whileHover={hoverLift && !shouldReduceMotion ? { y: -5, scale: 1.012 } : undefined}
      whileTap={onClick && !shouldReduceMotion ? { scale: 0.985 } : undefined}
      transition={TACTICAL_SPRING}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${pos.x}% ${pos.y}%, ${glowColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

interface AnimatedProgressBarProps {
  percent: number;
  className?: string;
  barClassName?: string;
  shimmer?: boolean;
}

/**
 * Barra de progreso GPU (scaleX) con física spring y destello de energía opcional.
 */
export const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({
  percent,
  className = 'h-2.5 w-full rounded-full bg-black/70 border border-gray-800 overflow-hidden',
  barClassName = 'bg-gradient-to-r from-blood-red via-neon-red to-amber-400',
  shimmer = true,
}) => {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0));

  return (
    <div className={className}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: clamped / 100 }}
        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
        className={`h-full w-full origin-left relative overflow-hidden ${barClassName}`}
      >
        {shimmer && clamped > 0 && (
          <div className="absolute inset-0 animate-tactical-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        )}
      </motion.div>
    </div>
  );
};

interface PulseBeaconProps {
  colorClass?: string;
  sizeClass?: string;
  className?: string;
}

/**
 * Baliza tipo radar GPU para nodos activos, telemetría y sesiones conectadas.
 */
export const PulseBeacon: React.FC<PulseBeaconProps> = ({
  colorClass = 'bg-neon-red',
  sizeClass = 'w-2.5 h-2.5',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${sizeClass} ${className}`}>
      {!shouldReduceMotion && (
        <motion.span
          animate={{ scale: [1, 2.2], opacity: [0.75, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          className={`absolute inset-0 rounded-full ${colorClass}`}
        />
      )}
      <span className={`relative inline-block rounded-full ${sizeClass} ${colorClass}`} />
    </span>
  );
};
