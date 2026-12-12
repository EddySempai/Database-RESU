import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import EventPointsCalculator from '../components/EventPointsCalculator';
import Treasures from '../components/Treasures';
import Jewels from '../components/Jewels';
import LuminioTree from '../components/LuminioTree';
import MansionCalculator from '../components/MansionCalculator';
import VillainsCalculator from '../components/VillainsCalculator';
import ResearchTreesExplorer from '../components/ResearchTreesModal';
import { LUMINIO_NODES, getLuminioMinDepLevel } from '../data/luminio';
import RedQueenAI from '../components/RedQueenAI';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { TACTICAL_EASE, TACTICAL_SPRING } from '../components/MotionPrimitives';

const Calculadoras = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const normalizeTab = (raw: string | null) => {
    if (!raw) return 'mansion';
    if (['events', 'svs', 'as', 'training'].includes(raw)) return 'training';
    if (['mansion', 'treasures', 'luminio', 'villains'].includes(raw)) return raw;
    return 'mansion';
  };
  const [activeTab, setActiveTab] = useState(normalizeTab(searchParams.get('tab')));
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(normalizeTab(tabParam));
    }
  }, [searchParams]);
  const selectTab = (tab: string) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };
  const [luminioBase, setLuminioBase] = useState<Record<string, number>>({});
  const [luminioTarget, setLuminioTarget] = useState<Record<string, number>>({});

  const handleLuminioBaseChange = (id: string, newLevel: number) => {
    setLuminioBase(prevBase => {
      const updatedBase = { ...prevBase, [id]: newLevel };
      
      if (newLevel > 0) {
        const autoActivate = (nodeId: string, lvl: number) => {
          const node = LUMINIO_NODES.find(n => n.id === nodeId);
          if (!node) return;
          const minDep = getLuminioMinDepLevel(node, lvl);
          node.dependencies.forEach(depId => {
            if (minDep > 0 && (!updatedBase[depId] || updatedBase[depId] < minDep)) {
              updatedBase[depId] = minDep;
              autoActivate(depId, minDep);
            }
          });
        };
        autoActivate(id, newLevel);
      }
      
      // Ajustar dependientes solo si ya no cumplen su requisito mínimo real
      const clampDependents = (parentId: string, parentLvl: number) => {
        const dependents = LUMINIO_NODES.filter(n => n.dependencies.includes(parentId));
        dependents.forEach(dep => {
          const curDepLvl = updatedBase[dep.id] || 0;
          if (curDepLvl > 0) {
            let validLvl = curDepLvl;
            while (validLvl > 0 && getLuminioMinDepLevel(dep, validLvl) > parentLvl) {
              validLvl--;
            }
            if (validLvl !== curDepLvl) {
              updatedBase[dep.id] = validLvl;
              clampDependents(dep.id, validLvl);
            }
          }
        });
      };
      clampDependents(id, newLevel);
      
      // Also ensure target is at least base
      setLuminioTarget(prevTarget => {
        const newTarget = { ...prevTarget };
        let targetChanged = false;
        
        Object.entries(updatedBase).forEach(([bId, bLevel]) => {
           if ((newTarget[bId] || 0) < bLevel) {
             newTarget[bId] = bLevel;
             targetChanged = true;
           }
        });
        
        return targetChanged ? newTarget : prevTarget;
      });

      return updatedBase;
    });
  };

  const handleLuminioTargetChange = (id: string, newLevel: number) => {
    setLuminioTarget(prevTarget => {
      const updatedTarget = { ...prevTarget, [id]: newLevel };
      
      if (newLevel > 0) {
        const autoActivate = (nodeId: string, lvl: number) => {
          const node = LUMINIO_NODES.find(n => n.id === nodeId);
          if (!node) return;
          const minDep = getLuminioMinDepLevel(node, lvl);
          node.dependencies.forEach(depId => {
            if (minDep > 0 && (!updatedTarget[depId] || updatedTarget[depId] < minDep)) {
              updatedTarget[depId] = minDep;
              autoActivate(depId, minDep);
            }
          });
        };
        autoActivate(id, newLevel);
      }
      
      const clampDependents = (parentId: string, parentLvl: number) => {
        const dependents = LUMINIO_NODES.filter(n => n.dependencies.includes(parentId));
        dependents.forEach(dep => {
          const curDepLvl = updatedTarget[dep.id] || 0;
          if (curDepLvl > 0) {
            let validLvl = curDepLvl;
            while (validLvl > 0 && getLuminioMinDepLevel(dep, validLvl) > parentLvl) {
              validLvl--;
            }
            if (validLvl !== curDepLvl) {
              updatedTarget[dep.id] = validLvl;
              clampDependents(dep.id, validLvl);
            }
          }
        });
      };
      clampDependents(id, newLevel);

      return updatedTarget;
    });
  };

  return (
    <div className="pt-24 min-h-screen relative z-10 w-full overflow-x-hidden">
      <Helmet>
        <title>{t('tools_page.page_title', 'Calculadoras Tácticas (Tropas, Luminio, Tesoros, Mansión) | Resident Evil: Survival Unit Wiki')}</title>
        <meta name="description" content={t('tools_page.page_desc', 'Calculadoras y simuladores tácticos de Resident Evil: Survival Unit.')} />
        <link rel="canonical" href="https://resudb.com/herramientas" />
        <meta property="og:title" content={t('tools_page.page_title', 'Calculadoras Tácticas | Resident Evil: Survival Unit Wiki')} />
        <meta property="og:description" content={t('tools_page.page_desc', 'Simuladores y calculadoras tácticas para Resident Evil: Survival Unit.')} />
        <meta property="og:url" content="https://resudb.com/herramientas" />
        <meta property="og:image" content="https://resudb.com/metadata-img.png" />
      </Helmet>
      <div className="text-center px-4 sm:px-6 mb-8">
        <h1 className="font-bebas text-4xl sm:text-5xl md:text-7xl tracking-wider sm:tracking-widest text-white uppercase mb-4 break-words">{t('tools_page.tactical_tools')}</h1>
        <p className="font-inter text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">{t('tools_page.tools_desc')}</p>
      </div>

      {/* TABS */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 px-4 max-w-full">
        <button 
          onClick={() => selectTab('mansion')}
          className={`relative px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-colors duration-300 cursor-pointer flex items-center gap-2 ${activeTab === 'mansion' ? 'text-white' : 'bg-transparent text-gray-500 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'mansion' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-full bg-amber-600 shadow-[0_0_15px_rgba(217,119,6,0.55)] -z-10"
            />
          )}
          <span className="relative z-10">{t('tools_page.tab_mansion', 'Mansión')}</span>
          <span className="relative z-10 px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-amber-300 border border-amber-400/30">
            {t('tools_page.badge_new', 'NUEVO')}
          </span>
        </button>
        <button 
          onClick={() => selectTab('training')}
          className={`relative px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-colors duration-300 cursor-pointer flex items-center gap-2 ${activeTab === 'training' ? 'text-white' : 'bg-transparent text-gray-500 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'training' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-full bg-blood-red shadow-[0_0_15px_rgba(255,0,0,0.5)] -z-10"
            />
          )}
          <span className="relative z-10">{t('tools_page.tab_svs_as', 'Puntos SvS / AS')}</span>
          <span className="relative z-10 px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-red-200 border border-red-400/30">
            7D
          </span>
        </button>
        <button 
          onClick={() => selectTab('treasures')}
          className={`relative px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-colors duration-300 cursor-pointer ${activeTab === 'treasures' ? 'text-white' : 'bg-transparent text-gray-500 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'treasures' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-full bg-purple-700 shadow-[0_0_15px_rgba(128,0,128,0.5)] -z-10"
            />
          )}
          <span className="relative z-10">{t('tools_page.tab_treasures', 'Tesoros / Joyas')}</span>
        </button>
        <button 
          onClick={() => selectTab('luminio')}
          className={`relative px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-colors duration-300 cursor-pointer ${activeTab === 'luminio' ? 'text-white' : 'bg-transparent text-gray-500 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'luminio' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-full bg-yellow-600 shadow-[0_0_15px_rgba(202,138,4,0.5)] -z-10"
            />
          )}
          <span className="relative z-10">{t('tools_page.tab_luminio', 'Luminio (Árbol)')}</span>
        </button>
        <button 
          onClick={() => selectTab('villains')}
          className={`relative px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-colors duration-300 cursor-pointer flex items-center gap-2 ${activeTab === 'villains' ? 'text-white' : 'bg-transparent text-gray-500 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'villains' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-full bg-red-800 shadow-[0_0_15px_rgba(185,28,28,0.55)] -z-10"
            />
          )}
          <span className="relative z-10">{t('tools_page.tab_villains', 'Villanos & Ruinas')}</span>
          <span className="relative z-10 px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-red-300 border border-red-400/30">
            v1.12
          </span>
        </button>
        <Link 
          to="/conversores"
          className="px-4 sm:px-6 py-2 font-mono text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2 bg-gradient-to-r from-purple-900/60 to-amber-900/60 text-purple-200 border border-purple-500/40 hover:text-white hover:border-purple-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        >
          <span>{t('tools_page.tab_converters', 'Conversores Tácticos')}</span>
          <span className="px-1.5 py-0.5 text-[9px] rounded bg-purple-500/30 text-purple-200 border border-purple-400/30">
            {t('tools_page.badge_new', 'NUEVO')}
          </span>
        </Link>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'mansion' && (
          <motion.div
            key="mansion"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: TACTICAL_EASE }}
          >
            <MansionCalculator />
          </motion.div>
        )}

        {activeTab === 'training' && (
          <motion.div
            key="training"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: TACTICAL_EASE }}
          >
            <EventPointsCalculator />
          </motion.div>
        )}
        
        {activeTab === 'treasures' && (
          <motion.div
            key="treasures"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: TACTICAL_EASE }}
          >
            <Treasures />
            <Jewels />
          </motion.div>
        )}

        {activeTab === 'luminio' && (
          <motion.div
            key="luminio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: TACTICAL_EASE }}
          >
            <LuminioTree 
              baseLevels={luminioBase} 
              targetLevels={luminioTarget} 
              onBaseChange={handleLuminioBaseChange} 
              onTargetChange={handleLuminioTargetChange} 
            />
            <ResearchTreesExplorer />
          </motion.div>
        )}

        {activeTab === 'villains' && (
          <motion.div
            key="villains"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: TACTICAL_EASE }}
          >
            <VillainsCalculator />
          </motion.div>
        )}
      </AnimatePresence>
      
      <RedQueenAI />
    </div>
  );
};

export default Calculadoras;
