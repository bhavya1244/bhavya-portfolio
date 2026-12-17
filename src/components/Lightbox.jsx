import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function Lightbox({ item, onClose }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.label}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-toolbar">
          <span className="lightbox-caption">{item.label}</span>
          <div className="lightbox-controls">
            <button
              type="button"
              className="pill-btn pill-btn--ghost"
              style={{ padding: '7px 14px', fontSize: '12px' }}
              onClick={() => setZoomed((z) => !z)}
            >
              {zoomed ? 'Fit View' : 'Zoom 1.35×'}
            </button>
            <button
              type="button"
              className="pill-btn pill-btn--accent"
              style={{ padding: '7px 14px', fontSize: '12px' }}
              onClick={onClose}
            >
              Close ×
            </button>
          </div>
        </div>

        <div className={`lightbox-stage ${item.isLightStage ? 'lightbox-stage--light' : ''}`}>
          <img
            src={item.src}
            alt={item.label}
            className={`lightbox-img ${zoomed ? 'lightbox-img--zoomed' : ''}`}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
