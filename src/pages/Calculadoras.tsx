import React, { useState, useEffect, Suspense } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LUMINIO_NODES, getLuminioMinDepLevel } from '../data/luminio';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { TACTICAL_EASE, TACTICAL_SPRING } from '../components/MotionPrimitives';
import { OnboardingTour, useOnboarding, TutorialButton } from '../components/OnboardingTour';
import type { Step } from 'react-joyride';

const EventPointsCalculator = React.lazy(() => import('../components/EventPointsCalculator'));
const Treasures = React.lazy(() => import('../components/Treasures'));
const Jewels = React.lazy(() => import('../components/Jewels'));
const LuminioTree = React.lazy(() => import('../components/LuminioTree'));
const MansionCalculator = React.lazy(() => import('../components/MansionCalculator'));
const VillainsCalculator = React.lazy(() => import('../components/VillainsCalculator'));
const ResearchTreesExplorer = React.lazy(() => import('../components/ResearchTreesModal'));
const RedQueenAI = React.lazy(() => import('../components/RedQueenAI'));

const CalculatorTabFallback = () => (
  <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col items-center justify-center gap-3 text-gray-400 font-mono text-xs uppercase tracking-widest">
    <div className="w-8 h-8 rounded-full border-2 border-blood-red/30 border-t-neon-red animate-spin" />
    <span>Cargando módulo táctico...</span>
  </div>
);

