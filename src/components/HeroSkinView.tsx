import React, { useMemo, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles, Swords, ShieldCheck, ArrowRight, Lock, CheckCircle2, Box, EyeOff } from 'lucide-react';
import { calculateSkinUpgradeCost, getHeroSkinMeta } from '../data/heroSkins';
import { AnimatedNumber, SpotlightCard, TacticalReveal, TACTICAL_SPRING } from './MotionPrimitives';

const Skin3DViewer = React.lazy(() => import('./Skin3DViewer'));
const Spine2DViewer = React.lazy(() => import('./Spine2DViewer'));

interface HeroSkinViewProps {
  heroId: string;
}

const HeroSkinView: React.FC<HeroSkinViewProps> = ({ heroId }) => {
  const { i18n, t } = useTranslation();
  const skinMeta = getHeroSkinMeta(heroId);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [targetLevel, setTargetLevel] = useState<number>(100);
  const [show3D, setShow3D] = useState<boolean>(false);
  const [show25D, setShow25D] = useState<boolean>(false);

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

  return (
    <div id="hero-skin-section" className="scroll-mt-28">
    <TacticalReveal accentLine="amber" className="mb-8 rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-950/25 via-[#0a0a0c] to-black p-4 sm:p-6 shadow-[0_0_30px_rgba(245,158,11,0.14)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5 min-w-0">
          <motion.img
            whileHover={{ scale: 1.08, rotate: -2 }}
            transition={TACTICAL_SPRING}
            src={skinMeta.portrait}
            alt={skinTitle}
            onError={(e) => {
              e.currentTarget.src = skinMeta.bustPortrait;
            }}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border bg-black/80 shrink-0 ${
              skinMeta.isActive
                ? 'border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
                : 'border-gray-600/60 grayscale-[35%] opacity-90'
            }`}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                <Sparkles size={11} />
                {t('op_detail.skin_badge', 'Aspecto Oficial (100 Niveles)')}
              </span>
              {skinMeta.isActive ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                  <CheckCircle2 size={11} />
                  {isJa ? '実装済み' : isEn ? 'Active In-Game' : 'Activa en Juego'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950/70 border border-rose-500/50 text-[10px] font-mono uppercase tracking-widest text-rose-300 font-bold">
                  <Lock size={11} />
                  {isJa ? '未実装（近日公開）' : isEn ? 'Not Active Yet' : 'No Activada Aún'}
                </span>
              )}
              {skinMeta.devOnly && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-950/80 border border-purple-400/60 text-[10px] font-mono uppercase tracking-widest text-purple-200 font-bold">
                  <EyeOff size={11} />
                  Solo Vista Local
                </span>
              )}
              <span className="px-2 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 font-bold">
                +5.00% ➔ +50.00% {t('op_detail.skin_all_troops_atk', 'Ataque Todas las Tropas')}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/40 text-[10px] font-mono text-amber-200 font-bold">
                {isJa ? '解放: 2,000コイン' : isEn ? 'Unlock: 2,000 Coins' : 'Desbloqueo: 2,000 Monedas'}
              </span>
              {skinMeta.model3dUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setShow3D((v) => !v);
                    setShow25D(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider font-bold cursor-pointer transition-colors ${
                    show3D
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-amber-500/15 hover:bg-amber-500/30 text-amber-200 border-amber-400/50'
                  }`}
                >
                  <Box size={11} />
                  <span>{show3D ? 'Ocultar 3D' : 'Ver Modelo 3D'}</span>
                </button>
              )}
              {skinMeta.spine2d && (
                <button
                  type="button"
                  onClick={() => {
                    setShow25D((v) => !v);
                    setShow3D(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider font-bold cursor-pointer transition-colors ${
                    show25D
                      ? 'bg-purple-500 text-white border-purple-300'
                      : 'bg-purple-500/15 hover:bg-purple-500/30 text-purple-200 border-purple-400/50'
                  }`}
                >
                  <Sparkles size={11} />
                  <span>{show25D ? 'Ocultar 2.5D' : 'Ver 2.5D (Spine)'}</span>
                </button>
              )}
            </div>
            <h3 className="font-bebas text-2xl sm:text-3xl tracking-wider text-white mt-1 truncate">
              {skinTitle}
            </h3>
            <p className="text-xs text-gray-400 font-inter line-clamp-2">
              {skinDesc}
            </p>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {[
            { label: '1 ➔ 50', from: 1, to: 50 },
            { label: '50 ➔ 100', from: 50, to: 100 },
            { label: '1 ➔ 100', from: 1, to: 100 },
          ].map((preset) => (
            <motion.button
              key={preset.label}
              type="button"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={TACTICAL_SPRING}
              onClick={() => {
                setCurrentLevel(preset.from);
                setTargetLevel(preset.to);
              }}
              className="px-2.5 py-1 rounded bg-black/60 hover:bg-amber-500/20 border border-gray-700 hover:border-amber-400 text-[11px] font-mono text-gray-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              {preset.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Skin Viewer (Lazy-loaded on demand) */}
      {show3D && skinMeta.model3dUrl && (
        <div className="mb-6">
          <Suspense
            fallback={
              <div className="h-[380px] rounded-xl border border-amber-500/25 bg-black/60 flex items-center justify-center font-mono text-xs text-amber-300">
                Inicializando visor 3D...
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
      )}

      {/* Live 2.5D Spine Skin Viewer (Lazy-loaded on demand) */}
      {show25D && skinMeta.spine2d && (
        <div className="mb-6">
          <Suspense
            fallback={
              <div className="h-[420px] rounded-xl border border-purple-500/25 bg-black/60 flex items-center justify-center font-mono text-xs text-purple-300">
                Inicializando animación 2.5D (Spine)...
              </div>
            }
          >
            <Spine2DViewer
              skelUrl={skinMeta.spine2d.skelUrl}
              atlasUrl={skinMeta.spine2d.atlasUrl}
              animation={skinMeta.spine2d.animation}
              title={skinTitle}
            />
          </Suspense>
        </div>
      )}

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="bg-black/50 border border-gray-800 rounded-lg p-3.5">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-gray-400 uppercase">{t('op_detail.curr_level', 'Nivel Actual')}</span>
            <span className="text-white font-bold">Nv. {currentLevel} / 100</span>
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
          <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
            <span>+{calc.currentAtkPct.toFixed(2)}% ATK</span>
            <span>{calc.currentBp.toLocaleString()} BP</span>
          </div>
        </div>

        <div className="bg-black/50 border border-amber-500/30 rounded-lg p-3.5">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-amber-400 uppercase">{t('op_detail.target_level', 'Nivel Objetivo')}</span>
            <span className="text-amber-300 font-bold">Nv. {targetLevel} / 100</span>
          </div>
          <input
            type="range"
            min={currentLevel}
            max={100}
            value={targetLevel}
            onChange={(e) => setTargetLevel(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-amber-300/80 mt-1">
            <span>+{calc.targetAtkPct.toFixed(2)}% ATK</span>
            <span>{calc.targetBp.toLocaleString()} BP</span>
          </div>
        </div>
      </div>

      {/* Results KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SpotlightCard glowColor="rgba(245, 158, 11, 0.25)" className="p-3 rounded-lg bg-neutral-950/90 border border-amber-500/30">
          <div className="flex items-center gap-3">
            <img
              src="/recursos/Item_Point_HeroSkin.webp"
              alt="Skin Coins"
              className="w-9 h-9 object-contain shrink-0 drop-shadow"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                {t('op_detail.skin_coins', 'Monedas de Aspecto')}
              </span>
              <span className="font-bebas text-2xl text-amber-300 tracking-wider leading-none">
                <AnimatedNumber value={calc.coins} />
              </span>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard glowColor="rgba(239, 68, 68, 0.25)" className="p-3 rounded-lg bg-neutral-950/90 border border-red-500/30">
          <div className="flex items-center gap-3">
            <img
              src="/recursos/contract.webp"
              alt="Hero Files"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-8 h-8 object-contain shrink-0"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                {t('op_detail.skin_files', 'Archivos de Héroe')}
              </span>
              <span className="font-bebas text-2xl text-red-400 tracking-wider leading-none">
                <AnimatedNumber value={calc.files} />
              </span>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard glowColor="rgba(16, 185, 129, 0.25)" className="p-3 rounded-lg bg-neutral-950/90 border border-emerald-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
              <Swords size={18} />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                {t('op_detail.skin_buff_gain', 'Ataque Global Tropas')}
              </span>
              <span className="font-bebas text-xl sm:text-2xl text-emerald-400 tracking-wider leading-none flex items-center gap-1">
                <AnimatedNumber value={calc.targetAtkPct} decimals={2} prefix="+" suffix="%" />
                {calc.atkPctGain > 0 && (
                  <span className="text-[10px] font-mono text-emerald-300">(+{calc.atkPctGain.toFixed(2)}%)</span>
                )}
              </span>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard glowColor="rgba(6, 182, 212, 0.25)" className="p-3 rounded-lg bg-neutral-950/90 border border-cyan-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-gray-400 block truncate">
                {t('op_detail.skin_bp_gain', 'Poder (BP) Ganado')}
              </span>
              <span className="font-bebas text-xl sm:text-2xl text-cyan-300 tracking-wider leading-none flex items-center gap-1">
                <AnimatedNumber value={calc.bpGain} prefix="+" />
                <ArrowRight size={12} className="hidden" />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </TacticalReveal>
    </div>
  );
};

export default HeroSkinView;
