import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Heart SVG component for the love-eyes effect
const HeartPupil = ({ size = 50 }) => (
  <motion.svg
    initial={{ scale: 0.5, opacity: 1 }}
    animate={{ scale: 1, opacity: 1 }}
    // exit={{ scale: 0, opacity: 0 }}
    transition={{
      // enter: { type: 'spring', stiffness: 800, damping: 50 },
      // exit: { duration: 0.1 },
    }}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="#c0392b"
    className="drop-shadow-sm"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
             2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
             C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
             c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </motion.svg>
);

const EntryScreen = ({ onEnter }) => {
  const buttonRef = useRef(null);
  const containerRef = useRef(null);
  const animFrameRef = useRef(null);

  // Smooth animated values (using refs for RAF-based lerp)
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPupil = useRef({ x: 0, y: 0 });
  const currentEyelid = useRef(0);
  const isHoveringButton = useRef(false);

  // React state for rendering (updated via RAF)
  const [renderState, setRenderState] = useState({
    pupilX: 0,
    pupilY: 0,
    eyelidClose: 0,
    isLoveEyes: false,
  });

  // Lerp helper
  const lerp = (a, b, t) => a + (b - a) * t;

  const animate = useCallback(() => {
    const mx = mousePos.current.x;
    const my = mousePos.current.y;

    // --- Pupil target ---
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const maxOffset = 10;
    const targetPupilX = ((mx - centerX) / centerX) * maxOffset;
    const targetPupilY = ((my - centerY) / centerY) * maxOffset;

    // Smooth lerp for pupil (0.08 = very smooth)
    currentPupil.current.x = lerp(currentPupil.current.x, targetPupilX, 0.08);
    currentPupil.current.y = lerp(currentPupil.current.y, targetPupilY, 0.08);

    // --- Eyelid target based on distance to button ---
    let targetEyelid = 0;
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const btnCX = rect.left + rect.width / 2;
      const btnCY = rect.top + rect.height / 2;
      const dist = Math.sqrt((mx - btnCX) ** 2 + (my - btnCY) ** 2);

      // Eyelid behavior:
      // < 120px from button: fully open (0)
      // 120px - 500px: gradually closing
      // > 500px: max close at 0.7 (NOT fully shut — angry squint with gap)
      const closeStart = 120;
      const closeEnd = 500;
      const maxClose = 0.7; // leaves a gap for "angry" look
      targetEyelid = Math.min(maxClose, Math.max(0, ((dist - closeStart) / (closeEnd - closeStart)) * maxClose));
    }

    // Smooth lerp for eyelid (0.06 = buttery smooth)
    currentEyelid.current = lerp(currentEyelid.current, targetEyelid, 0.06);

    // Update render state
    setRenderState({
      pupilX: currentPupil.current.x,
      pupilY: currentPupil.current.y,
      eyelidClose: currentEyelid.current,
      isLoveEyes: isHoveringButton.current,
    });

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [animate]);

  // Eyelid percentage (0 = open, max ~35% each side, leaving 30% gap = angry)
  const eyelidHeight = renderState.eyelidClose * 42;

  // Pupil size shrinks slightly when angry (eyelids closing)
  const pupilScale = 1 - renderState.eyelidClose * 0.15;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(12px)',
      }}
      transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col justify-center items-center bg-[#F4EBE6]"
      id="entry-screen"
    >

      {/* Eyes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="entry-eyes flex gap-5 mb-10"
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            className="w-[72px] h-[72px] rounded-full border-[1.5px] border-neutral-800 flex items-center justify-center relative overflow-hidden"
          >
            {/* Pupil / Heart (anchored to exact eye center to avoid hover offset) */}
            <div className="absolute inset-0 pointer-events-none">
              <div
                className="absolute left-1/2 top-1/2 flex items-center justify-center"
                style={{
                  transform: `translate(calc(-50% + ${renderState.pupilX}px), calc(-50% + ${renderState.pupilY}px)) scale(${pupilScale})`,
                }}
              >
                <AnimatePresence mode="wait">
                  {renderState.isLoveEyes ? (
                    <HeartPupil key="heart" size={50} />
                  ) : (
                    <motion.div
                      key="pupil"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      // exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 800, damping: 30 }}
                      className="w-9 h-12 bg-neutral-900 rounded-full"
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Reflection dot */}
            <div
              className="absolute w-1.5 h-1.5 bg-white/50 rounded-full pointer-events-none"
              style={{
                top: '28%',
                left: '58%',
                transform: `translate(${renderState.pupilX * 0.4}px, ${renderState.pupilY * 0.4}px)`,
              }}
            />

            {/* Top eyelid */}
            <div
              className="absolute top-0 left-[-1px] right-[-1px] bg-[#F4EBE6] z-10 pointer-events-none"
              style={{
                height: `${eyelidHeight}%`,
                borderRadius: '36px 36px 0 0',
              }}
            >
              {/* Eyelid edge line — only shows when closing */}
              <div
                className="absolute bottom-0 left-[10%] right-[10%] h-px bg-neutral-800/20 rounded-full"
                style={{ opacity: Math.min(1, renderState.eyelidClose * 3) }}
              />
            </div>

            {/* Bottom eyelid */}
            <div
              className="absolute bottom-0 left-[-1px] right-[-1px] bg-[#F4EBE6] z-10 pointer-events-none"
              style={{
                height: `${eyelidHeight}%`,
                borderRadius: '0 0 36px 36px',
              }}
            >
              {/* Eyelid edge line */}
              <div
                className="absolute top-0 left-[10%] right-[10%] h-px bg-neutral-800/20 rounded-full"
                style={{ opacity: Math.min(1, renderState.eyelidClose * 3) }}
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Brand Name */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="text-neutral-900 uppercase tracking-[0.3em] text-sm font-semibold mt-4"
      >
        KIM THAO®
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="text-center max-w-sm text-sm mt-5 leading-relaxed px-6 text-neutral-600 font-light"
      >
        A brand, digital and motion designer creating refreshingly unexpected ideas and striking visuals that help bold brands cut through the noise.
      </motion.p>

      {/* Enter Button */}
      <motion.button
        ref={buttonRef}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0, ease: [0.23, 1, 0.32, 1] }}
        onClick={onEnter}
        onMouseEnter={() => { isHoveringButton.current = true; }}
        onMouseLeave={() => { isHoveringButton.current = false; }}
        className="group relative mt-10 bg-neutral-900 text-white px-8 py-3 rounded-full flex items-center gap-3 
                   hover:bg-neutral-800 transition-all duration-300 cursor-pointer
                   uppercase text-xs tracking-[0.2em] font-medium overflow-hidden"
        id="enter-button"
      >
        <span className="relative z-10">Enter</span>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-800 to-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
      </motion.button>

      {/* Bottom decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 text-neutral-400 text-[10px] tracking-[0.4em] uppercase"
      >
        Portfolio 2026
      </motion.div>
    </motion.div>
  );
};

export default EntryScreen;
