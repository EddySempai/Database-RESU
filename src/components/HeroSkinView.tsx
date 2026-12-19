import React, { useMemo, useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Sparkles,
  Swords,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Box,
  EyeOff,
  Image as ImageIcon,
  Layers,
} from 'lucide-react';
import {
  calculateSkinUpgradeCost,
  getHeroSkinMeta,
  SKIN_LEVEL_DATA,
  SKIN_UNLOCK_COST_COINS,
} from '../data/heroSkins';
import { AnimatedNumber, SpotlightCard, TacticalReveal, TACTICAL_SPRING } from './MotionPrimitives';

const Skin3DViewer = React.lazy(() => import('./Skin3DViewer'));
const Spine2DViewer = React.lazy(() => import('./Spine2DViewer'));

type ViewMode = '25d' | '3d' | 'art';

interface HeroSkinViewProps {
  heroId: string;
}

const MILESTONE_LEVELS = [1, 25, 50, 75, 100] as const;

const HeroSkinView: React.FC<HeroSkinViewProps> = ({ heroId }) => {
  const { i18n, t } = useTranslation();
  const skinMeta = getHeroSkinMeta(heroId);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [targetLevel, setTargetLevel] = useState<number>(100);
  const [includeUnlock, setIncludeUnlock] = useState<boolean>(false);

  const defaultMode: ViewMode = skinMeta?.spine2d
    ? '25d'
    : skinMeta?.model3dUrl
    ? '3d'
    : 'art';
  const [viewMode, setViewMode] = useState<ViewMode>(defaultMode);

  useEffect(() => {
    setViewMode(
      skinMeta?.spine2d ? '25d' : skinMeta?.model3dUrl ? '3d' : 'art'
    );
  }, [heroId, skinMeta?.spine2d, skinMeta?.model3dUrl]);

  const lang = i18n.language || 'es';
  const isEn = lang.startsWith('en');
  const isJa = lang.startsWith('ja');

  const calc = useMemo(
    () => calculateSkinUpgradeCost(currentLevel, targetLevel),
    [currentLevel, targetLevel]
  );

  if (!skinMeta) return null;

  const skinTitle = isJa ? skinMeta.nameJa : isEn ? skinMeta.nameEn : skinMeta.nameEs;
  const skinDesc = isJa ? skinMeta.descJa : isEn ? skinMeta.descEn : skinMeta.descEs;
  const totalCoins = calc.coins + (includeUnlock ? SKIN_UNLOCK_COST_COINS : 0);

  const allModes: { id: ViewMode; label: string; icon: React.ReactNode; available: boolean }[] = [
    {
      id: '25d',
      label: isJa ? '2.5D ライブ' : isEn ? '2.5D Live' : '2.5D En Vivo',
      icon: <Sparkles size={13} />,
      available: Boolean(skinMeta.spine2d),
    },
    {
      id: '3d',
      label: isJa ? '3D モデル' : isEn ? '3D Model' : 'Modelo 3D',
      icon: <Box size={13} />,
      available: Boolean(skinMeta.model3dUrl),
    },
    {
      id: 'art',
      label: isJa ? 'イラスト' : isEn ? 'Artwork' : 'Retrato',
      icon: <ImageIcon size={13} />,
      available: true,
    },
  ];
  const modeOptions = allModes.filter((m) => m.available);

  return (
    <div id="hero-skin-section" className="scroll-mt-28">
      <TacticalReveal
        accentLine="amber"
        className="mb-8 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#130f08] via-[#09090d] to-[#050507] p-4 sm:p-6 shadow-[0_12px_45px_rgba(0,0,0,0.65)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: LIVE 2.5D / 3D SHOWCASE STAGE */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {/* Segmented Mode Switcher (2.5D / 3D / Artwork) */}
            <div className="relative isolate flex items-center justify-between gap-1 p-1 rounded-xl bg-black/80 border border-white/[0.08]">
              {modeOptions.map((opt) => {
                const active = viewMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setViewMode(opt.id)}
                    className={`relative flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg font-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
                      active ? 'text-white font-bold' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`skin-view-pill-${heroId}`}
                        transition={TACTICAL_SPRING}
                        className={`absolute inset-0 rounded-lg z-0 border ${
                          opt.id === '25d'
                            ? 'bg-gradient-to-r from-purple-600/90 to-fuchsia-600/85 border-purple-300/50 shadow-[0_0_16px_rgba(168,85,247,0.45)]'
                            : opt.id === '3d'
                            ? 'bg-gradient-to-r from-amber-600/95 to-yellow-600/90 border-amber-300/50 shadow-[0_0_16px_rgba(245,158,11,0.45)]'
                            : 'bg-white/15 border-white/25'
                        }`}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {opt.icon}
                      <span>{opt.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Showcase Viewport */}
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/25 bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.14)_0%,rgba(12,10,16,0.96)_62%,#050507_100%)] min-h-[400px] sm:min-h-[450px] flex items-center justify-center">
              {/* Top-left Status Badge Overlay */}
              <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5 pointer-events-none">
                {skinMeta.isActive ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-emerald-400/45 text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                    <CheckCircle2 size={11} />
                    {isJa ? '実装済み' : isEn ? 'Active' : 'Activa'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-rose-500/50 text-[10px] font-mono uppercase tracking-wider text-rose-300 font-bold">
                    <Lock size={11} />
                    {isJa ? '未実装' : isEn ? 'Unreleased' : 'Sin Activar'}
                  </span>
                )}
                {skinMeta.devOnly && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-950/85 backdrop-blur-md border border-purple-400/60 text-[10px] font-mono uppercase tracking-wider text-purple-200 font-bold">
                    <EyeOff size={11} />
                    Local
                  </span>
                )}
              </div>

              {viewMode === '25d' && skinMeta.spine2d ? (
                <div className="w-full h-[400px] sm:h-[450px] p-2">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-purple-300">
                        {isJa ? '2.5D 読み込み中...' : isEn ? 'Loading 2.5D Spine...' : 'Cargando animación 2.5D...'}
                      </div>
                    }
                  >
                    <Spine2DViewer
                      frameless
                      skelUrl={skinMeta.spine2d.skelUrl}
                      atlasUrl={skinMeta.spine2d.atlasUrl}
                      animation={skinMeta.spine2d.animation}
                      title={skinTitle}
                      fallbackSrc={skinMeta.portrait}
                      fallbackOnErrorSrc={skinMeta.bustPortrait}
                      fallbackClassName="h-[340px] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)]"
                    />
                  </Suspense>
                </div>
              ) : viewMode === '3d' && skinMeta.model3dUrl ? (
                <div className="w-full">
                  <Suspense
                    fallback={
                      <div className="h-[400px] sm:h-[450px] flex items-center justify-center font-mono text-xs text-amber-300">
                        {isJa ? '3D 初期化中...' : isEn ? 'Initializing 3D viewer...' : 'Inicializando visor 3D...'}
                      </div>
                    }
                  >
                    <Skin3DViewer
                      modelUrl={skinMeta.model3dUrl}
                      posterUrl={skinMeta.portrait}
                      title={skinTitle}
                    />
                  </Suspense>
                </div>
              ) : (
                <div className="w-full h-[400px] sm:h-[450px] flex items-center justify-center p-6">
                  <img
                    src={skinMeta.portrait}
                    alt={skinTitle}
                    onError={(e) => {
                      e.currentTarget.src = skinMeta.bustPortrait;
                    }}
                    className="max-h-[380px] w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.9)]"
                  />
                </div>
              )}
            </div>

            {/* Quick Summary Strip under Stage */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-black/55 border border-amber-500/20 px-3 py-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase text-gray-400">
                  {isJa ? '解放コスト' : isEn ? 'Unlock' : 'Desbloqueo'}
                </span>
                <span className="font-mono text-xs font-bold text-amber-300 tabular-nums">
                  {SKIN_UNLOCK_COST_COINS.toLocaleString()} {isJa ? 'コイン' : isEn ? 'Coins' : 'Monedas'}
                </span>
              </div>
              <div className="rounded-xl bg-black/55 border border-emerald-500/20 px-3 py-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase text-gray-400">
                  {isJa ? '最大バフ' : isEn ? 'Max Buff' : 'Buff Máx.'}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-300 tabular-nums">
                  +5% ➔ +50% ATK
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SKIN DATA & UPGRADE CALCULATOR */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Title & Description */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                    <Sparkles size={11} />
                    {t('op_detail.skin_badge', 'Aspecto Oficial · 100 Niveles')}
                  </span>
                </div>
                <h3 className="font-bebas text-3xl sm:text-4xl tracking-wider text-white leading-none">
                  {skinTitle}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1.5 leading-relaxed">
                  {skinDesc}
                </p>
              </div>

              {/* Quick Range Presets */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {[
                  { label: '1 ➔ 25', from: 1, to: 25 },
                  { label: '1 ➔ 50', from: 1, to: 50 },
                  { label: '50 ➔ 100', from: 50, to: 100 },
                  { label: '1 ➔ 100', from: 1, to: 100 },
                ].map((preset) => {
                  const isActivePreset = currentLevel === preset.from && targetLevel === preset.to;
                  return (
                    <motion.button
                      key={preset.label}
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      transition={TACTICAL_SPRING}
                      onClick={() => {
                        setCurrentLevel(preset.from);
                        setTargetLevel(preset.to);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors cursor-pointer ${
                        isActivePreset
                          ? 'bg-amber-500/25 border-amber-400 text-amber-200 font-bold'
                          : 'bg-black/60 hover:bg-amber-500/15 border-white/10 hover:border-amber-400/50 text-gray-300'
                      }`}
                    >
                      {preset.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Level Range Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-black/55 border border-white/[0.08] rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-gray-400 uppercase">{t('op_detail.curr_level', 'Nivel Actual')}</span>
                  <span className="text-white font-bold text-sm tabular-nums">Nv. {currentLevel}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={currentLevel}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setCurrentLevel(v);
                    if (targetLevel < v) setTargetLevel(v);
                  }}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-gray-400 mt-2 tabular-nums">
                  <span className="text-emerald-400/90">+{calc.currentAtkPct.toFixed(2)}% ATK</span>
                  <span>{calc.currentBp.toLocaleString()} BP</span>
                </div>
              </div>

              <div className="bg-black/55 border border-amber-500/35 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-amber-400 uppercase">{t('op_detail.target_level', 'Nivel Objetivo')}</span>
                  <span className="text-amber-300 font-bold text-sm tabular-nums">Nv. {targetLevel}</span>
                </div>
                <input
                  type="range"
                  min={currentLevel}
                  max={100}
                  value={targetLevel}
                  onChange={(e) => setTargetLevel(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-amber-200/80 mt-2 tabular-nums">
                  <span className="text-emerald-300 font-semibold">+{calc.targetAtkPct.toFixed(2)}% ATK</span>
                  <span>{calc.targetBp.toLocaleString()} BP</span>
                </div>
              </div>
            </div>

            {/* Optional Unlock Toggle */}
            <label className="inline-flex items-center gap-2.5 self-start px-3 py-1.5 rounded-lg bg-black/50 border border-white/[0.08] hover:border-amber-500/40 cursor-pointer select-none transition-colors">
              <input
                type="checkbox"
                checked={includeUnlock}
                onChange={(e) => setIncludeUnlock(e.target.checked)}
                className="accent-amber-500 w-3.5 h-3.5 cursor-pointer"
              />
              <span className="font-mono text-[11px] text-gray-300">
                {isJa
                  ? `解放コストを含める (+${SKIN_UNLOCK_COST_COINS.toLocaleString()} コイン)`
                  : isEn
                  ? `Include initial unlock (+${SKIN_UNLOCK_COST_COINS.toLocaleString()} Coins)`
                  : `Incluir coste de desbloqueo inicial (+${SKIN_UNLOCK_COST_COINS.toLocaleString()} Monedas)`}
              </span>
            </label>

            {/* 4 Clean KPI Cards (2x2) */}
            <div className="grid grid-cols-2 gap-3">
              <SpotlightCard glowColor="rgba(245, 158, 11, 0.25)" className="p-3.5 rounded-xl bg-neutral-950/90 border border-amber-500/30">
                <div className="flex items-center gap-3">
                  <img
                    src="/recursos/Item_Point_HeroSkin.webp"
                    alt="Skin Coins"
                    className="w-10 h-10 object-contain shrink-0 drop-shadow"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                      {t('op_detail.skin_coins', 'Monedas de Aspecto')}
                    </span>
                    <span className="font-bebas text-2xl sm:text-3xl text-amber-300 tracking-wider leading-none tabular-nums">
                      <AnimatedNumber value={totalCoins} />
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard glowColor="rgba(239, 68, 68, 0.25)" className="p-3.5 rounded-xl bg-neutral-950/90 border border-red-500/30">
                <div className="flex items-center gap-3">
                  <img
                    src="/recursos/contract.webp"
                    alt="Hero Files"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-9 h-9 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                      {t('op_detail.skin_files', 'Archivos de Héroe')}
                    </span>
                    <span className="font-bebas text-2xl sm:text-3xl text-red-400 tracking-wider leading-none tabular-nums">
                      <AnimatedNumber value={calc.files} />
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard glowColor="rgba(16, 185, 129, 0.25)" className="p-3.5 rounded-xl bg-neutral-950/90 border border-emerald-500/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                    <Swords size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                      {t('op_detail.skin_buff_gain', 'Ataque Global Tropas')}
                    </span>
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-bebas text-2xl sm:text-3xl text-emerald-400 tracking-wider leading-none tabular-nums">
                        <AnimatedNumber value={calc.targetAtkPct} decimals={2} prefix="+" suffix="%" />
                      </span>
                      {calc.atkPctGain > 0 && (
                        <span className="text-[10px] font-mono text-emerald-300/90">
                          (+{calc.atkPctGain.toFixed(2)}%)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard glowColor="rgba(6, 182, 212, 0.25)" className="p-3.5 rounded-xl bg-neutral-950/90 border border-cyan-500/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                      {t('op_detail.skin_bp_gain', 'Poder (BP) Ganado')}
                    </span>
                    <span className="font-bebas text-2xl sm:text-3xl text-cyan-300 tracking-wider leading-none tabular-nums">
                      <AnimatedNumber value={calc.bpGain} prefix="+" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* Quick Milestone Reference Bar */}
            <div className="rounded-xl bg-black/50 border border-white/[0.07] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2.5">
                <Layers size={12} className="text-amber-400" />
                <span>
                  {isJa ? '主要レベル帯のステータス' : isEn ? 'Key Level Milestones' : 'Hitos Clave de Progresión'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {MILESTONE_LEVELS.map((lvl) => {
                  const row = SKIN_LEVEL_DATA[lvl - 1];
                  const reached = targetLevel >= lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        if (lvl < currentLevel) setCurrentLevel(lvl);
                        setTargetLevel(lvl);
                      }}
                      className={`rounded-lg px-2 py-2 border text-center cursor-pointer transition-all ${
                        targetLevel === lvl
                          ? 'bg-amber-500/20 border-amber-400/70 text-white'
                          : reached
                          ? 'bg-white/[0.04] border-white/10 text-gray-200 hover:border-amber-500/40'
                          : 'bg-black/40 border-white/[0.05] text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold">Nv. {lvl}</div>
                      <div className="font-mono text-[11px] font-bold text-emerald-400 mt-0.5 tabular-nums">
                        +{row.atkBuffPct.toFixed(0)}%
                      </div>
                      <div className="font-mono text-[9px] text-gray-400 tabular-nums hidden sm:block">
                        {(row.battlePower / 1000).toFixed(0)}k BP
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </TacticalReveal>
    </div>
  );
};

export default HeroSkinView;
