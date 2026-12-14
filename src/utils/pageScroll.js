let activeRaf = 0;

export const cancelPageScroll = () => {
  if (activeRaf) {
    window.cancelAnimationFrame(activeRaf);
    activeRaf = 0;
  }
};

export const scrollToY = (targetY, duration = 380) => {
  cancelPageScroll();

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const goal = Math.min(maxY, Math.max(0, targetY));

  if (reduced || duration <= 0) {
    window.scrollTo(0, goal);
    return;
  }

  const startY = window.scrollY;
  const distance = goal - startY;
  if (Math.abs(distance) < 1) {
    window.scrollTo(0, goal);
    return;
  }

  const startTime = performance.now();

  const step = now => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, startY + distance * eased);

    if (t < 1) {
      activeRaf = window.requestAnimationFrame(step);
    } else {
      activeRaf = 0;
    }
  };

  activeRaf = window.requestAnimationFrame(step);
};

export const getSnapPages = () => {
  const nodes = Array.from(document.querySelectorAll('[data-snap-page]'));
  const scrollY = window.scrollY;
  return nodes
    .map(el => ({
      el,
      id: el.getAttribute('data-snap-page'),
      top: Math.round(el.getBoundingClientRect().top + scrollY)
    }))
    .sort((a, b) => a.top - b.top);
};
