import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TACTICAL_EASE, TACTICAL_SPRING } from '../components/MotionPrimitives';
import { Trophy, Swords, Star, Filter } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useOperativos } from '../hooks/useOperativos';
import { Link } from 'react-router-dom';
import { PvP_MidGame_TierList, PvP_EarlyGame_TierList, PvP_LateGame_TierList, PvE_MidGame_TierList, PvE_LateGame_TierList } from '../data/tierlistData';
import { getUnitIconUrl } from '../utils/unitIcons';

const TIER_COLORS: Record<string, string> = {
  SS: 'bg-red-900 border-red-500 text-red-200',
  S: 'bg-orange-900 border-orange-500 text-orange-200',
  A: 'bg-yellow-900 border-yellow-500 text-yellow-200',
  B: 'bg-blue-900 border-blue-500 text-blue-200',
  C: 'bg-green-900 border-green-500 text-green-200',
  D: 'bg-gray-900 border-gray-500 text-gray-200'
};

const MODES = ['PvP Arena', 'PvE Campaign'];
const PHASES = ['Early Game', 'Mid Game', 'Late Game'];

const getUnitIcon = (type: string) => {
  const iconUrl = getUnitIconUrl(type);
  if (!iconUrl) return null;
  return <img src={iconUrl} alt={type} className="w-3.5 h-3.5 object-contain inline-block shrink-0" />;
};

