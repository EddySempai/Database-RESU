import React, { useEffect, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Zap,
  Shield,
  Flame,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  Crosshair,
  MapPin,
} from 'lucide-react';
import { useMotion } from '../contexts/MotionContext';

const Spine2DViewer = React.lazy(() => import('./Spine2DViewer'));

export type GuideSceneId =
  | 'mortem-prep-convoy'
  | 'mortem-spawn-zone'
  | 'mortem-shield-groggy'
  | 'mortem-troop-ratio'
  | 'mortem-villains-combo'
  | 'combat-triangle-sim'
  | 'combat-n06-curve'
  | 'combat-rally-top4';

/** Reusable crisp SVG tactical armored convoy truck with spinning wheels & headlight beam */
const TacticalTruck: React.FC<{
  color?: string;
  accent?: string;
  boosted?: boolean;
  flipped?: boolean;
  label?: string;
}> = ({ color = '#f59e0b', accent = '#fde68a', boosted = false, flipped = false, label }) => (
  <div className="relative inline-flex flex-col items-center select-none pointer-events-none">
    {label && (
      <span
        className="mb-0.5 px-1.5 py-0.2 rounded bg-black/85 border text-[9px] font-mono font-bold whitespace-nowrap shadow"
        style={{ borderColor: color, color: accent }}
      >
        {label}
      </span>
    )}
    <div className={`relative flex items-center ${flipped ? '-scale-x-100' : ''}`}>
      {/* Speed exhaust trail when boosted */}
      {boosted && (
        <motion.div
          animate={{ opacity: [0.35, 0.9, 0.35], scaleX: [0.7, 1.2, 0.7] }}
          transition={{ duration: 0.45, repeat: Infinity }}
          className="w-6 h-1.5 rounded-full mr-[-4px] origin-right"
          style={{
            background: `linear-gradient(to left, ${color}, transparent)`,
          }}
        />
      )}
      <svg width="42" height="24" viewBox="0 0 42 24" fill="none" className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
        {/* Headlight cone */}
        <polygon points="36,9 42,5 42,16 36,13" fill={accent} fillOpacity={boosted ? '0.45' : '0.22'} />
        {/* Cargo body */}
        <rect x="3" y="4" width="21" height="12" rx="2" fill="#18181b" stroke={color} strokeWidth="1.5" />
        {/* Stripes on cargo */}
        <line x1="7" y1="7" x2="7" y2="13" stroke={color} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="12" y1="7" x2="12" y2="13" stroke={color} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="17" y1="7" x2="17" y2="13" stroke={color} strokeWidth="1.2" strokeOpacity="0.6" />
        {/* Armored Cabin */}
        <path d="M24 7H32L36 11V16H24V7Z" fill="#27272a" stroke={color} strokeWidth="1.5" />
        {/* Windshield */}
        <polygon points="26,8.5 31,8.5 33.8,11 26,11" fill={accent} fillOpacity="0.75" />
        {/* Headlight bulb */}
        <circle cx="35.5" cy="13" r="1.2" fill="#ffffff" />
        {/* Wheels */}
        <circle cx="9.5" cy="17.5" r="3.4" fill="#09090b" stroke={accent} strokeWidth="1.3" />
        <circle cx="9.5" cy="17.5" r="1.1" fill={color} />
        <circle cx="19" cy="17.5" r="3.4" fill="#09090b" stroke={accent} strokeWidth="1.3" />
        <circle cx="19" cy="17.5" r="1.1" fill={color} />
        <circle cx="30.5" cy="17.5" r="3.4" fill="#09090b" stroke={accent} strokeWidth="1.3" />
        <circle cx="30.5" cy="17.5" r="1.1" fill={color} />
      </svg>
    </div>
  </div>
);

/* ============================================================================
   SCENE 1: MISIONES ACUMULATIVAS (REINICIO A 0) + ECONOMÍA REAL DE ENERGÍA
   ============================================================================ */
