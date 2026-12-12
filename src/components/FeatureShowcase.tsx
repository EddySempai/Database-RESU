import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Users, Trophy, Calculator, ArrowRightLeft, Key, Swords, BookOpen } from 'lucide-react';
import { TACTICAL_EASE, TACTICAL_SPRING } from './MotionPrimitives';
import { useSound } from '../contexts/SoundContext';
import { useMotion } from '../contexts/MotionContext';

/**
 * Hook de Parallax 3D por capas para escenarios de presentación (funciona en cualquier PC y se desactiva en Modo Rendimiento).
 */
function useScenarioParallax() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.2,
  });

  // Tres planos de profundidad espacial
  const bgY = useTransform(smooth, [0, 1], [-24, 24]);
  const midY = useTransform(smooth, [0, 1], [18, -18]);
  const fgY = useTransform(smooth, [0, 1], [32, -32]);
  const fgX = useTransform(smooth, [0, 1], [-10, 10]);
  const stageScale = useTransform(smooth, [0, 0.5, 1], [0.96, 1, 0.98]);

  return {
    ref,
    shouldReduceMotion,
    bgY,
    midY,
    fgY,
    fgX,
    stageScale,
  };
}

const FeatureShowcase: React.FC = () => {
  const { i18n } = useTranslation();
  const { playHover, playClick } = useSound();

  const b1 = useScenarioParallax();
  const b2 = useScenarioParallax();
  const b3 = useScenarioParallax();

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const copy = useMemo(() => {
    if (lang === 'en') {
      return {
        b1: {
          tag: '01 // COMBAT & META SYSTEM',
          title: 'Master Every Operative and Arena Formation',
          desc: 'Inspect full dossiers for all 34+ operatives including Field & Exploration skills, voice lines, ascension milestones, and our +1 to +20 weapon calculator with +10 Legendary Box tracking. Cross-reference rankings in the PvP & PvE Tier List across Early, Mid, and Late Game.',
          points: ['34+ Verified Operative Dossiers', 'Equipment +1 to +20 & Exclusive Weapons', 'PvP Arena & PvE Meta Tier Lists'],
          cta1: 'Explore Operatives',
          cta2: 'View Tier List',
        },
        b2: {
          tag: '02 // ECONOMY & UPGRADE PLANNING',
          title: 'Zero Wasted Resources from Mansion P1 to P10',
          desc: 'Calculate exact Wood, Food, Iron, Oil, and Luminio requirements across Prestige levels, plan your Luminio Research Tree, optimize weekly Mythic Treasure exchanges, and project Keyring EXP up to Level 30 with all 110 sub-stats.',
          points: ['Mansion P1–P10 Resource Map', 'Speedups, Safe Resources & Weekly Shop', '42 Keyrings & Level 30 CP Calculator'],
          cta1: 'Open Calculators',
          cta2: 'Tactical Converters',
          cta3: 'Keyrings DB',
        },
        b3: {
          tag: '03 // INTELLIGENCE & EVENT DOSSIERS',
          title: 'Compare Squads 1v1 with Red Queen AI',
          desc: 'Put any two operatives of the same class head-to-head with live stat bars and Red Queen tactical verdicts. Prepare your alliance for Repel Mortem, Ace Summit, and Herb War with step-by-step illustrated dossiers.',
          points: ['Head-to-Head Stat & Skill Comparison', 'Automated Red Queen Tactical Verdict', 'Full Event & Beginner Dossiers'],
          cta1: 'Launch 1v1 Comparator',
          cta2: 'Read Strategy Guides',
        },
      };
    }

    if (lang === 'ja') {
      return {
        b1: {
          tag: '01 // 戦闘＆メタ解析',
          title: '全オペレーターの性能と最強編成を把握',
          desc: '34名以上の全オペレーターのスキル、ボイス、昇格コスト、専用武器および+1〜+20装備強化（10+伝説ボックス対応）を徹底収録。PvPアリーナ・PvEキャンペーン別の最新Tier Listで序盤から終盤まで最適な育成を導きます。',
          points: ['34名以上の詳細データ＆ボイス', '+1〜+20装備＆専用武器計算機', 'PvP・PvE別 段階別Tier List'],
          cta1: 'オペレーター図鑑',
          cta2: 'Tier List を見る',
        },
        b2: {
          tag: '02 // 経済＆強化プランニング',
          title: '邸宅P1からP10まで資源を一切無駄にしない',
          desc: '各プレステージ段階に必要な食料・木材・鉄・石油・ルミニオを正確に算出。ルミニオ研究ツリー、神話の宝物週間交換ショップ、全42種のキーリングLv.30計算機まで完備しています。',
          points: ['邸宅 P1〜P10 必要資源マップ', '加速アイテム＆安全資源コンバーター', '42種キーリング＆110サブ効果一覧'],
          cta1: '計算機を開く',
          cta2: 'コンバーター',
          cta3: 'キーリングDB',
        },
        b3: {
          tag: '03 // AI比較＆イベント攻略',
          title: 'Red Queen AI による1対1戦術比較',
          desc: '同クラスの2名をステータスバーとスキル構成で直接比較し、Red Queen AIが戦術評価を提示。モルテム撃退やエースサミットなどのイベント攻略ガイドも完備。',
          points: ['リアルタイム1v1能力比較', 'Red Queen AI の戦術判定', '主要イベント詳細ガイド'],
          cta1: '1v1比較ツール',
          cta2: '攻略ガイドへ',
        },
      };
    }

    return {
      b1: {
        tag: '01 // COMBATE Y META COMPETITIVO',
        title: 'Domina Cada Operativo y Formación Arena',
        desc: 'Consulta expedientes completos de los 34+ operativos con habilidades de Campo y Exploración, líneas de voz, ascenso y calculadora de equipamiento +1 a +20 (con conteo de Maletines Legendarios 10+). Cruza cada rol con la Tier List PvP y PvE por fase.',
        points: ['34+ Expedientes con Voces y Habilidades', 'Equipamiento +1 a +20 y Armas Exclusivas', 'Tier List PvP / PvE (Early, Mid y Late)'],
        cta1: 'Explorar Operativos',
        cta2: 'Ver Tier List',
      },
      b2: {
        tag: '02 // ECONOMÍA Y PLANIFICACIÓN',
        title: 'Calcula tu Mansión y Recursos sin Desperdicios',
        desc: 'Proyecta exactamente cuánta Comida, Madera, Hierro, Gasolina y Luminio necesitas para subir la Mansión de P1 a P10. Optimiza tus aceleradores, calcula intercambios semanales de Tesoros Míticos y domina los 42 Llaveros hasta Nivel 30.',
        points: ['Mapa de Mansión P1–P10 y Árbol Luminio', 'Conversores de Tesoros, Aceleradores y Polvo', '42 Llaveros EXP Nv.30 y 110 Sub-stats'],
        cta1: 'Abrir Calculadoras',
        cta2: 'Conversores',
        cta3: 'Ver Llaveros',
      },
      b3: {
        tag: '03 // INTELIGENCIA ARTIFICIAL Y GUÍAS',
        title: 'Compara Operativos 1v1 con Red Queen IA',
        desc: 'Enfrenta cara a cara a dos operativos de la misma clase con barras comparativas en vivo y obtén un veredicto táctico automático de Red Queen IA. Además, prepárate para Repeler a Mortem, Cumbre de Ases y Guerra de Hierbas con dossiers paso a paso.',
        points: ['Barras Comparativas 1v1 en Tiempo Real', 'Veredicto Táctico con Red Queen IA', 'Dossiers Ilustrados de Eventos Clave'],
        cta1: 'Abrir Comparador 1v1',
        cta2: 'Explorar Guías',
      },
    };
  }, [lang]);

  return (
    <section
      id="sector-showcase"
      className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-24 sm:space-y-32"
    >
      {/* ================================================================ */}
      {/* BLOQUE 01: COMBATE & META — Diorama 3 Capas Parallax              */}
      {/* ================================================================ */}
      <div ref={b1.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: TACTICAL_EASE }}
          className="lg:col-span-6 space-y-5"
        >
          <span className="inline-block px-2.5 py-1 border border-neon-red/50 text-neon-red font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] bg-black/70">
            {copy.b1.tag}
          </span>
          <h3 className="font-bebas text-3xl sm:text-5xl text-white tracking-wider uppercase leading-none">
            {copy.b1.title}
          </h3>
          <p className="font-inter text-sm sm:text-base text-gray-400 leading-relaxed">
            {copy.b1.desc}
          </p>
          <ul className="space-y-2 font-mono text-xs text-gray-300">
            {copy.b1.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-neon-red shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/heroes"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-blood-red hover:bg-neon-red text-white font-mono text-xs uppercase tracking-widest px-5 py-2.5 transition-colors"
              >
                <Users size={15} />
                <span>{copy.b1.cta1}</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/tier-list"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-black border border-gray-700 hover:border-white text-gray-200 hover:text-white font-mono text-xs uppercase tracking-widest px-5 py-2.5 transition-colors"
              >
                <Trophy size={15} className="text-amber-400" />
                <span>{copy.b1.cta2}</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Visual Stage 01 con 3 capas de profundidad */}
        <motion.div
          style={b1.shouldReduceMotion ? undefined : { scale: b1.stageScale }}
          className="lg:col-span-6 relative border border-gray-800 bg-[#060608] overflow-hidden min-h-[320px] sm:min-h-[380px] flex flex-col justify-between p-5 sm:p-6 will-change-transform"
        >
          {/* Capa Lejana: Backdrop desplazándose lento */}
          <motion.img
            style={b1.shouldReduceMotion ? undefined : { y: b1.bgY }}
            src="/operativos/bg/Character_bg_04.webp"
            alt=""
            aria-hidden="true"
            className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] object-cover opacity-35 pointer-events-none will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70 pointer-events-none" />

          {/* Capa Media: Render de Leon en profundidad intermedia */}
          <motion.img
            style={b1.shouldReduceMotion ? undefined : { y: b1.midY }}
            src="/operativos/character-LeonSKennedy-visual.webp"
            alt="Leon S. Kennedy"
            loading="lazy"
            className="absolute right-0 -bottom-4 h-[98%] w-auto object-contain object-bottom opacity-95 pointer-events-none select-none drop-shadow-[0_0_24px_rgba(0,0,0,0.95)] will-change-transform"
          />

          {/* Capa Primer Plano: Badges y Tarjeta Flotante */}
          <motion.div
            style={b1.shouldReduceMotion ? undefined : { y: b1.fgY }}
            className="relative z-10 flex items-center justify-between gap-2 will-change-transform"
          >
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-950/90 border border-red-500 text-red-200 font-bebas text-lg tracking-wider shadow-lg">
                TIER SS
              </span>
              <span className="px-2 py-1 bg-black/85 border border-gray-700 font-mono text-[10px] text-gray-300 uppercase flex items-center gap-1.5">
                <img src="/icons/units/UI_Hero_Infantry.webp" alt="Defensor" className="w-3.5 h-3.5 object-contain" />
                PVP / PVE
              </span>
            </div>
          </motion.div>

          <motion.div
            style={b1.shouldReduceMotion ? undefined : { y: b1.fgY, x: b1.fgX }}
            className="relative z-10 mt-auto max-w-[260px] bg-black/90 border border-amber-500/60 p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.8)] will-change-transform"
          >
            <div className="flex items-center gap-3">
              <img
                src="/recursos/Item_Custom_Box_Equipment_02.webp"
                alt="Maletín Legendario"
                className="w-10 h-10 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-amber-400 uppercase tracking-wider font-bold">
                  TIER +11 → +20
                </div>
                <div className="font-bebas text-lg text-white tracking-wide truncate">
                  Armas Legendarias 10+
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ================================================================ */}
      {/* BLOQUE 02: ECONOMÍA & LLAVEROS — Diorama 3 Capas Parallax        */}
      {/* ================================================================ */}
      <div ref={b2.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          style={b2.shouldReduceMotion ? undefined : { scale: b2.stageScale }}
          className="lg:col-span-6 order-2 lg:order-1 border border-gray-800 bg-gradient-to-br from-[#0e0b05] via-[#070709] to-black p-5 sm:p-6 min-h-[320px] sm:min-h-[360px] flex flex-col justify-between relative overflow-hidden will-change-transform"
        >
          {/* Capa Lejana: Grid arquitectónico */}
          <motion.div
            style={b2.shouldReduceMotion ? undefined : { y: b2.bgY }}
            aria-hidden="true"
            className="absolute -inset-6 opacity-[0.06] pointer-events-none will-change-transform"
          >
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #f59e0b 1px, transparent 1px), linear-gradient(to bottom, #f59e0b 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />
          </motion.div>

          <div className="relative z-10 flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
            <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
              UMBRELLA ECONOMY SUITE // LIVE DATA
            </span>
            <span className="font-mono text-[10px] text-gray-500">P1 – P10</span>
          </div>

          {/* Capa Media: Strip de Recursos */}
          <motion.div
            style={b2.shouldReduceMotion ? undefined : { y: b2.midY }}
            className="relative z-10 grid grid-cols-3 sm:grid-cols-5 gap-2.5 mb-5 will-change-transform"
          >
            {[
              { img: '/edificios/Item_Luminium.webp', label: 'Luminio', val: 'P10' },
              { img: '/recursos/Item_Food.webp', label: 'Comida', val: '100%' },
              { img: '/recursos/Item_Wood.webp', label: 'Madera', val: '100%' },
              { img: '/recursos/Item_Iron.webp', label: 'Hierro', val: '100%' },
              { img: '/recursos/Item_Oil.webp', label: 'Gasolina', val: '100%' },
            ].map((res) => (
              <div
                key={res.label}
                className="bg-black/85 border border-gray-800 p-2.5 flex flex-col items-center text-center"
              >
                <img src={res.img} alt={res.label} loading="lazy" className="w-8 h-8 object-contain mb-1.5" />
                <span className="font-mono text-[9px] text-gray-400 uppercase truncate w-full">{res.label}</span>
                <span className="font-mono text-[10px] text-amber-300 font-bold">{res.val}</span>
              </div>
            ))}
          </motion.div>

          {/* Capa Primer Plano: Llaveros y Aceleradores */}
          <motion.div
            style={b2.shouldReduceMotion ? undefined : { y: b2.fgY }}
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto will-change-transform"
          >
            <div className="bg-black/90 border border-gray-800 p-3 flex items-center gap-3 shadow-lg">
              <img src="/llaveros/Item_KeyRing_03.webp" alt="Llavero Legendario" loading="lazy" className="w-10 h-10 object-contain shrink-0" />
              <div className="min-w-0">
                <div className="font-bebas text-lg text-white tracking-wide leading-none">
                  42 LLAVEROS
                </div>
                <div className="font-mono text-[10px] text-emerald-400 mt-1">
                  Nv. 1–30 · 110 Sub-stats
                </div>
              </div>
            </div>

            <div className="bg-black/90 border border-gray-800 p-3 flex items-center gap-3 shadow-lg">
              <img src="/recursos/Item_USB_06.webp" alt="Aceleradores" loading="lazy" className="w-10 h-10 object-contain shrink-0" />
              <div className="min-w-0">
                <div className="font-bebas text-lg text-white tracking-wide leading-none">
                  ACELERADORES
                </div>
                <div className="font-mono text-[10px] text-purple-300 mt-1">
                  Conversor + Tienda Semanal
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: TACTICAL_EASE }}
          className="lg:col-span-6 order-1 lg:order-2 space-y-5"
        >
          <span className="inline-block px-2.5 py-1 border border-amber-500/50 text-amber-400 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] bg-black/70">
            {copy.b2.tag}
          </span>
          <h3 className="font-bebas text-3xl sm:text-5xl text-white tracking-wider uppercase leading-none">
            {copy.b2.title}
          </h3>
          <p className="font-inter text-sm sm:text-base text-gray-400 leading-relaxed">
            {copy.b2.desc}
          </p>
          <ul className="space-y-2 font-mono text-xs text-gray-300">
            {copy.b2.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-amber-400 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/herramientas"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-black font-bold font-mono text-xs uppercase tracking-widest px-5 py-2.5 transition-colors"
              >
                <Calculator size={15} />
                <span>{copy.b2.cta1}</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/conversores"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-black border border-gray-700 hover:border-white text-gray-200 hover:text-white font-mono text-xs uppercase tracking-widest px-4 py-2.5 transition-colors"
              >
                <ArrowRightLeft size={14} className="text-purple-400" />
                <span>{copy.b2.cta2}</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/llaveros"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-black border border-gray-700 hover:border-white text-gray-200 hover:text-white font-mono text-xs uppercase tracking-widest px-4 py-2.5 transition-colors"
              >
                <Key size={14} className="text-emerald-400" />
                <span>{copy.b2.cta3}</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ================================================================ */}
      {/* BLOQUE 03: COMPARADOR 1V1 + RED QUEEN — Diorama 3 Capas Parallax */}
      {/* ================================================================ */}
      <div ref={b3.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: TACTICAL_EASE }}
          className="lg:col-span-6 space-y-5"
        >
          <span className="inline-block px-2.5 py-1 border border-cyan-500/50 text-cyan-300 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] bg-black/70">
            {copy.b3.tag}
          </span>
          <h3 className="font-bebas text-3xl sm:text-5xl text-white tracking-wider uppercase leading-none">
            {copy.b3.title}
          </h3>
          <p className="font-inter text-sm sm:text-base text-gray-400 leading-relaxed">
            {copy.b3.desc}
          </p>
          <ul className="space-y-2 font-mono text-xs text-gray-300">
            {copy.b3.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-cyan-400 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/comparador"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-blood-red hover:bg-neon-red text-white font-mono text-xs uppercase tracking-widest px-5 py-2.5 transition-colors"
              >
                <Swords size={15} />
                <span>{copy.b3.cta1}</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={TACTICAL_SPRING}>
              <Link
                to="/guias"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 bg-black border border-gray-700 hover:border-white text-gray-200 hover:text-white font-mono text-xs uppercase tracking-widest px-5 py-2.5 transition-colors"
              >
                <BookOpen size={15} className="text-cyan-400" />
                <span>{copy.b3.cta2}</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Visual Stage 03 con 3 capas de profundidad */}
        <motion.div
          style={b3.shouldReduceMotion ? undefined : { scale: b3.stageScale }}
          className="lg:col-span-6 border border-gray-800 bg-[#060609] p-5 sm:p-6 min-h-[320px] sm:min-h-[360px] flex flex-col justify-between relative overflow-hidden will-change-transform"
        >
          {/* Capa Lejana: Marca de agua VS */}
          <motion.div
            style={b3.shouldReduceMotion ? undefined : { y: b3.bgY }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04] will-change-transform"
          >
            <span className="font-bebas text-[180px] text-cyan-400 leading-none select-none">VS</span>
          </motion.div>

          {/* Capa Media: Avatares + Versus */}
          <motion.div
            style={b3.shouldReduceMotion ? undefined : { y: b3.midY }}
            className="relative z-10 flex items-center justify-between mb-4 will-change-transform"
          >
            <div className="flex items-center gap-2">
              <img
                src="/operativos/character-BsaaChrisRedfield-visual.webp"
                alt="BSAA Chris"
                loading="lazy"
                className="w-11 h-11 object-cover object-top border border-emerald-500/60 bg-black"
              />
              <div>
                <div className="font-bebas text-lg text-white leading-none">BSAA CHRIS</div>
                <div className="font-mono text-[9px] text-emerald-400">RANGER</div>
              </div>
            </div>

            <span className="font-bebas text-2xl text-neon-red tracking-widest">VS</span>

            <div className="flex items-center gap-2 text-right">
              <div>
                <div className="font-bebas text-lg text-white leading-none">SHEVA ALOMAR</div>
                <div className="font-mono text-[9px] text-amber-400">RANGER</div>
              </div>
              <img
                src="/operativos/character-ShevaAlomar-visual.webp"
                alt="Sheva Alomar"
                loading="lazy"
                className="w-11 h-11 object-cover object-top border border-amber-500/60 bg-black"
              />
            </div>
          </motion.div>

          {/* Animated Stat Bars */}
          <div className="relative z-10 space-y-3 my-auto">
            {[
              { label: 'ATAQUE', left: 92, right: 86 },
              { label: 'SALUD', left: 88, right: 81 },
              { label: 'DEFENSA', left: 78, right: 84 },
            ].map((stat, idx) => (
              <div key={stat.label} className="space-y-1">
                <div className="flex justify-between font-mono text-[9px] text-gray-400">
                  <span>{stat.left}%</span>
                  <span className="text-gray-300 tracking-widest">{stat.label}</span>
                  <span>{stat.right}%</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-2 bg-gray-900 flex justify-end overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.1, ease: TACTICAL_EASE }}
                      style={{ width: `${stat.left}%` }}
                      className="h-full bg-emerald-500 origin-right will-change-transform"
                    />
                  </div>
                  <div className="h-2 bg-gray-900 flex justify-start overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.1, ease: TACTICAL_EASE }}
                      style={{ width: `${stat.right}%` }}
                      className="h-full bg-neon-red origin-left will-change-transform"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Capa Primer Plano: Red Queen Footer */}
          <motion.div
            style={b3.shouldReduceMotion ? undefined : { y: b3.fgY }}
            className="relative z-10 mt-4 pt-3 border-t border-gray-800 flex items-center justify-between font-mono text-[10px] will-change-transform"
          >
            <span className="text-neon-red uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-red animate-pulse" />
              RED QUEEN IA // ANÁLISIS EN VIVO
            </span>
            <span className="text-gray-500">MORTEM · CUMBRE · HIERBAS</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
