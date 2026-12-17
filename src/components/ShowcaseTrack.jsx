import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, getProjectsByCategory } from '../data/projects';
import BrandMark from './BrandMark';

export default function ShowcaseTrack({
  activeCategory,
  onSelectCategory,
  onScrollToHub,
  onScrollToFooter,
  onOpenProject
}) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const firstCycleRef = useRef(null);

  const offsetRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const pendingStepRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, offset: 0 });
  const pointerDownRef = useRef(null);
  const speedRef = useRef(52);

  const [repeats, setRepeats] = useState(3);

  const items = useMemo(() => getProjectsByCategory(activeCategory), [activeCategory]);

  useEffect(() => {
    const updateRepeats = () => {
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const approxCardWidth = 340;
      const singleWidth = Math.max(1, items.length * approxCardWidth);
      const needed = Math.max(2, Math.ceil((vw * 2.2) / singleWidth) + 1);
      setRepeats(Math.min(8, needed));
    };
    updateRepeats();
    window.addEventListener('resize', updateRepeats);
    return () => window.removeEventListener('resize', updateRepeats);
  }, [items.length]);

  useEffect(() => {
    const measure = () => {
      if (!firstCycleRef.current) return;
      const width = firstCycleRef.current.getBoundingClientRect().width;
      if (width > 0) {
        cycleWidthRef.current = width;
        if (offsetRef.current === 0 || offsetRef.current <= -width) {
          offsetRef.current = -width;
        }
      }
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [items, repeats]);

  // Continuous Left-to-Right (+X) marquee with smooth hover slow-down + smooth arrow nudges
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      const cycleW = cycleWidthRef.current;

      if (track && cycleW > 0) {
        const targetSpeed = reducedMotion
          ? 0
          : isDraggingRef.current
          ? 0
          : isHoveredRef.current
          ? 10
          : 54;

        speedRef.current += (targetSpeed - speedRef.current) * 0.1;
        offsetRef.current += speedRef.current * dt;

        if (Math.abs(pendingStepRef.current) > 0.25) {
          const stepChunk = pendingStepRef.current * 0.18;
          offsetRef.current += stepChunk;
          pendingStepRef.current -= stepChunk;
        } else if (pendingStepRef.current !== 0) {
          offsetRef.current += pendingStepRef.current;
          pendingStepRef.current = 0;
        }

        while (offsetRef.current >= 0) {
          offsetRef.current -= cycleW;
        }
        while (offsetRef.current < -cycleW) {
          offsetRef.current += cycleW;
        }

        track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleTrackPointerDown = (e) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      isDraggingRef.current = true;
      dragStartRef.current = { x: e.clientX, offset: offsetRef.current };
    }
  };

  const handleTrackPointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const cycleW = cycleWidthRef.current;
    if (cycleW <= 0) return;
    const dx = e.clientX - dragStartRef.current.x;
    let next = dragStartRef.current.offset + dx;
    while (next >= 0) next -= cycleW;
    while (next < -cycleW) next += cycleW;
    offsetRef.current = next;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${next.toFixed(2)}px, 0, 0)`;
    }
  };

  const handleTrackPointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleCardClick = (e, slug) => {
    e.stopPropagation();
    const start = pointerDownRef.current;
    pointerDownRef.current = null;
    if (start) {
      const delta = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (delta >= 5) return;
    }
    onOpenProject(slug);
  };

  const nudgeTrack = (e, direction) => {
    e.stopPropagation();
    const firstCard = firstCycleRef.current?.querySelector('.showcase-card');
    const stepWidth = firstCard ? firstCard.getBoundingClientRect().width + 18 : 320;
    pendingStepRef.current += direction === 'left' ? stepWidth : -stepWidth;
  };

  return (
    <section className="screen-showcase dot-matrix" id="showcase" aria-label="Logo Showcase">
      {/* Compact Sticky Top Header (56px) */}
      <header className="showcase-sticky-header">
        <div className="showcase-header-left">
          <button type="button" className="showcase-brand-btn" onClick={onScrollToHub}>
            <BrandMark />
          </button>
          <button type="button" className="showcase-nav-link" onClick={onScrollToHub}>
            HOME
          </button>
        </div>

        <nav className="showcase-filter-bar" aria-label="Filter categories">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`showcase-filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="showcase-nav-link showcase-nav-link--right"
          onClick={onScrollToFooter}
        >
          GET IN TOUCH
        </button>
      </header>

      {/* Left-to-Right Scrolling Track Viewport + Left/Right Arrow Controls */}
      <div
        ref={viewportRef}
        className="showcase-viewport"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={handleTrackPointerUp}
        onPointerCancel={handleTrackPointerUp}
      >
        <button
          type="button"
          className="showcase-arrow-btn showcase-arrow-btn--left"
          aria-label="Scroll logo track left"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => nudgeTrack(e, 'left')}
        >
          ←
        </button>

        <div ref={trackRef} className="showcase-rail">
          {Array.from({ length: repeats }).map((_, copyIndex) => (
            <div
              key={copyIndex}
              ref={copyIndex === 0 ? firstCycleRef : undefined}
              className="showcase-cycle"
              aria-hidden={copyIndex > 0}
            >
              {items.map((project) => (
                <button
                  type="button"
                  key={`${copyIndex}-${project.slug}`}
                  className="showcase-card"
                  data-cursor="view"
                  tabIndex={copyIndex === 0 ? 0 : -1}
                  onClick={(e) => handleCardClick(e, project.slug)}
                  aria-label={`Open ${project.title} case study`}
                >
                  <div className="showcase-card-top">
                    <span className="showcase-card-index">{project.id}</span>
                    <span className="showcase-card-name">{project.title}</span>
                  </div>

                  <div className="showcase-card-stage">
                    <img src={project.finalLogo} alt={`${project.title} logo`} />
                  </div>

                  <div className="showcase-card-bottom">
                    <span className="showcase-card-year">{project.year}</span>
                    <span className="showcase-type-pill">{project.logoType}</span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="showcase-arrow-btn showcase-arrow-btn--right"
          aria-label="Scroll logo track right"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => nudgeTrack(e, 'right')}
        >
          →
        </button>
      </div>

      <div className="showcase-status-row">
        <span>
          {activeCategory} · {String(items.length).padStart(2, '0')} IDENTITIES
        </span>
        <span>HOVER TO SLOW · CLICK ANY MARK TO INSPECT</span>
      </div>
    </section>
  );
}
