import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Tools from './components/Tools';
import Contact from './components/Contact';
import NeonGlyphs from './components/NeonGlyphs';
import { getSnapPages, scrollToY } from './utils/pageScroll';

function App() {
  const [onHero, setOnHero] = useState(true);
  const lockUntilRef = useRef(0);
  const touchStartRef = useRef(null);

  useEffect(() => {
    const updateHeroState = () => {
      const hero = document.getElementById('hero');
      const threshold = hero ? hero.offsetHeight * 0.55 : window.innerHeight * 0.55;
      setOnHero(window.scrollY < threshold);
    };

    updateHeroState();
    window.addEventListener('scroll', updateHeroState, { passive: true });
    window.addEventListener('resize', updateHeroState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeroState);
      window.removeEventListener('resize', updateHeroState);
    };
  }, []);

  useEffect(() => {
    const stepPage = direction => {
      const pages = getSnapPages();
      if (!pages.length) return;

      const y = window.scrollY;
      let currentIdx = 0;
      let bestDist = Infinity;

      pages.forEach((page, idx) => {
        const dist = Math.abs(page.top - y);
        if (dist < bestDist) {
          bestDist = dist;
          currentIdx = idx;
        }
      });

      const targetIdx = Math.min(pages.length - 1, Math.max(0, currentIdx + direction));
      if (targetIdx === currentIdx && bestDist < 8) return;

      lockUntilRef.current = performance.now() + 460;
      scrollToY(pages[targetIdx].top, 360);
    };

    const isModalOpen = () => Boolean(document.querySelector('.miniplayer-backdrop'));

    const onWheel = event => {
      if (isModalOpen()) {
        event.preventDefault();
        return;
      }
      if (event.ctrlKey || event.metaKey) return;
      if (Math.abs(event.deltaY) < 4 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      event.preventDefault();

      const now = performance.now();
      if (now < lockUntilRef.current) return;

      stepPage(event.deltaY > 0 ? 1 : -1);
    };

    const onTouchStart = event => {
      if (isModalOpen() || event.touches.length !== 1) return;
      const touch = event.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY, time: performance.now() };
    };

    const onTouchEnd = event => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || isModalOpen() || event.changedTouches.length !== 1) return;

      const touch = event.changedTouches[0];
      const dy = start.y - touch.clientY;
      const dx = start.x - touch.clientX;
      if (Math.abs(dy) < 38 || Math.abs(dx) > Math.abs(dy)) return;

      const now = performance.now();
      if (now < lockUntilRef.current) return;
      stepPage(dy > 0 ? 1 : -1);
    };

    const onKeyDown = event => {
      if (isModalOpen()) return;
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.target?.closest?.('.circular-carousel')) return;

      if (event.key === 'PageDown' || event.key === 'ArrowDown') {
        event.preventDefault();
        stepPage(1);
      } else if (event.key === 'PageUp' || event.key === 'ArrowUp') {
        event.preventDefault();
        stepPage(-1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <>
      <div className={`neon-bg-layer ${onHero ? 'is-hidden' : ''}`.trim()} aria-hidden="true">
        <NeonGlyphs
          colors={['#a6f3fa', '#ea6fe0', '#6fd6f7', '#d351b6', '#5aaef0']}
          cellSize={16}
          depth={12}
          tilt={25}
          turn={0}
          perspective={60}
          sway={0.5}
          density={0.1}
          speed={0.15}
          trails={0.25}
          glow={0.75}
          scramble={0.5}
          flicker={0.5}
          brightness={0.85}
          fade={0.75}
          aberration={0.5}
          opacity={0.28}
          mouseInteraction={true}
          burstOnClick={true}
          paused={onHero}
        />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Tools />
      </main>
      <Contact />
    </>
  );
}

export default App;
