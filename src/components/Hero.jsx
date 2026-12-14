import { useState } from 'react';
import { profile } from '../data/profile';
import { scrollToY } from '../utils/pageScroll';
import SplitText from './SplitText';
import './Hero.css';

const Hero = () => {
  const [imgMissing, setImgMissing] = useState(false);

  const handleScrollDown = event => {
    event.preventDefault();
    const about = document.getElementById('about');
    if (about) {
      scrollToY(about.getBoundingClientRect().top + window.scrollY, 380);
    }
  };

  return (
    <section id="hero" data-snap-page="hero" className="hero" aria-label="Introduction">
      <div className="hero__media" aria-hidden="true">
        {!imgMissing ? (
          <img
            src={profile.photo}
            alt="Faraz Ahmed portrait"
            className="hero__photo"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            onError={() => setImgMissing(true)}
          />
        ) : (
          <div className="hero__placeholder">
            <div className="hero__placeholder-glow" />
            <div className="hero__placeholder-frame">
              <span className="hero__placeholder-note">public/images/faraz.jpg</span>
            </div>
          </div>
        )}
        <div className="hero__gradient" />
      </div>

      <div className="container hero__content">
        <div className="hero__text-block">
          <h1 className="hero__name">
            <SplitText text={profile.name} delay={38} duration={720} />
          </h1>
          <p className="hero__role">
            <span className="hero__role-line" aria-hidden="true" />
            <span>{profile.role}</span>
          </p>
        </div>

        <a href="#about" onClick={handleScrollDown} className="hero__scroll-cue" aria-label="Scroll to About">
          <span className="eyebrow">Scroll</span>
          <span className="hero__scroll-bar" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
