import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { scrollToY } from '../utils/pageScroll';
import './Navbar.css';

const Navbar = () => {
  const [activeId, setActiveId] = useState('');
  const [pressedId, setPressedId] = useState(null);

  useEffect(() => {
    const ids = profile.nav.map(item => item.href.replace('#', ''));
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(sec => io.observe(sec));
    return () => io.disconnect();
  }, []);

  const handlePress = (event, href) => {
    event.preventDefault();
    const id = href.replace('#', '');
    setPressedId(id);
    window.setTimeout(() => setPressedId(prev => (prev === id ? null : prev)), 210);

    const target = document.getElementById(id);
    if (target) {
      scrollToY(target.getBoundingClientRect().top + window.scrollY, 380);
    }
  };

  return (
    <header className="keycap-nav-wrap" aria-label="Primary Navigation">
      <nav className="keycap-tray">
        {profile.nav.map(item => {
          const id = item.href.replace('#', '');
          const isActive = activeId === id;
          const isPressed = pressedId === id;

          return (
            <a
              key={id}
              href={item.href}
              onClick={e => handlePress(e, item.href)}
              className={`keycap-btn ${isActive ? 'is-active' : ''} ${isPressed ? 'is-pressed' : ''}`.trim()}
              aria-current={isActive ? 'location' : undefined}
            >
              <span className="keycap-btn__housing">
                <span className="keycap-btn__face">
                  <span className="keycap-btn__label">{item.label}</span>
                </span>
              </span>
            </a>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