export default function TierList() {
  const { t } = useTranslation();
  const operativosData = useOperativos();
  
  const [activeTab, setActiveTab] = useState('ranking');
  const [activeMode, setActiveMode] = useState(MODES[0]);
  const [activePhase, setActivePhase] = useState(PHASES[1]); // Default to Mid Game

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Función para obtener el tier real basado en el modo y fase
  const getOperativeTier = (id: string, mode: string, phase: string) => {
    if (mode === 'PvP Arena') {
      if (phase === 'Mid Game') {
        for (const [tier, ids] of Object.entries(PvP_MidGame_TierList)) {
          if (ids.includes(id)) return tier;
        }
      } else if (phase === 'Early Game') {
        for (const [tier, ids] of Object.entries(PvP_EarlyGame_TierList)) {
          if (ids.includes(id)) return tier;
        }
      } else if (phase === 'Late Game') {
        for (const [tier, ids] of Object.entries(PvP_LateGame_TierList)) {
          if (ids.includes(id)) return tier;
        }
      }
      return 'Unranked'; // Fallback for any unmapped characters
    } else if (mode === 'PvE Campaign') {
      if (phase === 'Mid Game') {
        for (const [tier, ids] of Object.entries(PvE_MidGame_TierList)) {
          if (ids.includes(id)) return tier;
        }
      } else if (phase === 'Late Game') {
        for (const [tier, ids] of Object.entries(PvE_LateGame_TierList)) {
          if (ids.includes(id)) return tier;
        }
      }
      return 'Unranked';
    }
    
    // Fallback aleatorio para otras categorías no implementadas aún
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const tiers = ['SS', 'S', 'A', 'B', 'C'];
    return tiers[hash % tiers.length];
  };

  const renderGeneralTierList = () => {
    return (
      <div className="flex flex-col gap-4">
        {Object.entries(TIER_COLORS).map(([tier, colorClass], tierIdx) => {
          const opsInTier = operativosData.filter(op => getOperativeTier(op.id, activeMode, activePhase) === tier);
          
          return (
            <motion.div 
              initial={{ opacity: 0, x: -24, scale: 0.985 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.44, delay: Math.min(tierIdx * 0.06, 0.24), ease: TACTICAL_EASE }}
              key={tier} 
              className="flex border border-gray-800 hover:border-gray-700 bg-[#050505] overflow-hidden rounded-sm transition-colors"
            >
              {/* Etiqueta del Tier */}
              <div className={`w-14 sm:w-20 md:w-24 shrink-0 flex items-center justify-center font-bebas text-2xl sm:text-3xl md:text-5xl border-r ${colorClass}`}>
                {tier}
              </div>
              
              {/* Contenedor de Personajes */}
              <div className="flex-1 p-3 flex flex-wrap gap-2 md:gap-3 bg-black/40 min-h-[80px]">
                {opsInTier.map((op: any) => {
                  const localImage = op.iconUrl || `/operativos/${op.imageUrl.split('/').pop()}`;
                  // Colores de rareza para el borde del mini icono
                  const isLegendary = op.rarity?.toLowerCase().includes('legen') || op.rarity?.includes('レジェン');
                  const isCommon = op.rarity?.toLowerCase().includes('com') || op.rarity?.includes('コモン');
                  const borderClass = isLegendary ? 'border-yellow-500 animate-legendary-glow relative z-10' : (isCommon ? 'border-blue-500 border-opacity-70' : 'border-purple-500 border-opacity-70');

                  return (
                    <Link to={`/heroes/${op.id}`} key={op.id}>
                      <motion.div 
                        whileHover={{ scale: 1.15, y: -4, zIndex: 30 }}
                        whileTap={{ scale: 0.92 }}
                        transition={TACTICAL_SPRING}
                        className={`relative w-12 md:w-16 border-2 ${borderClass} rounded-xl overflow-hidden bg-[#0a0a0a] cursor-pointer shadow-lg`}
                        title={op.name}
                      >
                        <div className="absolute top-0.5 right-0.5 bg-black/80 rounded-full p-1 border border-gray-600/50 z-20 text-gray-300">
                          {getUnitIcon(op.unitType)}
                        </div>
                        <img src={localImage} alt={op.name} className="w-full h-auto block scale-110 origin-bottom" />
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  const renderMetaTeams = () => {
    const metaCompositions = [
      {
        badge: 'META #1 · v1.13.1',
        rating: '99.6/100',
        titleKey: 'tierlist.meta1_title',
        titleDefault: 'Cuarteto Gen 6 — Wesker & HUNK',
        descKey: 'tierlist.meta1_desc',
        descDefault: 'Albert Wesker y HUNK dominan la vanguardia (cumpliendo la regla v1.13.1 sin duplicados de Leon/Chris/Ada), mientras Agente Leon y Ada Wong (RE4) activan sus escudos cruzados y limpiadores junto a Excella en retaguardia.',
        dps: t('tierlist.extreme'),
        dpsColor: 'text-neon-red',
        support: t('tierlist.high'),
        supportColor: 'text-blue-400',
        tanks: t('tierlist.extreme'),
        tanksColor: 'text-yellow-500',
        vanguardIds: ['albert-wesker', 'hunk'],
        rearguardIds: ['agente-leon', 'ada-re4', 'excella'],
      },
      {
        badge: 'META #2',
        rating: '96.8/100',
        titleKey: 'tierlist.meta2_title',
        titleDefault: 'Escuadrón BSAA & Control Táctico',
        descKey: 'tierlist.meta2_desc',
        descDefault: 'Dúo clásico de BSAA Chris y Sheva en sinergia directa de ataque/curación, escoltados por Jack Krauser en vanguardia y la precisión de Piers y Ashley en retaguardia para combates sostenidos de PvP y PvE.',
        dps: t('tierlist.high'),
        dpsColor: 'text-orange-400',
        support: t('tierlist.extreme'),
        supportColor: 'text-blue-400',
        tanks: t('tierlist.high'),
        tanksColor: 'text-yellow-500',
        vanguardIds: ['jack', 'sheva'],
        rearguardIds: ['bsaa-chris', 'piers', 'ashley'],
      },
    ];

    const resolveOps = (ids: string[]) =>
      ids.map((id) => operativosData.find((op: any) => op.id === id)).filter(Boolean);

    return (
      <div className="space-y-8">
        <div className="rounded-xl border border-amber-500/35 bg-amber-950/20 px-4 py-3 text-xs font-mono text-amber-200/90 flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold uppercase tracking-wider shrink-0 self-start">
            Regla v1.13.1
          </span>
          <span>
            En Arena Táctica y Defensa Total ya <strong>no se permiten héroes duplicados del mismo personaje</strong> en la misma alineación: <strong>Leon</strong> (Gen 1 / Agente Leon), <strong>Chris</strong> (Gen 2 / BSAA Chris) ni <strong>Ada</strong> (Gen 1 / Ada RE:4).
          </span>
        </div>
        {metaCompositions.map((comp) => {
          const vanguardOps = resolveOps(comp.vanguardIds);
          const rearguardOps = resolveOps(comp.rearguardIds);
          return (
            <motion.div 
              key={comp.badge}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: TACTICAL_EASE }}
              className="bg-[#050505] border border-gray-800/50 rounded-xl p-6 relative overflow-hidden shadow-2xl"
            >
              {/* Fondo estético */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blood-red/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6 border-b border-gray-800 pb-4 relative z-10">
                <div>
                  <h3 className="font-bebas text-3xl text-white tracking-wider flex items-center gap-2">
                    <Trophy className="text-yellow-500" size={24} /> 
                    {t(comp.titleKey, comp.titleDefault)}
                  </h3>
                  <p className="font-mono text-gray-400 text-xs mt-2 uppercase tracking-widest">Team Rating: <span className="text-neon-red">{comp.rating}</span></p>
                </div>
                <div className="bg-blood-red text-white px-3 py-1 font-mono text-xs font-bold rounded-sm">{comp.badge}</div>
              </div>

              <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-8 relative z-10">
                {/* Izquierda: Formación */}
                <div className="flex-1 flex flex-col items-center gap-2 md:gap-4 w-full">
                  {/* Vanguardia (Frente) */}
                  <div className="flex justify-center gap-8 md:gap-12 mb-2 w-full">
                    {vanguardOps.map((op: any) => {
                      const localImage = op.iconUrl || `/operativos/${op.imageUrl.split('/').pop()}`;
                      return (
                        <Link to={`/heroes/${op.id}`} key={op.id} className="flex flex-col items-center group cursor-pointer w-20 md:w-28">
                          <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className="w-full border border-gray-800/60 rounded-lg bg-[#0a0a0a] overflow-hidden mb-2 relative group-hover:border-gray-500 transition-colors duration-300 shadow-xl"
                          >
                            <div className="absolute top-1 left-1 bg-black/80 rounded-full p-1 border border-gray-600/50 z-20 text-gray-300">
                              {getUnitIcon(op.unitType)}
                            </div>
                            <img src={localImage} alt={op.name} className="w-full h-auto block scale-110 origin-bottom" />
                            <div className="absolute bottom-0 w-full bg-blue-900/90 text-center py-0.5 border-t border-blue-500/50">
                              <span className="font-mono text-[9px] text-white uppercase tracking-wider">{t('tierlist.vanguard')}</span>
                            </div>
                          </motion.div>
                          <span className="text-white font-inter text-xs text-center line-clamp-1 group-hover:text-neon-red transition-colors">{op.name}</span>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Retaguardia (Atrás) */}
                  <div className="flex justify-center gap-4 md:gap-8 w-full">
                    {rearguardOps.map((op: any) => {
                      const localImage = op.iconUrl || `/operativos/${op.imageUrl.split('/').pop()}`;
                      return (
                        <Link to={`/heroes/${op.id}`} key={op.id} className="flex flex-col items-center group cursor-pointer w-20 md:w-28">
                          <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className="w-full border border-gray-800/60 rounded-lg bg-[#0a0a0a] overflow-hidden mb-2 relative group-hover:border-gray-500 transition-colors duration-300 shadow-xl"
                          >
                            <div className="absolute top-1 left-1 bg-black/80 rounded-full p-1 border border-gray-600/50 z-20 text-gray-300">
                              {getUnitIcon(op.unitType)}
                            </div>
                            <img src={localImage} alt={op.name} className="w-full h-auto block scale-110 origin-bottom" />
                            <div className="absolute bottom-0 w-full bg-red-900/90 text-center py-0.5 border-t border-red-500/50">
                              <span className="font-mono text-[9px] text-white uppercase tracking-wider">{t('tierlist.rearguard')}</span>
                            </div>
                          </motion.div>
                          <span className="text-white font-inter text-xs text-center line-clamp-1 group-hover:text-neon-red transition-colors">{op.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                
                {/* Derecha: INFO */}
                <div className="w-full lg:w-1/3 bg-black/40 rounded-lg p-6 flex flex-col border border-gray-800/50">
                  <div className="mb-6">
                    <h4 className="font-bebas text-2xl text-white tracking-widest mb-4 flex items-center gap-2 border-b border-gray-800 pb-2">
                      {t('tierlist.information')}
                    </h4>
                    <div className="space-y-3 font-mono text-xs uppercase tracking-wider text-gray-400">
                      <div className="flex justify-between border-b border-gray-800/50 pb-1">
                        <span>DPS:</span> <span className={`${comp.dpsColor} font-bold`}>{comp.dps}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-800/50 pb-1">
                        <span>{t('tierlist.support')}</span> <span className={`${comp.supportColor} font-bold`}>{comp.support}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-800/50 pb-1">
                        <span>{t('tierlist.tanks')}</span> <span className={`${comp.tanksColor} font-bold`}>{comp.tanks}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-auto">
                    <h4 className="font-mono text-white text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Star size={12} className="text-yellow-500" /> {t('tierlist.team_synergy')}
                    </h4>
                    <p className="text-sm text-gray-400 font-inter leading-relaxed">
                      {t(comp.descKey, comp.descDefault)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto min-h-screen relative z-10 w-full overflow-x-hidden">
      <Helmet>
        <title>Tier List de Héroes y Formaciones Meta | Resident Evil: Survival Unit Wiki</title>
        <meta name="description" content="Tier List actualizada de Resident Evil: Survival Unit. Conoce los mejores operativos (SS, S, A, B, C) en el meta actual de PvP Arena, formaciones meta de vanguardia y retaguardia." />
        <link rel="canonical" href="https://resudb.com/tier-list" />
        <meta property="og:title" content="Tier List de Héroes y Equipos Meta | Resident Evil: Survival Unit Wiki" />
        <meta property="og:description" content="Descubre cuáles son los mejores operativos en el meta actual de Resident Evil: Survival Unit." />
        <meta property="og:url" content="https://resudb.com/tier-list" />
        <meta property="og:image" content="https://resudb.com/metadata-img.png" />
      </Helmet>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 sm:mb-12 border-b border-gray-800 pb-6">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-2"
          >
            <Swords className="text-neon-red" size={28} />
            <span className="font-mono text-neon-red text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">Tactical Database</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-bebas text-4xl sm:text-5xl md:text-7xl text-white tracking-wider sm:tracking-widest drop-shadow-md break-words"
          >
            TIER LIST <span className="text-blood-red">& META</span>
          </motion.h1>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex gap-4">
          {[
            { id: 'ranking', label: t('tierlist.tab_ranking') },
            { id: 'meta_teams', label: t('tierlist.tab_meta_teams') }
          ].map(tabObj => (
            <button
              key={tabObj.id}
              onClick={() => setActiveTab(tabObj.id)}
              className={`font-bebas text-xl px-6 py-2 transition-all tracking-widest relative ${activeTab === tabObj.id ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              {tabObj.label}
              {activeTab === tabObj.id && (
                <motion.div layoutId="tier-tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-neon-red" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="flex md:hidden gap-2 mb-8 overflow-x-auto pb-2">
        {[
          { id: 'ranking', label: t('tierlist.tab_ranking') },
          { id: 'meta_teams', label: t('tierlist.tab_meta_teams') }
        ].map(tabObj => (
          <button
            key={tabObj.id}
            onClick={() => setActiveTab(tabObj.id)}
            className={`relative font-bebas text-lg px-4 py-2 border transition-colors whitespace-nowrap ${activeTab === tabObj.id ? 'border-neon-red text-white' : 'border-gray-800 text-gray-500 bg-[#050505]'}`}
          >
            {activeTab === tabObj.id && (
              <motion.span
                layoutId="tier-mobile-tab"
                transition={TACTICAL_SPRING}
                className="absolute inset-0 bg-blood-red/15 -z-10"
              />
            )}
            <span className="relative z-10">{tabObj.label}</span>
          </button>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="bg-[#050505] border border-gray-800 p-4 mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-2 text-gray-400 font-mono text-xs uppercase tracking-widest">
          <Filter size={16} /> {t('tierlist.filters_env')}
        </div>
        
        <div className="flex flex-wrap gap-4 w-full lg:w-auto">
          {/* Mode Selector */}
          <div className="flex flex-1 sm:flex-none bg-black border border-gray-800 p-1 rounded-sm">
            {MODES.map(mode => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`relative flex-1 sm:flex-none px-3 py-1.5 font-mono text-[10px] uppercase transition-colors rounded-sm cursor-pointer ${activeMode === mode ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {activeMode === mode && (
                  <motion.span
                    layoutId="tier-mode-pill"
                    transition={TACTICAL_SPRING}
                    className="absolute inset-0 bg-white/10 rounded-sm -z-10"
                  />
                )}
                <span className="relative z-10">{mode}</span>
              </button>
            ))}
          </div>

          {/* Phase Selector */}
          <div className="flex flex-1 sm:flex-none bg-black border border-gray-800 p-1 rounded-sm">
            {PHASES.map(phase => (
              <button
                key={phase}
                onClick={() => setActivePhase(phase)}
                className={`relative flex-1 sm:flex-none px-3 py-1.5 font-mono text-[10px] uppercase transition-colors rounded-sm cursor-pointer ${activePhase === phase ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
              >
                {activePhase === phase && (
                  <motion.span
                    layoutId="tier-phase-pill"
                    transition={TACTICAL_SPRING}
                    className="absolute inset-0 bg-blood-red rounded-sm shadow-[0_0_12px_rgba(220,38,38,0.4)] -z-10"
                  />
                )}
                <span className="relative z-10">{phase}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab}-${activeMode}-${activePhase}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: TACTICAL_EASE }}
        >
          {activeTab === 'ranking' ? renderGeneralTierList() : renderMetaTeams()}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
