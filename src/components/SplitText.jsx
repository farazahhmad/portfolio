import { useEffect, useMemo, useRef, useState } from 'react';
import './SplitText.css';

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

const SplitText = ({
  text = '',
  className = '',
  delay = 36,
  duration = 700,
  as: Tag = 'span'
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
      { threshold: 0.1 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const words = useMemo(() => {
    let charIndex = 0;
    return text.split(' ').map((word, wIdx) => {
      const chars = Array.from(word).map(char => {
        const idx = charIndex;
        charIndex += 1;
        return { char, idx };
      });
      return { word, wIdx, chars };
    });
  }, [text]);

  return (
    <Tag
      ref={ref}
      className={`rb-split-text ${visible ? 'is-visible' : ''} ${className}`.trim()}
      aria-label={text}
    >
      {words.map(({ wIdx, chars }, idx) => (
        <span key={wIdx} className="rb-split-text__word" aria-hidden="true">
          {chars.map(({ char, idx: cIdx }) => (
            <span
              key={cIdx}
              className="rb-split-text__char"
              style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: reduced ? '0ms' : `${cIdx * delay}ms`
              }}
            >
              {char}
            </span>
          ))}
          {idx < words.length - 1 && <span className="rb-split-text__space">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
