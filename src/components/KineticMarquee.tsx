import React, { useState, useMemo } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useMotion } from '../contexts/MotionContext';

const KineticMarquee: React.FC = () => {
  const { i18n } = useTranslation();
  const { animationsEnabled } = useMotion();
  const shouldReduceMotion = !animationsEnabled;
  const [isPaused, setIsPaused] = useState(false);

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const items = useMemo(() => {
    if (lang === 'en') {
      return [
        '34+ OPERATIVE DOSSIERS',
        'PVP & PVE TIER LIST',
        'MANSION PRESTIGE P1 TO P10',
        '+20 LEGENDARY WEAPONS',
        '42 KEYRINGS & 110 SUBSTATS',
        'TACTICAL CONVERTERS',
        'RED QUEEN AI COMPARATOR',
      ];
    }
    if (lang === 'ja') {
      return [
        '34名以上のオペレーター図鑑',
        'PVP & PVE 最強 TIER LIST',
        'ルミニオ邸宅 P1〜P10',
        '+20 伝説武器＆専用装備',
        '42種キーリング＆110サブ効果',
        '戦術リソースコンバーター',
        'RED QUEEN AI 1v1比較',
      ];
    }
    return [
      '34+ EXPEDIENTES DE OPERATIVOS',
      'TIER LIST PVP Y PVE',
      'MANSIÓN DE LUMINIO P1 A P10',
      'EQUIPAMIENTO Y ARMAS +20',
      '42 LLAVEROS Y 110 SUBSTATS',
      'CONVERSORES TÁCTICOS',
      'COMPARADOR RED QUEEN IA',
    ];
  }, [lang]);

  const pauseLabel = lang === 'en'
    ? (isPaused ? 'Play ticker' : 'Pause ticker')
    : lang === 'ja'
    ? (isPaused ? '再生' : '一時停止')
    : (isPaused ? 'Reanudar cinta' : 'Pausar cinta');

  return (
    <div
      id="resudb-overview"
      className="relative z-10 border-y border-gray-800/90 bg-[#060608] py-3.5 overflow-hidden group"
    >
      <div className="max-w-full flex items-center">
        {/* Track animado horizontal puro en GPU */}
        <div
          className="flex items-center whitespace-nowrap will-change-transform"
          style={{
            animation: shouldReduceMotion ? 'none' : 'resu-marquee 34s linear infinite',
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center gap-8 pr-8" aria-hidden={dupIdx === 1}>
              {items.map((text, idx) => (
                <div key={`${dupIdx}-${idx}`} className="flex items-center gap-8">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-gray-300 uppercase">
                    {text}
                  </span>
                  <span className="w-1.5 h-1.5 rotate-45 bg-neon-red inline-block shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Control accesible de Pausa / Reanudar (WCAG 2.2.2) */}
        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={pauseLabel}
            title={pauseLabel}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-black/90 border border-gray-800 hover:border-blood-red text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>

      {/* Difuminado lateral elegante */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#060608] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#060608] to-transparent z-10" />

      <style>{`
        @keyframes resu-marquee {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .group:hover .will-change-transform {
          animation-play-state: paused !important;
        }
      `}</style>
    </div>
  );
};

export default KineticMarquee;
