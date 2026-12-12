import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { TACTICAL_SPRING } from './MotionPrimitives';

const FacilitySectorNav: React.FC = () => {
  const { i18n } = useTranslation();
  const [activeId, setActiveId] = useState('sector-hero');

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const sectors = useMemo(() => {
    if (lang === 'en') {
      return [
        { id: 'sector-hero', code: '01', label: 'BRIEFING' },
        { id: 'sector-manifesto', code: '02', label: 'MISSION' },
        { id: 'sector-showcase', code: '03', label: 'MODULES' },
        { id: 'sector-quicklinks', code: '04', label: 'DATABASE' },
        { id: 'sector-news', code: '05', label: 'DISPATCHES' },
        { id: 'sector-operatives', code: '06', label: 'ROSTER' },
      ];
    }
    if (lang === 'ja') {
      return [
        { id: 'sector-hero', code: '01', label: '概要' },
        { id: 'sector-manifesto', code: '02', label: '理念' },
        { id: 'sector-showcase', code: '03', label: 'モジュール' },
        { id: 'sector-quicklinks', code: '04', label: 'データ' },
        { id: 'sector-news', code: '05', label: 'ニュース' },
        { id: 'sector-operatives', code: '06', label: '精鋭' },
      ];
    }
    return [
      { id: 'sector-hero', code: '01', label: 'INICIO' },
      { id: 'sector-manifesto', code: '02', label: 'VISIÓN' },
      { id: 'sector-showcase', code: '03', label: 'MÓDULOS' },
      { id: 'sector-quicklinks', code: '04', label: 'SISTEMAS' },
      { id: 'sector-news', code: '05', label: 'NOTICIAS' },
      { id: 'sector-operatives', code: '06', label: 'ÉLITE' },
    ];
  }, [lang]);

  useEffect(() => {
    const elements = sectors
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Escoge el sector con mayor visibilidad actual en la zona central
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.35, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectors]);

  const scrollToSector = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Navegación por sectores"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 pointer-events-auto"
    >
      {sectors.map((sector) => {
        const isActive = activeId === sector.id;
        return (
          <button
            key={sector.id}
            type="button"
            onClick={() => scrollToSector(sector.id)}
            className="group flex items-center gap-2.5 cursor-pointer focus:outline-none"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.2em] uppercase transition-all duration-200 ${
                isActive
                  ? 'text-neon-red opacity-100 translate-x-0 font-bold'
                  : 'text-gray-500 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {sector.code} · {sector.label}
            </span>
            <div className="relative w-5 h-3 flex items-center justify-end">
              {isActive ? (
                <motion.span
                  layoutId="facility-sector-dot"
                  transition={TACTICAL_SPRING}
                  className="w-4 h-0.5 bg-neon-red shadow-[0_0_8px_#ff2a2a]"
                />
              ) : (
                <span className="w-2 h-0.5 bg-gray-700 group-hover:bg-gray-400 transition-colors" />
              )}
            </div>
          </button>
        );
      })}
    </aside>
  );
};

export default FacilitySectorNav;
