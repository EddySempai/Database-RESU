import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { TACTICAL_EASE, TACTICAL_EXIT_EASE } from './MotionPrimitives';
import { useMotion } from '../contexts/MotionContext';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const { animationsEnabled } = useMotion();
  // Congelar la ubicación al montar para que durante el cierre (exit) se mantenga la página saliente
  const [frozenLocation] = useState(location);
  const isNewsRoute = frozenLocation.pathname.startsWith('/noticias');

  // Modo rendimiento: cambio de ruta instantáneo sin compuertas ni animaciones
  if (!animationsEnabled) {
    return (
      <div className="w-full h-full flex flex-col flex-1">
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<{ location?: any }>, {
              location: frozenLocation
            })
          : children}
      </div>
    );
  }

  // Transición fluida estilo morph para noticias (solo GPU: opacity + transform, sin filter blur)
  if (isNewsRoute) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.38, ease: TACTICAL_EASE }}
        className="w-full h-full flex flex-col flex-1 origin-top will-change-transform"
      >
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<{ location?: any }>, {
              location: frozenLocation
            })
          : children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full h-full flex flex-col flex-1 relative"
    >
      {/* Contenido de la Página con entrada suave */}
      <motion.div
        variants={{
          initial: { opacity: 0 },
          animate: { opacity: 1, transition: { duration: 0.35, delay: 0.14, ease: TACTICAL_EASE } },
          exit: { opacity: 0, transition: { duration: 0.22 } }
        }}
        className="w-full h-full flex flex-col flex-1"
      >
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<{ location?: any }>, {
              location: frozenLocation
            })
          : children}
      </motion.div>

      {/* COMPUERTA SUPERIOR - Movimiento pausado y sedoso (0.38s cierre / 0.46s apertura) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[50vh] z-[9999] bg-gradient-to-b from-[#060608] to-[#111116] border-b-4 border-blood-red flex flex-col items-center justify-end pointer-events-none will-change-transform"
        style={{ transform: 'translateZ(0)' }}
        variants={{
          initial: { y: '0%' },
          animate: {
            y: '-100%',
            transition: { duration: 0.46, ease: TACTICAL_EASE, delay: 0.08 }
          },
          exit: {
            y: '0%',
            transition: { duration: 0.38, ease: TACTICAL_EXIT_EASE }
          }
        }}
      >
        {/* Rayas de Advertencia Tácticas */}
        <div className="w-full h-3 bg-[repeating-linear-gradient(45deg,#ff2a2a,#ff2a2a_10px,#000_10px,#000_20px)] opacity-65 absolute bottom-0 left-0" />
        
        {/* Sello Táctico Central Superior */}
        <div className="mb-2 px-3.5 py-0.5 rounded-t bg-black/90 border-t border-x border-blood-red/80 font-mono text-[9px] sm:text-[10px] tracking-widest text-red-400 uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blood-red" />
          <span>UMBRELLA FACILITY // SECURITY PORTAL</span>
        </div>
      </motion.div>

      {/* COMPUERTA INFERIOR */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 h-[50vh] z-[9999] bg-gradient-to-t from-[#060608] to-[#111116] border-t-4 border-blood-red flex flex-col items-center justify-start pointer-events-none will-change-transform"
        style={{ transform: 'translateZ(0)' }}
        variants={{
          initial: { y: '0%' },
          animate: {
            y: '100%',
            transition: { duration: 0.46, ease: TACTICAL_EASE, delay: 0.08 }
          },
          exit: {
            y: '0%',
            transition: { duration: 0.38, ease: TACTICAL_EXIT_EASE }
          }
        }}
      >
        {/* Rayas de Advertencia Tácticas */}
        <div className="w-full h-3 bg-[repeating-linear-gradient(45deg,#ff2a2a,#ff2a2a_10px,#000_10px,#000_20px)] opacity-65 absolute top-0 left-0" />
        
        {/* Sello Táctico Central Inferior */}
        <div className="mt-2 px-3.5 py-0.5 rounded-b bg-black/90 border-b border-x border-amber-500/80 font-mono text-[9px] sm:text-[10px] tracking-widest text-amber-400 uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>TRANSIT VERIFIED // ACCESS AUTHORIZED</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PageTransition;
