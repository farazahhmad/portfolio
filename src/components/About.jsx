import { profile } from '../data/profile';
import BlurText from './BlurText';
import './About.css';

const About = () => {
  const { label, text, italicPhrase, tags } = profile.about;

  return (
    <section id="about" data-snap-page="about" className="about section-spacer" aria-labelledby="about-label">
      <div className="container about__inner">
        <div className="about__meta">
          <span id="about-label" className="eyebrow">
            {label}
          </span>
        </div>

        <div className="about__body">
          <BlurText
            text={text}
            italicPhrase={italicPhrase}
            className="about__statement"
            delay={14}
            duration={480}
            as="p"
          />

          <ul className="about__tags" aria-label="Roles and disciplines">
            {tags.map(tag => (
              <li key={tag} className="pill-tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
