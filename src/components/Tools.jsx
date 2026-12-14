import { profile } from '../data/profile';
import './Tools.css';

const Tools = () => {
  const items = profile.tools.map((tool, index) =>
    typeof tool === 'string'
      ? { name: tool, category: 'Suite', detail: '', index }
      : { ...tool, index }
  );

  return (
    <section id="tools" data-snap-page="tools" className="tools section-spacer" aria-labelledby="tools-heading">
      <div className="container">
        <div className="tools__header">
          <span className="eyebrow">TOOLKIT</span>
          <h2 id="tools-heading" className="tools__heading">
            Craft &amp; <span className="serif-italic">software</span>
          </h2>
        </div>

        <div className="tools__grid">
          {items.map(tool => (
            <article key={tool.name} className="tool-card">
              <div className="tool-card__top">
                <div className="tool-card__identity">
                  {tool.logo && (
                    <span className={`tool-card__logo-wrap tool-card__logo-wrap--${tool.logoShape || 'square'}`}>
                      <img
                        src={tool.logo}
                        alt=""
                        className="tool-card__logo"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  )}
                  <span className="tool-card__num">{String(tool.index + 1).padStart(2, '0')}</span>
                </div>
                {tool.category && <span className="pill-tag tool-card__tag">{tool.category}</span>}
              </div>
              <h3 className="tool-card__name">{tool.name}</h3>
              {tool.detail && <p className="tool-card__detail">{tool.detail}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
