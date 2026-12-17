import React, { useMemo, useRef, useState } from 'react';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import Lightbox from '../components/Lightbox';

function classifyOrientation(dims) {
  if (!dims || !dims.w || !dims.h) return 'landscape';
  const ratio = dims.w / dims.h;
  if (ratio < 0.92) return 'portrait';
  return 'landscape';
}

export default function CaseStudyPage({ slug, onCloseToShowcase, onOpenProject }) {
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [dimensionsMap, setDimensionsMap] = useState({});
  const nextPointerDownRef = useRef(null);

  const handleImageLoad = (src, e) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.naturalHeight) return;
    setDimensionsMap((prevMap) => {
      const existing = prevMap[src];
      if (existing && existing.w === img.naturalWidth && existing.h === img.naturalHeight) {
        return prevMap;
      }
      return {
        ...prevMap,
        [src]: { w: img.naturalWidth, h: img.naturalHeight }
      };
    });
  };

  // Compute dynamic Bento layout mode from measured natural image orientations
  const mockupLayout = useMemo(() => {
    if (!project) return 'landscape-lead';
    const mockups = project.mockups;
    if (mockups.length <= 1) return 'solo';
    if (mockups.length === 2) return 'two-cols';

    const orientations = mockups.slice(0, 3).map((src) => classifyOrientation(dimensionsMap[src]));
    const portraitCount = orientations.filter((o) => o === 'portrait').length;

    if (portraitCount === 3 || portraitCount === 2) {
      return 'three-cols';
    }
    if (orientations[0] === 'portrait' && orientations[1] === 'landscape' && orientations[2] === 'landscape') {
      return 'portrait-lead';
    }
    return 'landscape-lead';
  }, [project, dimensionsMap]);

  if (!project) {
    return (
      <main className="case-screen-shell dot-matrix page-transition">
        <div className="case-not-found">
          <p className="case-nf-label">CASE STUDY NOT FOUND</p>
          <h1 className="case-nf-title">We could not find that project.</h1>
          <button type="button" className="hub-cta-pill" onClick={onCloseToShowcase}>
            ← Back to Showcase
          </button>
        </div>
      </main>
    );
  }

  const handleNextPointerDown = (e) => {
    nextPointerDownRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleNextClick = (e) => {
    const start = nextPointerDownRef.current;
    nextPointerDownRef.current = null;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 5) return;
    onOpenProject(next.slug);
  };

  const renderMockupButton = (src, index, extraClass = '') => {
    const dims = dimensionsMap[src];
    return (
      <button
        type="button"
        key={src}
        className={`case-mockup-frame ${extraClass}`.trim()}
        style={dims ? { aspectRatio: `${dims.w} / ${dims.h}` } : undefined}
        aria-label={`${project.title} mockup ${index + 1}`}
        onClick={() =>
          setLightboxItem({
            src,
            label: `${project.title} — Mockup 0${index + 1}`,
            isLightStage: false
          })
        }
      >
        <img
          src={src}
          alt={`${project.title} mockup ${index + 1}`}
          onLoad={(e) => handleImageLoad(src, e)}
        />
      </button>
    );
  };

  const renderMockupBento = () => {
    const mockups = project.mockups;
    if (mockups.length === 0) return null;

    if (mockupLayout === 'solo') {
      return (
        <div className="case-mockup-grid case-mockup-grid--solo">
          {renderMockupButton(mockups[0], 0)}
        </div>
      );
    }

    if (mockupLayout === 'two-cols') {
      return (
        <div className="case-mockup-grid case-mockup-grid--two-cols">
          {mockups.slice(0, 2).map((src, idx) => renderMockupButton(src, idx))}
        </div>
      );
    }

    if (mockupLayout === 'three-cols') {
      return (
        <div className="case-mockup-grid case-mockup-grid--three-cols">
          {mockups.slice(0, 3).map((src, idx) => renderMockupButton(src, idx))}
        </div>
      );
    }

    if (mockupLayout === 'portrait-lead') {
      return (
        <div className="case-mockup-grid case-mockup-grid--portrait-lead">
          {renderMockupButton(mockups[0], 0)}
          <div className="case-mockup-stack">
            {renderMockupButton(mockups[1], 1)}
            {renderMockupButton(mockups[2], 2)}
          </div>
        </div>
      );
    }

    // Default landscape-lead: wide mockup-1 on top, mockup-2 & mockup-3 side-by-side below
    return (
      <div className="case-mockup-grid case-mockup-grid--landscape-lead">
        {renderMockupButton(mockups[0], 0)}
        <div className="case-mockup-split">
          {mockups.slice(1, 3).map((src, idx) => renderMockupButton(src, idx + 1))}
        </div>
      </div>
    );
  };

  const processDims = project.processImage ? dimensionsMap[project.processImage] : null;

  return (
    <main className="case-screen-shell dot-matrix page-transition">
      {/* A. Compact Top Header Row */}
      <header className="case-topbar">
        <div className="case-topbar-left">
          <span className="case-index-badge">{project.id}</span>
          <h1 className="case-title">{project.title}</h1>
          <span className="case-client-year">
            {project.client} — {project.year}
          </span>
        </div>

        <div className="case-topbar-right">
          <span className="case-type-pill">{project.logoType}</span>
          <button
            type="button"
            className="case-close-btn"
            onClick={onCloseToShowcase}
            aria-label="Close case study and return to showcase"
          >
            CLOSE [×]
          </button>
        </div>
      </header>

      {/* B. Dynamic Orientation-Aware Bento Grid (Zero Cropping) */}
      <div className="case-bento">
        <aside className="case-left-panel" aria-label="Logo and Process">
          <button
            type="button"
            className="case-final-box"
            onClick={() =>
              setLightboxItem({
                src: project.finalLogo,
                label: `${project.title} — Final Logo`,
                isLightStage: true
              })
            }
          >
            <span className="case-box-tag case-box-tag--dark">FINAL LOGO</span>
            <img src={project.finalLogo} alt={`${project.title} final logo`} />
          </button>

          <p className="case-notes">{project.processNotes}</p>

          {project.processImage && (
            <button
              type="button"
              className="case-process-thumb"
              style={processDims ? { aspectRatio: `${processDims.w} / ${processDims.h}` } : undefined}
              aria-label={`${project.title} process visual`}
              onClick={() =>
                setLightboxItem({
                  src: project.processImage,
                  label: `${project.title} — Design Process`,
                  isLightStage: false
                })
              }
            >
              <img
                src={project.processImage}
                alt={`${project.title} process visual`}
                onLoad={(e) => handleImageLoad(project.processImage, e)}
              />
            </button>
          )}
        </aside>

        <section className="case-right-bento" aria-label="Brand Mockups">
          {renderMockupBento()}
        </section>
      </div>

      {/* D. Compact Bottom Navigation Bar */}
      <nav className="case-bottombar" aria-label="Project navigation">
        <button
          type="button"
          className="case-prev-btn"
          onClick={() => onOpenProject(prev.slug)}
        >
          ← Prev
        </button>

        <button
          type="button"
          className="case-next-bar"
          data-cursor="view"
          onPointerDown={handleNextPointerDown}
          onClick={handleNextClick}
        >
          <span className="case-next-label">Next Project →</span>
          <span className="case-next-meta">
            <span className="case-next-title">{next.title}</span>
            <span className="case-type-pill">{next.logoType}</span>
          </span>
        </button>
      </nav>

      {/* C. Click-to-Zoom Lightbox */}
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </main>
  );
}
