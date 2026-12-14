import { useState } from 'react';
import { profile } from '../data/profile';
import './Contact.css';

const Contact = () => {
  const { label, headingPrefix, headingItalic, email, phone, availability, socials } = profile.contact;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const phoneHref = phone ? `tel:${phone.replace(/\s+/g, '')}` : '';

  return (
    <footer id="contact" data-snap-page="contact" className="contact section-spacer" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__top">
          <div className="contact__intro">
            <span className="eyebrow">{label}</span>
            <h2 id="contact-heading" className="contact__heading">
              {headingPrefix} <span className="serif-italic">{headingItalic}</span>.
            </h2>
            {availability && <p className="contact__availability">{availability}</p>}
          </div>

          <div className="contact__actions">
            <a href={`mailto:${email}`} className="contact__email">
              {email}
            </a>

            {phone && (
              <a href={phoneHref} className="contact__phone">
                {phone}
              </a>
            )}

            <div className="contact__utility">
              <button type="button" onClick={handleCopy} className="pill-tag contact__copy-btn">
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>
        </div>

        <div className="contact__bottom">
          <ul className="contact__socials" aria-label="Social links">
            {socials.map(social => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-tag contact__social-link"
                >
                  {social.logo && (
                    <span className={`contact__social-icon contact__social-icon--${social.id}`}>
                      <img src={social.logo} alt="" loading="lazy" decoding="async" />
                    </span>
                  )}
                  <span>{social.label}</span>
                  <span className="contact__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="contact__copyright">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
