import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import CircularCarousel from './CircularCarousel';
import './Work.css';

const Work = () => {
  const trackRef = useRef(null);
  const miniplayerVideoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items = useMemo(
    () =>
      projects.map(project => ({
        src: project.thumbnail,
        video: project.video,
        title: project.title,
        subtitle: project.subtitle,
        alt: project.title,
        fullLink: project.fullLink
      })),
    []
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length <= 1) return undefined;

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) {
        setActiveIndex(0);
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const next = Math.min(items.length - 1, Math.max(0, Math.round(progress * (items.length - 1))));
      setActiveIndex(prev => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const video = miniplayerVideoRef.current;
    if (video) {
      video.muted = false;
      const playPromise = video.play?.();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          video.muted = true;
          video.play?.().catch(() => {});
        });
      }
    }

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      video?.pause?.();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const handleItemClick = (_item, index) => {
    setSelectedIndex(index);
  };

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;
  const trackHeight = items.length > 1 ? `${items.length * 100}svh` : '100svh';

  return (
    <section id="work" className="work" aria-labelledby="work-heading">
      <div ref={trackRef} className="work__track" style={{ height: trackHeight }}>
        <div className="work__snap-stops" aria-hidden="true">
          {items.map((item, idx) => (
            <div key={item.title || idx} className="work__snap-stop" data-snap-page={`work-${idx}`} />
          ))}
        </div>
        <div className="work__sticky">
          <div className="container work__header">
            <div className="work__header-left">
              <span className="eyebrow">SELECTED WORK</span>
              <h2 id="work-heading" className="work__title">
                Frames in <span className="serif-italic">motion</span>
              </h2>
            </div>

            <div className="work__header-right">
              <span className="work__hint work__hint--desktop">
                Scroll to rotate · Hover to preview · Click to play
              </span>
              <span className="work__hint work__hint--touch">
                Scroll to rotate · Tap to preview · Tap again to play
              </span>
              <div className="work__steps" aria-hidden="true">
                {items.map((item, idx) => (
                  <span
                    key={item.title || idx}
                    className={`work__step-dot ${idx === activeIndex ? 'is-active' : ''}`.trim()}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="work__carousel-stage">
            <CircularCarousel
              items={items}
              preset="orbit"
              autoplay="off"
              draggable={false}
              focusOnClick={false}
              aspectRatio={16 / 9}
              cardWidth={360}
              captions
              fadeColor="#101010"
              activeIndex={activeIndex}
              paused={selectedIndex !== null}
              onItemClick={handleItemClick}
            />
          </div>
        </div>
      </div>

      {selectedItem && (
        <div
          className="miniplayer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="miniplayer" onClick={e => e.stopPropagation()}>
            <div className="miniplayer__bar">
              <div className="miniplayer__meta">
                <span className="eyebrow miniplayer__index">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <h3 className="miniplayer__title">{selectedItem.title}</h3>
                {selectedItem.subtitle && <p className="miniplayer__subtitle">{selectedItem.subtitle}</p>}
              </div>

              <button
                type="button"
                className="pill-tag miniplayer__close"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close video player"
              >
                <span>Cancel</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="miniplayer__stage">
              <video
                ref={miniplayerVideoRef}
                key={selectedItem.video}
                className="miniplayer__video"
                src={selectedItem.video}
                poster={selectedItem.src}
                controls
                autoPlay
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
