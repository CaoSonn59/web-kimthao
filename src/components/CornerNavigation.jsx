import React from 'react';
import { motion } from 'framer-motion';

const CornerNavigation = ({ isMenuOpen, setIsMenuOpen, isAudioOn, setIsAudioOn, currentView, setCurrentView }) => {
  const textClass = 'text-white';
  const mutedClass = 'text-white/60';
  const lightMutedClass = 'text-white/45';
  const lineClass = 'bg-white';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`fixed inset-0 pointer-events-none z-50 text-[10px] uppercase tracking-[0.25em] ${textClass}`}
      id="corner-navigation"
    >
      {/* Top Left — Logo */}
      <div className="absolute top-0 left-0 p-6 md:p-10 pointer-events-auto">
        <button
          onClick={() => setCurrentView('hero')}
          className="flex flex-col gap-0.5 cursor-pointer hover:opacity-90 transition-opacity duration-300"
        >
          <span className="font-semibold tracking-[0.3em] text-[11px] text-white">Kim Thao®</span>
          <span className={`${mutedClass} text-[9px] tracking-[0.2em]`}>Portfolio</span>
        </button>
      </div>

      {/* Top Right — Menu Toggle */}
      <div className="absolute top-0 right-0 p-6 md:p-10 pointer-events-auto">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="group flex items-center gap-3 cursor-pointer hover:opacity-70 transition-opacity duration-300"
        >
          <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
          <div className="flex flex-col gap-1">
            <motion.div
              animate={isMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className={`w-5 h-px origin-center ${lineClass}`}
            />
            <motion.div
              animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className={`w-5 h-px origin-right ${lineClass}`}
            />
            <motion.div
              animate={isMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              className={`w-5 h-px origin-center ${lineClass}`}
            />
          </div>
        </button>
      </div>

      {/* Bottom Left — Copyright */}
      <div className="absolute bottom-0 left-0 p-6 md:p-10 pointer-events-auto">
        <span className={`${lightMutedClass} text-[9px] tracking-[0.2em]`}>
          ©2026
        </span>
      </div>

      {/* Bottom Right — Audio Toggle */}
      <div className="absolute bottom-0 right-0 p-6 md:p-10 pointer-events-auto">
        <button
          onClick={() => setIsAudioOn(!isAudioOn)}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-70 transition-opacity duration-300"
        >
          {/* Animated sound bars */}
          <div className="flex items-end gap-[2px] h-3">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className={`w-[2px] rounded-full ${lineClass}`}
                animate={isAudioOn ? {
                  height: [3, 10, 5, 12, 3],
                } : {
                  height: 3,
                }}
                transition={isAudioOn ? {
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                } : {
                  duration: 0.3,
                }}
              />
            ))}
          </div>
          <span className="text-[9px]">{isAudioOn ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </div>
    </motion.div>
  );
};

export default CornerNavigation;
