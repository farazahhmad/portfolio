import { useEffect, useMemo, useRef, useState } from 'react';
import './BlurText.css';

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return reduced;
};

const BlurText = ({
  text = '',
  italicPhrase = '',
  className = '',
  delay = 34,
  duration = 650,
  as: Tag = 'p'
}) => {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const tokens = useMemo(() => {
    if (!italicPhrase || !text.includes(italicPhrase)) {
      return text.split(' ').map((word, index) => ({
        word,
        italic: false,
        index
      }));
    }

    const parts = text.split(italicPhrase);
    const result = [];
    let idx = 0;

    parts.forEach((part, pIdx) => {
      const trimmed = part.trim();
      const words = trimmed.length ? trimmed.split(/\s+/) : [];
      const attachLeadingPunctuation = pIdx > 0 && /^[.,;:!?]/.test(trimmed);

      if (attachLeadingPunctuation && words.length && result.length) {
        result[result.length - 1].suffix = words.shift();
      }

      words.forEach(w => {
        result.push({ word: w, italic: false, index: idx++ });
      });

      if (pIdx < parts.length - 1) {
        italicPhrase.split(/\s+/).forEach(w => {
          result.push({ word: w, italic: true, index: idx++ });
        });
      }
    });

    return result;
  }, [text, italicPhrase]);

  return (
    <Tag
      ref={ref}
      className={`rb-blur-text ${visible ? 'is-visible' : ''} ${className}`.trim()}
      aria-label={text}
    >
      {tokens.map((token, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="rb-blur-text__word-wrap"
          style={{
            transitionDuration: `${duration}ms`,
            transitionDelay: reduced ? '0ms' : `${Math.min(token.index * delay, 520)}ms`
          }}
        >
          <span className={token.italic ? 'serif-italic rb-blur-text__word--italic' : ''}>
            {token.word}
          </span>
          {token.suffix || ''}
          {idx < tokens.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
};

export default BlurText;
