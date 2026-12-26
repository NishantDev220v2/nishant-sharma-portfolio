import React, { useEffect, useRef, useState } from 'react';
import { useLenis } from '../context/LenisContext';

/** Dual sliding 12x12 arrow SVG icon inside buttons (.ic) and links */
export function SlideArrows({ className = 'ic', single = false }) {
  const arrow = (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
    </svg>
  );
  return (
    <span className={className} aria-hidden="true">
      {arrow}
      {!single && arrow}
    </span>
  );
}

/** 14x12 dual sliding arrow SVG icon inside Hero (.ah-arw) */
export function HeroArrows() {
  const arrow = (
    <svg viewBox="0 0 14 12" width="13" height="11" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M1 6h11M7.5 1.5 12 6l-4.5 4.5" />
    </svg>
  );
  return (
    <span className="ah-arw" aria-hidden="true">
      {arrow}
      {arrow}
    </span>
  );
}

/**
 * Renders word-mask reveal heading/block matching live .ln > span > .wm > .wd pattern.
 * `segments` accepts an array of lines or objects:
 * - string: a single `.ln` line
 * - { text, em?: boolean } or array of parts per line: { parts: [{ text, em?: boolean, sup?: string }] }
 */
export function WordReveal({
  as: Tag = 'h2',
  id,
  className = 'h2',
  lines = [],
  immediate = false,
  startDelay = 0,
}) {
  const ref = useRef(null);
  const { ldrDone } = useLenis() || { ldrDone: true };
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    if (!ldrDone) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ldrDone, immediate]);

  let wordIdx = startDelay;

  const renderWords = (text) => {
    if (typeof text !== 'string') return null;
    const words = text.split(/\s+/).filter(Boolean);
    return words.map((w, wi) => {
      const idx = wordIdx++;
      return (
        <React.Fragment key={`${w}-${idx}`}>
          {wi > 0 ? ' ' : ''}
          <span className="wm">
            <span className="wd" style={{ '--d': idx }}>
              {w}
            </span>
          </span>
        </React.Fragment>
      );
    });
  };

  return (
    <Tag ref={ref} id={id} className={`${className}${visible ? ' in' : ''}`}>
      {lines.map((line, li) => {
        const parts =
          typeof line === 'string'
            ? [{ text: line }]
            : Array.isArray(line)
              ? line.map((part) => (typeof part === 'string' ? { text: part } : part))
              : line.parts || [line];

        return (
          <React.Fragment key={li}>
            {li > 0 ? ' ' : ''}
            <span className={`ln${visible ? ' in' : ''}`}>
              <span>
                {parts.map((part, pi) => {
                  const content = part.sup ? (
                    <>
                      {renderWords(part.text)}
                      <sup>{part.sup}</sup>
                    </>
                  ) : (
                    renderWords(part.text)
                  );
                  return (
                    <React.Fragment key={pi}>
                      {pi > 0 && part.spaceBefore !== false ? ' ' : ''}
                      {part.em ? <em>{content}</em> : content}
                    </React.Fragment>
                  );
                })}
              </span>
            </span>
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/** Generic fade+rise `.rv` reveal wrapper gated on preloader completion */
export function Reveal({ as: Tag = 'div', className = '', children, immediate = false, ...rest }) {
  const ref = useRef(null);
  const { ldrDone } = useLenis() || { ldrDone: true };
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    if (!ldrDone) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ldrDone, immediate]);

  const cls = ['rv', className, visible ? 'in' : ''].filter(Boolean).join(' ');

  return (
    <Tag ref={ref} className={cls} {...rest}>
      {children}
    </Tag>
  );
}