const MortemPrepConvoyScene: React.FC = () => {
  const { animationsEnabled } = useMotion();
  const [missionTab, setMissionTab] = useState<'gather' | 'infected' | 'bow'>('gather');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState(true);

  const isRunning = playing && animationsEnabled;

  const missions = {
    gather: {
      title: 'Recolectar Recursos',
      badge: '0 Energía · 100% Gratis',
      totalLabel: '79.7M acumulados / día',
      steps: [
        { req: '200K', cum: '200K', pts: 50 },
        { req: '500K', cum: '700K', pts: 60 },
        { req: '1M', cum: '1.7M', pts: 70 },
        { req: '3M', cum: '4.7M', pts: 80 },
        { req: '5M', cum: '9.7M', pts: 100 },
        { req: '10M', cum: '19.7M', pts: 120 },
        { req: '20M', cum: '39.7M', pts: 160 },
        { req: '40M', cum: '79.7M', pts: 200 },
      ],
      note: 'Cada paso se reinicia a 0 al completarlo: no son 40M en total, sino 200K + 500K + 1M + 3M + 5M + 10M + 20M + 40M = 79.7M al día (840 pts). Como gasta 0 energía, es la mejor misión F2P.',
    },
    infected: {
      title: 'Eliminar Infectados',
      badge: '10 Energía / ataque',
      totalLabel: '222 infectados = 2,220 Energía',
      steps: [
        { req: '3', cum: '3 (30⚡)', pts: 50 },
        { req: '7', cum: '10 (100⚡)', pts: 60 },
        { req: '12', cum: '22 (220⚡)', pts: 70 },
        { req: '20', cum: '42 (420⚡)', pts: 80 },
        { req: '30', cum: '72 (720⚡)', pts: 100 },
        { req: '40', cum: '112 (1,120⚡)', pts: 120 },
        { req: '50', cum: '162 (1,620⚡)', pts: 160 },
        { req: '60', cum: '222 (2,220⚡)', pts: 200 },
      ],
      note: 'Con tu energía diaria fija (120 + 120 + 50 libro = 290⚡) llegas al Paso 3 (22 infectados). Si aprovechas la regen pasiva (1 cada 5 min sin dejarla llegar al tope de 240, +288⚡/día) llegas al Paso 4–5. Para el 8/8 necesitas latas guardadas.',
    },
    bow: {
      title: 'Atacar B.O.W. (Rallies)',
      badge: '25⚡ Líder · 0⚡ al Unirte',
      totalLabel: '160 B.O.W. entre toda la alianza',
      steps: [
        { req: '3', cum: '3 B.O.W.', pts: 50 },
        { req: '6', cum: '9 B.O.W.', pts: 60 },
        { req: '10', cum: '19 B.O.W.', pts: 70 },
        { req: '15', cum: '34 B.O.W.', pts: 80 },
        { req: '21', cum: '55 B.O.W.', pts: 100 },
        { req: '28', cum: '83 B.O.W.', pts: 120 },
        { req: '35', cum: '118 B.O.W.', pts: 160 },
        { req: '42', cum: '160 B.O.W.', pts: 200 },
      ],
      note: '¡Truco de alianza! Solo quien inicia la rally paga los 25⚡: si te unes a las rallies de B.O.W. de tus compañeros TAMBIÉN cuenta para tu misión sin gastar tú los 25⚡. Mantente atento al chat/rallies para cerrar los 160 B.O.W. entre todo el clan.',
    },
  };

  const cur = missions[missionTab];

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setActiveStepIdx((idx) => (idx >= 7 ? 0 : idx + 1));
    }, 1500);
    return () => window.clearInterval(id);
  }, [isRunning, missionTab]);

  const activeStep = cur.steps[activeStepIdx] || cur.steps[0];
  const cumPts = cur.steps.slice(0, activeStepIdx + 1).reduce((a, s) => a + s.pts, 0);

  return (
    <div className="rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#120e07] via-[#09090d] to-[#050507] shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
      {/* Top Interactive Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'gather' as const, label: 'Recolección (0⚡)' },
            { id: 'infected' as const, label: 'Infectados (10⚡)' },
            { id: 'bow' as const, label: 'B.O.W. (25⚡)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setMissionTab(t.id);
                setActiveStepIdx(0);
              }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
                missionTab === t.id
                  ? t.id === 'gather'
                    ? 'bg-emerald-600 text-white'
                    : t.id === 'infected'
                    ? 'bg-amber-500 text-black'
                    : 'bg-red-600 text-white'
                  : 'bg-white/[0.05] text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-mono text-[10px] text-gray-300 cursor-pointer"
        >
          {playing ? <Pause size={11} /> : <Play size={11} />}
          <span>{playing ? 'Auto' : 'Pausa'}</span>
        </button>
      </div>

      {/* Main Mission Step Reset Visualizer */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-bebas text-2xl text-white tracking-wider leading-none">
              {cur.title}{' '}
              <span className="font-mono text-[11px] text-amber-300 align-middle">
                ({cur.badge})
              </span>
            </div>
            <div className="font-mono text-[11px] text-gray-400 mt-0.5">
              Total real 8/8 (se reinicia a 0 en cada paso):{' '}
              <strong className="text-white">{cur.totalLabel}</strong>
            </div>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 font-mono text-xs font-bold text-amber-300 tabular-nums">
            Paso {activeStepIdx + 1}/8 · {cumPts} / 840 pts
          </div>
        </div>

        {/* 8-Step Interactive Bars showing reset-to-zero + cumulative sum */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {cur.steps.map((s, idx) => {
            const done = idx < activeStepIdx;
            const current = idx === activeStepIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setActiveStepIdx(idx);
                }}
                className={`rounded-xl border p-2 text-center cursor-pointer transition-all ${
                  current
                    ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_14px_rgba(245,158,11,0.3)] scale-[1.03]'
                    : done
                    ? 'border-emerald-500/45 bg-emerald-950/30'
                    : 'border-white/[0.08] bg-black/50 hover:border-white/25'
                }`}
              >
                <div className="font-mono text-[9px] text-gray-400">P{idx + 1}</div>
                <div className={`font-bebas text-lg leading-tight ${current ? 'text-amber-300' : done ? 'text-emerald-300' : 'text-white'}`}>
                  {s.req}
                </div>
                <div className="font-mono text-[9px] font-bold text-amber-300/90">+{s.pts}</div>
              </button>
            );
          })}
        </div>

        {/* Animated Reset-to-Zero Progress Bar for Current Step */}
        <div className="rounded-xl bg-black/65 border border-white/[0.08] p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
            <span className="text-gray-300">
              Paso {activeStepIdx + 1}: empieza en <strong className="text-white">0 ➔ {activeStep.req}</strong>
            </span>
            <span className="text-emerald-300 font-bold">
              Acumulado real hasta Paso {activeStepIdx + 1}: {activeStep.cum}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              key={`${missionTab}-${activeStepIdx}`}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: animationsEnabled ? 1.2 : 0.1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-red-500"
            />
          </div>
        </div>

        {/* Real Daily Stamina Economy Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
          <div className="rounded-lg bg-black/55 border border-white/10 p-2">
            <div className="text-[9px] text-gray-400 uppercase">Botes diarios (×2)</div>
            <div className="text-sm font-bold text-cyan-300">120 + 120 = 240⚡</div>
          </div>
          <div className="rounded-lg bg-black/55 border border-white/10 p-2">
            <div className="text-[9px] text-gray-400 uppercase">Libro (~20–22h)</div>
            <div className="text-sm font-bold text-emerald-300">+50⚡ / día</div>
          </div>
          <div className="rounded-lg bg-black/55 border border-white/10 p-2">
            <div className="text-[9px] text-gray-400 uppercase">Regen (1 / 5 min)</div>
            <div className="text-sm font-bold text-amber-300">Hasta +288⚡*</div>
          </div>
          <div className="rounded-lg bg-red-950/35 border border-red-500/35 p-2">
            <div className="text-[9px] text-red-300 uppercase">Tope de barra</div>
            <div className="text-sm font-bold text-red-200">240⚡ (se pausa)</div>
          </div>
        </div>

        <p className="text-xs text-gray-300 font-inter leading-relaxed">{cur.note}</p>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 2: ESCUDO (DEFENSA) VS ATURDIMIENTO (GROGGY) — MULTIPLICADOR x4.5
   ============================================================================ */
const MortemShieldGroggyScene: React.FC = () => {
  const { animationsEnabled } = useMotion();
  const [phase, setPhase] = useState<'defense' | 'groggy'>('defense');
  const [autoLoop, setAutoLoop] = useState(true);
  const [shieldVal, setShieldVal] = useState(180);

  const isRunning = autoLoop && animationsEnabled;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      if (phase === 'defense') {
        setShieldVal((prev) => {
          if (prev <= 22) {
            setPhase('groggy');
            return 0;
          }
          return prev - 44; // Simulating Rally + Defense Crack!
        });
      } else {
        setPhase('defense');
        setShieldVal(180);
      }
    }, phase === 'defense' ? 1400 : 4800);
    return () => window.clearInterval(id);
  }, [isRunning, phase]);

  const shieldPct = Math.max(0, Math.round((shieldVal / 180) * 100));

  return (
    <div className="rounded-2xl overflow-hidden border border-red-500/35 bg-gradient-to-br from-[#140709] via-[#09090d] to-[#050507] shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
      {/* Phase Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setAutoLoop(false);
              setPhase('defense');
              setShieldVal(136);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
              phase === 'defense'
                ? 'bg-blue-600 text-white shadow-[0_0_14px_rgba(37,99,235,0.5)]'
                : 'bg-white/[0.05] text-gray-400 hover:text-white'
            }`}
          >
            <Shield size={12} /> 1. Escudo (Solo Rallies)
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoLoop(false);
              setPhase('groggy');
              setShieldVal(0);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
              phase === 'groggy'
                ? 'bg-amber-500 text-black shadow-[0_0_14px_rgba(245,158,11,0.55)]'
                : 'bg-white/[0.05] text-gray-400 hover:text-white'
            }`}
          >
            <Zap size={12} /> 2. Groggy (×4.5 Daño)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setAutoLoop((v) => !v)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-mono text-[10px] text-gray-300 cursor-pointer"
        >
          {autoLoop ? <Pause size={11} /> : <Play size={11} />}
          <span>{autoLoop ? 'Auto' : 'Manual'}</span>
        </button>
      </div>

      {/* Live Battle Arena */}
      <div className="relative p-4 sm:p-5 overflow-hidden">
        <div className="grid grid-cols-12 items-center gap-3 min-h-[210px]">
          {/* Left: Your Alliance Hive */}
          <div className="col-span-3 sm:col-span-2 flex flex-col items-center gap-2 text-center">
            <div className="p-2 rounded-xl bg-black/70 border border-white/10">
              <img src="/edificios/UI_L_Headquarter_01.webp" alt="Colmena" className="w-11 h-11 sm:w-14 sm:h-14 object-contain" />
            </div>
            <span className="font-mono text-[9px] uppercase text-gray-300 font-bold">
              {phase === 'defense' ? 'Rally Llena ➔ Sale Ya' : '4 de 6 Marchas (A-Team)'}
            </span>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/75 border border-white/10 font-mono text-[9px]">
              <img src="/edificios/UI_L_Hospital_01.webp" alt="Hospital" className="w-3.5 h-3.5 object-contain" />
              <span className={phase === 'defense' ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
                {phase === 'defense' ? '2% Heridos' : 'Daño ×2.25'}
              </span>
            </div>
          </div>

          {/* Center: Animated Attacks */}
          <div className="col-span-5 sm:col-span-6 relative h-[175px] flex flex-col justify-center gap-4">
            {phase === 'defense' ? (
              <>
                {/* Bad action: Solo attack bouncing off */}
                <div className="relative h-10 flex items-center">
                  <div className="w-full h-[1px] border-b border-dashed border-red-500/35" />
                  <motion.div
                    animate={animationsEnabled ? { left: ['4%', '52%', '44%'], opacity: [1, 1, 0.35] } : { left: '35%' }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="absolute -top-2"
                  >
                    <TacticalTruck color="#ef4444" accent="#fca5a5" label="Solo 0.5× ❌ (36.8% Hosp)" />
                  </motion.div>
                </div>

                {/* Good action: Rally smashing defense bar */}
                <div className="relative h-10 flex items-center">
                  <div className="w-full h-[2px] bg-gradient-to-r from-blue-500/60 via-cyan-400/70 to-transparent" />
                  <motion.div
                    animate={animationsEnabled ? { left: ['0%', '72%'] } : { left: '42%' }}
                    transition={{ duration: 1.35, repeat: Infinity, ease: 'easeIn' }}
                    className="absolute -top-2.5"
                  >
                    <TacticalTruck color="#38bdf8" accent="#bae6fd" boosted label="RALLY -44 GRIETA ✓" />
                  </motion.div>
                </div>
              </>
            ) : (
              /* Groggy Phase: 4 Exclusive Slots Rapid-Fire Burst */
              <div className="space-y-2.5">
                {[
                  { label: 'Ranura 1 · A-Team (2.25×)', color: '#f59e0b', accent: '#fef08a', delay: 0 },
                  { label: 'Ranura 2 · B-Team (2.25×)', color: '#ef4444', accent: '#fecaca', delay: 0.3 },
                  { label: 'Ranura 3 · C-Team (2.25×)', color: '#fb923c', accent: '#fed7aa', delay: 0.6 },
                  { label: 'Ranura 4 · Rally Groggy (2% Hosp)', color: '#22c55e', accent: '#bbf7d0', delay: 0.9 },
                ].map((slot) => (
                  <div key={slot.label} className="relative h-7 flex items-center">
                    <div className="w-full h-[1px] bg-gradient-to-r from-amber-500/40 to-red-500/50" />
                    <motion.div
                      animate={animationsEnabled ? { left: ['0%', '76%'] } : { left: '40%' }}
                      transition={{ duration: 1.05, delay: slot.delay, repeat: Infinity, ease: 'easeIn' }}
                      className="absolute -top-3"
                    >
                      <TacticalTruck color={slot.color} accent={slot.accent} boosted label={slot.label} />
                    </motion.div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Mortem Boss with Defense Bar / Stun Halo */}
          <div className="col-span-4 sm:col-span-4 flex flex-col items-center">
            {/* Boss Defense Gauge */}
            <div className="w-full max-w-[175px] mb-2">
              <div className="flex justify-between font-mono text-[9px] mb-0.5">
                <span className={phase === 'defense' ? 'text-cyan-300 font-bold' : 'text-amber-300 font-bold'}>
                  {phase === 'defense' ? 'ESCUDO DEFENSA' : '⚡ ATURDIDO (GROGGY)'}
                </span>
                <span className="text-white tabular-nums">{shieldVal}/180</span>
              </div>
              <div className="h-2 rounded-full bg-black/80 border border-white/15 overflow-hidden">
                <motion.div
                  className={phase === 'defense' ? 'h-full bg-gradient-to-r from-blue-500 to-cyan-400' : 'h-full bg-amber-400'}
                  animate={{ width: `${shieldPct}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
              <div
                className="w-full h-full flex items-center justify-center transition-all duration-300"
                style={{
                  filter:
                    phase === 'groggy'
                      ? 'brightness(1.2) drop-shadow(0 0 18px rgba(245,158,11,0.75))'
                      : 'drop-shadow(0 0 14px rgba(59,130,246,0.55))',
                }}
              >
                <Suspense
                  fallback={
                    <img
                      src="/guias/Mortem_Form2.webp"
                      alt="Mortem"
                      className="w-28 h-28 sm:w-36 sm:h-36 object-contain select-none"
                    />
                  }
                >
                  <Spine2DViewer
                    frameless
                    skelUrl="/spine/mortem/mortem.skel"
                    atlasUrl="/spine/mortem/mortem.atlas"
                    animation="000_Idle"
                    scale={1.1}
                    title="Mortem 2.5D"
                    fallbackSrc="/guias/Mortem_Form2.webp"
                    fallbackClassName="w-28 h-28 sm:w-36 sm:h-36 object-contain select-none"
                  />
                </Suspense>
              </div>
              {phase === 'groggy' && (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: [1, 1.08, 1], opacity: 1 }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-amber-500 text-black font-mono text-[9px] font-extrabold uppercase whitespace-nowrap shadow-lg z-20"
                >
                  DÉBIL: ATACANTE ×1.5
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Takeaway Banner */}
        <div
          className={`mt-3 p-3 rounded-xl border text-xs font-inter leading-relaxed ${
            phase === 'defense'
              ? 'bg-blue-950/35 border-blue-500/35 text-blue-100'
              : 'bg-amber-950/35 border-amber-500/40 text-amber-100'
          }`}
        >
          {phase === 'defense' ? (
            <>
              <strong className="text-cyan-300">QUÉ HACER AHORA (30 min · 0 Estamina):</strong> No ataques solo (0.5×, 0 al escudo, <strong>+25 fatiga</strong>). Llena la <strong>Rally (máx. 15 personas, +25 fatiga ➔ Equipo B)</strong>: al completar su capacidad (~1.2M) <strong>y llegar todos a la base del líder</strong>, sale al instante (2% heridos). Cura en <strong>lotes de ~1h con ayudas</strong>.
            </>
          ) : (
            <>
              <strong className="text-amber-300">¡ATURDIMIENTO ACTIVO (2:00 ➔ -15s/ciclo ➔ mín 1:15)!</strong> Dispara tus <strong>4 de 6 marchas</strong> con el preset vulnerable (70/15/15). En Groggy solo sumas <strong>+12 fatiga</strong> (8 golpes antes de 2 min de descanso) y cada golpe vale <strong>×4.5</strong>.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 3: SELECTOR VISUAL DE PRESET DE TROPAS (70/15/15 VS ERROR 100% PURO)
   ============================================================================ */
const MortemTroopRatioScene: React.FC = () => {
  const [mode, setMode] = useState<'attacker' | 'ranger' | 'defender' | 'bad100'>('attacker');

  const presets = {
    attacker: {
      title: 'Mortem Débil a ATACANTE',
      def: 15,
      atk: 70,
      ran: 15,
      dpsScore: 100,
      heroes: 'HUNK + Agente Leon / Claire / BSAA Chris',
      note: 'El 15% de Defensores frena los golpes de Mortem mientras tu 70% de Atacantes hace el daño máximo (×2.25) sin caer pronto.',
      good: true,
    },
    ranger: {
      title: 'Mortem Débil a RANGER',
      def: 15,
      atk: 15,
      ran: 70,
      dpsScore: 100,
      heroes: 'Ada Wong (RE4) + Excella / Ashley / Jill',
      note: 'Misma regla: mantén un 15% de Defensores delante y 15% Atacantes de sinergia para que el 70% de Rangers dispare toda la ronda.',
      good: true,
    },
    defender: {
      title: 'Mortem Débil a DEFENSOR',
      def: 60,
      atk: 20,
      ran: 20,
      dpsScore: 100,
      heroes: 'Albert Wesker + Leon / Carlos / Cazador',
      note: 'Al ser vulnerable a Defensores, tu propia línea frontal (60%) tanquea Y pega con el bono ×1.5 respaldada por 20/20 de DPS.',
      good: true,
    },
    bad100: {
      title: 'ERROR COMÚN: 100% Tropa Vulnerable',
      def: 0,
      atk: 100,
      ran: 0,
      dpsScore: 62,
      heroes: 'Sin línea frontal ni sinergia de clases',
      note: 'Las propias reglas del juego penalizan enviar 100% de una sola clase: tus tropas DPS reciben daño directo, mueren antes y pierdes casi 40% del daño total.',
      good: false,
    },
  };

  const cur = presets[mode];

  return (
    <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-gradient-to-br from-[#0c0d14] via-[#09090d] to-[#050507] shadow-xl">
      {/* Interactive Weakness Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 font-bold flex items-center gap-1.5">
          <Crosshair size={12} /> Toca la debilidad que ves sobre Mortem
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'attacker' as const, label: 'Atacante' },
            { id: 'ranger' as const, label: 'Ranger' },
            { id: 'defender' as const, label: 'Defensor' },
            { id: 'bad100' as const, label: '⚠ Error 100%' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
                mode === btn.id
                  ? btn.id === 'bad100'
                    ? 'bg-red-600 text-white'
                    : 'bg-cyan-500 text-black'
                  : 'bg-white/[0.05] text-gray-400 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Visual Animated Formation Bars */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Defensores (Tanque)', pct: cur.def, color: 'from-blue-600 to-cyan-400', text: 'text-cyan-300' },
            { label: 'Atacantes (Rifle)', pct: cur.atk, color: 'from-red-600 to-amber-400', text: 'text-red-300' },
            { label: 'Rangers (Pesado)', pct: cur.ran, color: 'from-emerald-600 to-lime-400', text: 'text-emerald-300' },
          ].map((bar) => (
            <div key={bar.label} className="rounded-xl bg-black/60 border border-white/[0.07] p-3 text-center">
              <div className="font-mono text-[10px] text-gray-400 truncate mb-1">{bar.label}</div>
              <div className={`font-bebas text-3xl leading-none tabular-nums ${bar.text}`}>{bar.pct}%</div>
              <div className="mt-2 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${bar.color}`}
                  animate={{ width: `${bar.pct}%` }}
                  transition={{ duration: 0.45 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Damage Efficiency Meter */}
        <div className="rounded-xl bg-black/60 border border-white/[0.07] p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bebas text-xl text-white tracking-wide flex items-center gap-1.5">
              {cur.good ? (
                <CheckCircle2 size={16} className="text-emerald-400" />
              ) : (
                <AlertTriangle size={16} className="text-red-400" />
              )}
              {cur.title}
            </span>
            <span
              className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                cur.good
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-red-500/20 text-red-300 border border-red-500/40'
              }`}
            >
              Eficiencia Real: {cur.dpsScore}%
            </span>
          </div>

          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              className={`h-full ${
                cur.good
                  ? 'bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-300'
                  : 'bg-gradient-to-r from-red-700 to-red-500'
              }`}
              animate={{ width: `${cur.dpsScore}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>

          <div className="text-[11px] font-mono text-amber-300">
            Héroes clave: <span className="text-gray-200">{cur.heroes}</span>
          </div>
          <p className="text-xs text-gray-300 font-inter leading-relaxed">{cur.note}</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 4: RITUAL DE LOS 5 MINUTOS ANTES (4 VILLANOS + ESTUCHE UMBRELLA)
   ============================================================================ */
const MortemVillainsComboScene: React.FC = () => {
  const { animationsEnabled } = useMotion();
  const [step, setStep] = useState(5);

  useEffect(() => {
    if (!animationsEnabled) {
      setStep(5);
      return;
    }
    const id = window.setInterval(() => {
      setStep((s) => (s >= 5 ? 1 : s + 1));
    }, 1500);
    return () => window.clearInterval(id);
  }, [animationsEnabled]);

  const buffs = [
    {
      idx: 1,
      name: 'HUNK',
      skill: 'Halcón Nocturno',
      stat: '+10% ATQ',
      dur: '2h',
      icon: '/icons/skill/Icon_VillainSkill_104.webp',
      color: 'border-amber-400/70 bg-amber-950/40',
    },
    {
      idx: 2,
      name: 'Wesker',
      skill: 'Jaque mate',
      stat: '+15,000 Tropas',
      dur: '2h',
      icon: '/icons/skill/Icon_VillainSkill_103.webp',
      color: 'border-amber-400/70 bg-amber-950/40',
    },
    {
      idx: 3,
      name: 'Excella',
      skill: 'Mando de la reina',
      stat: '+30% Velocidad',
      dur: '2h',
      icon: '/icons/skill/Icon_VillainSkill_102.webp',
      color: 'border-cyan-400/70 bg-cyan-950/40',
    },
    {
      idx: 4,
      name: 'Krauser',
      skill: 'Cuerpo sagrado',
      stat: '+7% Salud',
      dur: '2h',
      icon: '/icons/skill/Icon_VillainSkill_101.webp',
      color: 'border-red-400/70 bg-red-950/40',
    },
    {
      idx: 5,
      name: 'Llavero',
      skill: 'Estuche Umbrella',
      stat: '+90.35% ATQ',
      dur: 'Pasivo',
      icon: '/llaveros/Item_KeyRing_11.webp',
      color: 'border-emerald-400/70 bg-emerald-950/40',
    },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-emerald-500/30 bg-gradient-to-br from-[#07120e] via-[#09090d] to-[#050507] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300 font-bold flex items-center gap-1.5">
          <Clock size={12} /> Secuencia 5 Minutos Antes del Combate
        </span>
        <span className="font-mono text-[10px] text-amber-300 font-bold">
          {step} / 5 Buffs Encendidos
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {buffs.map((b) => {
            const lit = step >= b.idx;
            return (
              <motion.button
                key={b.name}
                type="button"
                onClick={() => setStep(b.idx)}
                animate={{
                  scale: step === b.idx ? 1.04 : 1,
                  opacity: lit ? 1 : 0.4,
                }}
                transition={{ duration: 0.28 }}
                className={`rounded-xl border p-2.5 text-center cursor-pointer transition-colors ${
                  lit ? b.color : 'border-white/[0.06] bg-black/50'
                }`}
              >
                <div className="relative inline-block mb-1.5">
                  <img src={b.icon} alt={b.skill} className="w-10 h-10 object-contain mx-auto rounded-lg" />
                  <span className="absolute -top-1.5 -right-2 px-1 rounded bg-black/90 border border-white/15 font-mono text-[8px] text-gray-300">
                    {b.dur}
                  </span>
                </div>
                <div className="font-bebas text-base text-white leading-none">{b.name}</div>
                <div className="font-mono text-[10px] font-bold text-emerald-300 mt-0.5">{b.stat}</div>
                <div className="font-inter text-[9px] text-gray-400 truncate">{b.skill}</div>
              </motion.button>
            );
          })}
        </div>

        <div className="rounded-xl bg-black/60 border border-emerald-500/25 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-inter text-gray-200">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-amber-400 shrink-0" />
            <span>
              <strong>Clave real en combate:</strong> Activa <strong>Capacidad (+10%/+25%: ~140K ➔ 170K tropas)</strong> + <strong>Excella (+30% vel.)</strong> pegado al margen 8×8 (<strong>~24–25s ida y vuelta</strong>) para exprimir los <strong>2:00 ➔ 1:15</strong> de Groggy con solo <strong>+12 fatiga</strong> por golpe.
            </span>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 font-mono text-[10px] font-bold text-emerald-200 flex items-center gap-1">
            <Flame size={12} /> Combo 2h Activo
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 5: TRIÁNGULO DE VENTAJA (+20% / -10%) + CRÍTICO ×2.0 Y EVASIÓN 20%
   ============================================================================ */
const CombatTriangleScene: React.FC = () => {
  const [selected, setSelected] = useState<'defender' | 'ranger' | 'attacker'>('defender');

  const classes = {
    defender: {
      name: 'Defensor',
      sub: 'Infantería / Escudo',
      icon: '/icons/units/UI_Hero_Infantry.webp',
      beats: 'Ranger',
      losesTo: 'Atacante',
      color: 'emerald',
      ring: 'border-emerald-400 bg-emerald-950/45 shadow-[0_0_22px_rgba(16,185,129,0.3)]',
    },
    ranger: {
      name: 'Ranger',
      sub: 'Rifle / Francotirador',
      icon: '/icons/units/UI_Hero_Rifle.webp',
      beats: 'Atacante',
      losesTo: 'Defensor',
      color: 'red',
      ring: 'border-red-400 bg-red-950/45 shadow-[0_0_22px_rgba(239,68,68,0.3)]',
    },
    attacker: {
      name: 'Atacante',
      sub: 'Armamento Pesado',
      icon: '/icons/units/UI_Hero_Heavy.webp',
      beats: 'Defensor',
      losesTo: 'Ranger',
      color: 'blue',
      ring: 'border-blue-400 bg-blue-950/45 shadow-[0_0_22px_rgba(59,130,246,0.3)]',
    },
  };

  const cur = classes[selected];

  return (
    <div className="rounded-2xl overflow-hidden border border-cyan-500/30 bg-gradient-to-br from-[#07111a] via-[#09090d] to-[#050507] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 font-bold flex items-center gap-1.5">
          <Crosshair size={12} /> Triángulo Oficial (100 Turnos · Toca una clase)
        </span>
        <span className="font-mono text-[10px] text-amber-300 font-bold">
          Crítico Máx: ×2.0 · Evasión Máx: 20% · Contraataque: 50%
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-3 gap-2.5">
          {(['defender', 'ranger', 'attacker'] as const).map((key) => {
            const item = classes[key];
            const isSel = selected === key;
            const isStrongAgainst = cur.beats === item.name;
            const isWeakAgainst = cur.losesTo === item.name;
            return (
              <motion.button
                key={key}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(key)}
                className={`relative rounded-xl border p-3 text-center cursor-pointer transition-all ${
                  isSel
                    ? item.ring
                    : isStrongAgainst
                    ? 'border-emerald-500/45 bg-emerald-950/20'
                    : isWeakAgainst
                    ? 'border-red-500/45 bg-red-950/20'
                    : 'border-white/10 bg-black/50 hover:border-white/25'
                }`}
              >
                <img src={item.icon} alt={item.name} className="w-11 h-11 object-contain mx-auto mb-1.5" />
                <div className="font-bebas text-lg text-white leading-none">{item.name}</div>
                <div className="font-mono text-[9px] text-gray-400 mt-0.5 truncate">{item.sub}</div>
                {!isSel && isStrongAgainst && (
                  <span className="mt-1.5 inline-block px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 font-mono text-[9px] font-bold text-emerald-300">
                    {cur.name} +20% ✓
                  </span>
                )}
                {!isSel && isWeakAgainst && (
                  <span className="mt-1.5 inline-block px-1.5 py-0.5 rounded bg-red-500/20 border border-red-400/50 font-mono text-[9px] font-bold text-red-300">
                    {cur.name} -10% ✕
                  </span>
                )}
                {isSel && (
                  <span className="mt-1.5 inline-block px-1.5 py-0.5 rounded bg-white/15 font-mono text-[9px] font-bold text-white">
                    SELECCIONADA
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="rounded-xl bg-black/65 border border-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs font-inter text-gray-200">
          <span>
            <strong className="text-white">{cur.name}</strong> inflige{' '}
            <strong className="text-emerald-300">+20% de daño</strong> contra{' '}
            <strong className="text-emerald-200">{cur.beats}</strong> y sufre{' '}
            <strong className="text-red-300">-10% de penalización</strong> frente a{' '}
            <strong className="text-red-200">{cur.losesTo}</strong> en cada uno de los 100 turnos.
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 6: SIMULADOR INTERACTIVO DE LA FÓRMULA N^0.6 (VOLUMEN VS STATS)
   ============================================================================ */
const CombatN06CurveScene: React.FC = () => {
  const [troopsK, setTroopsK] = useState(140);
  const baseTroops = 100;
  const linearMult = troopsK / baseTroops;
  const realMult = Math.pow(troopsK / baseTroops, 0.6);
  const gapPct = Math.round(((linearMult - realMult) / linearMult) * 100);

  return (
    <div className="rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#140e06] via-[#09090d] to-[#050507] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-amber-300 font-bold flex items-center gap-1.5">
          <Zap size={12} /> Simulador Real · Exponente N^0.6 (Coef. 1.8)
        </span>
        <span className="font-mono text-[10px] text-cyan-300 font-bold">
          ATQ : DEF : HP : PEN = 1 : 1 : 1 : 1
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="font-mono text-xs text-gray-300">
            Tamaño de tu marcha:{' '}
            <strong className="text-amber-300 text-sm">{troopsK.toLocaleString()}K tropas</strong>{' '}
            <span className="text-gray-500">(vs base 100K)</span>
          </label>
          <div className="flex gap-1.5">
            {[100, 140, 170, 200, 300].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setTroopsK(val)}
                className={`px-2 py-0.5 rounded font-mono text-[10px] border cursor-pointer transition-colors ${
                  troopsK === val
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : 'bg-black/60 text-gray-300 border-white/10 hover:border-amber-400/50'
                }`}
              >
                {val}K
              </button>
            ))}
          </div>
        </div>

        <input
          type="range"
          min={50}
          max={300}
          step={10}
          value={troopsK}
          onChange={(e) => setTroopsK(Number(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-black/60 border border-white/10 p-3">
            <div className="flex justify-between font-mono text-[10px] mb-1">
              <span className="text-gray-400">Lo que muchos creen (Lineal ×1.0)</span>
              <span className="text-gray-300 font-bold">×{linearMult.toFixed(2)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full bg-gray-500"
                animate={{ width: `${Math.min(100, (linearMult / 3) * 100)}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
          </div>

          <div className="rounded-xl bg-amber-950/25 border border-amber-500/35 p-3">
            <div className="flex justify-between font-mono text-[10px] mb-1">
              <span className="text-amber-300 font-bold">Fórmula real del juego (N^0.6)</span>
              <span className="text-amber-200 font-bold">×{realMult.toFixed(2)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                animate={{ width: `${Math.min(100, (realMult / 3) * 100)}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-300 font-inter leading-relaxed">
          Con <strong className="text-white">{troopsK}K tropas</strong> ({linearMult.toFixed(2)}× volumen), tu daño real por volumen es{' '}
          <strong className="text-amber-300">×{realMult.toFixed(2)}</strong>
          {gapPct > 0 ? ` (${gapPct}% menos que una escala lineal)` : ''}. Por eso subir{' '}
          <strong className="text-cyan-300">Tier (T10/T11) y porcentajes (ATQ/Penetración/Salud)</strong> multiplica mucho más que rellenar con tropas de Tier bajo.
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 7: REGLA TOP-4 JOINERS (SLOT 0) CON ICONOS REALES + BAJAS POR MODO
   ============================================================================ */
const CombatRallyTop4Scene: React.FC = () => {
  const [view, setView] = useState<'rally' | 'modes'>('rally');
  const [activeJoinerIdx, setActiveJoinerIdx] = useState<number>(0);

  const joiners = [
    {
      name: 'Joiner #1',
      hero: 'HUNK',
      portrait: '/operativos/character-HUNK-visual.webp',
      skillIcon: '/icons/skill/Icon_Skill_213022.webp',
      skillName: 'La Parca',
      shortEffect: '+25% daño recibido',
      fullEffect: 'Aumenta hasta un +25% el daño que reciben los enemigos contra toda la rally.',
      lvl: 5,
      active: true,
    },
    {
      name: 'Joiner #2',
      hero: 'Ada (RE4)',
      portrait: '/operativos/character-AdaRE4-visual.webp',
      skillIcon: '/icons/skill/Icon_Skill_213021.webp',
      skillName: 'Carga extra',
      shortEffect: '+30% daño (20% prob)',
      fullEffect: 'Otorga hasta 20% de probabilidad de aumentar un +30% el daño infligido.',
      lvl: 5,
      active: true,
    },
    {
      name: 'Joiner #3',
      hero: 'BSAA Chris',
      portrait: '/operativos/character-BsaaChrisRedfield-visual.webp',
      skillIcon: '/icons/skill/Icon_Skill_213017.webp',
      skillName: 'Potencia de Fuego',
      shortEffect: '+Penetración escuadrón',
      fullEffect: 'Aumenta la Penetración de todo el escuadrón aliado durante el combate.',
      lvl: 5,
      active: true,
    },
    {
      name: 'Joiner #4',
      hero: 'Wesker',
      portrait: '/operativos/character-AlbertWesker-visual.webp',
      skillIcon: '/icons/skill/Icon_Skill_213019.webp',
      skillName: 'Control absoluto',
      shortEffect: 'Buff combate (25% prob)',
      fullEffect: '25% de probabilidad en combate de potenciar el rendimiento de toda la rally.',
      lvl: 5,
      active: true,
    },
  ];

  const selectedJoiner = joiners[activeJoinerIdx] || joiners[0];

  const modes = [
    { mode: 'PvP · Atacante', wounded: '10%', dead: '35%', tone: 'border-red-500/40 bg-red-950/30', deadColor: 'text-red-400' },
    { mode: 'PvP · Defensor', wounded: '35%', dead: '0%*', tone: 'border-emerald-500/35 bg-emerald-950/20', deadColor: 'text-emerald-300' },
    { mode: 'Lab. Vacunas', wounded: '30–45%', dead: '0%', tone: 'border-cyan-500/35 bg-cyan-950/20', deadColor: 'text-emerald-300' },
    { mode: 'Guerra Hierbas', wounded: '35%', dead: '0%', tone: 'border-emerald-500/35 bg-emerald-950/20', deadColor: 'text-emerald-300' },
    { mode: 'PvE / Def. Alianza', wounded: '0.2%', dead: '0%', tone: 'border-blue-500/35 bg-blue-950/20', deadColor: 'text-emerald-300' },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-gradient-to-br from-[#110817] via-[#09090d] to-[#050507] shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/65 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setView('rally')}
            className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
              view === 'rally'
                ? 'bg-purple-600 text-white'
                : 'bg-white/[0.05] text-gray-400 hover:text-white'
            }`}
          >
            1. Top-4 Joiners (1.ª Habilidad)
          </button>
          <button
            type="button"
            onClick={() => setView('modes')}
            className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
              view === 'modes'
                ? 'bg-red-600 text-white'
                : 'bg-white/[0.05] text-gray-400 hover:text-white'
            }`}
          >
            2. Heridos vs Muertes por Modo
          </button>
        </div>
        <span className="font-mono text-[10px] text-purple-300/90">
          {view === 'rally' ? 'Toca un héroe para ver su 1.ª habilidad' : 'Hospital y bajas oficiales'}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {view === 'rally' ? (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {joiners.map((j, idx) => {
                const isSel = activeJoinerIdx === idx;
                return (
                  <button
                    key={j.name}
                    type="button"
                    onClick={() => setActiveJoinerIdx(idx)}
                    className={`group relative overflow-hidden rounded-xl border p-2.5 text-center cursor-pointer transition-all ${
                      isSel
                        ? 'border-emerald-400 bg-emerald-950/40 shadow-[0_0_20px_rgba(16,185,129,0.28)]'
                        : 'border-emerald-500/35 bg-emerald-950/15 hover:border-emerald-400/70'
                    }`}
                  >
                    {/* Hero portrait + Slot 0 Skill Icon */}
                    <div className="relative mx-auto w-14 h-14 mb-1.5">
                      <img
                        src={j.portrait}
                        alt={j.hero}
                        className="w-14 h-14 rounded-xl object-cover object-top border border-white/15 bg-black/60"
                      />
                      <img
                        src={j.skillIcon}
                        alt={j.skillName}
                        className="w-7 h-7 rounded-full object-contain bg-black border-2 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.65)] absolute -bottom-1.5 -right-1.5"
                      />
                    </div>
                    <div className="font-mono text-[9px] uppercase text-emerald-300/90 font-bold">{j.name}</div>
                    <div className="font-bebas text-lg text-white leading-tight">{j.hero}</div>
                    <div className="font-mono text-[9px] text-amber-300 truncate mt-0.5">{j.skillName}</div>
                    <div className="font-mono text-[9px] font-bold text-emerald-300 mt-0.5">
                      1.ª Hab. Nv.{j.lvl} ✓
                    </div>
                  </button>
                );
              })}

              {/* Joiners #5-15 excluded */}
              <div className="col-span-2 sm:col-span-1 rounded-xl border border-white/10 bg-black/50 p-2.5 text-center flex flex-col items-center justify-center opacity-55">
                <div className="w-11 h-11 rounded-full bg-white/[0.04] border border-dashed border-gray-600 flex items-center justify-center font-mono text-xs text-gray-400 mb-1.5">
                  +11
                </div>
                <div className="font-mono text-[9px] uppercase text-gray-400">Joiners #5–15</div>
                <div className="font-bebas text-base text-gray-300 leading-tight mt-0.5">Otros 11</div>
                <div className="font-mono text-[9px] font-bold text-gray-500 mt-1">
                  Habilidad NO suma ✕
                </div>
              </div>
            </div>

            {/* Selected Joiner Detail Bar */}
            <div className="rounded-xl bg-black/65 border border-emerald-500/30 p-3 flex items-center gap-3">
              <img
                src={selectedJoiner.skillIcon}
                alt={selectedJoiner.skillName}
                className="w-11 h-11 rounded-full object-contain bg-black border border-emerald-400/60 shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.45)]"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bebas text-lg text-white leading-none">
                    {selectedJoiner.hero} — {selectedJoiner.skillName}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 font-mono text-[9px] font-bold text-emerald-300">
                    1.ª Habilidad de Campo (Slot 0)
                  </span>
                </div>
                <p className="text-xs text-gray-300 font-inter mt-1 leading-snug">
                  {selectedJoiner.fullEffect}
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-300 font-inter leading-relaxed">
              En una Rally de hasta <strong className="text-white">15 personas</strong>, el motor solo activa la{' '}
              <strong className="text-emerald-300">1.ª habilidad de campo</strong> de los{' '}
              <strong className="text-emerald-300">4 miembros con mayor nivel de habilidad</strong>. Y recuerda: aunque se llene rápido, la rally espera a que{' '}
              <strong className="text-amber-300">todas las marchas lleguen a la base del líder</strong> antes de salir.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {modes.map((m) => (
                <div key={m.mode} className={`rounded-xl border p-2.5 ${m.tone}`}>
                  <div className="font-mono text-[10px] font-bold text-white mb-1">{m.mode}</div>
                  <div className="font-mono text-[10px] text-amber-300 flex items-center gap-1">
                    <img src="/edificios/UI_L_Hospital_01.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                    <span>Heridos: {m.wounded}</span>
                  </div>
                  <div className={`font-mono text-xs font-bold mt-0.5 ${m.deadColor}`}>Muertes: {m.dead}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-400 font-mono">
              * En PvP Defensa las muertes son 0% siempre que tu hospital tenga capacidad libre.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   SCENE 1B: MAPA ISOMÉTRICO DE INVOCACIÓN (4x4, ZONA ROJA ~14x14 Y ANILLO RALLY)
   ============================================================================ */
const MortemSpawnZoneScene: React.FC = () => {
  const { animationsEnabled } = useMotion();
  const [step, setStep] = useState<'summon' | 'redzone' | 'rally'>('redzone');

  // Isometric diamond helper centered at (320, 175), tile half-width=20, half-height=11
  const isoPoint = (gx: number, gy: number) => ({
    x: 320 + (gx - gy) * 20,
    y: 175 + (gx + gy) * 11,
  });

  const diamondPath = (cx: number, cy: number, radius: number) => {
    const top = isoPoint(cx - radius, cy - radius);
    const right = isoPoint(cx + radius, cy - radius);
    const bottom = isoPoint(cx + radius, cy + radius);
    const left = isoPoint(cx - radius, cy + radius);
    return `M ${top.x} ${top.y} L ${right.x} ${right.y} L ${bottom.x} ${bottom.y} L ${left.x} ${left.y} Z`;
  };

  // Bases positioned right on the outer edge of the red zone (radius 7)
  const allyRingBases = [
    { id: 'leader', gx: -8.3, gy: 1.5, label: 'Líder Rally ★', isLeader: true },
    { id: 'a1', gx: -8.4, gy: -1.4, label: 'Aliado', isLeader: false },
    { id: 'a2', gx: -8.3, gy: 4.3, label: 'Aliado', isLeader: false },
    { id: 'a3', gx: -5.4, gy: 8.2, label: 'Aliado', isLeader: false },
    { id: 'a4', gx: -2.0, gy: 8.4, label: 'Aliado', isLeader: false },
    { id: 'a5', gx: 1.8, gy: 8.3, label: 'Aliado', isLeader: false },
  ];

  const farAlly = { gx: 8.8, gy: 6.2 };
  const leaderPos = isoPoint(-8.3, 1.5);
  const bossPos = isoPoint(0, 0);
  const farPos = isoPoint(farAlly.gx, farAlly.gy);

  return (
    <div className="rounded-2xl overflow-hidden border border-red-500/35 bg-gradient-to-br from-[#140709] via-[#09090d] to-[#050507] shadow-[0_16px_45px_rgba(0,0,0,0.72)]">
      {/* Top Interactive Step Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-black/70 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'summon' as const, label: '1. Invocar (4×4)' },
            { id: 'redzone' as const, label: '2. Zona Roja (~14×14)' },
            { id: 'rally' as const, label: '3. Anillo de Rally' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStep(tab.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase font-bold cursor-pointer transition-all ${
                step === tab.id
                  ? tab.id === 'summon'
                    ? 'bg-emerald-600 text-white shadow-[0_0_14px_rgba(16,185,129,0.45)]'
                    : tab.id === 'redzone'
                    ? 'bg-red-600 text-white shadow-[0_0_14px_rgba(239,68,68,0.45)]'
                    : 'bg-amber-500 text-black shadow-[0_0_14px_rgba(245,158,11,0.5)]'
                  : 'bg-white/[0.05] text-gray-400 hover:text-white'
              }`}
            >
              <MapPin size={11} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <span className="font-mono text-[10px] text-amber-300 font-bold">
          {step === 'summon'
            ? 'Terreno despejado'
            : step === 'redzone'
            ? 'Prep: 3:00 · Pelea: 30:00'
            : 'Viaje mín: ~24–25s'}
        </span>
      </div>

      {/* Isometric Tactical Map + Live Mortem 2.5D Spine */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[260px] max-h-[390px] bg-[radial-gradient(circle_at_50%_48%,rgba(127,29,29,0.22),rgba(7,8,11,0.98)_72%)] overflow-hidden">
        {/* Isometric Grid SVG */}
        <svg
          viewBox="0 0 640 360"
          className="absolute inset-0 w-full h-full select-none pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Outer playable terrain diamond */}
          <path
            d={diamondPath(0, 0, 11)}
            fill="rgba(255,255,255,0.015)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Isometric grid lines */}
          {Array.from({ length: 15 }, (_, i) => i - 7).map((idx) => {
            const a1 = isoPoint(idx, -7);
            const a2 = isoPoint(idx, 7);
            const b1 = isoPoint(-7, idx);
            const b2 = isoPoint(7, idx);
            return (
              <g key={idx}>
                <line
                  x1={a1.x}
                  y1={a1.y}
                  x2={a2.x}
                  y2={a2.y}
                  stroke={step === 'redzone' || step === 'rally' ? 'rgba(239,68,68,0.28)' : 'rgba(255,255,255,0.09)'}
                  strokeWidth="1"
                />
                <line
                  x1={b1.x}
                  y1={b1.y}
                  x2={b2.x}
                  y2={b2.y}
                  stroke={step === 'redzone' || step === 'rally' ? 'rgba(239,68,68,0.28)' : 'rgba(255,255,255,0.09)'}
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Prohibited Red Zone (~14x14 diamond = 5-tile margin around 4x4 boss) */}
          {(step === 'redzone' || step === 'rally') && (
            <>
              <path
                d={diamondPath(0, 0, 7)}
                fill="rgba(220,38,38,0.22)"
                stroke="rgba(248,113,113,0.8)"
                strokeWidth="2"
              />
              {/* Optimal teleport edge glow just outside red border */}
              <path
                d={diamondPath(0, 0, 8.2)}
                fill="none"
                stroke="rgba(52,211,153,0.45)"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
            </>
          )}

          {/* 4x4 Green Summon Footprint */}
          <path
            d={diamondPath(0, 0, 2)}
            fill={step === 'summon' ? 'rgba(34,197,94,0.34)' : 'rgba(239,68,68,0.22)'}
            stroke={step === 'summon' ? '#4ade80' : '#f87171'}
            strokeWidth="2"
          />

          {/* Red pulsing halo under Mortem */}
          {(step === 'redzone' || step === 'rally') && (
            <ellipse
              cx={bossPos.x}
              cy={bossPos.y + 4}
              rx="64"
              ry="34"
              fill="rgba(239,68,68,0.18)"
              stroke="rgba(248,113,113,0.85)"
              strokeWidth="2"
            />
          )}

          {/* Step 1: Real Game Sprites of Obstacles blocking bad spawn spots */}
          {step === 'summon' && (
            <>
              {[
                { gx: 4.6, gy: -4.2, label: 'Torre Alianza', img: '/guias/motion/FM_AllyTower_01.webp', size: 44 },
                { gx: 5.4, gy: 2.8, label: 'Fábrica Alianza', img: '/guias/motion/FM_Ally_Metal.webp', size: 48 },
                { gx: -5.2, gy: -3.6, label: 'Inst. Combustible', img: '/guias/motion/FM_Ally_Oil.webp', size: 46 },
              ].map((obs) => {
                const p = isoPoint(obs.gx, obs.gy);
                return (
                  <g key={obs.label}>
                    <path
                      d={diamondPath(obs.gx, obs.gy, 1.15)}
                      fill="rgba(239,68,68,0.28)"
                      stroke="#f87171"
                      strokeWidth="1.2"
                    />
                    <image
                      href={obs.img}
                      x={p.x - obs.size / 2}
                      y={p.y - obs.size * 0.72}
                      width={obs.size}
                      height={obs.size}
                      preserveAspectRatio="xMidYMid meet"
                    />
                    <rect
                      x={p.x - 42}
                      y={p.y + 11}
                      width="84"
                      height="14"
                      rx="3"
                      fill="rgba(0,0,0,0.82)"
                      stroke="rgba(248,113,113,0.55)"
                      strokeWidth="0.8"
                    />
                    <text
                      x={p.x}
                      y={p.y + 21}
                      textAnchor="middle"
                      fill="#fecaca"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      ✕ {obs.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}

          {/* Step 2: Blocked teleport inside red zone vs Allowed edge (with real Mansion sprites) */}
          {step === 'redzone' && (() => {
            const badP = isoPoint(-3.5, 3.2);
            const goodP = isoPoint(-8.2, 2.2);
            return (
              <>
                <g opacity="0.65">
                  <image
                    href="/edificios/UI_L_Headquarter_01.webp"
                    x={badP.x - 20}
                    y={badP.y - 26}
                    width="40"
                    height="40"
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <circle cx={badP.x + 14} cy={badP.y - 14} r="8" fill="#dc2626" stroke="#fecaca" strokeWidth="1.2" />
                  <text x={badP.x + 14} y={badP.y - 11} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">✕</text>
                  <rect x={badP.x - 50} y={badP.y + 14} width="100" height="15" rx="3" fill="rgba(0,0,0,0.85)" stroke="#f87171" strokeWidth="0.8" />
                  <text x={badP.x} y={badP.y + 24} textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                    Bloqueado (Rojo)
                  </text>
                </g>
                <g>
                  <image
                    href="/edificios/UI_L_Headquarter_01.webp"
                    x={goodP.x - 22}
                    y={goodP.y - 28}
                    width="44"
                    height="44"
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <circle cx={goodP.x + 16} cy={goodP.y - 16} r="9" fill="#059669" stroke="#a7f3d0" strokeWidth="1.3" />
                  <text x={goodP.x + 16} y={goodP.y - 13} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">✓</text>
                  <line
                    x1={goodP.x + 18}
                    y1={goodP.y - 6}
                    x2={bossPos.x - 28}
                    y2={bossPos.y + 6}
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <rect x={(goodP.x + bossPos.x) / 2 - 46} y={(goodP.y + bossPos.y) / 2 - 14} width="92" height="17" rx="4" fill="rgba(0,0,0,0.88)" stroke="#38bdf8" strokeWidth="1" />
                  <text x={(goodP.x + bossPos.x) / 2} y={(goodP.y + bossPos.y) / 2 - 2} textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="monospace" fontWeight="700">
                    ~24–25s ida/vuelta
                  </text>
                </g>
              </>
            );
          })()}

          {/* Step 3: Alliance Hive Ring + Rally Leader + Pizza Effect (with real HQ sprites) */}
          {step === 'rally' && (
            <>
              {/* Fast join lines to Rally Leader */}
              {allyRingBases
                .filter((b) => !b.isLeader)
                .map((b) => {
                  const bp = isoPoint(b.gx, b.gy);
                  return (
                    <line
                      key={`line-${b.id}`}
                      x1={bp.x}
                      y1={bp.y}
                      x2={leaderPos.x}
                      y2={leaderPos.y}
                      stroke="#34d399"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                  );
                })}

              {/* Leader Rally launch line to Mortem */}
              <line
                x1={leaderPos.x}
                y1={leaderPos.y}
                x2={bossPos.x - 22}
                y2={bossPos.y + 4}
                stroke="#f59e0b"
                strokeWidth="3"
                strokeDasharray="7 4"
              />

              {/* Slow far ally delaying the whole rally */}
              <line
                x1={farPos.x}
                y1={farPos.y}
                x2={leaderPos.x}
                y2={leaderPos.y}
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <image
                href="/edificios/UI_L_Headquarter_01.webp"
                x={farPos.x - 16}
                y={farPos.y - 22}
                width="32"
                height="32"
                preserveAspectRatio="xMidYMid meet"
              />
              <rect x={farPos.x - 54} y={farPos.y + 11} width="108" height="15" rx="3" fill="rgba(0,0,0,0.86)" stroke="#f87171" strokeWidth="0.8" />
              <text x={farPos.x} y={farPos.y + 21} textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                ! Lejos = frena rally
              </text>

              {/* Ring Bases with real Mansion/HQ sprites */}
              {allyRingBases.map((b) => {
                const p = isoPoint(b.gx, b.gy);
                const sz = b.isLeader ? 42 : 30;
                return (
                  <g key={b.id}>
                    <image
                      href={b.isLeader ? '/guias/motion/FM_AllyHQ_01.webp' : '/edificios/UI_L_Headquarter_01.webp'}
                      x={p.x - sz / 2}
                      y={p.y - sz * 0.65}
                      width={sz}
                      height={sz}
                      preserveAspectRatio="xMidYMid meet"
                    />
                    {b.isLeader && (
                      <>
                        <rect x={p.x - 36} y={p.y - 38} width="72" height="15" rx="3" fill="rgba(180,83,9,0.92)" stroke="#fbbf24" strokeWidth="1" />
                        <text
                          x={p.x}
                          y={p.y - 28}
                          textAnchor="middle"
                          fill="#fef3c7"
                          fontSize="8.5"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          ★ Líder Rally
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </>
          )}
        </svg>

        {/* Live 2.5D Spine Mortem Positioned Exactly on Center 4x4 Tile */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center -translate-y-4 sm:-translate-y-5">
          <div className="w-36 h-36 sm:w-48 sm:h-48 flex items-center justify-center drop-shadow-[0_10px_24px_rgba(239,68,68,0.55)]">
            <Suspense
              fallback={
                <img
                  src="/guias/Mortem_Form2.webp"
                  alt="Mortem"
                  className="w-28 h-28 sm:w-36 sm:h-36 object-contain"
                />
              }
            >
              <Spine2DViewer
                frameless
                skelUrl="/spine/mortem/mortem.skel"
                atlasUrl="/spine/mortem/mortem.atlas"
                animation="000_Idle"
                scale={1.15}
                title="Mortem 2.5D"
                fallbackSrc="/guias/Mortem_Form2.webp"
                fallbackClassName="w-28 h-28 sm:w-36 sm:h-36 object-contain"
              />
            </Suspense>
          </div>
        </div>

        {/* Floating In-Game Style Badge */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-black/85 border border-white/15 backdrop-blur-md">
          <span
            className={`w-2 h-2 rounded-full ${
              animationsEnabled ? 'animate-pulse' : ''
            } ${
              step === 'summon'
                ? 'bg-emerald-400'
                : step === 'redzone'
                ? 'bg-red-500'
                : 'bg-amber-400'
            }`}
          />
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white whitespace-nowrap">
            {step === 'summon'
              ? 'Huella Verde 4×4 · Invocar en claro libre'
              : step === 'redzone'
              ? 'Mortem · Zona Roja ~14×14 · El combate comienza en: 00:02:36'
              : 'Líder en borde rojo + Aliados pegados = Rally instantánea'}
          </span>
        </div>
      </div>

      {/* Explanatory Footer */}
      <div className="p-3.5 sm:p-4 bg-black/60 border-t border-white/[0.08] text-xs font-inter text-gray-200 leading-relaxed">
        {step === 'summon' && (
          <>
            <strong className="text-emerald-300">PASO 1 · INVOCAR EN CLARO DESPEJADO:</strong> El R4/R5 coloca el cuadro verde de <strong>4×4</strong> lejos de torres, fábricas, laboratorios y nodos de farmeo para dejar libre el borde exterior donde se teletransportará toda la alianza.
          </>
        )}
        {step === 'redzone' && (
          <>
            <strong className="text-red-300">PASO 2 · ZONA ROJA PROHIBIDA (~14×14):</strong> Al invocarlo, Mortem bloquea <strong>5 casillas de margen</strong> alrededor. Nadie puede trasladar su base dentro del área roja: colócate <strong>justo tocando la línea roja exterior</strong> para lograr el viaje mínimo de <strong>~24–25 segundos</strong>.
          </>
        )}
        {step === 'rally' && (
          <>
            <strong className="text-amber-300">PASO 3 · ANILLO JUNTO AL LÍDER DE RALLY:</strong> Aunque la rally se llene rápido (6–8 cuentas altas llenan ~1.2M), el líder <strong>no sale hasta que todas las marchas unidas lleguen a su base</strong>. Si alguien se une desde lejos, frena a todo el clan. ¡Pégate al líder!
          </>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   DISPATCHER COMPONENT
   ============================================================================ */
export const GuideMotionVisual: React.FC<{ sceneId: GuideSceneId }> = ({ sceneId }) => {
  switch (sceneId) {
    case 'mortem-prep-convoy':
      return <MortemPrepConvoyScene />;
    case 'mortem-spawn-zone':
      return <MortemSpawnZoneScene />;
    case 'mortem-shield-groggy':
      return <MortemShieldGroggyScene />;
    case 'mortem-troop-ratio':
      return <MortemTroopRatioScene />;
    case 'mortem-villains-combo':
      return <MortemVillainsComboScene />;
    case 'combat-triangle-sim':
      return <CombatTriangleScene />;
    case 'combat-n06-curve':
      return <CombatN06CurveScene />;
    case 'combat-rally-top4':
      return <CombatRallyTop4Scene />;
    default:
      return null;
  }
};

export default GuideMotionVisual;
