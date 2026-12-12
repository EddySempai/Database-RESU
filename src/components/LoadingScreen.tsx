import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="flex-1 min-h-screen flex items-center justify-center bg-umbrella-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col items-center"
      >
        {/* Retícula táctica contra-rotatoria */}
        <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-gray-800 border-t-neon-red border-r-blood-red/60"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
            className="w-10 h-10 rounded-full border border-gray-800 border-b-amber-500/80"
          />
          <motion.div
            animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            className="w-2 h-2 rounded-full bg-neon-red shadow-[0_0_10px_#ff2a2a]"
          />
        </div>

        <span className="font-mono text-neon-red tracking-[0.25em] text-xs uppercase mb-2">
          UMBRELLA // LOADING DATA
        </span>

        {/* Barra de escaneo fluida */}
        <div className="w-36 h-0.5 bg-gray-900 overflow-hidden rounded-full">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-gradient-to-r from-transparent via-neon-red to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}
