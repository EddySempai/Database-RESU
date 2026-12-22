import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TACTICAL_EASE, TACTICAL_SPRING } from '../components/MotionPrimitives';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Star, Sword, Shield, Heart, ChevronLeft, ChevronRight, Users, Volume2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useOperativos } from '../hooks/useOperativos';
import { useSound } from '../contexts/SoundContext';
import {
  calculateRequiredExp,
  calculateRequiredContracts,
  calculateRequiredMythicFiles,
  calculateSkillBooks,
  getMaxSkillsByRarity,
  HERO_MAX_LEVEL,
  HERO_MAX_STAR_LEGENDARY,
  HERO_MAX_STAR_STANDARD,
  MYTHIC_PASSIVE_PCT_BY_LEVEL
} from '../utils/calculators';
import HeroSkinView from '../components/HeroSkinView';
import { getHeroSkinMeta } from '../data/heroSkins';
import { getHeroSpineConfig } from '../data/heroSpineData';
import { getUnitIconUrl } from '../utils/unitIcons';
import EquipamientoView from '../components/EquipamientoView';
import SendToEventButton from '../components/SendToEventButton';

const Spine2DViewer = React.lazy(() => import('../components/Spine2DViewer'));

const getUnitIcon = (type: string) => {
  const iconUrl = getUnitIconUrl(type);
  if (!iconUrl) return null;
  return <img src={iconUrl} alt={type} className="w-4 h-4 object-contain inline-block shrink-0" />;
};

const getUnitColor = (_type?: string) => {
  return 'text-white bg-black/85 border border-white/30 shadow-[0_0_10px_rgba(0,0,0,0.8)] backdrop-blur-md';
};

const getCleanIconUrl = (url: string) => {
  if (!url) return '';
  let cleanUrl = url.trim();
  if (cleanUrl.startsWith('/public')) {
    cleanUrl = cleanUrl.replace('/public', '');
  } else if (cleanUrl.startsWith('public/')) {
    cleanUrl = cleanUrl.replace('public/', '/');
  }
  if (!cleanUrl.startsWith('/') && !cleanUrl.startsWith('http')) {
    cleanUrl = '/' + cleanUrl;
  }
  return cleanUrl;
};

const formatSkillDesc = (desc: string) => {
  if (!desc) return '';
  let cleaned = desc.trim();
  cleaned = cleaned.replace(/^[^A-ZÁÉÍÓÚa-záéíóú0-9\s]+/, '');
  cleaned = cleaned.replace(/^[a-zA-Z0-9](?=[A-ZÁÉÍÓÚ])/, '');
  return cleaned.replace(/\{0\}/g, '').replace(/\{1\}/g, '').replace(/\s+/g, ' ').trim();
};

const CHARACTER_BG_MAP: Record<string, string> = {
  barry: '/operativos/bg/Character_bg_01.webp',
  brad: '/operativos/bg/Character_bg_01.webp',
  mark: '/operativos/bg/Character_bg_02.webp',
  robert: '/operativos/bg/Character_bg_02.webp',
  becca: '/operativos/bg/Character_bg_02.webp',
  katherine: '/operativos/bg/Character_bg_02.webp',
  alyssa: '/operativos/bg/Character_bg_02.webp',
  tyrone: '/operativos/bg/Character_bg_02.webp',
  ada: '/operativos/bg/Character_bg_02.webp',
  carlos: '/operativos/bg/Character_bg_03.webp',
  mikhail: '/operativos/bg/Character_bg_03.webp',
  tyrell: '/operativos/bg/Character_bg_03.webp',
  murphy: '/operativos/bg/Character_bg_03.webp',
  jill: '/operativos/bg/Character_bg_03.webp',
  claire: '/operativos/bg/Character_bg_04.webp',
  marvin: '/operativos/bg/Character_bg_04.webp',
  leon: '/operativos/bg/Character_bg_04.webp',
  billy: '/operativos/bg/Character_bg_05.webp',
  rebecca: '/operativos/bg/Character_bg_05.webp',
  chris: '/operativos/bg/Character_bg_06.webp',
  ashley: '/operativos/bg/Character_bg_07.webp',
  luis: '/operativos/bg/Character_bg_08.webp',
  jack: '/operativos/bg/Character_bg_08.webp',
  krauser: '/operativos/bg/Character_bg_08.webp',
  piers: '/operativos/bg/Character_bg_09.webp',
  jake: '/operativos/bg/Character_bg_10.webp',
  sherry: '/operativos/bg/Character_bg_10.webp',
  cazadora: '/operativos/bg/Character_bg_11.webp',
  cazador: '/operativos/bg/Character_bg_11.webp',
  excella: '/operativos/bg/Character_bg_12.webp',
  'bsaa-chris': '/operativos/bg/Character_bg_13.webp',
  sheva: '/operativos/bg/Character_bg_13.webp',
  'albert-wesker': '/operativos/bg/Character_bg_15.webp',
  'agente-leon': '/operativos/bg/Character_bg_14.webp',
  'ada-re4': '/operativos/bg/Character_bg_14.webp',
  hunk: '/operativos/bg/Character_bg_16.webp'
};

