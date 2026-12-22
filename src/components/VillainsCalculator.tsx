import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Skull, Flame, Sparkles, Dices, Shield, Swords } from 'lucide-react';
import {
  VILLAINS_DATA,
  AWAKENING_GRADES,
  calculateVillainCost,
  type VillainProfile,
} from '../data/villainsData';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  SpotlightCard,
  TacticalReveal,
  TACTICAL_SPRING,
} from './MotionPrimitives';
import SendToEventButton from './SendToEventButton';

const VillainsCalculator: React.FC = () => {
  const { i18n, t } = useTranslation();
  const lang = i18n.language || 'es';
  const isEn = lang.startsWith('en');
  const isJa = lang.startsWith('ja');

  const [selectedId, setSelectedId] = useState<'krauser' | 'excella' | 'wesker' | 'hunk'>('wesker');
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [targetLevel, setTargetLevel] = useState<number>(100);

  // Awakening Simulator state (Wesker)
  const [awGradeIdx, setAwGradeIdx] = useState<number>(0);
  const [awMode, setAwMode] = useState<'standard' | 'advanced'>('standard');
  const [simRatio, setSimRatio] = useState<number>(0);
  const [simLog, setSimLog] = useState<string>('');
  const [simOutcome, setSimOutcome] = useState<'up' | 'down' | 'same'>('same');
  const [simRollTick, setSimRollTick] = useState<number>(0);

  const villain: VillainProfile = useMemo(
    () => VILLAINS_DATA.find((v) => v.id === selectedId) ?? VILLAINS_DATA[2],
    [selectedId]
  );

  const handleSelectVillain = (id: 'krauser' | 'excella' | 'wesker' | 'hunk') => {
    const next = VILLAINS_DATA.find((v) => v.id === id) ?? VILLAINS_DATA[0];
    setSelectedId(id);
    setCurrentLevel(1);
    setTargetLevel(next.maxLevel);
  };

  const cost = useMemo(
    () => calculateVillainCost(villain.id, currentLevel, targetLevel),
    [villain.id, currentLevel, targetLevel]
  );

  const curRow = villain.levels[Math.max(0, Math.min(villain.levels.length - 1, currentLevel - 1))];
  const tgtRow = villain.levels[Math.max(0, Math.min(villain.levels.length - 1, targetLevel - 1))];

  const currentSkillLvl = Math.floor(Math.min(villain.maxLevel, currentLevel) / 10);
  const targetSkillLvl = Math.floor(Math.min(villain.maxLevel, targetLevel) / 10);
  const tgtSkill = villain.skills.find((s) => s.level === targetSkillLvl);

  const abilityName = isJa ? villain.abilityJa : isEn ? villain.abilityEn : villain.abilityEs;
  const awGrade = AWAKENING_GRADES[awGradeIdx] ?? AWAKENING_GRADES[0];

  const simulateAwakeningRoll = () => {
    const probs = awMode === 'standard' ? awGrade.standard : awGrade.advanced;
    const roll = Math.random() * 100;
    const maxCap = awGrade.growthCapRatioPct;
    let delta = 0;
    let label = '';
    if (roll < probs.increase) {
      delta = awMode === 'advanced' ? Number((Math.random() * 4 + 2).toFixed(1)) : Number((Math.random() * 2.5 + 1).toFixed(1));
      label = t('villains.sim_up', '▲ Sube');
      setSimOutcome('up');
    } else if (roll < probs.increase + probs.decrease) {
      delta = -Number((Math.random() * 2.5 + 0.5).toFixed(1));
      label = t('villains.sim_down', '▼ Baja');
      setSimOutcome('down');
    } else {
      label = t('villains.sim_same', '= Sin cambio');
      setSimOutcome('same');
    }
    const nextVal = Math.max(0, Math.min(maxCap, Number((simRatio + delta).toFixed(1))));
    setSimRatio(nextVal);
    setSimLog(`${label} (${delta >= 0 ? `+${delta}` : delta}%) ➔ ${nextVal}% / ${maxCap}%`);
    setSimRollTick((prev) => prev + 1);
  };

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-0 mt-6 sm:mt-8 mb-16 relative z-10 w-full">
      <TacticalReveal accentLine="red" className="bg-[#0a0a0c]/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 md:p-8 border border-red-900/40 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-red-800/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="mb-6 pb-4 border-b border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-red-400 bg-red-950/50 border border-red-700/40 px-2.5 py-0.5 rounded-full mb-2">
              <Skull size={12} /> {t('villains.badge', 'Ruinas & Villanos Maestros v1.12')}
            </span>
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider">
              {t('villains.title', 'CALCULADORA DE VILLANOS Y DESPERTAR')}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            <SendToEventButton
              size="sm"
              targets={[
                {
                  mode: 'as',
                  day: 6,
                  detailEs: `Pociones I/II/III (${villain.name})`,
                  detailEn: `Potions I/II/III (${villain.name})`,
                  detailJa: `突破ポーション I/II/III (${villain.name})`,
                  entries: {
                    d6_potion_1: cost.drug1,
                    d6_potion_2: cost.drug2,
                    d6_potion_3: cost.drug3,
                  },
                },
                {
                  mode: 'svs',
                  day: 3,
                  detailEs: `Pociones I/II/III (${villain.name})`,
                  detailEn: `Potions I/II/III (${villain.name})`,
                  detailJa: `突破ポーション I/II/III (${villain.name})`,
                  entries: {
                    svs_d3_potion_1: cost.drug1,
                    svs_d3_potion_2: cost.drug2,
                    svs_d3_potion_3: cost.drug3,
                  },
                },
              ]}
            />
            <a
              href="/guias/ruinas-y-villanos-maestros"
              className="text-xs font-mono text-amber-400 hover:text-amber-300 border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 rounded-lg transition-colors"
            >
              {t('villains.guide_link', 'Ver Guía de Ruinas ➔')}
            </a>
          </div>
        </div>

        {/* Villain Selector Cards — Modern 4-column Tactical Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 mb-6">
          {VILLAINS_DATA.map((v) => {
            const isSel = v.id === villain.id;
            const sk = v.activeSkill;
            const skName = isJa ? sk.nameJa : isEn ? sk.nameEn : sk.nameEs;
            const maxSkillRow = v.skills[Math.min(v.maxSkillLevel, v.skills.length) - 1];
            const maxBuffBadge = (() => {
              if (!maxSkillRow) return '';
              if (sk.valueMode === 'flat') {
                const n = Math.round(maxSkillRow.valuePct * 100).toLocaleString();
                return isJa ? `+${n}人` : isEn ? `+${n} Troops` : `+${n} Tropas`;
              }
              const pct = `${maxSkillRow.valuePct.toFixed(1).replace(/\.0$/, '')}%`;
              if (v.id === 'krauser') return isJa ? `体力 +${pct}` : isEn ? `HP +${pct}` : `Salud +${pct}`;
              if (v.id === 'excella') {
                const pen = sk.secondaryValuesPct?.[v.maxSkillLevel - 1] ?? 5;
                return isJa ? `進軍 +${pct} · -${pen}%` : isEn ? `March +${pct} · -${pen}%` : `Vel. +${pct} · -${pen}% Pen.`;
              }
              return isJa ? `攻撃 +${pct}` : isEn ? `ATK +${pct}` : `ATQ +${pct}`;
            })();

            const accentBorder = v.isMaster
              ? isSel
                ? 'border-amber-400/80 shadow-[0_0_28px_rgba(245,158,11,0.28)]'
                : 'border-white/[0.08] hover:border-amber-500/45'
              : isSel
              ? 'border-red-500/85 shadow-[0_0_28px_rgba(239,68,68,0.28)]'
              : 'border-white/[0.08] hover:border-red-500/45';

            return (
              <motion.button
                key={v.id}
                type="button"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={TACTICAL_SPRING}
                onClick={() => handleSelectVillain(v.id)}
                className={`group relative overflow-hidden rounded-2xl border bg-[#09090d] p-4 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[138px] ${accentBorder}`}
              >
                {/* Background Transparent Character Render (No Square Box) */}
                <img
                  src={v.portrait}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute top-0 -right-3 h-[215%] w-auto object-contain object-top transition-all duration-500 ${
                    isSel
                      ? 'opacity-50 scale-105 saturate-110'
                      : 'opacity-28 grayscale-[25%] group-hover:opacity-45 group-hover:scale-105 group-hover:grayscale-0'
                  }`}
                />
                {/* Cinematic Left-to-Right Scrim */}
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    isSel
                      ? v.isMaster
                        ? 'bg-gradient-to-r from-[#130d05]/95 via-[#0b0a0e]/85 to-amber-950/20'
                        : 'bg-gradient-to-r from-[#140709]/95 via-[#0b0a0e]/85 to-red-950/20'
                      : 'bg-gradient-to-r from-[#09090d]/95 via-[#09090d]/85 to-transparent'
                  }`}
                />
                {/* Animated Top Accent Line when Selected */}
                {isSel && (
                  <motion.div
                    layoutId="villain-selector-active"
                    transition={TACTICAL_SPRING}
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
                      v.isMaster
                        ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-red-500 to-transparent'
                    }`}
                  />
                )}

                {/* Top Row: Tier Badge + Max Level */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    {v.isMaster ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/50 text-[9px] font-mono font-bold uppercase tracking-widest text-amber-300">
                        ★ Master
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-red-500/15 border border-red-500/35 text-[9px] font-mono font-bold uppercase tracking-widest text-red-300">
                        {isJa ? 'ヴィラン' : isEn ? 'Villain' : 'Villano'}
                      </span>
                    )}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-black/65 border border-white/10 font-mono text-[10px] text-gray-300 tabular-nums">
                    Nv. {v.maxLevel}
                  </span>
                </div>

                {/* Middle Row: Skill Icon + Villain Name & Active Skill Name */}
                <div className="relative z-10 flex items-center gap-3 mb-3">
                  <img
                    src={v.skillIcon}
                    alt={skName}
                    className={`w-11 h-11 rounded-xl object-contain bg-black/85 p-1 shrink-0 border transition-colors ${
                      isSel
                        ? v.isMaster
                          ? 'border-amber-400/70 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                          : 'border-red-400/70 shadow-[0_0_12px_rgba(239,68,68,0.3)]'
                        : 'border-white/10'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="font-bebas text-2xl text-white tracking-wider leading-none truncate">
                      {v.name}
                    </div>
                    <div className="text-[11px] font-inter text-gray-300/90 mt-1 truncate">
                      {skName}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Max Effect Pill + Skill Tier */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                      v.isMaster
                        ? 'bg-amber-950/60 border-amber-500/35 text-amber-200'
                        : 'bg-red-950/55 border-red-500/35 text-red-200'
                    }`}
                  >
                    {maxBuffBadge}
                  </span>
                  <span className="font-mono text-[10px] text-gray-400">
                    Skill 1–{v.maxSkillLevel}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Sliders & Presets */}
        <div className="p-4 sm:p-5 rounded-xl bg-black/50 border border-gray-800 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="text-xs font-mono text-gray-300">
              {villain.name} — <strong className="text-red-400">{abilityName}</strong> (Lv. {currentLevel} ➔ {targetLevel} / {t('luminio.max_label', 'Máx.')} {villain.maxLevel})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[10, 30, 50, 70, ...(villain.maxLevel >= 80 ? [80] : []), ...(villain.maxLevel >= 100 ? [100] : [])].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setCurrentLevel(1);
                    setTargetLevel(lvl);
                  }}
                  className="px-2 py-0.5 rounded bg-neutral-900 hover:bg-red-900/40 border border-gray-700 hover:border-red-500/50 text-[11px] font-mono text-gray-300 cursor-pointer"
                >
                  1 ➔ {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Active Skill Official Description Card */}
          {(() => {
            const sk = villain.activeSkill;
            const isEn = i18n.language?.startsWith('en');
            const isJa = i18n.language?.startsWith('ja');
            const skName = isJa ? sk.nameJa : isEn ? sk.nameEn : sk.nameEs;
            const skFlavor = isJa ? sk.flavorJa : isEn ? sk.flavorEn : sk.flavorEs;
            const skTpl = isJa ? sk.effectJa : isEn ? sk.effectEn : sk.effectEs;
            const durText = isJa ? `${sk.durationHours}時間` : isEn ? `${sk.durationHours}h` : `${sk.durationHours} horas`;
            const cdText = isJa ? `${sk.cooldownHours}時間` : isEn ? `${sk.cooldownHours}h` : `${sk.cooldownHours}h`;

            const formatPrimary = (row: { valuePct: number }) =>
              sk.valueMode === 'flat'
                ? `+${Math.round(row.valuePct * 100).toLocaleString()}`
                : `${row.valuePct.toFixed(1).replace(/\.0$/, '')}%`;

            const firstSk = villain.skills[0];
            const maxSk = villain.skills[Math.min(villain.maxSkillLevel, villain.skills.length) - 1];
            const v1Text = tgtSkill
              ? formatPrimary(tgtSkill)
              : firstSk && maxSk
              ? `${formatPrimary(firstSk)}–${formatPrimary(maxSk)}`
              : '';

            let v2Text = '';
            if (sk.secondaryValuesPct && sk.secondaryValuesPct.length > 0) {
              if (tgtSkill && targetSkillLvl >= 1) {
                const sVal = sk.secondaryValuesPct[Math.min(targetSkillLvl - 1, sk.secondaryValuesPct.length - 1)];
                v2Text = `${sVal.toFixed(1).replace(/\.0$/, '')}%`;
              } else {
                const sMin = sk.secondaryValuesPct[0];
                const sMax = sk.secondaryValuesPct[Math.min(villain.maxSkillLevel - 1, sk.secondaryValuesPct.length - 1)];
                v2Text = `${sMin.toFixed(1).replace(/\.0$/, '')}%–${sMax.toFixed(1).replace(/\.0$/, '')}%`;
              }
            }

            const resolvedEffect = skTpl
              .replace('{dur}', durText)
              .replace('{v1}', v1Text)
              .replace('{v2}', v2Text);

            return (
              <div className="mb-4 p-3.5 rounded-xl bg-gradient-to-r from-red-950/35 via-neutral-950/90 to-neutral-950/90 border border-red-500/25 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <img
                  src={villain.skillIcon}
                  alt={skName}
                  className="w-12 h-12 rounded-lg object-contain border border-red-500/40 bg-black/80 p-1 shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-red-500/20 border border-red-500/40 font-mono text-[10px] uppercase tracking-wider text-red-300 font-bold">
                      {isJa ? 'アクティブスキル' : isEn ? 'Active Skill' : 'Habilidad Activa'}
                    </span>
                    <span className="font-bebas text-lg sm:text-xl text-white tracking-wider leading-none">
                      {skName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 font-mono text-[10px] text-emerald-300">
                      {isJa ? `持続 ${durText}` : isEn ? `Duration ${durText}` : `Duración: ${durText}`}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 font-mono text-[10px] text-amber-300">
                      {isJa ? `CD ${cdText}` : isEn ? `Cooldown ${cdText}` : `Enfriamiento: ${cdText}`}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-red-950/60 border border-red-500/30 font-mono text-[10px] text-red-200 font-semibold">
                      {tgtSkill
                        ? `Nv. ${targetSkillLvl} / ${villain.maxSkillLevel}`
                        : `Nv. 1–${villain.maxSkillLevel}`}
                    </span>
                  </div>
                  <p className="text-xs text-gray-200 font-inter leading-relaxed">
                    {resolvedEffect}
                  </p>
                  <p className="text-[11px] text-gray-500 font-inter italic">
                    {skFlavor}
                  </p>
                </div>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-neutral-950 border border-gray-800 rounded-lg p-3">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-gray-400">{t('op_detail.curr_level', 'Nivel Actual')}</span>
                <span className="text-white font-bold">Nv. {currentLevel}</span>
              </div>
              <input
                type="range"
                min={1}
                max={villain.maxLevel}
                value={currentLevel}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCurrentLevel(v);
                  if (targetLevel < v) setTargetLevel(v);
                }}
                className="w-full accent-red-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
                <span>ATK +{curRow?.attackPct.toFixed(2)}%</span>
                <span>Skill Nv. {currentSkillLvl}</span>
              </div>
            </div>

            <div className="bg-neutral-950 border border-red-500/30 rounded-lg p-3">
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-red-400">{t('op_detail.target_level', 'Nivel Objetivo')}</span>
                <span className="text-red-300 font-bold">Nv. {targetLevel}</span>
              </div>
              <input
                type="range"
                min={currentLevel}
                max={villain.maxLevel}
                value={targetLevel}
                onChange={(e) => setTargetLevel(Number(e.target.value))}
                className="w-full accent-red-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-red-300/80 mt-1">
                <span>ATK +{tgtRow?.attackPct.toFixed(2)}%</span>
                <span>
                  Skill Nv. {targetSkillLvl}{' '}
                  {tgtSkill
                    ? villain.activeSkill.valueMode === 'flat'
                      ? `(+${Math.round(tgtSkill.valuePct * 100).toLocaleString()})`
                      : `(+${tgtSkill.valuePct.toFixed(1)}%)`
                    : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Resource Cost KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <SpotlightCard glowColor="rgba(245, 158, 11, 0.25)" className="p-3.5 rounded-xl bg-neutral-950 border border-amber-500/30">
            <div className="flex items-center gap-3">
              <img src="/recursos/Item_Villain_LevelUp.webp" alt="Ability Enhancer" className="w-10 h-10 object-contain shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-gray-400 block">
                  {t('villains.enhancers', 'Potenciadores')}
                </span>
                <span className="font-bebas text-2xl sm:text-3xl text-amber-300 tracking-wide">
                  <AnimatedNumber value={cost.enhancers} />
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(59, 130, 246, 0.25)" className="p-3.5 rounded-xl bg-neutral-950 border border-blue-500/30">
            <div className="flex items-center gap-3">
              <img src="/recursos/Item_Villain_Breakthrough_Basic.webp" alt="Drug I" className="w-10 h-10 object-contain shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-gray-400 block">{t('villains.drug_basic', 'Drug I (Básico)')}</span>
                <span className="font-bebas text-2xl sm:text-3xl text-blue-300 tracking-wide">
                  <AnimatedNumber value={cost.drug1} />
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(168, 85, 247, 0.25)" className="p-3.5 rounded-xl bg-neutral-950 border border-purple-500/30">
            <div className="flex items-center gap-3">
              <img src="/recursos/Item_Villain_Breakthrough_Middle.webp" alt="Drug II" className="w-10 h-10 object-contain shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-gray-400 block">{t('villains.drug_middle', 'Drug II (Medio)')}</span>
                <span className="font-bebas text-2xl sm:text-3xl text-purple-300 tracking-wide">
                  <AnimatedNumber value={cost.drug2} />
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(239, 68, 68, 0.25)" className="p-3.5 rounded-xl bg-neutral-950 border border-red-500/30">
            <div className="flex items-center gap-3">
              <img src="/recursos/Item_Villain_Breakthrough_Advanced.webp" alt="Drug III" className="w-10 h-10 object-contain shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-gray-400 block">{t('villains.drug_advanced', 'Drug III (Avanzado)')}</span>
                <span className="font-bebas text-2xl sm:text-3xl text-red-400 tracking-wide">
                  <AnimatedNumber value={cost.drug3} />
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Stat & Skill Gain Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-black/50 border border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Swords size={18} className="text-red-400" />
              <span className="text-xs font-mono text-gray-300 uppercase">{t('villains.passive_atk_def', 'Ataque y Defensa Pasivos (Nivel)')}</span>
            </div>
            <span className="font-bebas text-2xl text-emerald-400">
              +{tgtRow?.attackPct.toFixed(2)}% ATK / +{tgtRow?.defensePct.toFixed(2)}% DEF
            </span>
          </div>
          <div className="p-4 rounded-xl bg-black/50 border border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Shield size={18} className="text-amber-400" />
              <span className="text-xs font-mono text-gray-300 uppercase">{t('villains.active_skill', 'Habilidad Activa Desbloqueada')}</span>
            </div>
            <span className="font-bebas text-2xl text-amber-300">
              Skill Nv. {targetSkillLvl} {tgtSkill ? `• +${tgtSkill.valuePct.toFixed(2)}% (${tgtSkill.bp.toLocaleString()} BP)` : '—'}
            </span>
          </div>
        </div>

        {/* Breakthrough Table (Every 10 Levels) */}
        <div className="mb-8 rounded-xl border border-gray-800 bg-black/40 overflow-x-auto">
          <div className="px-4 py-3 border-b border-gray-800 flex items-center gap-2 text-xs font-mono uppercase text-gray-300">
            <Flame size={14} className="text-amber-400" />
            {t('villains.breakthrough_table', 'Desglose de Ruptura (cada 10 niveles)')}
          </div>
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-[10px] text-gray-400 uppercase bg-white/[0.02]">
                <th className="py-2 px-3">Nv.</th>
                <th className="py-2 px-3 text-right">Drug I</th>
                <th className="py-2 px-3 text-right">Drug II</th>
                <th className="py-2 px-3 text-right">Drug III</th>
                <th className="py-2 px-3 text-right">Bonus ATK/DEF</th>
                <th className="py-2 px-3 text-right">Skill Lv.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {villain.levels
                .filter((r) => r.level % 10 === 0)
                .map((r) => (
                  <tr
                    key={r.level}
                    className={`hover:bg-white/[0.02] ${
                      r.level > currentLevel && r.level <= targetLevel ? 'bg-red-950/15 text-white' : 'text-gray-500'
                    }`}
                  >
                    <td className="py-2 px-3 font-bold">Nv. {r.level}</td>
                    <td className="py-2 px-3 text-right text-blue-300">{r.drug1 || '—'}</td>
                    <td className="py-2 px-3 text-right text-purple-300">{r.drug2 || '—'}</td>
                    <td className="py-2 px-3 text-right text-red-400">{r.drug3 || '—'}</td>
                    <td className="py-2 px-3 text-right text-emerald-400">+{r.btAttackPct.toFixed(2)}%</td>
                    <td className="py-2 px-3 text-right text-amber-300">Lv. {r.level / 10}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Master Villain Awakening Matrix + Simulator (Albert Wesker) */}
        <div className="p-4 sm:p-5 rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-950/15 via-black to-black">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-amber-500/20">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-amber-400" />
              <h3 className="font-bebas text-2xl tracking-wider text-white">
                {t('villains.awakening_title', 'DESPERTAR DE VILLANO MAESTRO (WESKER / HUNK)')}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAwMode('standard')}
                className={`px-3 py-1 rounded-lg font-mono text-xs flex items-center gap-1.5 border cursor-pointer ${
                  awMode === 'standard'
                    ? 'bg-blue-600/30 border-blue-400 text-white font-bold'
                    : 'bg-black/50 border-gray-700 text-gray-400'
                }`}
              >
                <img src="/recursos/Item_Villain_Awakening_Normal.webp" alt="Normal" className="w-4 h-4 object-contain" />
                {t('villains.std_7505', 'Estándar')}
              </button>
              <button
                type="button"
                onClick={() => setAwMode('advanced')}
                className={`px-3 py-1 rounded-lg font-mono text-xs flex items-center gap-1.5 border cursor-pointer ${
                  awMode === 'advanced'
                    ? 'bg-amber-600/30 border-amber-400 text-amber-200 font-bold'
                    : 'bg-black/50 border-gray-700 text-gray-400'
                }`}
              >
                <img src="/recursos/Item_Villain_Awakening_Advanced.webp" alt="Advanced" className="w-4 h-4 object-contain" />
                {t('villains.adv_7506', 'Avanzado')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
            {AWAKENING_GRADES.map((g, idx) => (
              <button
                key={g.grade}
                type="button"
                onClick={() => {
                  setAwGradeIdx(idx);
                  setSimRatio(0);
                  setSimLog('');
                }}
                className={`p-2 rounded-lg border font-mono text-xs text-center cursor-pointer transition-all ${
                  awGradeIdx === idx
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                    : 'bg-black/40 border-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                <span className="block">{g.grade}</span>
                <span className="text-[10px] text-gray-500">Nv.{g.requiredLevel}+ • Cap {g.growthCapRatioPct}%</span>
              </button>
            ))}
          </div>

          {/* Barra de progreso de Despertar */}
          <div className="mb-3">
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-amber-300/90">PROGRESO DE DESPERTAR ({awGrade.grade})</span>
              <span className="text-white font-bold">
                <AnimatedNumber value={simRatio} decimals={1} suffix="%" /> / {awGrade.growthCapRatioPct}%
              </span>
            </div>
            <AnimatedProgressBar
              percent={awGrade.growthCapRatioPct > 0 ? (simRatio / awGrade.growthCapRatioPct) * 100 : 0}
              className="h-2.5 w-full rounded-full bg-black/80 border border-amber-500/30 overflow-hidden"
              barClassName="bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3.5 rounded-lg bg-black/60 border border-gray-800">
            <div className="flex flex-wrap gap-3 font-mono text-xs">
              <span className="text-emerald-400">
                {t('villains.sim_up', '▲ Sube')}: <strong>{(awMode === 'standard' ? awGrade.standard.increase : awGrade.advanced.increase)}%</strong>
              </span>
              <span className="text-rose-400">
                {t('villains.sim_down', '▼ Baja')}: <strong>{(awMode === 'standard' ? awGrade.standard.decrease : awGrade.advanced.decrease)}%</strong>
              </span>
              <span className="text-gray-400">
                {t('villains.sim_same', '= Sin cambio')}: <strong>{(awMode === 'standard' ? awGrade.standard.unchanged : awGrade.advanced.unchanged)}%</strong>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <AnimatePresence mode="wait">
                {simLog && (
                  <motion.span
                    key={simRollTick}
                    initial={
                      simOutcome === 'down'
                        ? { opacity: 0, x: -10 }
                        : { opacity: 0, scale: 0.85, y: 6 }
                    }
                    animate={
                      simOutcome === 'down'
                        ? { opacity: 1, x: [0, -6, 6, -3, 0] }
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${
                      simOutcome === 'up'
                        ? 'text-emerald-300 bg-emerald-950/60 border-emerald-500/50'
                        : simOutcome === 'down'
                          ? 'text-rose-300 bg-rose-950/60 border-rose-500/50'
                          : 'text-amber-300 bg-amber-950/40 border-amber-500/40'
                    }`}
                  >
                    {simLog}
                  </motion.span>
                )}
              </AnimatePresence>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.92 }}
                transition={TACTICAL_SPRING}
                onClick={simulateAwakeningRoll}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.35)]"
              >
                <Dices size={14} /> {t('villains.sim_roll', 'Simular Despertar')}
              </motion.button>
            </div>
          </div>
        </div>
      </TacticalReveal>
    </div>
  );
};

export default VillainsCalculator;
