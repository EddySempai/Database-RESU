import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TacticalReveal, TACTICAL_SPRING } from './MotionPrimitives';

const topCharacters = [
  { id: 'leon', name: 'Leon S. Kennedy', img: 'character-LeonSKennedy-visual.webp', role: 'Asalto / Liderazgo' },
  { id: 'claire', name: 'Claire Redfield', img: 'character-ClaireRedfield-visual.webp', role: 'Soporte Táctico' },
  { id: 'jill', name: 'Jill Valentine', img: 'character-JillValentine-visual.webp', role: 'Especialista Táctica' },
  { id: 'chris', name: 'Chris Redfield', img: 'character-ChrisRedfield-visual.webp', role: 'Comandante BSAA' },
  { id: 'ada', name: 'Ada Wong', img: 'character-AdaWong-visual.webp', role: 'Espía / Infiltración' },
  { id: 'carlos', name: 'Carlos Oliveira', img: 'character-CarlosOliveira-visual.webp', role: 'Combate Pesado' },
];

const OperativesShowcase = () => {
  const { t } = useTranslation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);
  const navigate = useNavigate();

  return (
    <section id="sector-operatives" className="relative py-24 z-10 bg-[#050505] border-t border-gray-900">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <TacticalReveal accentLine="red" className="mb-12 text-center max-w-2xl mx-auto">
          <h3 className="font-mono text-neon-red text-sm tracking-widest uppercase mb-2">{t('showcase.tag')}</h3>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-wider text-white">{t('showcase.title')}</h2>
        </TacticalReveal>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:h-[600px] gap-2 w-full"
        >
          {topCharacters.map((char, index) => {
            const isHovered = hoveredIndex === index;
            
            return (
              <div
                key={char.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => setHoveredIndex(index)}
                className={`relative overflow-hidden cursor-pointer border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isHovered ? 'h-[300px] md:h-full md:flex-[4] border-blood-red' : 'h-[100px] md:h-full md:flex-[1] border-gray-800'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                {isHovered && (
                  <motion.div
                    layoutId="showcase-active-bar"
                    transition={TACTICAL_SPRING}
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blood-red via-neon-red to-amber-400 z-30 shadow-[0_0_15px_rgba(255,42,42,0.8)]"
                  />
                )}
                
                <img 
                  src={`/operativos/${char.img}`} 
                  alt={char.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    isHovered ? 'scale-105 grayscale-0 object-top' : 'scale-100 grayscale object-top'
                  }`}
                />

                {/* Vertical Text for non-hovered state (hidden on mobile) */}
                <div className={`hidden md:flex absolute bottom-12 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                  <span className="font-bebas text-3xl text-gray-400 tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                    {char.name}
                  </span>
                </div>

                {/* Horizontal Text for non-hovered state (mobile only) */}
                <div className={`flex md:hidden absolute bottom-4 left-6 z-20 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                  <span className="font-bebas text-2xl text-gray-400 tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {char.name}
                  </span>
                </div>

                {/* Full Info for hovered state */}
                <div className={`absolute bottom-0 left-0 w-full p-6 md:p-8 z-30 flex flex-col justify-end transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                  <motion.div
                    initial={false}
                    animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h3 className="font-bebas text-4xl md:text-5xl text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,42,42,0.5)]">
                      {char.name}
                    </h3>
                    <p className="font-mono text-neon-red text-sm uppercase tracking-widest mb-4">
                      {char.role}
                    </p>
                    
                    <div className="hidden md:block">
                      <button 
                        onClick={() => navigate('/heroes')}
                        className="bg-blood-red/20 border border-blood-red text-white font-mono text-xs px-6 py-2 uppercase tracking-widest hover:bg-blood-red transition-colors backdrop-blur-sm"
                      >
                        {t('showcase.btn_profile')}
                      </button>
                    </div>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </motion.div>
        
        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-12 text-center relative z-20"
        >
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }} transition={TACTICAL_SPRING} className="inline-block">
            <Link 
              to="/heroes"
              className="inline-block border border-gray-600 text-gray-300 font-mono text-sm px-8 py-3 uppercase tracking-widest hover:border-blood-red hover:text-white hover:bg-blood-red/15 hover:shadow-[0_0_24px_rgba(220,38,38,0.25)] transition-all duration-300"
            >
              {t('showcase.btn_viewall')}
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default OperativesShowcase;
