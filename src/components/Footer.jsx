import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO } from '../data/projects';
import BrandMark from './BrandMark';

export default function Footer({ onScrollToTop }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    const trigger = () => {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT_INFO.email).then(trigger).catch(() => {
        fallbackCopy(CONTACT_INFO.email);
        trigger();
      });
    } else {
      fallbackCopy(CONTACT_INFO.email);
      trigger();
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // mailto link remains available
    }
    document.body.removeChild(ta);
  }

  return (
    <footer className="screen-footer-wrap dot-matrix" id="footer">
      <div className="footer-card">
        <div className="footer-top-row">
          <div className="footer-intro">
            <div className="footer-brand-row">
              <BrandMark />
              <span className="footer-status-tag">
                <span className="pulse-dot" />
                {CONTACT_INFO.location} · AVAILABLE
              </span>
            </div>
            <h2 className="footer-headline">Let's connect.</h2>
            <p className="footer-subline">
              Open for freelance brand &amp; logo commissions as well as full-time brand design opportunities.
            </p>
          </div>

          <div className="footer-email-actions">
            <button
              type="button"
              className={`footer-copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? 'Copied ✓' : 'Copy Email'}
            </button>
            <a href={`mailto:${CONTACT_INFO.email}`} className="footer-mailto-pill">
              {CONTACT_INFO.email} ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom-row">
          <div className="footer-socials">
            {CONTACT_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                {s.label} ↗
              </a>
            ))}
          </div>

          <button type="button" className="footer-top-btn" onClick={onScrollToTop}>
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  );
}
