import React, { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const curRef = useRef(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState(''); // '' | 'link' | 'lab'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const el = curRef.current;
    if (!el) return;

    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let raf = 0;
    let hasMoved = false;

    const tick = () => {
      x += (tx - x) * 0.28;
      y += (ty - y) * 0.28;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!hasMoved) {
        x = tx;
        y = ty;
        hasMoved = true;
        setVisible(true);
      } else {
        setVisible(true);
      }
    };

    const onOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const labEl = target.closest('[data-cur]');
      if (labEl) {
        const text = labEl.getAttribute('data-cur') || '';
        setLabel(text);
        setMode(text ? 'lab' : 'link');
        return;
      }
      const interactive = target.closest('a, button, [role="button"], input, select, textarea, summary, .pk-b');
      if (interactive) {
        setLabel('');
        setMode('link');
        return;
      }
      setLabel('');
      setMode('');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const cls = ['cur', visible ? 'on' : '', mode].filter(Boolean).join(' ');

  return (
    <div ref={curRef} className={cls} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
