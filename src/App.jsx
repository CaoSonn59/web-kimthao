import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import EntryScreen from './components/EntryScreen';
import CanvasBackground from './components/CanvasBackground';
import CornerNavigation from './components/CornerNavigation';
import HeroContent from './components/HeroContent';
import ProjectsContent from './components/ProjectsContent';
import FullscreenMenu from './components/FullscreenMenu';

function App() {
  // 'entry' | 'hero' | 'projects'
  const [currentView, setCurrentView] = useState('entry');
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isRevealHovering, setIsRevealHovering] = useState(false);

  const handleEnter = useCallback(() => {
    setCurrentView('hero');
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const revealTarget = target.closest?.('[data-cursor-reveal]');

      if (revealTarget) {
        setIsRevealHovering(true);
        setIsHovering(false);
        return;
      }

      setIsRevealHovering(false);
      if (
        target.tagName?.toLowerCase() === 'button' ||
        target.tagName?.toLowerCase() === 'a' ||
        target.closest?.('button') ||
        target.closest?.('a') ||
        target.classList?.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Grain texture overlay */}
      <div className="grain-overlay" />

      {/* Custom Cursor */}
      <div
        className={`custom-cursor ${isHovering ? 'hover' : ''} ${isRevealHovering ? 'reveal' : ''}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Z-200: Entry Screen */}
      <AnimatePresence>
        {currentView === 'entry' && (
          <EntryScreen key="entry" onEnter={handleEnter} />
        )}
      </AnimatePresence>

      {/* Z-0: 3D Canvas Background — persistent once entered */}
      {currentView !== 'entry' && (
        <CanvasBackground currentView={currentView} />
      )}

      {/* Z-10: Main Content Area — Hero or Projects */}
      {currentView !== 'entry' && (
        <AnimatePresence mode="wait">
          {currentView === 'hero' && (
            <HeroContent key="hero" onViewWork={() => setCurrentView('projects')} />
          )}
          {currentView === 'projects' && (
            <ProjectsContent key="projects" onBackHome={() => setCurrentView('hero')} />
          )}
        </AnimatePresence>
      )}

      {/* Z-50: Corner Navigation */}
      {currentView !== 'entry' && (
        <CornerNavigation
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          isAudioOn={isAudioOn}
          setIsAudioOn={setIsAudioOn}
          currentView={currentView}
          setCurrentView={setCurrentView}
        />
      )}

      {/* Z-100: Fullscreen Menu Overlay */}
      <FullscreenMenu
        isOpen={isMenuOpen}
        setIsOpen={setIsMenuOpen}
        setCurrentView={setCurrentView}
      />
    </>
  );
}

export default App;
