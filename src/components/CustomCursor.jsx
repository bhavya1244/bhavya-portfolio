import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor({ routeKey }) {
  const cursorRef = useRef(null);
  const pillRef = useRef(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const viewActiveRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    syncCapability();
    finePointer.addEventListener?.('change', syncCapability);
    reducedMotion.addEventListener?.('change', syncCapability);
    return () => {
      finePointer.removeEventListener?.('change', syncCapability);
      reducedMotion.removeEventListener?.('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    viewActiveRef.current = false;
    pillRef.current?.classList.remove('custom-view-pill--active');
  }, [routeKey]);

  useEffect(() => {
    if (!enabled) return;

    const current = { x: -100, y: -100 };
    const velocity = { x: 0, y: 0 };
    let rafId = 0;

    const stiffness = 0.28;
    const damping = 0.72;

    const setCursorVisibility = (show) => {
      if (visibleRef.current === show) return;
      visibleRef.current = show;
      cursorRef.current?.classList.toggle('visible', show);
    };

    const setViewState = (active) => {
      if (viewActiveRef.current === active) return;
      viewActiveRef.current = active;
      pillRef.current?.classList.toggle('custom-view-pill--active', active);
    };

    const handlePointerMove = (e) => {
      const firstMove = !visibleRef.current;
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      if (firstMove) {
        current.x = e.clientX;
        current.y = e.clientY;
      }
      setCursorVisibility(true);

      const targetEl = e.target instanceof Element ? e.target : null;
      const isArrow = Boolean(targetEl?.closest('.showcase-arrow-btn'));
      const isView = !isArrow && Boolean(targetEl?.closest('[data-cursor="view"]'));
      setViewState(isView);
    };

    const handlePointerLeave = () => {
      setCursorVisibility(false);
      setViewState(false);
    };

    const tick = () => {
      const target = targetRef.current;
      const fx = (target.x - current.x) * stiffness;
      const fy = (target.y - current.y) * stiffness;
      velocity.x = (velocity.x + fx) * damping;
      velocity.y = (velocity.y + fy) * damping;
      current.x += velocity.x;
      current.y += velocity.y;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className="custom-view-cursor" aria-hidden="true">
      <div ref={pillRef} className="custom-view-pill">
        <span className="custom-view-label">View</span>
      </div>
    </div>
  );
}
