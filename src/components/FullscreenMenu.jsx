import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuLinks = [
  { id: '01', title: 'HOME', view: 'hero' },
  { id: '02', title: 'PROJECTS', view: 'projects' },
  { id: '03', title: 'ABOUT', view: null },
  { id: '04', title: 'CONTACT', view: null },
];

const FullscreenMenu = ({ isOpen, setIsOpen, setCurrentView }) => {
  const handleNavigate = (view) => {
    if (view) {
      setCurrentView(view);
    }
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 3rem)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 3rem)' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-[#111111] text-white flex flex-col justify-center items-center z-[100] pointer-events-auto"
          id="fullscreen-menu"
        >
          <nav className="flex flex-col items-center gap-6 md:gap-10">
            {menuLinks.map((link, index) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                onClick={() => handleNavigate(link.view)}
                className="group flex flex-col items-center cursor-pointer"
              >
                <span className="text-white/20 text-[10px] mb-2 tracking-[0.3em]">
                  {link.id}
                </span>
                <span className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tight hover:text-white/60 transition-colors duration-300">
                  {link.title}
                </span>
              </motion.button>
            ))}
          </nav>

          {/* Bottom info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-10 flex gap-12 text-white/20 text-[9px] tracking-[0.2em] uppercase"
          >
            <span>kimthao@studio.co</span>
            <span>Ho Chi Minh City</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FullscreenMenu;
