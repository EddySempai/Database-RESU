import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { BookOpen, Search, Swords, Wrench, Coins } from 'lucide-react';
import { RESEARCH_TREES_DATA, type ResearchTreeEntry } from '../data/researchTreesData';
import { AnimatedNumber, TacticalReveal, TACTICAL_SPRING } from './MotionPrimitives';

const ResearchTreesExplorer: React.FC = () => {
  const { t } = useTranslation();
  const [treeFilter, setTreeFilter] = useState<'ALL' | 'WAR' | 'DEVELOPMENT' | 'ECONOMY'>('WAR');
  const [search, setSearch] = useState('');

  const treeTotals = useMemo(() => {
    const map: Record<string, { count: number; cp: number; rareEarth: number }> = {
      WAR: { count: 0, cp: 0, rareEarth: 0 },
      DEVELOPMENT: { count: 0, cp: 0, rareEarth: 0 },
      ECONOMY: { count: 0, cp: 0, rareEarth: 0 },
    };
    for (const r of RESEARCH_TREES_DATA) {
      map[r.tree].count += 1;
      map[r.tree].cp += r.cp;
      map[r.tree].rareEarth += r.rareEarth;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESEARCH_TREES_DATA.filter((item) => {
      if (treeFilter !== 'ALL' && item.tree !== treeFilter) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [treeFilter, search]);

  const formatRes = (val: number) =>
    val >= 1_000_000 ? `${(val / 1_000_000).toFixed(2)}M` : val >= 1_000 ? `${(val / 1_000).toFixed(1)}K` : val.toString();

  return (
    <TacticalReveal accentLine="cyan" className="max-w-6xl mx-auto px-2 sm:px-4 md:px-0 mt-8 mb-16 relative z-10 w-full">
      <div className="bg-[#0a0a0c]/95 border border-cyan-900/40 rounded-2xl p-4 sm:p-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-gray-800">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/50 border border-cyan-700/40 px-2.5 py-0.5 rounded-full mb-2">
              <BookOpen size={12} /> {t('research_trees.badge', '723 Investigaciones Base')}
            </span>
            <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wider">
              {t('research_trees.title', 'ÁRBOLES DE INVESTIGACIÓN: GUERRA / DESARROLLO / ECONOMÍA')}
            </h3>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('research_trees.search', 'Buscar investigación (ej. Assault Formation)...')}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-black border border-gray-800 text-xs font-mono text-white focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Summary Tree Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          {[
            { id: 'WAR' as const, label: t('research_trees.war', 'Guerra (War)'), icon: <Swords size={16} className="text-red-400" />, data: treeTotals.WAR },
            { id: 'DEVELOPMENT' as const, label: t('research_trees.dev', 'Desarrollo'), icon: <Wrench size={16} className="text-cyan-400" />, data: treeTotals.DEVELOPMENT },
            { id: 'ECONOMY' as const, label: t('research_trees.eco', 'Economía'), icon: <Coins size={16} className="text-emerald-400" />, data: treeTotals.ECONOMY },
          ].map((tab) => {
            const isActive = treeFilter === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={TACTICAL_SPRING}
                onClick={() => setTreeFilter(tab.id)}
                className={`relative overflow-hidden p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.25)]'
                    : 'bg-neutral-950 border-gray-800 hover:border-gray-600'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="research-tree-active-tab"
                    transition={TACTICAL_SPRING}
                    className="absolute inset-0 bg-gradient-to-br from-cyan-950/60 to-black/80 pointer-events-none"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                      {tab.icon} {tab.label}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">{tab.data.count} {t('research_trees.levels_unit', 'niveles')}</span>
                  </div>
                  <div className="text-[11px] font-mono text-amber-300">
                    CP Total: +<AnimatedNumber value={tab.data.cp} />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex justify-between items-center text-[11px] font-mono text-gray-400 mb-2">
          <span>
            {t('research_trees.showing', { count: filtered.length, defaultValue: `Mostrando ${filtered.length} niveles de investigación` })}
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setTreeFilter('ALL')}
            className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
              treeFilter === 'ALL' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/40' : 'border-gray-700 text-gray-400 hover:text-white'
            }`}
          >
            {t('research_trees.all', 'Ver los 723')}
          </motion.button>
        </div>

        <div className="max-h-[420px] overflow-y-auto rounded-xl border border-gray-800 bg-black/50 custom-scrollbar">
          <table className="w-full text-left font-mono text-xs">
            <thead className="sticky top-0 bg-[#121318] border-b border-gray-800 text-[10px] text-gray-400 uppercase z-10">
              <tr>
                <th className="py-2.5 px-3">{t('research_trees.th_name', 'Investigación')}</th>
                <th className="py-2.5 px-2 text-right">{t('mansion.food', 'Comida')}</th>
                <th className="py-2.5 px-2 text-right">{t('mansion.wood', 'Madera')}</th>
                <th className="py-2.5 px-2 text-right">{t('mansion.iron', 'Hierro')}</th>
                <th className="py-2.5 px-2 text-right">{t('mansion.oil', 'Petróleo')}</th>
                <th className="py-2.5 px-2 text-right text-violet-300">Rare Earth</th>
                <th className="py-2.5 px-2 text-right">{t('research_trees.th_time', 'Tiempo Base')}</th>
                <th className="py-2.5 px-3 text-right text-amber-300">+CP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {filtered.map((item: ResearchTreeEntry, i: number) => (
                <tr key={`${item.tree}-${item.name}-${i}`} className="hover:bg-cyan-500/[0.05] transition-colors">
                  <td className="py-2 px-3 text-white font-medium">{item.name}</td>
                  <td className="py-2 px-2 text-right text-emerald-300/90">{formatRes(item.food)}</td>
                  <td className="py-2 px-2 text-right text-amber-200/90">{formatRes(item.wood)}</td>
                  <td className="py-2 px-2 text-right text-slate-300">{formatRes(item.iron)}</td>
                  <td className="py-2 px-2 text-right text-red-300/90">{formatRes(item.oil)}</td>
                  <td className="py-2 px-2 text-right text-violet-300">{item.rareEarth > 0 ? formatRes(item.rareEarth) : '—'}</td>
                  <td className="py-2 px-2 text-right text-gray-400">{item.time}</td>
                  <td className="py-2 px-3 text-right font-bold text-amber-300">+{item.cp.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </TacticalReveal>
  );
};

export default ResearchTreesExplorer;
