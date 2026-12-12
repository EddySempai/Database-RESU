import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckSquare, Square, Search, Trophy } from 'lucide-react';
import { ALLIANCE_BOND_QUESTS, ALLIANCE_BOND_TIERS } from '../data/allianceBondData';
import { AnimatedNumber, AnimatedProgressBar, TacticalReveal, TACTICAL_SPRING } from './MotionPrimitives';

const STORAGE_KEY = 'resu_alliance_bond_checked_v1';

const AllianceBondChecklist: React.FC = () => {
  const { t } = useTranslation();
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore storage quota
    }
  }, [checkedMap]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALLIANCE_BOND_QUESTS.filter((item) => {
      if (selectedTier !== 'ALL' && !item.tiers.includes(selectedTier)) return false;
      if (q && !item.requirement.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => b.points - a.points);
  }, [selectedTier, search]);

  const checkedPoints = useMemo(() => {
    return ALLIANCE_BOND_QUESTS.reduce((acc, q, idx) => {
      const k = `${idx}-${q.requirement}`;
      return acc + (checkedMap[k] ? q.points : 0);
    }, 0);
  }, [checkedMap]);

  const toggleQuest = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalPossiblePoints = useMemo(
    () => ALLIANCE_BOND_QUESTS.reduce((acc, q) => acc + q.points, 0),
    []
  );
  const checkedCount = useMemo(
    () => Object.values(checkedMap).filter(Boolean).length,
    [checkedMap]
  );
  const progressPct = totalPossiblePoints > 0 ? (checkedPoints / totalPossiblePoints) * 100 : 0;

  return (
    <TacticalReveal accentLine="emerald" className="mb-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-950/25 via-black to-black border border-emerald-500/35 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-white/[0.06]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded mb-1.5">
            <Trophy size={12} /> Alliance Bond Quests ({checkedCount}/{ALLIANCE_BOND_QUESTS.length})
          </span>
          <h3 className="font-bebas text-2xl text-white tracking-wide m-0">
            {t('guides.alliance_bond_title', 'CHECKLIST DE MISIONES DE VÍNCULO DE ALIANZA')}
          </h3>
        </div>
        <div className="text-right font-mono text-xs">
          <span className="text-gray-400 block">{t('guides.alliance_bond_pts', 'Puntos seleccionados')}</span>
          <span className="text-2xl font-bebas text-emerald-400 tracking-wider">
            <AnimatedNumber value={checkedPoints} suffix=" pts" />
          </span>
        </div>
      </div>

      {/* Barra de progreso animada */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/80 mb-1">
          <span>PROGRESO DE PUNTOS</span>
          <span>{progressPct.toFixed(1)}%</span>
        </div>
        <AnimatedProgressBar
          percent={progressPct}
          className="h-2 w-full rounded-full bg-black/80 border border-emerald-900/60 overflow-hidden"
          barClassName="bg-gradient-to-r from-emerald-600 via-emerald-400 to-amber-300"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('guides.alliance_bond_search', 'Filtrar misión (Gems, Luminium, Speed Up, B.O.W.)...')}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-black/70 border border-gray-800 text-xs font-mono text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['ALL', ...ALLIANCE_BOND_TIERS].map((tier) => {
            const active = selectedTier === tier;
            return (
              <motion.button
                key={tier}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTier(tier)}
                className={`relative px-2.5 py-1.5 rounded-lg font-mono text-xs border cursor-pointer transition-colors ${
                  active
                    ? 'text-white border-emerald-400 font-bold'
                    : 'bg-black/50 text-gray-400 border-gray-800 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="alliance-bond-tier-pill"
                    transition={TACTICAL_SPRING}
                    className="absolute inset-0 rounded-lg bg-emerald-600 -z-0"
                  />
                )}
                <span className="relative z-10">{tier === 'ALL' ? t('common.all', 'Todas') : tier}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
        {filtered.map((q, idx) => {
          const origIdx = ALLIANCE_BOND_QUESTS.indexOf(q);
          const k = `${origIdx}-${q.requirement}`;
          const isChecked = !!checkedMap[k];
          return (
            <motion.div
              key={`${idx}-${q.requirement}`}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.16 }}
              onClick={() => toggleQuest(k)}
              className={`p-2.5 rounded-lg border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                isChecked
                  ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.12)]'
                  : 'bg-black/50 border-gray-800/80 hover:border-emerald-700/60 text-gray-200'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <motion.span
                  key={isChecked ? 'checked' : 'unchecked'}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={TACTICAL_SPRING}
                  className="shrink-0"
                >
                  {isChecked ? (
                    <CheckSquare size={16} className="text-emerald-400" />
                  ) : (
                    <Square size={16} className="text-gray-500" />
                  )}
                </motion.span>
                <div className="min-w-0">
                  <span className={`text-xs font-inter block ${isChecked ? 'line-through opacity-75' : ''}`}>
                    {q.requirement}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    {q.tiers.join(' • ')}
                  </span>
                </div>
              </div>
              <span className="font-bebas text-lg text-amber-300 shrink-0">+{q.points}</span>
            </motion.div>
          );
        })}
      </div>
    </TacticalReveal>
  );
};

export default AllianceBondChecklist;
