import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, BookOpen, Calculator, Trophy, Users, BarChart2, Globe, Volume2, VolumeX, Settings, Key, Radio, Sparkles, ZapOff } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSound } from '../contexts/SoundContext';
import { useMotion } from '../contexts/MotionContext';
import { TACTICAL_EASE, TACTICAL_SPRING } from './MotionPrimitives';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { soundEnabled, toggleSound, playHover, playClick } = useSound();
  const { animationsEnabled, toggleAnimations } = useMotion();
  const langCode = i18n.language?.slice(0, 2).toLowerCase() || 'es';
  const motionTitle = animationsEnabled
    ? (langCode === 'en' ? 'Disable animations (Performance mode)' : langCode === 'ja' ? 'アニメーションをオフ（軽量モード）' : 'Desactivar animaciones (Modo rendimiento)')
    : (langCode === 'en' ? 'Enable animations' : langCode === 'ja' ? 'アニメーションをオン' : 'Activar animaciones');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const showReadingProgress =
    location.pathname.startsWith('/noticias/') || location.pathname.startsWith('/guias/');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.heroes'), icon: <Users size={20} />, href: '/heroes' },
    { name: t('nav.keyrings', 'Llaveros'), icon: <Key size={20} />, href: '/llaveros' },
    { name: t('nav.compare'), icon: <BarChart2 size={20} />, href: '/comparador' },
    { name: t('nav.tools'), icon: <Calculator size={20} />, href: '/herramientas' },
    { name: t('nav.guides'), icon: <BookOpen size={20} />, href: '/guias' },
    { name: t('nav.tierlist'), icon: <Trophy size={20} />, href: '/tier-list' },
    { name: t('nav.news', 'Noticias'), icon: <Radio size={20} />, href: '/noticias' },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          showReadingProgress
            ? 'bg-[#0a0a0c]/80 backdrop-blur-[12px] border-b border-white/[0.06] py-3 shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
            : scrolled 
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-blood-red/30 py-2.5 sm:py-3 shadow-[0_4px_20px_rgba(0,0,0,0.8)]' 
            : 'bg-[#050505]/85 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b border-blood-red/20 md:border-transparent py-2.5 sm:py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0 group" onMouseEnter={playHover} onClick={playClick}>
            <motion.div
              whileHover={{ scale: 1.08, rotate: 45 }}
              whileTap={{ scale: 0.94, rotate: 45 }}
              transition={TACTICAL_SPRING}
              className="w-7 h-7 sm:w-8 sm:h-8 bg-blood-red rounded-sm flex items-center justify-center transform rotate-45 shrink-0 shadow-[0_0_12px_rgba(220,38,38,0.4)]"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 border border-black transform -rotate-45 flex items-center justify-center">
                <span className="font-bebas text-black text-lg sm:text-xl leading-none pt-0.5 sm:pt-1">RE</span>
              </div>
            </motion.div>
            <div className="flex flex-col">
              <div className="font-bebas text-xl sm:text-2xl text-white tracking-wider sm:tracking-widest leading-none whitespace-nowrap group-hover:text-gray-100 transition-colors">Survival Unit</div>
              <span className="font-mono text-[9px] sm:text-[10px] text-neon-red uppercase tracking-wider sm:tracking-widest block leading-none mt-0.5">Wiki & Database Hub</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, idx) => {
              const isActive =
                location.pathname === link.href ||
                (link.href !== '/' && location.pathname.startsWith(link.href + '/'));
              return (
                <Link
                  key={idx}
                  to={link.href}
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    if (window.location.pathname === link.href) {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`group relative flex items-center justify-center p-2 transition-colors ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <motion.span
                    whileHover={{ scale: 1.14, y: -1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={TACTICAL_SPRING}
                    className={`transition-colors ${isActive ? 'text-neon-red' : 'group-hover:text-neon-red'}`}
                  >
                    {link.icon}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={TACTICAL_SPRING}
                      className="absolute -bottom-1 left-1 right-1 h-[2px] bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_8px_rgba(255,42,42,0.8)] rounded-full"
                    />
                  )}
                  <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black/95 border border-blood-red/50 text-[10px] text-gray-200 px-2.5 py-1 rounded opacity-0 translate-y-1 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-200 whitespace-nowrap uppercase tracking-widest font-mono pointer-events-none shadow-[0_0_10px_rgba(220,38,38,0.25)]">
                    {link.name}
                  </span>
                </Link>
              );
            })}

            {/* Separator */}
            <div className="w-px h-6 bg-gray-800 mx-2"></div>
            <div className="relative group ml-4">
              <button onMouseEnter={playHover} className="flex items-center gap-2 text-gray-300 hover:text-white font-mono text-xs uppercase transition-colors">
                <Globe size={16} className="text-neon-red" />
                {i18n.language.toUpperCase()}
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-black border border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col">
                <button onMouseEnter={playHover} onClick={() => { playClick(); changeLanguage('es'); }} className={`px-4 py-3 text-left font-mono text-xs uppercase hover:bg-blood-red/20 hover:text-white transition-colors ${i18n.language === 'es' ? 'text-white border-l-2 border-blood-red' : 'text-gray-400'}`}>ES Español</button>
                <button onMouseEnter={playHover} onClick={() => { playClick(); changeLanguage('en'); }} className={`px-4 py-3 text-left font-mono text-xs uppercase hover:bg-blood-red/20 hover:text-white transition-colors ${i18n.language === 'en' ? 'text-white border-l-2 border-blood-red' : 'text-gray-400'}`}>EN English</button>
                <button onMouseEnter={playHover} onClick={() => { playClick(); changeLanguage('ja'); }} className={`px-4 py-3 text-left font-mono text-xs uppercase hover:bg-blood-red/20 hover:text-white transition-colors ${i18n.language === 'ja' ? 'text-white border-l-2 border-blood-red' : 'text-gray-400'}`}>JA 日本語</button>
              </div>
            </div>
            {/* Admin Access */}
            <Link 
              to="/admin"
              onMouseEnter={playHover}
              onClick={playClick}
              className="text-gray-400 hover:text-white transition-colors p-2 ml-2"
              title="Admin Dashboard"
            >
              <Settings size={18} className="hover:text-neon-red transition-colors" />
            </Link>

            {/* Animations / Performance Toggle */}
            <button
              onMouseEnter={playHover}
              onClick={() => { playClick(); toggleAnimations(); }}
              className={`group relative transition-colors p-2 cursor-pointer ${
                animationsEnabled ? 'text-neon-red hover:text-white' : 'text-gray-500 hover:text-white'
              }`}
              title={motionTitle}
              aria-label={motionTitle}
            >
              {animationsEnabled ? <Sparkles size={18} /> : <ZapOff size={18} />}
              <span className="absolute top-full mt-2 right-0 bg-black/95 border border-blood-red/50 text-[10px] text-gray-200 px-2.5 py-1 rounded opacity-0 translate-y-1 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-200 whitespace-nowrap uppercase tracking-widest font-mono pointer-events-none shadow-[0_0_10px_rgba(220,38,38,0.25)]">
                {animationsEnabled
                  ? (langCode === 'en' ? 'Animations: ON' : langCode === 'ja' ? 'アニメ: ON' : 'Animaciones: ON')
                  : (langCode === 'en' ? 'Performance Mode' : langCode === 'ja' ? '軽量モード' : 'Modo Rendimiento')}
              </span>
            </button>

            {/* Sound Toggle */}
            <button 
              onClick={toggleSound}
              className="text-gray-400 hover:text-white transition-colors p-2"
              title={soundEnabled ? "Mute sound" : "Enable sound"}
            >
              {soundEnabled ? <Volume2 size={18} className="text-neon-red" /> : <VolumeX size={18} />}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-1 sm:gap-2 md:hidden shrink-0">
            <button 
              onClick={() => changeLanguage(i18n.language === 'es' ? 'en' : i18n.language === 'en' ? 'ja' : 'es')}
              className="flex items-center gap-1 bg-black/80 border border-blood-red/40 text-white font-mono text-[11px] px-2 py-1 rounded-sm uppercase shadow-sm"
              title="Cambiar idioma / Change language"
            >
              <Globe size={13} className="text-neon-red" />
              <span>{i18n.language.toUpperCase()}</span>
            </button>
            <button
              onClick={() => { playClick(); toggleAnimations(); }}
              className={`p-1 transition-colors ${animationsEnabled ? 'text-neon-red' : 'text-gray-500'}`}
              title={motionTitle}
              aria-label={motionTitle}
            >
              {animationsEnabled ? <Sparkles size={15} /> : <ZapOff size={15} />}
            </button>
            <Link 
              to="/admin"
              className="text-gray-300 hover:text-white p-1"
              title="Admin Dashboard"
            >
              <Settings size={15} className="hover:text-neon-red transition-colors" />
            </Link>
            <button 
              onClick={toggleSound}
              className="text-gray-300 hover:text-white p-1"
              title={soundEnabled ? "Mute sound" : "Enable sound"}
            >
              {soundEnabled ? <Volume2 size={16} className="text-neon-red" /> : <VolumeX size={16} />}
            </button>
            <button 
              className="text-gray-300 hover:text-white p-1 ml-0.5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Reading Progress Bar attached to bottom edge of Header so it is never covered */}
        {showReadingProgress && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blood-red via-neon-red to-amber-500 origin-left pointer-events-none"
          />
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: TACTICAL_EASE }}
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-md pt-24 px-6 overflow-y-auto flex flex-col justify-between pb-12"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } }
              }}
              className="flex flex-col gap-5"
            >
              {navLinks.map((link, idx) => {
                const isActive =
                  location.pathname === link.href ||
                  (link.href !== '/' && location.pathname.startsWith(link.href + '/'));
                return (
                  <motion.div
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: TACTICAL_EASE } }
                    }}
                  >
                    <Link
                      to={link.href}
                      className={`flex items-center gap-4 border-b border-gray-800/80 pb-3 transition-colors ${
                        isActive ? 'text-white border-blood-red/60' : 'text-gray-300 hover:text-neon-red'
                      }`}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (window.location.pathname === link.href) {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                    >
                      <span className="text-neon-red">{link.icon}</span>
                      <span className="font-bebas text-2xl tracking-widest">{link.name}</span>
                      {isActive && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-neon-red shadow-[0_0_8px_#ff2a2a]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Selector de Idioma en Menú Móvil */}
            <div className="border-t border-gray-800/80 pt-6 mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-gray-400 uppercase tracking-widest">
                <Globe size={14} className="text-neon-red" />
                <span>SELECCIONAR IDIOMA / LANGUAGE</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => { changeLanguage('es'); setMobileMenuOpen(false); }} 
                  className={`py-2.5 px-2 font-mono text-xs rounded-sm border uppercase transition-colors text-center ${
                    i18n.language === 'es' ? 'bg-blood-red text-white border-blood-red font-bold shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-black/60 text-gray-400 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  ES Español
                </button>
                <button 
                  onClick={() => { changeLanguage('en'); setMobileMenuOpen(false); }} 
                  className={`py-2.5 px-2 font-mono text-xs rounded-sm border uppercase transition-colors text-center ${
                    i18n.language === 'en' ? 'bg-blood-red text-white border-blood-red font-bold shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-black/60 text-gray-400 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  EN English
                </button>
                <button 
                  onClick={() => { changeLanguage('ja'); setMobileMenuOpen(false); }} 
                  className={`py-2.5 px-2 font-mono text-xs rounded-sm border uppercase transition-colors text-center ${
                    i18n.language === 'ja' ? 'bg-blood-red text-white border-blood-red font-bold shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'bg-black/60 text-gray-400 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  JA 日本語
                </button>
              </div>
            </div>

            {/* Admin link inside mobile menu */}
            <div className="border-t border-gray-800/80 pt-4 mt-2">
              <Link 
                to="/admin" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-gray-400 hover:text-white font-mono text-xs uppercase transition-colors"
              >
                <Settings size={15} className="text-neon-red" />
                <span>Admin Dashboard</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
