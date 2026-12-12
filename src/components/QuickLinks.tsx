import { useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { StaggerGrid, StaggerItem, TACTICAL_EASE, TACTICAL_SPRING } from './MotionPrimitives';
import { useSound } from '../contexts/SoundContext';
import { useMotion } from '../contexts/MotionContext';

const QuickLinks = () => {
  const { t, i18n } = useTranslation();
  const { playHover, playClick } = useSound();
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.2,
  });
  const colCenterY = useTransform(smoothScroll, [0, 1], [18, -18]);

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const extraCopy = useMemo(() => {
    if (lang === 'en') {
      return {
        subtitle: 'Everything included in the tactical hub: operative dossiers, meta rankings, resource calculators, converters, keyrings & AI combat analysis.',
        conv_title: 'Tactical Converters',
        conv_desc: 'Weekly Mythic Treasure shop caps, Speedup optimizer, Safe Resource backpacks and Luminio Dust.',
        key_title: 'Keyrings & Sub-stats',
        key_desc: '42 keyrings by rarity, EXP calculator up to Level 30, CP scaling tables and 110 sub-stats.',
      };
    }
    if (lang === 'ja') {
      return {
        subtitle: 'オペレーター図鑑、最強Tier評価、資源計算機、コンバーター、キーリング、AI比較まで攻略に必要な全モジュールを収録。',
        conv_title: '戦術コンバーター',
        conv_desc: '神話の宝物週間ショップ、加速最適化、安全資源バッグ、ルミニオの粉を一括換算。',
        key_title: 'キーリング＆サブ効果',
        key_desc: '全42種のキーリング、Lv.30までのEXP計算、CP上昇表、110種サブ効果を網羅。',
      };
    }
    return {
      subtitle: 'Todo lo que puedes hacer en la web: expedientes de operativos, Tier List, calculadoras de Mansión y Luminio, conversores, llaveros y comparador con IA.',
      conv_title: 'Conversores Tácticos',
      conv_desc: 'Tienda semanal de Tesoros Míticos, optimizador de aceleradores, mochila de recursos seguros y polvo de Luminio.',
      key_title: 'Llaveros y Sub-stats',
      key_desc: 'Catálogo de 42 llaveros por rareza, calculadora de EXP a Nivel 30, tabla de CP y filtro de 110 sub-stats.',
    };
  }, [lang]);

  const features = [
    {
      title: t('quicklinks.compare_title'),
      desc: t('quicklinks.compare_desc'),
      image: 'bg-gradient-to-br from-[#1a0000] to-black border-blood-red/50',
      label: 'IA',
      href: '/comparador',
    },
    {
      title: t('quicklinks.calc_title'),
      desc: t('quicklinks.calc_desc'),
      image: 'bg-gradient-to-br from-gray-900 to-[#1a0000]',
      label: 'Tool',
      href: '/herramientas',
    },
    {
      title: t('quicklinks.tier_title'),
      desc: t('quicklinks.tier_desc'),
      image: 'bg-gradient-to-br from-gray-800/80 to-black',
      label: 'Meta',
      href: '/tier-list',
    },
    {
      title: t('quicklinks.db_title'),
      desc: t('quicklinks.db_desc'),
      image: 'bg-gradient-to-br from-gray-800/80 to-black',
      label: 'Database',
      href: '/heroes',
    },
    {
      title: extraCopy.conv_title,
      desc: extraCopy.conv_desc,
      image: 'bg-gradient-to-br from-[#160404] to-black',
      label: 'Converter',
      href: '/conversores',
    },
    {
      title: extraCopy.key_title,
      desc: extraCopy.key_desc,
      image: 'bg-gradient-to-br from-gray-900 to-black',
      label: 'Keyrings',
      href: '/llaveros',
    },
  ];

  return (
    <section id="sector-quicklinks" ref={sectionRef} className="relative z-10 py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: TACTICAL_EASE }}
        className="mb-10 border-b border-gray-800 pb-4"
      >
        <div className="flex items-center gap-4 mb-2">
          <ShieldCheck className="text-neon-red shrink-0" size={32} />
          <h2 className="font-bebas text-4xl text-white tracking-widest">{t('quicklinks.title')}</h2>
        </div>
        <p className="font-inter text-xs sm:text-sm text-gray-400 max-w-3xl">
          {extraCopy.subtitle}
        </p>
      </motion.div>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {features.map((item, idx) => {
          const isMiddleCol = idx % 3 === 1;
          return (
            <StaggerItem key={idx}>
              <motion.div
                style={
                  !shouldReduceMotion && isMiddleCol ? { y: colCenterY } : undefined
                }
                className="h-full will-change-transform"
              >
                <Link
                  to={item.href}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="block h-full"
                >
                  <motion.div
                    whileHover={{ y: -5, scale: 1.01 }}
                    whileTap={{ scale: 0.985 }}
                    transition={TACTICAL_SPRING}
                    className={`relative group overflow-hidden border border-gray-800 ${item.image} p-6 flex flex-col h-56 sm:h-60 cursor-pointer hover:border-blood-red transition-colors duration-300`}
                  >
                    {/* Background Hover Effect */}
                    <div className="absolute inset-0 bg-blood-red/0 group-hover:bg-blood-red/10 transition-colors duration-500" />

                    <div className="relative z-10 flex-1">
                      <span className="inline-block px-2 py-1 mb-4 border border-neon-red/50 text-neon-red font-mono text-[10px] uppercase tracking-widest">
                        {item.label}
                      </span>
                      <h3 className="font-bebas text-2xl text-white tracking-wide mb-2 group-hover:text-neon-red transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-inter text-sm text-gray-400 leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>

                    <div className="relative z-10 mt-auto font-mono text-xs text-gray-500 group-hover:text-white flex items-center justify-between transition-colors">
                      <span>{t('quicklinks.access')}</span>
                      <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerGrid>
    </section>
  );
};

export default QuickLinks;
