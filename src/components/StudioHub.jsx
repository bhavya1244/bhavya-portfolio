import React, { useEffect, useRef, useState } from 'react';
import { CATEGORIES, CONTACT_INFO, PROJECTS, getProjectsByCategory } from '../data/projects';

const CATEGORY_ICONS = {
  ALL: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  ),
  MONOGRAMS: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 15.5V8.5l4 4.5 4-4.5v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  WORDMARKS: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 7.5h16M4 12h12.5M4 16.5h9" strokeLinecap="round" />
    </svg>
  ),
  SYMBOLS: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 4l8 15H4L12 4z" strokeLinejoin="round" />
    </svg>
  )
};

export default function StudioHub({
  activeCategory,
  onSelectCategory,
  onOpenProject,
  onScrollToFooter
}) {
  const closeTimerRef = useRef(null);
  const canHoverRef = useRef(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncHover = () => {
      canHoverRef.current = finePointer.matches;
    };
    syncHover();
    finePointer.addEventListener?.('change', syncHover);

    return () => {
      finePointer.removeEventListener?.('change', syncHover);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setHoveredCategory(null);
    }, 110);
  };

  const hoveredItems = hoveredCategory ? getProjectsByCategory(hoveredCategory) : [];

  return (
    <section className="screen-hub dot-matrix" id="hub" aria-label="Studio Hub">
      <div className="hub-grid">
        {/* Column 1: Clear, Undistorted Portrait & Identity */}
        <div className="hub-col hub-col--identity">
          <div className="hub-portrait-frame">
            <img
              src="/portrait.jpg"
              alt="Bhavya"
              className="hub-portrait-img"
            />
          </div>

          <div className="hub-identity-meta">
            <h2 className="hub-name">hello, this is bhavya</h2>
            <p className="hub-role">{CONTACT_INFO.role}</p>

            <div className="hub-status-bar">
              <span>{CONTACT_INFO.location}</span>
              <span className="hub-available">
                <span className="pulse-dot" />
                AVAILABLE
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Minimal Bio & CTA + Hover Preview Overlay */}
        <div className="hub-col hub-col--bio">
          <div className={`hub-bio-inner ${hoveredCategory ? 'blurred' : ''}`}>
            <p className="hub-bio-sentence">
              Architect turned brand identity designer crafting structured, scalable visual systems.
            </p>
            <button
              type="button"
              className="hub-cta-pill"
              onClick={onScrollToFooter}
            >
              GET IN TOUCH ↗
            </button>
          </div>

          <div
            className={`hub-popup-backdrop ${hoveredCategory ? 'visible' : ''}`}
            aria-hidden={!hoveredCategory}
          >
            {hoveredCategory && (
              <div
                className="hub-popup-card"
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div className="hub-popup-head">
                  <span>
                    {hoveredCategory} — {String(hoveredItems.length).padStart(2, '0')} LOGOS
                  </span>
                </div>
                <div className="hub-popup-grid">
                  {hoveredItems.map((project) => (
                    <button
                      type="button"
                      key={project.slug}
                      className="hub-popup-thumb"
                      onClick={() => {
                        cancelClose();
                        setHoveredCategory(null);
                        onOpenProject(project.slug);
                      }}
                    >
                      <div className="hub-popup-thumb-stage">
                        <img src={project.finalLogo} alt={project.title} />
                      </div>
                      <span>{project.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column 3: Logo Categories */}
        <div
          className="hub-col hub-col--categories"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="hub-category-list">
            {CATEGORIES.map((cat) => {
              const count = cat === 'ALL' ? PROJECTS.length : getProjectsByCategory(cat).length;
              const isHighlighted = hoveredCategory
                ? hoveredCategory === cat
                : activeCategory === cat;
              const isDimmed = Boolean(hoveredCategory && hoveredCategory !== cat);

              return (
                <button
                  type="button"
                  key={cat}
                  className={`hub-category-row ${isHighlighted ? 'active' : ''} ${
                    isDimmed ? 'dimmed' : ''
                  }`}
                  onMouseEnter={() => {
                    if (!canHoverRef.current) return;
                    cancelClose();
                    setHoveredCategory(cat);
                  }}
                  onClick={() => {
                    cancelClose();
                    setHoveredCategory(null);
                    onSelectCategory(cat);
                  }}
                >
                  <span className="hub-cat-left">
                    <span className="hub-cat-icon">{CATEGORY_ICONS[cat]}</span>
                    <span className="hub-cat-label">{cat}</span>
                  </span>
                  <span className="hub-cat-count">({String(count).padStart(2, '0')})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
