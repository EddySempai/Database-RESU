import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TACTICAL_EASE, TACTICAL_SPRING, SpotlightCard } from '../components/MotionPrimitives';
import { Target, Search, Filter, Flame, Sparkles, Lock, CheckCircle2, ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useOperativos } from '../hooks/useOperativos';
import { useSound } from '../contexts/SoundContext';
import { isDefender, isAttacker, isRanger, getUnitIconUrl } from '../utils/unitIcons';
import { getHeroCardBg } from '../utils/heroCardBg';
import { SKIN_HEROES, SKIN_LEVEL_DATA } from '../data/heroSkins';

const isLegendary = (rarity: string) => rarity?.toLowerCase().includes('legen') || rarity?.includes('レジェン');
const isCommon = (rarity: string) => rarity?.toLowerCase().includes('com') || rarity?.includes('コモン');

const getUnitIcon = (type: string) => {
  const iconUrl = getUnitIconUrl(type);
  if (!iconUrl) return null;
  return <img src={iconUrl} alt={type} className="w-3.5 h-3.5 object-contain inline-block shrink-0" />;
};

const Heroes = () => {
  const { t, i18n } = useTranslation();
  const { playHover, playClick } = useSound();
  const operativosData = useOperativos();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterType, setFilterType] = useState('ALL');
  const [filterRarity, setFilterRarity] = useState('ALL');
  const [rarityView, setRarityView] = useState<'legendary' | 'mythic'>('legendary');
  const [activeSection, setActiveSection] = useState<'heroes' | 'skins'>('heroes');

  const isEn = i18n.language.startsWith('en');
  const isJa = i18n.language.startsWith('ja');
  const maxSkinRow = SKIN_LEVEL_DATA[SKIN_LEVEL_DATA.length - 1];
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getRarity = (op: any) => {
    return op.rarity || (i18n.language.startsWith('ja') ? 'エピック' : (i18n.language.startsWith('en') ? 'Epic' : 'Épico'));
  };

  const classFilterOptions = [
    { id: 'ALL', label: t('heroes.all') },
    { id: 'DEFENDER', label: i18n.language.startsWith('ja') ? 'ディフェンダー' : (i18n.language.startsWith('en') ? 'Defender' : 'Defensor') },
    { id: 'ATTACKER', label: i18n.language.startsWith('ja') ? 'アタッカー' : (i18n.language.startsWith('en') ? 'Attacker' : 'Atacante') },
    { id: 'RANGER', label: i18n.language.startsWith('ja') ? 'レンジャー' : 'Ranger' }
  ];

  const rarityFilterOptions = [
    { id: 'ALL', label: t('heroes.all') },
    { id: 'LEGENDARY', label: i18n.language.startsWith('ja') ? 'レジェンダリー' : (i18n.language.startsWith('en') ? 'Legendary' : 'Legendario') },
    { id: 'EPIC', label: i18n.language.startsWith('ja') ? 'エピック' : (i18n.language.startsWith('en') ? 'Epic' : 'Épico') },
    { id: 'COMMON', label: i18n.language.startsWith('ja') ? 'コモン' : (i18n.language.startsWith('en') ? 'Common' : 'Común') }
  ];

  const filteredOperativos = operativosData.filter(op => {
    const matchesSearch = op.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || (
      filterType === 'DEFENDER' && isDefender(op.unitType) ||
      filterType === 'ATTACKER' && isAttacker(op.unitType) ||
      filterType === 'RANGER' && isRanger(op.unitType)
    );
    const matchesRarity = filterRarity === 'ALL' || (
      filterRarity === 'LEGENDARY' && isLegendary(getRarity(op)) ||
      filterRarity === 'COMMON' && isCommon(getRarity(op)) ||
      filterRarity === 'EPIC' && !isLegendary(getRarity(op)) && !isCommon(getRarity(op))
    );
    return matchesSearch && matchesType && matchesRarity;
  });

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto min-h-screen relative z-10">
      <Helmet>
        <title>{t('heroes.page_title')}</title>
        <meta name="description" content={t('heroes.meta_description')} />
        <link rel="canonical" href="https://resudb.com/heroes" />
        <meta property="og:title" content={t('heroes.page_title')} />
        <meta property="og:description" content={t('heroes.meta_description')} />
        <meta property="og:url" content="https://resudb.com/heroes" />
        <meta property="og:image" content="https://resudb.com/metadata-img.png" />
      </Helmet>
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
        <div className="flex items-center gap-3 relative">
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-12 bg-blood-red" />
          <Target className="text-neon-red" size={32} />
          <h1 className="font-bebas text-5xl md:text-6xl text-white tracking-widest m-0">{t('heroes.title')}</h1>
        </div>

        {activeSection === 'heroes' && (
        <div className="flex flex-col sm:flex-row sm:flex-wrap w-full md:w-auto items-stretch sm:items-center gap-3 relative">
          <div className="hidden lg:flex items-center gap-2 text-gray-500 font-mono text-xs uppercase tracking-widest">
            {t('heroes.showing')} <span className="text-white">{filteredOperativos.length}</span> / {operativosData.length}
          </div>

          {/* Selector de Vista Legendaria (6★) ↔ Mítica (7★–8★) */}
          <div className="grid grid-cols-2 sm:inline-flex p-0.5 rounded bg-black/80 border border-gray-800 font-mono text-[11px] shrink-0">
            <button
              type="button"
              onMouseEnter={playHover}
              onClick={() => { playClick(); setRarityView('legendary'); }}
              className={`px-2.5 py-1.5 rounded-sm transition-all cursor-pointer uppercase tracking-wider text-center ${
                rarityView === 'legendary'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold'
                  : 'text-gray-400 hover:text-amber-200 border border-transparent'
              }`}
            >
              {i18n.language.startsWith('ja') ? '伝説 6★' : i18n.language.startsWith('en') ? 'Legend 6★' : 'Legendario 6★'}
            </button>
            <button
              type="button"
              onMouseEnter={playHover}
              onClick={() => { playClick(); setRarityView('mythic'); }}
              className={`px-2.5 py-1.5 rounded-sm transition-all cursor-pointer uppercase tracking-wider inline-flex items-center justify-center gap-1 ${
                rarityView === 'mythic'
                  ? 'bg-red-600/30 text-red-300 border border-red-500/70 font-bold shadow-[0_0_12px_rgba(220,38,38,0.35)]'
                  : 'text-gray-400 hover:text-red-300 border border-transparent'
              }`}
            >
              <Flame size={12} />
              {i18n.language.startsWith('ja') ? '神話 7★+' : i18n.language.startsWith('en') ? 'Mythic 7★+' : 'Mítico 7★+'}
            </button>
          </div>

          <div className="flex w-full sm:w-auto gap-2 flex-1 sm:flex-initial">
            <div className="relative flex-1 min-w-0 sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder={t('heroes.search_placeholder')} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/50 border border-gray-800 text-white pl-10 pr-4 py-2 font-mono text-sm focus:outline-none focus:border-neon-red transition-colors"
              />
            </div>
            <button 
              onMouseEnter={playHover}
              onClick={() => { playClick(); setShowFilters(!showFilters); }}
              className={`border px-3.5 sm:px-4 py-2 transition-colors flex items-center gap-2 shrink-0 ${showFilters ? 'bg-blood-red text-white border-blood-red' : 'bg-blood-red/20 border-blood-red/50 text-neon-red hover:bg-blood-red hover:text-white'}`}
            >
              <Filter size={18} />
              <span className="font-mono text-xs uppercase tracking-widest">{t('heroes.filters')}</span>
            </button>
          </div>
        </div>
        )}
      </div>

      {/* Selector de Sección: Operativos vs Aspectos / Skins */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-white/[0.08]">
        <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-lg bg-[#08080c] border border-gray-800 font-mono text-xs">
          <button
            type="button"
            onMouseEnter={playHover}
            onClick={() => { playClick(); setActiveSection('heroes'); }}
            className={`relative px-4 py-2 rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
              activeSection === 'heroes' ? 'text-white font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {activeSection === 'heroes' && (
              <motion.span
                layoutId="heroes-section-tab"
                transition={TACTICAL_SPRING}
                className="absolute inset-0 rounded-md bg-blood-red/90 shadow-[0_0_15px_rgba(220,38,38,0.35)]"
              />
            )}
            <Users size={14} className="relative z-10 shrink-0" />
            <span className="relative z-10 uppercase tracking-wider">
              {isJa ? 'オペレーター' : isEn ? 'Operatives' : 'Operativos'}
            </span>
            <span className="relative z-10 px-1.5 py-0.5 rounded bg-black/40 text-[10px]">
              {operativosData.length}
            </span>
          </button>

          <button
            type="button"
            onMouseEnter={playHover}
            onClick={() => { playClick(); setActiveSection('skins'); }}
            className={`relative px-4 py-2 rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
              activeSection === 'skins' ? 'text-black font-bold' : 'text-gray-400 hover:text-amber-300'
            }`}
          >
            {activeSection === 'skins' && (
              <motion.span
                layoutId="heroes-section-tab"
                transition={TACTICAL_SPRING}
                className="absolute inset-0 rounded-md bg-amber-400 shadow-[0_0_18px_rgba(245,158,11,0.4)]"
              />
            )}
            <Sparkles size={14} className="relative z-10 shrink-0" />
            <span className="relative z-10 uppercase tracking-wider">
              {isJa ? 'スキン' : isEn ? 'Hero Skins' : 'Skins / Aspectos'}
            </span>
            <span className={`relative z-10 px-1.5 py-0.5 rounded text-[10px] ${
              activeSection === 'skins' ? 'bg-black/20 text-black' : 'bg-amber-500/20 text-amber-300'
            }`}>
              {SKIN_HEROES.length}
            </span>
          </button>
        </div>

        {activeSection === 'skins' && (
          <p className="font-mono text-[11px] text-gray-400">
            {isJa
              ? `実装済み: ${SKIN_HEROES.filter(s => s.isActive).length} · 未実装: ${SKIN_HEROES.filter(s => !s.isActive).length}`
              : isEn
                ? `Active in-game: ${SKIN_HEROES.filter(s => s.isActive).length} · Coming soon: ${SKIN_HEROES.filter(s => !s.isActive).length}`
                : `Activas en juego: ${SKIN_HEROES.filter(s => s.isActive).length} · Sin activar aún: ${SKIN_HEROES.filter(s => !s.isActive).length}`}
          </p>
        )}
      </div>

      {activeSection === 'skins' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SKIN_HEROES.map((skin, idx) => {
              const op = operativosData.find((o: any) => o.id === skin.heroId);
              const skinTitle = isJa ? skin.nameJa : isEn ? skin.nameEn : skin.nameEs;
              const skinDesc = isJa ? skin.descJa : isEn ? skin.descEn : skin.descEs;
              const heroName = op?.name || skin.heroId;
              return (
                <motion.div
                  key={skin.skinKind}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: TACTICAL_EASE }}
                >
                  <SpotlightCard
                    glowColor={skin.isActive ? 'rgba(245, 158, 11, 0.28)' : 'rgba(244, 63, 94, 0.22)'}
                    className="h-full"
                  >
                    <Link
                      to={`/heroes/${skin.heroId}?tab=skin`}
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className={`group flex flex-col h-full rounded-xl overflow-hidden border transition-all duration-300 bg-[#07070b] ${
                        skin.isActive
                          ? 'border-amber-500/40 hover:border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.12)] hover:shadow-[0_0_30px_rgba(245,158,11,0.28)]'
                          : 'border-rose-500/35 hover:border-rose-400/75 shadow-[0_0_16px_rgba(244,63,94,0.08)]'
                      }`}
                    >
                      {/* Arte del Aspecto */}
                      <div className="relative h-64 sm:h-72 overflow-hidden flex items-center justify-center">
                        <img
                          src="/operativos/bg/HeroCardBg_Legend.webp"
                          alt=""
                          aria-hidden="true"
                          className={`absolute inset-0 w-full h-full object-cover scale-[1.14] group-hover:scale-[1.20] transition-transform duration-500 ${
                            skin.isActive ? 'opacity-85' : 'opacity-45 grayscale-[45%]'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-black/30 to-black/20" />

                        {/* Estado Activa / No activada */}
                        <div className="absolute top-3 left-3 z-20">
                          {skin.isActive ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/90 border border-emerald-400/60 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-300 shadow-lg backdrop-blur-sm">
                              <CheckCircle2 size={12} />
                              {isJa ? '実装済み' : isEn ? 'Active' : 'Activa'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-950/90 border border-rose-400/60 text-[10px] font-mono font-bold uppercase tracking-widest text-rose-200 shadow-lg backdrop-blur-sm">
                              <Lock size={12} />
                              {isJa ? '未実装（近日公開）' : isEn ? 'Not Active Yet' : 'No Activada Aún'}
                            </span>
                          )}
                        </div>

                        {/* Clase del operativo */}
                        {op?.unitType && (
                          <div className="absolute top-3 right-3 z-20 bg-black/80 border border-white/15 rounded-full px-2 py-1 flex items-center gap-1.5 backdrop-blur-sm">
                            {getUnitIcon(op.unitType)}
                            <span className="font-mono text-[10px] text-gray-200 uppercase">{op.unitType}</span>
                          </div>
                        )}

                        <img
                          src={skin.bustPortrait}
                          onError={(e) => { e.currentTarget.src = skin.portrait; }}
                          alt={`${heroName} - ${skinTitle}`}
                          className={`relative z-10 h-full w-full object-contain object-bottom pt-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105 ${
                            skin.isActive ? '' : 'grayscale-[30%] opacity-90'
                          }`}
                        />
                      </div>

                      {/* Detalles del Aspecto */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 border-t border-white/[0.06]">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400/90">
                              {heroName}
                            </span>
                            <span className="font-mono text-[10px] text-gray-500">
                              {isJa ? 'Lv.1〜100' : isEn ? 'Lv. 1–100' : 'Nv. 1–100'}
                            </span>
                          </div>
                          <h3 className="font-bebas text-2xl sm:text-3xl tracking-wider text-white">
                            {skinTitle}
                          </h3>
                          <p className="font-inter text-xs text-gray-400 mt-1">
                            {skinDesc}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded-lg bg-black/60 border border-white/[0.06] px-3 py-2">
                              <div className="font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                {isJa ? '全部隊攻撃' : isEn ? 'All Troops ATK' : 'ATK Tropas'}
                              </div>
                              <div className="font-mono text-xs font-bold text-emerald-400 mt-0.5">
                                +5% ➔ +{maxSkinRow.atkBuffPct.toFixed(0)}%
                              </div>
                            </div>
                            <div className="rounded-lg bg-black/60 border border-white/[0.06] px-3 py-2">
                              <div className="font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                {isJa ? '最大戦力' : isEn ? 'Max CP' : 'CP Máximo'}
                              </div>
                              <div className="font-mono text-xs font-bold text-amber-300 mt-0.5">
                                +{maxSkinRow.battlePower.toLocaleString()}
                              </div>
                            </div>
                          </div>

                          <div className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-mono uppercase tracking-wider transition-colors ${
                            skin.isActive
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 group-hover:bg-amber-500/20'
                              : 'bg-rose-500/10 border-rose-500/30 text-rose-300 group-hover:bg-rose-500/20'
                          }`}>
                            <span>
                              {isJa ? '計算機を見る' : isEn ? 'Open Skin Calculator' : 'Ver Calculadora de Skin'}
                            </span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#08080c] border border-white/[0.08] p-4 flex items-center gap-3 text-xs font-mono text-gray-400">
            <Sparkles size={16} className="text-amber-400 shrink-0" />
            <span>
              {isJa
                ? '現在スキンデータが存在するオペレーターのみ表示しています。今後のアップデートで新スキンが追加され次第、自動でここに反映されます。'
                : isEn
                  ? 'Showing only operatives with official skin data. New skins will be added here as they are released in upcoming updates.'
                  : 'Mostrando únicamente los operativos que ya cuentan con Aspecto oficial. Conforme salgan skins para el resto de héroes, se irán añadiendo aquí.'}
            </span>
          </div>
        </div>
      ) : (
      <>

      {/* Filter Section */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-12"
          >
            <div className="bg-[#050505] border border-gray-800 p-6 flex flex-wrap gap-6">
              <div>
                <h4 className="font-mono text-gray-500 text-[10px] uppercase tracking-widest mb-3">{t('heroes.class')}</h4>
                <div className="flex flex-wrap gap-2">
                  {classFilterOptions.map(opt => (
                    <button
                      key={opt.id}
                      onMouseEnter={playHover}
                      onClick={() => { playClick(); setFilterType(opt.id); }}
                      className={`relative text-xs font-mono px-2.5 py-1 border transition-colors cursor-pointer ${filterType === opt.id ? 'border-white text-white' : 'bg-black border-gray-800 text-gray-400 hover:border-gray-500'}`}
                    >
                      {filterType === opt.id && (
                        <motion.span
                          layoutId="heroes-filter-type"
                          transition={TACTICAL_SPRING}
                          className="absolute inset-0 bg-white/15 -z-10"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-gray-500 text-[10px] uppercase tracking-widest mb-3">{t('heroes.rarity')}</h4>
                <div className="flex flex-wrap gap-2">
                  {rarityFilterOptions.map(opt => (
                    <button
                      key={opt.id}
                      onMouseEnter={playHover}
                      onClick={() => { playClick(); setFilterRarity(opt.id); }}
                      className={`relative text-xs font-mono px-2.5 py-1 border transition-colors cursor-pointer ${filterRarity === opt.id ? 'border-white text-white' : 'bg-black border-gray-800 text-gray-400 hover:border-gray-500'}`}
                    >
                      {filterRarity === opt.id && (
                        <motion.span
                          layoutId="heroes-filter-rarity"
                          transition={TACTICAL_SPRING}
                          className="absolute inset-0 bg-white/15 -z-10"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tarjetas Originales de Héroes con Entrada Fluida GPU */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
        {filteredOperativos.map((op: any, idx) => {
          const localImage = `/operativos/${op.imageUrl.split('/').pop()}`;
          const isLeg = isLegendary(op.rarity);
          const isMythicCard = isLeg && rarityView === 'mythic';
          const cardBgUrl = getHeroCardBg(op.id, op.rarity, isMythicCard);
          const hoverStats = op.statsLv100 || op.stats;
          return (
            <motion.div
              key={op.id}
              layout="position"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.44, delay: (idx % 5) * 0.045, ease: TACTICAL_EASE }}
            >
              <SpotlightCard
                glowColor={
                  isMythicCard
                    ? 'rgba(239, 68, 68, 0.36)'
                    : isLeg
                      ? 'rgba(234, 179, 8, 0.28)'
                      : isCommon(op.rarity)
                        ? 'rgba(59, 130, 246, 0.24)'
                        : 'rgba(168, 85, 247, 0.26)'
                }
                className="h-full"
              >
              <Link 
                to={`/heroes/${op.id}`}
                onMouseEnter={playHover}
                onClick={playClick}
                className={`group relative bg-[#050505] border ${
                  isMythicCard
                    ? 'border-red-500/60 hover:border-red-400 shadow-[0_0_16px_rgba(220,38,38,0.22)] hover:shadow-[0_0_26px_rgba(239,68,68,0.45)] card-shine'
                    : isLeg
                      ? 'border-yellow-600/35 hover:border-yellow-500/80 shadow-[0_0_10px_rgba(202,138,4,0.08)] hover:shadow-[0_0_20px_rgba(202,138,4,0.3)] card-shine'
                      : isCommon(op.rarity)
                        ? 'border-blue-900/50 hover:border-blue-500/80'
                        : 'border-purple-900/50 hover:border-purple-500/80'
                } overflow-hidden cursor-pointer transition-all duration-300 flex flex-col aspect-[2/3.05] w-full`}
              >
                <div className="flex flex-col h-full relative overflow-hidden">
                {/* Fondo Oficial del Juego según Rareza / Estado Mítico (scale 1.14 elimina márgenes transparentes del sprite) */}
                <img
                  src={cardBgUrl}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.14] group-hover:scale-[1.20] opacity-90 transition-transform duration-500 pointer-events-none select-none z-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15 pointer-events-none z-0" />

                {/* Badge Mítico 7★+ */}
                {isMythicCard && (
                  <div className="absolute top-2.5 left-2.5 z-30 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-600/90 border border-red-300/60 text-[9px] font-mono font-bold uppercase tracking-widest text-white shadow-[0_0_10px_rgba(239,68,68,0.7)]">
                    <Flame size={10} />
                    <span>{i18n.language.startsWith('ja') ? '神話' : i18n.language.startsWith('en') ? 'MYTHIC' : 'MÍTICO'}</span>
                  </div>
                )}
                
                {/* Icono Circular de Clase con Expansión de Nombre al hacer Hover */}
                {op.unitType && op.unitType !== 'Desconocido' && (
                  <div 
                    className="absolute top-2.5 right-2.5 z-30 group/badge bg-black/85 hover:bg-black text-white rounded-full h-7 min-w-[28px] px-1.5 border border-gray-600/60 shadow-md flex items-center justify-center gap-1.5 backdrop-blur-sm transition-all duration-300 cursor-pointer"
                    title={op.unitType}
                  >
                    <div className="w-4 h-4 flex items-center justify-center shrink-0">
                      {getUnitIcon(op.unitType)}
                    </div>
                    <span className="max-w-0 opacity-0 group-hover/badge:max-w-[100px] group-hover/badge:opacity-100 overflow-hidden whitespace-nowrap transition-all duration-300 font-mono text-[10px] uppercase text-white font-bold tracking-wider">
                      {op.unitType}
                    </span>
                  </div>
                )}
                
                <div className="relative z-10 p-2 flex-1 w-full overflow-hidden flex items-center justify-center">
                  <img 
                    src={localImage} 
                    alt={op.name} 
                    className="w-full h-full object-contain filter drop-shadow-[0_6px_14px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {hoverStats && (
                    <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 z-20 backdrop-blur-sm">
                      <h4 className="font-mono text-neon-red text-[10px] md:text-xs uppercase tracking-widest mb-4 border-b border-neon-red/30 pb-2 w-full text-center">
                        {t('heroes.stats')} ({i18n.language.startsWith('es') ? 'Nv. 100' : 'Lv. 100'})
                      </h4>
                      <div className="w-full space-y-3 font-mono text-[10px] md:text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">{t('heroes.health')}:</span>
                          <span className="text-green-400 font-bold">{hoverStats.health.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">{t('heroes.attack')}:</span>
                          <span className="text-blood-red font-bold">{hoverStats.attack.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">{t('heroes.defense')}:</span>
                          <span className="text-blue-400 font-bold">{hoverStats.defense.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className={`p-3 border-t ${isMythicCard ? 'border-red-500/40 bg-black/85' : 'border-gray-800 bg-black/80'} relative z-10 backdrop-blur-sm mt-auto`}>
                  <h3 className="font-bebas text-xl text-white tracking-wider text-center truncate relative z-30">
                    {op.name}
                  </h3>
                </div>
              </div>
            </Link>
              </SpotlightCard>
          </motion.div>
          );
        })}
      </div>
      
      {filteredOperativos.length === 0 && (
        <div className="text-center py-20 font-mono text-gray-500">
          {t('heroes.no_results')}
        </div>
      )}
      </>
      )}
    </div>
  );
};

export default Heroes;
