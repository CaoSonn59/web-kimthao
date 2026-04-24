import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const REVEAL_RADIUS = 250;

const HeroContent = ({ onViewWork }) => {
  const headlineRef = useRef(null);
  const [reveal, setReveal] = useState({ x: 0, y: 0, active: false });
  const revealMask = reveal.active
    ? `radial-gradient(circle ${REVEAL_RADIUS}px at ${reveal.x}px ${reveal.y}px, transparent ${REVEAL_RADIUS - 1}px, black ${REVEAL_RADIUS + 1}px)`
    : 'none';

  const handleHeadlineMove = (e) => {
    if (!headlineRef.current) return;
    const rect = headlineRef.current.getBoundingClientRect();
    setReveal({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-10 flex flex-col justify-center items-center pointer-events-none"
      id="hero-content"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center pointer-events-auto">
        {/* Pre-title line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-8 h-px bg-white/35" />
          <span className="text-white/70 text-[10px] tracking-[0.4em] uppercase font-light">
            Brand · Digital · Motion
          </span>
          <div className="w-8 h-px bg-white/35" />
        </motion.div>

        {/* Main Hero Text */}
        <div
          ref={headlineRef}
          className="relative inline-block cursor-pointer"
          data-cursor-reveal
          onMouseMove={handleHeadlineMove}
          onMouseEnter={() => setReveal((prev) => ({ ...prev, active: true }))}
          onMouseLeave={() => setReveal((prev) => ({ ...prev, active: false }))}
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.15] tracking-tight"
            style={{
              WebkitMaskImage: revealMask,
              maskImage: revealMask,
            }}
          >
            <span className="font-semibold">Kim Thao.</span>{' '}
            <span className="text-white/80">
              A brand, digital and motion designer creating{' '}
              <em className="not-italic text-white font-normal">refreshingly unexpected</em>{' '}
              ideas and striking visuals.
            </span>
          </motion.h1>

          <motion.h1
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 font-display text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.15] tracking-tight"
            style={{
              clipPath: `circle(${reveal.active ? REVEAL_RADIUS : 0}px at ${reveal.x}px ${reveal.y}px)`,
            }}
          >
            <span className="font-semibold">An anonymous,</span>{' '}
            <span>
              manual and stationary worker maintaining{' '}
              <em className="not-italic font-normal">reassuringly standard</em>{' '}
              routines and blending-in visuals.
            </span>
          </motion.h1>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mt-12"
        >
          <button
            onClick={onViewWork}
            className="group relative inline-flex items-center gap-3 text-white border border-white/35
                       px-8 py-4 rounded-full hover:border-white/60 transition-all duration-500 
                       cursor-pointer uppercase text-xs tracking-[0.25em] font-medium
                       hover:bg-white/8"
            id="view-work-button"
          >
            <span>View our work</span>
            <svg
              className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            
            {/* Glow effect on hover */}
            <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
          </button>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default HeroContent;