const OperativoDetalle = () => {
  const { t, i18n } = useTranslation();
  const { playVoice, playHover, playClick } = useSound();
  const operativosData = useOperativos();
  const { id } = useParams();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('skills');
  
  const op = operativosData.find((o: any) => o.id === id);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [targetLevel, setTargetLevel] = useState(100);
  const [currentStar, setCurrentStar] = useState(0);
  const [currentNode, setCurrentNode] = useState(0);
  const [targetStar, setTargetStar] = useState(6);
  const [targetNode, setTargetNode] = useState(0);

  const [skillsState, setSkillsState] = useState<Record<string, { current: number; target: number }>>({
    c1: { current: 1, target: 5 },
    c2: { current: 1, target: 5 },
    c3: { current: 1, target: 5 },
    e1: { current: 1, target: 5 },
    e2: { current: 1, target: 5 },
    e3: { current: 1, target: 5 }
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const requestedTab = params.get('tab');
    if (requestedTab === 'skin' || location.hash === '#skin') {
      if (op && getHeroSkinMeta(op.id)) {
        setActiveTab('skin');
      }
    } else if (requestedTab && ['skills', 'exp', 'stars', 'books', 'equipment'].includes(requestedTab)) {
      setActiveTab(requestedTab);
    }
    window.scrollTo(0, 0);
    if (op) {
      setTimeout(() => {
        playVoice(op.id, i18n.language);
      }, 500);
    }
  }, [op?.id, i18n.language, location.search, location.hash]);

  if (!op) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <h1 className="font-bebas text-4xl text-neon-red mb-4">{t('op_detail.not_found')}</h1>
        <Link to="/heroes" className="inline-flex items-center gap-2 font-mono text-sm text-gray-400 hover:text-white border border-gray-800 px-4 py-2 bg-black">
          <ChevronLeft size={16} /> {t('op_detail.back_to_db')}
        </Link>
      </div>
    );
  }

  const rarity = op.rarity || 'Desconocida';
  const maxSkills = getMaxSkillsByRarity(rarity);
  const isLegendaryHero = (op as any).maxStars === 8 || /legend/i.test(rarity) || rarity === 'レジェンダリー' || rarity === 'レジェンド';
  const heroMaxStars = isLegendaryHero ? HERO_MAX_STAR_LEGENDARY : HERO_MAX_STAR_STANDARD;
  const displayedStats = (op as any).statsLv100 || op.stats;
  const mythicCalc = calculateRequiredMythicFiles(currentStar, currentNode, targetStar, targetNode);

  const fieldSkills = (op?.skills || []).filter((s: any) => s.type === 'Campo' || s.type === 'Field' || s.type === 'フィールド');
  const exploreSkills = (op?.skills || []).filter((s: any) => s.type === 'Exploración' || s.type === 'Exploration' || s.type === '探索');

  const all6Skills = [
    { id: 'c1', type: 'Campo' as const, code: 'C1', name: (fieldSkills[0] as any)?.name || 'Habilidad de Campo 1', description: (fieldSkills[0] as any)?.description, iconUrl: (fieldSkills[0] as any)?.iconUrl },
    { id: 'c2', type: 'Campo' as const, code: 'C2', name: (fieldSkills[1] as any)?.name || 'Habilidad de Campo 2', description: (fieldSkills[1] as any)?.description, iconUrl: (fieldSkills[1] as any)?.iconUrl },
    { id: 'c3', type: 'Campo' as const, code: 'C3', name: (fieldSkills[2] as any)?.name || 'Habilidad de Campo 3', description: (fieldSkills[2] as any)?.description, iconUrl: (fieldSkills[2] as any)?.iconUrl },
    { id: 'e1', type: 'Exploración' as const, code: 'E1', name: (exploreSkills[0] as any)?.name || 'Habilidad de Exploración 1', description: (exploreSkills[0] as any)?.description, iconUrl: (exploreSkills[0] as any)?.iconUrl },
    { id: 'e2', type: 'Exploración' as const, code: 'E2', name: (exploreSkills[1] as any)?.name || 'Habilidad de Exploración 2', description: (exploreSkills[1] as any)?.description, iconUrl: (exploreSkills[1] as any)?.iconUrl },
    { id: 'e3', type: 'Exploración' as const, code: 'E3', name: (exploreSkills[2] as any)?.name || 'Habilidad de Exploración 3', description: (exploreSkills[2] as any)?.description, iconUrl: (exploreSkills[2] as any)?.iconUrl }
  ];

  const campoSkillsList = all6Skills.filter(s => s.type === 'Campo');
  const exploreSkillsList = all6Skills.filter(s => s.type === 'Exploración');

  const totalCampoBooks = campoSkillsList.reduce((sum: number, skill: any) => {
    const st = skillsState[skill.id] || { current: 1, target: 5 };
    return sum + calculateSkillBooks(st.current, st.target);
  }, 0);

  const totalExploreBooks = exploreSkillsList.reduce((sum: number, skill: any) => {
    const st = skillsState[skill.id] || { current: 1, target: 5 };
    return sum + calculateSkillBooks(st.current, st.target);
  }, 0);

  const localImage = `/operativos/${op.imageUrl.split('/').pop()}`;
  const spineConfig = getHeroSpineConfig(op.id);

  const hasSkin = Boolean(getHeroSkinMeta(op.id));

  const tabs = [
    { id: 'skills', label: t('op_detail.tab_skills') },
    { id: 'exp', label: t('op_detail.tab_exp') },
    { id: 'stars', label: t('op_detail.tab_stars') },
    { id: 'books', label: t('op_detail.tab_books') },
    { id: 'equipment', label: t('op_detail.tab_equipment') },
    ...(hasSkin
      ? [{
          id: 'skin',
          label: i18n.language.startsWith('ja')
            ? 'スキン'
            : i18n.language.startsWith('en')
              ? 'Skin'
              : 'Skin / Aspecto'
        }]
      : [])
  ];

  // Drag-to-scroll event handlers for Tab Bar (igual que en Admin)
  const tabBarRef = useRef<HTMLDivElement>(null);
  const [isDraggingTabs, setIsDraggingTabs] = useState(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);

  const handleTabsMouseDown = (e: React.MouseEvent) => {
    if (!tabBarRef.current) return;
    setIsDraggingTabs(true);
    hasMovedRef.current = false;
    startXRef.current = e.pageX - tabBarRef.current.offsetLeft;
    scrollLeftRef.current = tabBarRef.current.scrollLeft;
  };

  const handleTabsMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingTabs || !tabBarRef.current) return;
    e.preventDefault();
    const x = e.pageX - tabBarRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.6;
    if (Math.abs(walk) > 4) {
      hasMovedRef.current = true;
    }
    tabBarRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleTabsMouseUp = () => {
    setIsDraggingTabs(false);
  };

  const handleTabsWheel = (e: React.WheelEvent) => {
    if (tabBarRef.current && e.deltaY !== 0) {
      tabBarRef.current.scrollLeft += e.deltaY;
    }
  };

  const scrollTabs = (amount: number) => {
    playClick();
    if (tabBarRef.current) {
      tabBarRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const renderDraggableTabsBar = (centerOnDesktop = false) => (
    <div className="w-full mb-6 border-b border-gray-800/80 pb-2 flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => scrollTabs(-220)}
        className="p-1.5 rounded bg-black/60 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600 transition-all shrink-0 cursor-pointer"
        title={t('op_detail.scroll_left', 'Desplazar a la izquierda')}
      >
        <ChevronLeft size={15} />
      </button>

      <div
        ref={tabBarRef}
        onMouseDown={handleTabsMouseDown}
        onMouseMove={handleTabsMouseMove}
        onMouseUp={handleTabsMouseUp}
        onMouseLeave={handleTabsMouseUp}
        onWheel={handleTabsWheel}
        className={`flex-1 flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto scrollbar-none touch-pan-x cursor-grab active:cursor-grabbing select-none ${
          centerOnDesktop ? 'justify-start md:justify-center' : 'justify-start'
        }`}
      >
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                if (hasMovedRef.current) return;
                playClick();
                setActiveTab(tab.id);
              }}
              className={`relative shrink-0 whitespace-nowrap font-mono text-[11px] sm:text-xs uppercase tracking-wider px-3.5 py-2 sm:px-4 sm:py-2.5 transition-colors cursor-pointer rounded-t-sm ${
                isActive
                  ? (tab.id === 'equipment' || tab.id === 'skin' ? 'text-yellow-400 font-bold' : 'text-white font-bold')
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="op-detail-active-tab"
                  transition={TACTICAL_SPRING}
                  className={`absolute inset-0 rounded-t-sm -z-10 ${
                    tab.id === 'equipment' || tab.id === 'skin'
                      ? 'bg-yellow-500/20 border-b-2 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                      : 'bg-blood-red/20 border-b-2 border-blood-red'
                  }`}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => scrollTabs(220)}
        className="p-1.5 rounded bg-black/60 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-600 transition-all shrink-0 cursor-pointer"
        title={t('op_detail.scroll_right', 'Desplazar a la derecha')}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );

  return (
    <div className="w-full pt-24 sm:pt-28 pb-12 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10 flex flex-col">
      <Helmet>
        <title>{`${op.name} - Guía y Estadísticas | Resident Evil: Survival Unit Wiki`}</title>
        <meta name="description" content={`Guía táctica completa de ${op.name} en Resident Evil: Survival Unit Wiki. Conoce sus habilidades de campo y exploración, estadísticas, talentos y armas exclusivas.`} />
        <link rel="canonical" href={`https://resudb.com/heroes/${op.id}`} />
        <meta property="og:title" content={`${op.name} | Resident Evil: Survival Unit Wiki`} />
        <meta property="og:description" content={`Consulta los datos tácticos de ${op.name}: tipo de unidad, habilidades y calculadoras de optimización en la Wiki de RESU.`} />
        <meta property="og:url" content={`https://resudb.com/heroes/${op.id}`} />
        <meta property="og:image" content={op.iconUrl || `https://resudb.com/operativos/${op.imageUrl.split('/').pop()}`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {/* Top Back Link */}
      <div className="mb-6 flex items-center justify-between">
        <Link 
          to="/heroes" 
          onMouseEnter={playHover}
          onClick={playClick}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors bg-black/60 border border-gray-800 hover:border-gray-600 px-3.5 py-2 rounded-sm shadow-md"
        >
          <ChevronLeft size={16} /> {t('op_detail.back_to_db')}
        </Link>
      </div>

      {activeTab === 'equipment' ? (
        <div className="w-full flex flex-col min-w-0">
          {renderDraggableTabsBar(true)}

          <EquipamientoView op={op} />
        </div>
      ) : activeTab === 'skin' && hasSkin ? (
        <div className="w-full flex flex-col min-w-0">
          {renderDraggableTabsBar(true)}

          <HeroSkinView heroId={op.id} />
        </div>
      ) : (
        <div className="w-full flex flex-col md:flex-row gap-6 md:gap-8 min-w-0">
          {/* Left Column: Visual & Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full md:w-1/3 flex flex-col min-w-0"
          >
            <div className="bg-[#050505] border border-gray-800 p-4 sm:p-6 relative overflow-hidden group rounded-sm flex-1">
              {CHARACTER_BG_MAP[op.id] && (
                <div 
                  className="absolute inset-x-0 top-0 h-48 sm:h-[450px] bg-cover bg-center pointer-events-none opacity-80 rounded-t-sm transition-opacity duration-300"
                  style={{ 
                    backgroundImage: `url(${CHARACTER_BG_MAP[op.id]})`,
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, transparent 100%)'
                  }}
                />
              )}
              <div className="absolute inset-0 bg-blood-red/5 pointer-events-none" />
              <h1 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest relative z-10 drop-shadow-[0_0_10px_rgba(255,42,42,0.5)] flex items-center gap-3">
                {op.name}
                <button 
                  onClick={() => { playClick(); playVoice(op.id, i18n.language); }}
                  onMouseEnter={playHover}
                  className="text-gray-400 hover:text-white transition-colors"
                  title={t('op_detail.play_voice', 'Reproducir voz')}
                >
                  <Volume2 size={24} />
                </button>
              </h1>
              <div className="flex items-center gap-3 mb-4 sm:mb-6 relative z-10 flex-wrap">
                <p className="font-mono text-gray-200 font-bold text-xs uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">{t('op_detail.tactical_dossier')}</p>
                {op.unitType && op.unitType !== 'Desconocido' && (
                  <div className={`flex items-center gap-1 px-2 py-1 border text-[10px] font-mono uppercase tracking-widest ${getUnitColor(op.unitType)}`}>
                    {getUnitIcon(op.unitType)} {op.unitType}
                  </div>
                )}
              </div>
              
              <div className="h-[350px] sm:h-[420px] md:h-auto md:aspect-[3/4] relative z-10 mb-4 sm:mb-6 flex justify-center items-center">
                {spineConfig ? (
                  <Suspense
                    fallback={
                      <img
                        src={localImage}
                        onError={(e) => { e.currentTarget.src = op.imageUrl; }}
                        alt={op.name}
                        className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                      />
                    }
                  >
                    <Spine2DViewer
                      frameless
                      skelUrl={spineConfig.skelUrl}
                      atlasUrl={spineConfig.atlasUrl}
                      animation={spineConfig.animation}
                      scale={spineConfig.scale}
                      offsetX={spineConfig.offsetX}
                      offsetY={spineConfig.offsetY}
                      title={op.name}
                      fallbackSrc={localImage}
                      fallbackOnErrorSrc={op.imageUrl}
                      fallbackClassName="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                    />
                  </Suspense>
                ) : (
                  <img 
                    src={localImage}
                    onError={(e) => { e.currentTarget.src = op.imageUrl; }}
                    alt={op.name} 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                  />
                )}
              </div>

              {op.stats && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, ease: TACTICAL_EASE }}
                  className="space-y-2 border-t border-gray-800 pt-4 sm:pt-6 relative z-10"
                >
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <h3 className="font-mono text-gray-500 text-xs uppercase tracking-widest">
                      {t('op_detail.max_stats')}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-[10px] font-mono font-bold text-amber-400">
                      {t('op_detail.lvl_prefix', 'Nv.')} 100
                    </span>
                  </div>
                  <div className="grid grid-cols-2 bg-black/50 p-2.5 border border-gray-800/50">
                    <div className="flex items-center gap-2 text-green-500"><Heart size={14} /> <span className="font-bebas tracking-wider text-sm">{t('heroes.health')}</span></div>
                    <span className="font-mono text-white font-bold text-xs text-right">{displayedStats.health.toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-2 bg-black/50 p-2.5 border border-gray-800/50">
                    <div className="flex items-center gap-2 text-blood-red"><Sword size={14} /> <span className="font-bebas tracking-wider text-sm">{t('heroes.attack')}</span></div>
                    <span className="font-mono text-white font-bold text-xs text-right">{displayedStats.attack.toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-2 bg-black/50 p-2.5 border border-gray-800/50">
                    <div className="flex items-center gap-2 text-blue-500"><Shield size={14} /> <span className="font-bebas tracking-wider text-sm">{t('heroes.defense')}</span></div>
                    <span className="font-mono text-white font-bold text-xs text-right">{displayedStats.defense.toLocaleString()}</span>
                  </div>
                  {displayedStats.troops && (
                    <div className="grid grid-cols-2 bg-black/50 p-2.5 border border-gray-800/50">
                      <span className="font-mono text-gray-400 uppercase text-[10px] tracking-wider self-center">{t('op_detail.base_troops', 'Tropas')}</span>
                      <span className="font-mono text-amber-300 font-bold text-xs text-right">{displayedStats.troops.toLocaleString()}</span>
                    </div>
                  )}
                </motion.div>
              )}

              {op.fieldStats && op.fieldStats.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: TACTICAL_EASE }}
                  className="mt-4 sm:mt-6 border-t border-gray-800 pt-4 sm:pt-6 relative z-10"
                >
                  <h3 className="font-mono text-blood-red text-xs uppercase tracking-widest mb-3 sm:mb-4 flex items-center gap-2">
                    <Sword size={14} /> {t('op_detail.field_bonuses')}
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    {op.fieldStats.map((stat: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center bg-blood-red/10 border border-blood-red/20 p-2.5 sm:p-3">
                        <span className="text-gray-400 font-mono text-[10px] uppercase w-2/3">{stat.label}</span>
                        <span className="text-neon-red font-bebas text-base sm:text-lg tracking-widest">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Habilidades VIP / Arma Especial */}
              {((op as any).skills || []).filter((s: any) => s.isVipSkill).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: TACTICAL_EASE }}
                  className="mt-4 sm:mt-6 border-t border-purple-500/30 pt-4 sm:pt-6 relative z-10"
                >
                  <h3 className="font-mono text-purple-400 uppercase tracking-widest text-xs flex items-center gap-2 mb-3 sm:mb-4">
                    <span className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.8)] shrink-0"></span>
                    {t('op_detail.vip_skill', 'Habilidad VIP')}
                  </h3>
                  <div className="space-y-3">
                    {((op as any).skills || []).filter((s: any) => s.isVipSkill).map((skill: any, idx: number) => (
                      <div key={idx} className="bg-[#050505] rounded-xl border border-purple-500/20 p-3 sm:p-4 shadow-[0_0_15px_rgba(168,85,247,0.05)]">
                        <div className="group flex gap-3 sm:gap-4 items-start">
                          <div className="relative shrink-0 flex items-center justify-center">
                            {skill.iconUrl ? (
                              <img 
                                src={getCleanIconUrl(skill.iconUrl)} 
                                alt={skill.name} 
                                className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-full shadow-[0_0_15px_rgba(168,85,247,0.15)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-all duration-300" 
                              />
                            ) : (
                              <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gray-900 border border-gray-700 flex items-center justify-center font-bebas text-purple-500 rounded-full shadow-inner group-hover:scale-110 transition-all duration-300">
                                V{idx + 1}
                              </div>
                            )}
                          </div>
                          <div className="flex-1 mt-0.5 min-w-0">
                            <h4 className="text-gray-100 font-bebas tracking-widest text-base sm:text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                            <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1 leading-relaxed group-hover:text-gray-300 transition-colors break-words overflow-hidden">{formatSkillDesc(skill.description)}</p>
                            <p className="text-[9px] sm:text-[10px] text-purple-400 font-mono mt-2 sm:mt-3 uppercase tracking-widest">{t('op_detail.unlocked_with_vip_stars', 'Se desbloquea con subir de nivel las estrellas del Operativo')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Tab Content */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full md:w-2/3 flex flex-col min-w-0"
          >
            {/* Tabs Header inside Right Column on PC / Mobile */}
            {renderDraggableTabsBar(false)}

            <div className="bg-[#050505] border border-gray-800 p-4 sm:p-6 flex-1 relative overflow-hidden rounded-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* TAB: Habilidades */}
                  {activeTab === 'skills' && (
                    <div>
                      <h2 className="font-bebas text-2xl sm:text-3xl tracking-widest text-white mb-4 sm:mb-6 flex items-center gap-3">
                        <Star className="text-neon-red shrink-0" /> {t('comparador.skill_archives')}
                      </h2>
                      <div className="text-gray-400 font-mono text-xs sm:text-sm mb-6 sm:mb-8 leading-relaxed">
                        {t('op_detail.rarity_desc_1')} <span className="text-white font-mono">{rarity}</span>{t('op_detail.rarity_desc_2')} <span className="text-neon-red font-bold font-mono">{maxSkills}</span>{t('op_detail.rarity_desc_3')}
                      </div>
                      <div className="mt-4 sm:mt-6">
                        <div className="bg-black border border-gray-800 p-3">
                          <div className="text-gray-500 font-mono text-[10px] uppercase tracking-widest mb-1 flex items-center gap-2">
                            <Users size={12} /> {t('op_detail.base_troops')}
                          </div>
                          <div className="text-white font-bebas text-lg sm:text-xl tracking-widest">{((op as any).stats?.troops || 0).toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
                {/* Exploración Skills */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.48, ease: TACTICAL_EASE }}
                  className="rounded-xl border border-gray-800/80 bg-gradient-to-b from-black/80 to-black/40 p-4 sm:p-5 backdrop-blur-sm shadow-xl"
                >
                  <div className="border-b border-emerald-500/20 pb-3 mb-4 sm:mb-5">
                    <h3 className="font-mono text-emerald-500 uppercase tracking-widest text-xs sm:text-sm flex items-center gap-2 sm:gap-3">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)] shrink-0"></span>
                      {t('op_detail.explore_skills')}
                    </h3>
                  </div>
                  <div className="space-y-4 sm:space-y-5">
                    {((op as any).skills || []).filter((s: any) => (s.type === 'Exploración' || s.type === 'Exploration' || s.type === '探索') && !s.isArmaEspecial && !s.isVipSkill).map((skill: any, idx: number) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: Math.min(idx * 0.07, 0.25), ease: TACTICAL_EASE }}
                        className="group flex gap-3 sm:gap-5 items-start p-2.5 sm:p-3 rounded-lg hover:bg-white/[0.03] border border-transparent hover:border-white/10 transition-colors duration-300"
                      >
                        <div className="relative shrink-0 flex items-center justify-center">
                          {skill.iconUrl ? (
                            <img 
                              src={getCleanIconUrl(skill.iconUrl)} 
                              alt={skill.name} 
                              className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-full shadow-[0_0_15px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-all duration-300" 
                            />
                          ) : (
                            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gray-900 border border-gray-700 flex items-center justify-center font-bebas text-emerald-500 rounded-full shadow-inner group-hover:scale-105 transition-all duration-300">
                              E{idx + 1}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0 mt-0.5">
                          <h4 className="text-gray-100 font-bebas tracking-widest text-base sm:text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1 leading-relaxed group-hover:text-gray-300 transition-colors break-words overflow-hidden">{formatSkillDesc(skill.description)}</p>
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Habilidad Especial de Exploración */}
                    {((op as any).skills || []).filter((s: any) => (s.type === 'Exploración' || s.type === 'Exploration' || s.type === '探索') && s.isArmaEspecial).length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.42, ease: TACTICAL_EASE }}
                        className="pt-4 mt-2 border-t border-purple-500/20"
                      >
                        <h4 className="font-mono text-purple-500 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_6px_rgba(168,85,247,0.8)] shrink-0"></span>
                          {t('op_detail.special_weapon_skill')}
                        </h4>
                        {((op as any).skills || []).filter((s: any) => (s.type === 'Exploración' || s.type === 'Exploration' || s.type === '探索') && s.isArmaEspecial).map((skill: any, idx: number) => (
                          <div key={idx} className="group flex gap-3 sm:gap-5 items-start p-2.5 sm:p-3 rounded-lg hover:bg-white/[0.03] border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 bg-purple-900/5">
                            <div className="relative shrink-0 flex items-center justify-center">
                              {skill.iconUrl ? (
                                <img 
                                  src={getCleanIconUrl(skill.iconUrl)} 
                                  alt={skill.name} 
                                  className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-full shadow-[0_0_15px_rgba(168,85,247,0.25)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-all duration-300" 
                                />
                              ) : (
                                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gray-900 border border-gray-700 flex items-center justify-center font-bebas text-purple-500 rounded-full shadow-inner group-hover:scale-105 transition-all duration-300">
                                  A{idx + 1}
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0 mt-0.5">
                              <h4 className="text-gray-100 font-bebas tracking-widest text-base sm:text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                              <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1 leading-relaxed group-hover:text-gray-300 transition-colors break-words overflow-hidden">{formatSkillDesc(skill.description)}</p>
                              <p className="text-[9px] sm:text-[10px] text-purple-400 font-mono mt-2 uppercase tracking-widest">{t('op_detail.unlocked_with_special_weapon')}</p>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Campo Skills */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.48, delay: 0.06, ease: TACTICAL_EASE }}
                  className="rounded-xl border border-gray-800/80 bg-gradient-to-b from-black/80 to-black/40 p-4 sm:p-5 backdrop-blur-sm shadow-xl"
                >
                  <div className="border-b border-blood-red/20 pb-3 mb-4 sm:mb-5">
                    <h3 className="font-mono text-blood-red uppercase tracking-widest text-xs sm:text-sm flex items-center gap-2 sm:gap-3">
                      <span className="w-2 h-2 bg-blood-red rounded-full shadow-[0_0_8px_#ff0000] shrink-0"></span>
                      {t('op_detail.field_skills')}
                    </h3>
                  </div>
                  <div className="space-y-4 sm:space-y-5">
                    {((op as any).skills || []).filter((s: any) => (s.type === 'Campo' || s.type === 'Field' || s.type === 'フィールド') && !s.isArmaEspecial && !s.isVipSkill).map((skill: any, idx: number) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: Math.min(idx * 0.07, 0.25), ease: TACTICAL_EASE }}
                        className="group flex gap-3 sm:gap-5 items-start p-2.5 sm:p-3 rounded-lg hover:bg-white/[0.03] border border-transparent hover:border-white/10 transition-colors duration-300"
                      >
                        <div className="relative shrink-0 flex items-center justify-center">
                          {skill.iconUrl ? (
                            <img 
                              src={getCleanIconUrl(skill.iconUrl)} 
                              alt={skill.name} 
                              className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-full shadow-[0_0_15px_rgba(220,38,38,0.15)] group-hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] group-hover:scale-105 transition-all duration-300" 
                            />
                          ) : (
                            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gray-900 border border-gray-700 flex items-center justify-center font-bebas text-blood-red rounded-full shadow-inner group-hover:scale-105 transition-all duration-300">
                              C{idx + 1}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0 mt-0.5">
                          <h4 className="text-gray-100 font-bebas tracking-widest text-base sm:text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1 leading-relaxed group-hover:text-gray-300 transition-colors break-words overflow-hidden">{formatSkillDesc(skill.description)}</p>
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Habilidad Especial de Campo */}
                    {((op as any).skills || []).filter((s: any) => (s.type === 'Campo' || s.type === 'Field' || s.type === 'フィールド') && s.isArmaEspecial).length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.42, ease: TACTICAL_EASE }}
                        className="pt-4 mt-2 border-t border-purple-500/20"
                      >
                        <h4 className="font-mono text-purple-500 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_6px_rgba(168,85,247,0.8)] shrink-0"></span>
                          {t('op_detail.special_weapon_skill')}
                        </h4>
                        {((op as any).skills || []).filter((s: any) => (s.type === 'Campo' || s.type === 'Field' || s.type === 'フィールド') && s.isArmaEspecial).map((skill: any, idx: number) => (
                          <div key={idx} className="group flex gap-3 sm:gap-5 items-start p-2.5 sm:p-3 rounded-lg hover:bg-white/[0.03] border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 bg-purple-900/5">
                            <div className="relative shrink-0 flex items-center justify-center">
                              {skill.iconUrl ? (
                                <img 
                                  src={getCleanIconUrl(skill.iconUrl)} 
                                  alt={skill.name} 
                                  className="w-11 h-11 sm:w-14 sm:h-14 object-contain rounded-full shadow-[0_0_15px_rgba(168,85,247,0.25)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-all duration-300" 
                                />
                              ) : (
                                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gray-900 border border-gray-700 flex items-center justify-center font-bebas text-purple-500 rounded-full shadow-inner group-hover:scale-105 transition-all duration-300">
                                  A{idx + 1}
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0 mt-0.5">
                              <h4 className="text-gray-100 font-bebas tracking-widest text-base sm:text-lg group-hover:text-white transition-colors">{skill.name}</h4>
                              <p className="text-xs sm:text-sm text-gray-400 font-inter mt-1 leading-relaxed group-hover:text-gray-300 transition-colors break-words overflow-hidden">{formatSkillDesc(skill.description)}</p>
                              <p className="text-[9px] sm:text-[10px] text-purple-400 font-mono mt-2 uppercase tracking-widest">{t('op_detail.unlocked_with_special_weapon')}</p>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>

              </div>
            </div>
          )}

          {/* TAB: Calc Experiencia */}
          {activeTab === 'exp' && (
            <div>
              <h2 className="font-bebas text-2xl sm:text-3xl tracking-widest text-white mb-2 flex items-center gap-3">
                <img src="/recursos/book_exp.webp" alt="Libro EXP" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
                {t('op_detail.tab_exp')}
              </h2>
              <p className="text-gray-500 font-mono text-[11px] sm:text-xs uppercase tracking-widest mb-6 sm:mb-8">{t('op_detail.exp_plan')}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { label: '1 ➔ 80', from: 1, to: 80 },
                  { label: '80 ➔ 100', from: 80, to: 100 },
                  { label: '1 ➔ 100', from: 1, to: 100 }
                ].map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => { setCurrentLevel(p.from); setTargetLevel(p.to); }}
                    className="px-2.5 py-1 rounded bg-black/70 hover:bg-blood-red/20 border border-gray-700 hover:border-blood-red text-xs font-mono text-gray-300 hover:text-white cursor-pointer transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 mb-6 sm:mb-8">
                <div>
                  <label className="block text-gray-400 font-mono text-xs uppercase mb-2">{t('op_detail.curr_level')}</label>
                  <input 
                    placeholder='0'
                    type="number" min="1" max={HERO_MAX_LEVEL}
                    value={currentLevel} 
                    onChange={e => {
                      let val = Number(e.target.value);
                      if (val > HERO_MAX_LEVEL) val = HERO_MAX_LEVEL;
                      if (val < 1 && e.target.value !== '') val = 1;
                      setCurrentLevel(val);
                    }}
                    className="w-full bg-black border border-gray-700 text-white p-3 font-mono outline-none focus:border-neon-red"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 font-mono text-xs uppercase mb-2">{t('op_detail.target_level')} (Máx. 100)</label>
                  <input 
                    placeholder='0'
                    type="number" min="1" max={HERO_MAX_LEVEL}
                    value={targetLevel} 
                    onChange={e => {
                      let val = Number(e.target.value);
                      if (val > HERO_MAX_LEVEL) val = HERO_MAX_LEVEL;
                      if (val < 1 && e.target.value !== '') val = 1;
                      setTargetLevel(val);
                    }}
                    className="w-full bg-black border border-gray-700 text-white p-3 font-mono outline-none focus:border-neon-red"
                  />
                </div>
              </div>

              <div className="bg-blood-red/10 border border-blood-red/30 p-4 sm:p-6 text-center flex flex-col items-center justify-center relative overflow-hidden group rounded-sm">
                <p className="font-mono text-gray-400 text-xs sm:text-sm uppercase mb-2 flex items-center justify-center gap-2 tracking-wider">
                  <img src="/recursos/book_exp.webp" alt="Libro de Experiencia" className="w-4 h-4 sm:w-5 sm:h-5 object-contain opacity-80 shrink-0" />
                  {t('op_detail.total_exp_req')}
                </p>
                <div className="flex items-center justify-center gap-2 sm:gap-3 my-1">
                  <img src="/recursos/book_exp.webp" alt="Libro EXP" className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 object-contain drop-shadow-[0_0_12px_rgba(220,38,38,0.5)] transition-transform duration-300 group-hover:scale-110 shrink-0" />
                  <span className="font-bebas text-3xl sm:text-5xl md:text-6xl text-neon-red tracking-wide sm:tracking-widest drop-shadow-[0_0_10px_rgba(220,38,38,0.5)] break-all">
                    {calculateRequiredExp(currentLevel, targetLevel).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB: Calc Contratos (Estrellas) */}
          {activeTab === 'stars' && (
            <div>
              <h2 className="font-bebas text-2xl sm:text-3xl tracking-widest text-white mb-2 flex items-center gap-3">
                <img src="/recursos/contract.webp" alt="Contrato" className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" />
                {t('op_detail.ascension_calc')}
              </h2>
              <p className="text-gray-500 font-mono text-[11px] sm:text-xs uppercase tracking-widest mb-6 sm:mb-8">{t('op_detail.req_contracts')}</p>
              
              {/* Presets rápidos de Ascensión */}
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { label: '0★ ➔ 6★', cs: 0, cn: 0, ts: 6, tn: 0 },
                  ...(isLegendaryHero ? [
                    { label: '6★ ➔ 8★ Mítico', cs: 6, cn: 0, ts: 8, tn: 0 },
                    { label: '0★ ➔ 8★ Mítico', cs: 0, cn: 0, ts: 8, tn: 0 },
                  ] : [])
                ].map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setCurrentStar(p.cs);
                      setCurrentNode(p.cn);
                      setTargetStar(p.ts);
                      setTargetNode(p.tn);
                    }}
                    className="px-2.5 py-1 rounded bg-black/70 hover:bg-amber-500/20 border border-gray-700 hover:border-amber-400 text-xs font-mono text-gray-300 hover:text-amber-300 cursor-pointer transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8 bg-black/30 p-4 sm:p-6 border border-gray-800 rounded-sm">
                
                {/* ESTADO ACTUAL */}
                <div className="flex flex-col items-center justify-center space-y-4 sm:space-y-6 border-b md:border-b-0 md:border-r border-gray-800 pb-6 md:pb-0 md:pr-6">
                  <h3 className="font-mono text-neon-red text-xs sm:text-sm tracking-widest uppercase mb-1">{t('op_detail.curr_state')}</h3>
                  
                  {/* Visual Stars */}
                  <div className="flex gap-1 sm:gap-1.5 cursor-pointer items-center justify-center flex-wrap">
                    {Array.from({ length: heroMaxStars }).map((_, i) => {
                      const isFilled = currentStar > i;
                      const isMythicSlot = i >= 6;
                      const isPurple = currentStar >= 6;
                      const starImage = isPurple 
                        ? '/stars/Hero_Star_6_00.webp' 
                        : '/stars/Hero_Star_00.webp';
                      
                      return (
                        <div 
                          key={i} 
                          onClick={() => { setCurrentStar(i + 1); setCurrentNode(0); }} 
                          className="relative w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 transition-transform hover:scale-110 flex items-center justify-center"
                        >
                          <img 
                            src={isFilled ? starImage : '/stars/Hero_Star_Back_01.webp'} 
                            alt={`Star ${i + 1}`} 
                            className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-300 ${
                              isFilled
                                ? isMythicSlot
                                  ? 'brightness-125 hue-rotate-[300deg] saturate-150 drop-shadow-[0_0_10px_rgba(239,68,68,0.85)]'
                                  : 'brightness-110 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]'
                                : isMythicSlot
                                  ? 'opacity-30 hue-rotate-[300deg]'
                                  : 'opacity-40 grayscale'
                            }`} 
                            onError={(e) => {
                              e.currentTarget.src = isFilled ? '/stars/Hero_Star_00.webp' : '/stars/Hero_Star_Back_01.webp';
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Node (Astas) Controls */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button 
                      onClick={() => {
                        let ns = currentStar, nn = currentNode - 1;
                        if (nn < 0) { if (ns > 0) { ns--; nn = 4; } else { nn = 0; } }
                        setCurrentStar(ns); setCurrentNode(nn);
                      }} 
                      disabled={currentStar === 0 && currentNode === 0}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-900 border border-gray-700 text-white hover:bg-gray-800 hover:border-neon-red transition-colors disabled:opacity-30 disabled:hover:border-gray-700 rounded-sm font-mono font-bold text-sm"
                    >-</button>
                    
                    <div className="flex gap-1 sm:gap-1.5 items-center">
                       {[1, 2, 3, 4, 5].map(n => {
                          const isActive = currentStar === heroMaxStars || n <= currentNode;
                          const isPurple = currentStar >= 6;
                          const nodeImage = isPurple 
                            ? `/stars/Hero_Star_6_P_0${n}.webp` 
                            : `/stars/Hero_Star_P_0${n}.webp`;

                          return (
                            <img 
                              key={n} 
                              src={nodeImage}
                              alt={`Node ${n}`}
                              className={`w-5 h-5 sm:w-6 sm:h-6 object-contain transition-all duration-300 ${
                                isActive 
                                  ? 'brightness-125 drop-shadow-[0_0_6px_rgba(234,179,8,0.6)] scale-105' 
                                  : 'opacity-25 grayscale'
                              }`}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          );
                       })}
                    </div>

                    <button 
                      onClick={() => {
                        let ns = currentStar, nn = currentNode + 1;
                        if (nn > 4) { if (ns < heroMaxStars) { ns++; nn = 0; } else { nn = 0; } }
                        if (ns === heroMaxStars) nn = 0;
                        setCurrentStar(ns); setCurrentNode(nn);
                      }} 
                      disabled={currentStar === heroMaxStars}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-900 border border-gray-700 text-white hover:bg-gray-800 hover:border-neon-red transition-colors disabled:opacity-30 disabled:hover:border-gray-700 rounded-sm font-mono font-bold text-sm"
                    >+</button>
                  </div>
                  
                  <div className="text-[11px] sm:text-xs text-gray-500 font-mono tracking-widest uppercase mt-1">
                    {currentStar} {t('op_detail.star')} / {currentNode} {t('op_detail.node')}
                  </div>
                </div>

                {/* ESTADO DESEADO */}
                <div className="flex flex-col items-center justify-center space-y-4 sm:space-y-6 pt-4 md:pt-0 md:pl-6">
                  <h3 className="font-mono text-yellow-500 text-xs sm:text-sm tracking-widest uppercase mb-1">{t('op_detail.target')}</h3>
                  
                  {/* Visual Stars */}
                  <div className="flex gap-1 sm:gap-1.5 cursor-pointer items-center justify-center flex-wrap">
                    {Array.from({ length: heroMaxStars }).map((_, i) => {
                      const isFilled = targetStar > i;
                      const isMythicSlot = i >= 6;
                      const isPurple = targetStar >= 6;
                      const starImage = isPurple 
                        ? '/stars/Hero_Star_6_00.webp' 
                        : '/stars/Hero_Star_00.webp';
                      
                      return (
                        <div 
                          key={i} 
                          onClick={() => { setTargetStar(i + 1); setTargetNode(0); }} 
                          className="relative w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 transition-transform hover:scale-110 flex items-center justify-center"
                        >
                          <img 
                            src={isFilled ? starImage : '/stars/Hero_Star_Back_01.webp'} 
                            alt={`Target Star ${i + 1}`} 
                            className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-300 ${
                              isFilled
                                ? isMythicSlot
                                  ? 'brightness-125 hue-rotate-[300deg] saturate-150 drop-shadow-[0_0_10px_rgba(239,68,68,0.85)]'
                                  : 'brightness-110 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]'
                                : isMythicSlot
                                  ? 'opacity-30 hue-rotate-[300deg]'
                                  : 'opacity-40 grayscale'
                            }`} 
                            onError={(e) => {
                              e.currentTarget.src = isFilled ? '/stars/Hero_Star_00.webp' : '/stars/Hero_Star_Back_01.webp';
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Node (Astas) Controls */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button 
                      onClick={() => {
                        let ns = targetStar, nn = targetNode - 1;
                        if (nn < 0) { if (ns > 0) { ns--; nn = 4; } else { nn = 0; } }
                        setTargetStar(ns); setTargetNode(nn);
                      }} 
                      disabled={targetStar === 0 && targetNode === 0}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-900 border border-gray-700 text-white hover:bg-gray-800 hover:border-yellow-500 transition-colors disabled:opacity-30 disabled:hover:border-gray-700 rounded-sm font-mono font-bold text-sm"
                    >-</button>
                    
                    <div className="flex gap-1 sm:gap-1.5 items-center">
                       {[1, 2, 3, 4, 5].map(n => {
                          const isActive = targetStar === heroMaxStars || n <= targetNode;
                          const isPurple = targetStar >= 6;
                          const nodeImage = isPurple 
                            ? `/stars/Hero_Star_6_P_0${n}.webp` 
                            : `/stars/Hero_Star_P_0${n}.webp`;

                          return (
                            <img 
                              key={n} 
                              src={nodeImage}
                              alt={`Target Node ${n}`}
                              className={`w-5 h-5 sm:w-6 sm:h-6 object-contain transition-all duration-300 ${
                                isActive 
                                  ? 'brightness-125 drop-shadow-[0_0_6px_rgba(234,179,8,0.6)] scale-105' 
                                  : 'opacity-25 grayscale'
                              }`}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          );
                       })}
                    </div>

                    <button 
                      onClick={() => {
                        let ns = targetStar, nn = targetNode + 1;
                        if (nn > 4) { if (ns < heroMaxStars) { ns++; nn = 0; } else { nn = 0; } }
                        if (ns === heroMaxStars) nn = 0;
                        setTargetStar(ns); setTargetNode(nn);
                      }} 
                      disabled={targetStar === heroMaxStars}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-900 border border-gray-700 text-white hover:bg-gray-800 hover:border-yellow-500 transition-colors disabled:opacity-30 disabled:hover:border-gray-700 rounded-sm font-mono font-bold text-sm"
                    >+</button>
                  </div>
                  
                  <div className="text-[11px] sm:text-xs text-gray-500 font-mono tracking-widest uppercase mt-1">
                    {targetStar} {t('op_detail.star')} / {targetNode} {t('op_detail.node')}
                  </div>
                </div>
              </div>

              <div className="bg-yellow-900/10 border border-yellow-500/30 p-4 sm:p-6 text-center flex flex-col items-center justify-center relative group rounded-sm">
                <p className="font-mono text-gray-400 text-xs sm:text-sm uppercase mb-2 flex items-center justify-center gap-2 tracking-wider">
                  <img src="/recursos/contract.webp" alt="Contrato" className="w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0" />
                  {t('op_detail.total_contracts_req')}
                </p>
                <div className="flex items-center justify-center gap-2 sm:gap-3 my-1">
                  <img src="/recursos/contract.webp" alt="Icono Contrato" className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 object-contain drop-shadow-[0_0_12px_rgba(234,179,8,0.5)] transition-transform duration-300 group-hover:scale-110 shrink-0" />
                  <span className="font-bebas text-3xl sm:text-5xl md:text-6xl text-yellow-400 tracking-wide sm:tracking-widest drop-shadow-[0_0_10px_rgba(234,179,8,0.5)] break-all">
                    {calculateRequiredContracts(currentStar, currentNode, targetStar, targetNode).toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-2 font-inter">{t('op_detail.contracts_note')}</p>
                {(() => {
                  const reqFiles = calculateRequiredContracts(currentStar, currentNode, targetStar, targetNode);
                  const rar = (op.rarity || '').toLowerCase();
                  const isEpic = rar.includes('epic') || rar.includes('épic') || rar.includes('エピック');
                  const isRare = rar.includes('rar') || rar.includes('レア');
                  const fileSuffix = isLegendaryHero ? 'legend' : isEpic ? 'epic' : isRare ? 'rare' : 'legend';
                  const mythicFiles = isLegendaryHero ? mythicCalc.mythicFiles : 0;
                  return (
                    <div className="mt-4">
                      <SendToEventButton
                        size="sm"
                        align="right"
                        targets={[
                          {
                            mode: 'as',
                            day: 2,
                            detailEs: `Archivos (${op.name})${mythicFiles > 0 ? ' + Míticos' : ''}`,
                            detailEn: `Hero Files (${op.name})${mythicFiles > 0 ? ' + Mythic' : ''}`,
                            detailJa: `ファイル (${op.name})${mythicFiles > 0 ? '＋神話' : ''}`,
                            entries: {
                              [`d2_file_${fileSuffix}`]: reqFiles,
                              ...(mythicFiles > 0 ? { d2_file_mythic: mythicFiles } : {}),
                            },
                          },
                          {
                            mode: 'as',
                            day: 7,
                            detailEs: `Archivos (${op.name})${mythicFiles > 0 ? ' + Míticos' : ''}`,
                            detailEn: `Hero Files (${op.name})${mythicFiles > 0 ? ' + Mythic' : ''}`,
                            detailJa: `ファイル (${op.name})${mythicFiles > 0 ? '＋神話' : ''}`,
                            entries: {
                              [`d7_file_${fileSuffix}`]: reqFiles,
                              ...(mythicFiles > 0 ? { d7_file_mythic: mythicFiles } : {}),
                            },
                          },
                          {
                            mode: 'svs',
                            day: 2,
                            detailEs: `Archivos (${op.name})${mythicFiles > 0 ? ' + Míticos' : ''}`,
                            detailEn: `Hero Files (${op.name})${mythicFiles > 0 ? ' + Mythic' : ''}`,
                            detailJa: `ファイル (${op.name})${mythicFiles > 0 ? '＋神話' : ''}`,
                            entries: {
                              [`svs_d2_file_${fileSuffix}`]: reqFiles,
                              ...(mythicFiles > 0 ? { svs_d2_file_mythic: mythicFiles } : {}),
                            },
                          },
                        ]}
                      />
                    </div>
                  );
                })()}
              </div>

              {isLegendaryHero && (mythicCalc.mythicFiles > 0 || targetStar >= 6) && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-sm bg-red-950/20 border border-red-500/40 flex items-center gap-3.5">
                    <img src="/recursos/UI_Icon_Hero_Piece_Almighty_Mythic.webp" alt="Archivo de Héroe Mítico" className="w-12 h-12 object-contain shrink-0 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-red-400 block">
                        {t('op_detail.mythic_files_req', 'Archivos Míticos')}
                      </span>
                      <span className="font-bebas text-3xl text-red-300 tracking-wider leading-none">
                        {mythicCalc.mythicFiles.toLocaleString()} <span className="text-xs font-mono text-gray-400">uds</span>
                      </span>
                      <span className="block text-[10px] font-mono text-gray-400 mt-1">
                        Canje 50:1 = {mythicCalc.legendaryEquivalent.toLocaleString()} Univ. ({mythicCalc.weeksAtWeeklyCap} sem. máx. 5/sem)
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-sm bg-amber-950/20 border border-amber-500/40 flex items-center gap-3.5">
                    <img src="/icons/skill/Icon_Vip_Skill_04.webp" alt="Mythic Passive" className="w-12 h-12 object-contain rounded-full border border-amber-400/50 shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-amber-400 block">
                        {t('op_detail.mythic_passive', 'Pasiva Mítica (6★.1 ➔ 8★)')}
                      </span>
                      <span className="font-bebas text-2xl text-amber-300 tracking-wider leading-none">
                        Nv. {mythicCalc.mythicPassiveLevel} / 10 —{' '}
                        {mythicCalc.mythicPassiveLevel > 0 ? `+${MYTHIC_PASSIVE_PCT_BY_LEVEL[mythicCalc.mythicPassiveLevel - 1]}%` : '0%'}
                      </span>
                      <span className="block text-[10px] font-mono text-gray-400 mt-1">
                        {t('op_detail.mythic_passive_note', 'Escala automático 5% ➔ 100% con astas míticas (0 libros)')}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: Calc Libros */}
          {activeTab === 'books' && (
            <div>
              {/* Header con botón de reset */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 border-b border-gray-800 pb-3">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-neon-red shrink-0" size={22} />
                  <h2 className="font-bebas text-xl sm:text-2xl tracking-widest text-white uppercase">
                    {t('op_detail.books_calc')}
                  </h2>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSkillsState(prev => {
                        const next = { ...prev };
                        Object.keys(next).forEach(k => { next[k] = { ...next[k], target: 5 }; });
                        return next;
                      });
                    }}
                    className="px-2.5 py-1 sm:px-3 bg-gray-900 border border-gray-700 text-gray-300 font-mono text-[11px] sm:text-xs uppercase hover:text-yellow-400 hover:border-yellow-500/50 transition-colors rounded-sm cursor-pointer"
                  >
                    {t('op_detail.all_to_lvl5', 'Todas a Nv. 5')}
                  </button>
                  <button
                    onClick={() => {
                      setSkillsState({
                        c1: { current: 1, target: 1 },
                        c2: { current: 1, target: 1 },
                        c3: { current: 1, target: 1 },
                        e1: { current: 1, target: 1 },
                        e2: { current: 1, target: 1 },
                        e3: { current: 1, target: 1 }
                      });
                    }}
                    className="px-2.5 py-1 sm:px-3 bg-gray-900 border border-gray-700 text-gray-400 font-mono text-[11px] sm:text-xs uppercase hover:text-white transition-colors rounded-sm cursor-pointer"
                  >
                    {t('op_detail.reset', 'Reiniciar')}
                  </button>
                </div>
              </div>

              {/* LISTA LIMPIA DE HABILIDADES DE EXPLORACIÓN (LIBRO VERDE) */}
              <div className="mb-6">
                <h3 className="font-mono text-xs text-emerald-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <img src="/recursos/book_explore.webp" alt="Exploración" className="w-4 h-4 object-contain opacity-80 shrink-0" />
                  {t('op_detail.explore_skills', 'Habilidades de Exploración')}
                </h3>
                <div className="space-y-2">
                  {exploreSkillsList.map(skill => {
                    const st = skillsState[skill.id] || { current: 1, target: 5 };
                    const cost = calculateSkillBooks(st.current, st.target);

                    return (
                      <div
                        key={skill.id}
                        className="bg-[#070707] hover:bg-gradient-to-r hover:from-emerald-900/20 hover:via-[#070707] hover:to-transparent border border-gray-800/80 hover:border-emerald-500/40 p-2.5 sm:p-3 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 transition-all duration-300"
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 w-full sm:w-auto">
                          {skill.iconUrl ? (
                            <img 
                              src={getCleanIconUrl(skill.iconUrl)} 
                              alt={skill.name} 
                              className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-full border border-emerald-500/40 shadow-[0_0_8px_rgba(16,185,129,0.3)] shrink-0" 
                            />
                          ) : (
                            <div className="w-7 h-7 bg-emerald-950/30 border border-emerald-800/40 text-emerald-500 font-bebas text-xs sm:text-sm flex items-center justify-center rounded-sm shrink-0">
                              {skill.code}
                            </div>
                          )}
                          <h4 className="text-white font-bebas tracking-wider text-sm sm:text-base truncate">
                            {skill.name}
                          </h4>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 w-full sm:w-auto">
                          <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-gray-400 bg-black/60 px-2 py-1 border border-gray-800 rounded-sm">
                            <span>{t('op_detail.lvl_prefix', 'Nv.')}</span>
                            <select
                              value={st.current}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setSkillsState(prev => ({
                                  ...prev,
                                  [skill.id]: {
                                    ...(prev[skill.id] || { current: 1, target: 5 }),
                                    current: val,
                                    target: Math.max(val, (prev[skill.id]?.target || 5))
                                  }
                                }));
                              }}
                              className="bg-gray-900 border border-gray-700 text-white font-mono text-[11px] sm:text-xs px-1.5 py-0.5 rounded-sm outline-none cursor-pointer hover:border-gray-500"
                            >
                              {[1, 2, 3, 4, 5].map(lvl => (
                                <option key={lvl} value={lvl}>{lvl}</option>
                              ))}
                            </select>
                            <span className="text-gray-600">➔</span>
                            <select
                              value={st.target}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setSkillsState(prev => ({
                                  ...prev,
                                  [skill.id]: {
                                    ...(prev[skill.id] || { current: 1, target: 5 }),
                                    target: val
                                  }
                                }));
                              }}
                              className="bg-gray-900 border border-gray-700 text-yellow-400 font-bold font-mono text-[11px] sm:text-xs px-1.5 py-0.5 rounded-sm outline-none cursor-pointer hover:border-gray-500"
                            >
                              {[1, 2, 3, 4, 5].filter(lvl => lvl >= st.current).map(lvl => (
                                <option key={lvl} value={lvl}>{lvl}</option>
                              ))}
                            </select>
                          </div>

                          <div className="flex items-center gap-1.5 min-w-[55px] justify-end">
                            <img src="/recursos/book_explore.webp" alt="Libro Exploración" className="w-4 h-4 object-contain opacity-70 shrink-0" />
                            <span className="font-bebas text-lg sm:text-xl text-yellow-400 tracking-wider">{cost}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* LISTA LIMPIA DE HABILIDADES DE CAMPO (LIBRO ROJO) */}
              <div className="mb-6">
                <h3 className="font-mono text-xs text-blood-red uppercase tracking-widest mb-3 flex items-center gap-2">
                  <img src="/recursos/book_field.webp" alt="Campo" className="w-4 h-4 object-contain opacity-80 shrink-0" />
                  {t('op_detail.field_skills', 'Habilidades de Campo')}
                </h3>
                <div className="space-y-2">
                  {campoSkillsList.map(skill => {
                    const st = skillsState[skill.id] || { current: 1, target: 5 };
                    const cost = calculateSkillBooks(st.current, st.target);

                    return (
                      <div
                        key={skill.id}
                        className="bg-[#070707] hover:bg-gradient-to-r hover:from-blood-red/15 hover:via-[#070707] hover:to-transparent border border-gray-800/80 hover:border-blood-red/40 p-2.5 sm:p-3 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 transition-all duration-300"
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 w-full sm:w-auto">
                          {skill.iconUrl ? (
                            <img 
                              src={getCleanIconUrl(skill.iconUrl)} 
                              alt={skill.name} 
                              className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-full border border-blood-red/40 shadow-[0_0_8px_rgba(220,38,38,0.3)] shrink-0" 
                            />
                          ) : (
                            <div className="w-7 h-7 bg-red-950/30 border border-red-800/40 text-blood-red font-bebas text-xs sm:text-sm flex items-center justify-center rounded-sm shrink-0">
                              {skill.code}
                            </div>
                          )}
                          <h4 className="text-white font-bebas tracking-wider text-sm sm:text-base truncate">
                            {skill.name}
                          </h4>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 w-full sm:w-auto">
                          <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-gray-400 bg-black/60 px-2 py-1 border border-gray-800 rounded-sm">
                            <span>{t('op_detail.lvl_prefix', 'Nv.')}</span>
                            <select
                              value={st.current}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setSkillsState(prev => ({
                                  ...prev,
                                  [skill.id]: {
                                    ...(prev[skill.id] || { current: 1, target: 5 }),
                                    current: val,
                                    target: Math.max(val, (prev[skill.id]?.target || 5))
                                  }
                                }));
                              }}
                              className="bg-gray-900 border border-gray-700 text-white font-mono text-[11px] sm:text-xs px-1.5 py-0.5 rounded-sm outline-none cursor-pointer hover:border-gray-500"
                            >
                              {[1, 2, 3, 4, 5].map(lvl => (
                                <option key={lvl} value={lvl}>{lvl}</option>
                              ))}
                            </select>
                            <span className="text-gray-600">➔</span>
                            <select
                              value={st.target}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setSkillsState(prev => ({
                                  ...prev,
                                  [skill.id]: {
                                    ...(prev[skill.id] || { current: 1, target: 5 }),
                                    target: val
                                  }
                                }));
                              }}
                              className="bg-gray-900 border border-gray-700 text-yellow-400 font-bold font-mono text-[11px] sm:text-xs px-1.5 py-0.5 rounded-sm outline-none cursor-pointer hover:border-gray-500"
                            >
                              {[1, 2, 3, 4, 5].filter(lvl => lvl >= st.current).map(lvl => (
                                <option key={lvl} value={lvl}>{lvl}</option>
                              ))}
                            </select>
                          </div>

                          <div className="flex items-center gap-1.5 min-w-[55px] justify-end">
                            <img src="/recursos/book_field.webp" alt="Libro Campo" className="w-4 h-4 object-contain opacity-70 shrink-0" />
                            <span className="font-bebas text-lg sm:text-xl text-yellow-400 tracking-wider">{cost}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CUADRO DE TOTALES ESTILO DORADO */}
              <div className="bg-yellow-900/10 border border-yellow-500/30 p-4 sm:p-6 text-center rounded-sm">
                <p className="font-mono text-gray-400 text-xs sm:text-sm uppercase mb-3 tracking-widest">
                  {t('op_detail.req_books')}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-6 my-3">
                  {/* Total Exploración (Verde) */}
                  <div className="flex items-center gap-3">
                    <img src="/recursos/book_explore.webp" alt="Exploración" className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] shrink-0" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">{t('op_detail.total_explore', 'Total Exploración')}</div>
                      <div className="font-bebas text-3xl sm:text-4xl md:text-5xl text-emerald-500 tracking-widest drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                        {totalExploreBooks.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <span className="text-gray-700 text-3xl font-light hidden sm:inline">|</span>

                  {/* Total Campo (Rojo) */}
                  <div className="flex items-center gap-3">
                    <img src="/recursos/book_field.webp" alt="Campo" className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_0_8px_rgba(220,38,38,0.5)] shrink-0" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-blood-red uppercase tracking-widest">{t('op_detail.total_field', 'Total Campo')}</div>
                      <div className="font-bebas text-3xl sm:text-4xl md:text-5xl text-blood-red tracking-widest drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]">
                        {totalCampoBooks.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Costos por Nivel */}
                <div className="mt-4 sm:mt-5 flex justify-center">
                  <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono text-gray-400 border border-gray-800 bg-black/50 p-2 sm:px-4 sm:py-2 rounded-sm">
                    <span><strong className="text-white">{t('op_detail.lvl_prefix', 'Nv.')} 1 ➔ 2 :</strong> 10</span>
                    <span className="text-gray-600">|</span>
                    <span><strong className="text-white">{t('op_detail.lvl_prefix', 'Nv.')} 2 ➔ 3 :</strong> 30</span>
                    <span className="text-gray-600">|</span>
                    <span><strong className="text-white">{t('op_detail.lvl_prefix', 'Nv.')} 3 ➔ 4 :</strong> 50</span>
                    <span className="text-gray-600">|</span>
                    <span><strong className="text-white">{t('op_detail.lvl_prefix', 'Nv.')} 4 ➔ 5 :</strong> 75</span>
                  </div>
                </div>
              </div>
            </div>
          )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    )}
  </div>
);
};

export default OperativoDetalle;
