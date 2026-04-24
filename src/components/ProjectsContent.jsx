import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: 'LUMINA', subtitle: 'Brand Identity', category: 'Branding', year: '2026', color: 'from-violet-900/40 to-indigo-900/40' },
  { id: 2, title: 'NEXUS', subtitle: 'Web Experience', category: 'Digital', year: '2025', color: 'from-emerald-900/40 to-teal-900/40' },
  { id: 3, title: 'AURORA', subtitle: 'Motion Campaign', category: 'Motion', year: '2025', color: 'from-amber-900/40 to-orange-900/40' },
  { id: 4, title: 'VERTEX', subtitle: 'Product Design', category: 'Digital', year: '2025', color: 'from-rose-900/40 to-pink-900/40' },
  { id: 5, title: 'CIPHER', subtitle: 'Experimental', category: 'Experiment', year: '2024', color: 'from-cyan-900/40 to-blue-900/40' },
  { id: 6, title: 'PRISM', subtitle: 'Brand System', category: 'Branding', year: '2024', color: 'from-fuchsia-900/40 to-purple-900/40' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  exit: { opacity: 0, y: 30, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
};

const ProjectsContent = ({ onBackHome }) => {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" exit="exit"
      className="fixed inset-0 z-10 overflow-y-auto" id="projects-content">
      <div className="min-h-screen pt-28 pb-32 px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12 max-w-7xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-white/50" />
                <span className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Selected Works</span>
              </div>
              <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-display font-light tracking-tight">Projects</h2>
            </div>
            <button onClick={onBackHome} className="group flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer text-xs tracking-[0.2em] uppercase" id="back-home-button">
              <svg className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span>Back to Home</span>
            </button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12 max-w-7xl mx-auto">
          {['All', 'Branding', 'Digital', 'Motion', 'Experiment'].map((f, i) => (
            <button key={f} className={`text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${i === 0 ? 'border-white/40 text-white bg-white/5' : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'}`}>{f}</button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {projects.map((p) => (
            <motion.div key={p.id} variants={itemVariants} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl border border-white/5 hover:border-white/15 transition-all duration-500">
                <div className={`w-full aspect-[4/3] bg-gradient-to-br ${p.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500" />
                  <div className="absolute top-4 left-4"><span className="text-white/20 text-[10px] tracking-[0.2em] font-mono">{String(p.id).padStart(2, '0')}</span></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:border-white/25 transition-all duration-500">
                      <svg className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4"><span className="text-white/15 text-[10px] tracking-[0.15em]">{p.year}</span></div>
                </div>
                <div className="px-5 py-4 bg-white/[0.02]">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-white/90 text-sm font-medium tracking-wide group-hover:text-white transition-colors duration-300">{p.title}</h3>
                      <p className="text-white/30 text-[11px] mt-0.5 tracking-wide">{p.subtitle}</p>
                    </div>
                    <span className="text-white/20 text-[9px] uppercase tracking-[0.2em] border border-white/10 px-2.5 py-1 rounded-full">{p.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectsContent;