const Calculadoras = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');
  const isJa = i18n.language.startsWith('ja');
  const { run, startTour, handleJoyrideCallback, stepIndex } = useOnboarding('herramientas_v2');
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

  const tourSteps: Step[] = [
    {
      target: '.tour-tools-mansion',
      content: isJa
        ? '【拠点（マンション）】Lv.1〜30およびプレステージP1〜P10の必要資源・時間・25施設のレアアース計算を行えます。'
        : isEn
          ? 'Mansion (P1–P10): Calculate exact Food, Wood, Iron, Oil, Luminio, Rare Earth, and timers across all 25 base buildings.'
          : 'Mansión (P1–P10): Calcula exactamente Comida, Madera, Hierro, Petróleo, Luminio, Tierra Rara y tiempos de los 25 edificios de tu base.',
    },
    {
      target: '.tour-tools-events',
      content: isJa
        ? '【SvS / エースサミット計算機】7日間の全ポイント項目に対応。手持ち資材、研究CPアシスタント、Day3訓練シミュレーター（色別加速＆OCR読込）で獲得予定スコアを算出できます。'
        : isEn
          ? 'SvS / Ace Summit Points (7D): Plan all 7 days with your real inventory, use the Research CP Assistant, and simulate Day 3 troop training queues with rarity-colored speedups or OCR.'
          : 'Puntos SvS / AS (7 Días): Planifica cada día de la Cumbre de Ases con tu inventario real, usa el Asistente de CP de Investigaciones y simula colas de entrenamiento con aceleradores u OCR en el Día 3.',
    },
    {
      target: '.tour-tools-treasures',
      content: isJa
        ? '【秘宝・ジュエル】6部位の神話秘宝と18種のジュエル強化に必要な破片・研磨剤・設計図・上級研磨剤を一括計算します。'
        : isEn
          ? 'Treasures & Jewels: Compute exact Fragments, Polish, Blueprints, and Advanced Polish for all 6 Mythic Treasures and 18 Jewels.'
          : 'Tesoros y Joyas: Calcula exactamente Fragmentos, Pulidor, Planos y Pulidor Avanzado para los 6 Tesoros Míticos y las 18 Joyas.',
    },
    {
      target: '.tour-tools-luminio',
      content: isJa
        ? '【ルミニウムツリー＆基礎研究】研究所レベル（P1〜P5）の上限と最小前提条件を自動反映。下部には通常研究所723種の検索ツールも搭載しています。'
        : isEn
          ? 'Luminio Tree & 723 Base Techs: Set your Lab Prestige (P1–P5), pick current and target nodes (minimum prerequisites auto-fill), and browse all 723 regular lab researches below.'
          : 'Árbol de Luminio + 723 Investigaciones: Elige el Prestigio de tu Laboratorio (P1–P5), marca tu nivel actual y objetivo (los requisitos mínimos se activan solos) y consulta las 723 investigaciones base debajo.',
    },
    {
      target: '.tour-tools-villains',
      content: isJa
        ? '【ヴィラン＆遺跡】クラウザー・エクセラ・ウェスカーのスキル強化素材と覚醒触媒の成功確率をシミュレーションできます。'
        : isEn
          ? 'Villains & Ruins: Calculate Enhancers, Breakthrough Drugs I/II/III, and Awakening catalyst odds for Krauser, Excella, and Albert Wesker.'
          : 'Villanos & Ruinas: Calcula Mejoradores, Pociones I/II/III y simula probabilidades de Despertar para Krauser, Excella y Albert Wesker.',
    },
    {
      target: '.tour-tools-converters',
      content: isJa
        ? '【変換機ハブ】秘宝交換・加速合計・安全資源カバン・ルミニウム変換・ジュエル＆神話ファイル交換へすぐ移動できます。'
        : isEn
          ? 'Tactical Converters: Quick access to Treasure Exchange, Speedup totals, Safe Resource Bags, Luminio conversion, and Jewel/Mythic File exchanges.'
          : 'Conversores Tácticos: Acceso directo a Tienda de Tesoros, Aceleradores, Maletines Seguros, Luminio y Joyas/Archivos Míticos.',
    },
    {
      target: '.tour-tools-content',
      content: isJa
        ? 'ここで各ツールを操作します。戦略の相談が必要な時は右下の Red Queen IA ボタンからいつでも質問できます。'
        : isEn
          ? 'This is your active calculator workspace. Need strategic advice? Click the floating Red Queen AI button in the bottom-right corner anytime.'
          : 'Aquí interactúas con la calculadora seleccionada. Si tienes dudas tácticas, abre el botón flotante de Red Queen IA en la esquina inferior derecha.',
    },
  ];

  return (
    <div className="pt-24 min-h-screen relative z-10 w-full overflow-x-hidden">
      <OnboardingTour run={run} steps={tourSteps} stepIndex={stepIndex} handleJoyrideCallback={handleJoyrideCallback} />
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
        <div className="mt-4 flex justify-center">
          <TutorialButton
            onClick={startTour}
            className="flex items-center gap-2 bg-black/80 hover:bg-blood-red/20 border border-gray-700 hover:border-blood-red text-gray-300 hover:text-white px-4 py-1.5 rounded-full transition-all cursor-pointer group shadow-lg text-xs font-mono"
          />
        </div>
      </div>

      {/* TABS — 2x3 Symmetrical Grid on Mobile, Centered Pills on Desktop */}
      <div className="relative isolate grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-3 sm:px-4 max-w-5xl mx-auto">
        <button 
          onClick={() => selectTab('mansion')}
          className={`tour-tools-mansion relative px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 ${activeTab === 'mansion' ? 'text-white font-bold' : 'bg-black/50 sm:bg-transparent text-gray-400 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'mansion' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-xl sm:rounded-full bg-amber-600 shadow-[0_0_15px_rgba(217,119,6,0.55)] z-0"
            />
          )}
          <span className="relative z-10 truncate">{t('tools_page.tab_mansion', 'Mansión')}</span>
          <span className="relative z-10 hidden sm:inline px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-amber-300 border border-amber-400/30 shrink-0">
            {t('tools_page.badge_new', 'NUEVO')}
          </span>
        </button>
        <button 
          onClick={() => selectTab('training')}
          className={`tour-tools-events relative px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 ${activeTab === 'training' ? 'text-white font-bold' : 'bg-black/50 sm:bg-transparent text-gray-400 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'training' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-xl sm:rounded-full bg-blood-red shadow-[0_0_15px_rgba(255,0,0,0.5)] z-0"
            />
          )}
          <span className="relative z-10 truncate">{t('tools_page.tab_svs_as', 'Puntos SvS / AS')}</span>
          <span className="relative z-10 hidden sm:inline px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-red-200 border border-red-400/30 shrink-0">
            AS/SvS
          </span>
        </button>
        <button 
          onClick={() => selectTab('treasures')}
          className={`tour-tools-treasures relative px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-colors duration-300 cursor-pointer flex items-center justify-center min-w-0 ${activeTab === 'treasures' ? 'text-white font-bold' : 'bg-black/50 sm:bg-transparent text-gray-400 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'treasures' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-xl sm:rounded-full bg-purple-700 shadow-[0_0_15px_rgba(128,0,128,0.5)] z-0"
            />
          )}
          <span className="relative z-10 truncate">{t('tools_page.tab_treasures', 'Tesoros / Joyas')}</span>
        </button>
        <button 
          onClick={() => selectTab('luminio')}
          className={`tour-tools-luminio relative px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-colors duration-300 cursor-pointer flex items-center justify-center min-w-0 ${activeTab === 'luminio' ? 'text-white font-bold' : 'bg-black/50 sm:bg-transparent text-gray-400 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'luminio' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-xl sm:rounded-full bg-yellow-600 shadow-[0_0_15px_rgba(202,138,4,0.5)] z-0"
            />
          )}
          <span className="relative z-10 truncate">{t('tools_page.tab_luminio', 'Luminio (Árbol)')}</span>
        </button>
        <button 
          onClick={() => selectTab('villains')}
          className={`tour-tools-villains relative px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 ${activeTab === 'villains' ? 'text-white font-bold' : 'bg-black/50 sm:bg-transparent text-gray-400 border border-gray-800 hover:text-white hover:border-gray-500'}`}
        >
          {activeTab === 'villains' && (
            <motion.span
              layoutId="calculadoras-active-tab"
              transition={TACTICAL_SPRING}
              className="absolute inset-0 rounded-xl sm:rounded-full bg-red-800 shadow-[0_0_15px_rgba(185,28,28,0.55)] z-0"
            />
          )}
          <span className="relative z-10 truncate">{t('tools_page.tab_villains', 'Villanos & Ruinas')}</span>
          <span className="relative z-10 hidden sm:inline px-1.5 py-0.5 text-[9px] rounded bg-black/40 text-red-300 border border-red-400/30 shrink-0">
            v1.13
          </span>
        </button>
        <Link 
          to="/conversores"
          className="tour-tools-converters px-2.5 sm:px-5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-sm uppercase tracking-wide sm:tracking-widest rounded-xl sm:rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 bg-gradient-to-r from-purple-900/60 to-amber-900/60 text-purple-200 border border-purple-500/40 hover:text-white hover:border-purple-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        >
          <span className="truncate">{t('tools_page.tab_converters', 'Conversores')}</span>
          <span className="hidden sm:inline px-1.5 py-0.5 text-[9px] rounded bg-purple-500/30 text-purple-200 border border-purple-400/30 shrink-0">
            {t('tools_page.badge_new', 'NUEVO')}
          </span>
        </Link>
      </div>

      <div className="tour-tools-content">
      <Suspense fallback={<CalculatorTabFallback />}>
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
      </Suspense>
      </div>
      
      <Suspense fallback={null}>
        <RedQueenAI />
      </Suspense>
    </div>
  );
};

export default Calculadoras;
