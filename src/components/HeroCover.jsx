import React, { useEffect, useState } from 'react';

const TARGET_WORD = 'HELLO.';

export default function HeroCover({ onScrollToHub }) {
  const [count, setCount] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return TARGET_WORD.length;
    }
    return 0;
  });

  useEffect(() => {
    if (count >= TARGET_WORD.length) return;
    const delay = count === 0 ? 180 : 120;
    const timer = setTimeout(() => {
      setCount((c) => Math.min(TARGET_WORD.length, c + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <section className="screen-hero grain-overlay" id="hero" aria-label="Introduction">
      <div className="hero-typewriter" aria-label="HELLO.">
        <span>{TARGET_WORD.slice(0, count)}</span>
        <span className="hero-caret" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="hero-scroll-indicator"
        onClick={onScrollToHub}
        aria-label="Scroll to studio hub"
      >
        ↓
      </button>
    </section>
  );
}
