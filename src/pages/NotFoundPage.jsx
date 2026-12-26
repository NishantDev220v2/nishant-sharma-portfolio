import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { PROJECTS } from '../data/projects';
import { SlideArrows } from '../components/Reveal';

const QUICK_ROUTES = [
  {
    to: '/works/',
    title: 'Works',
    desc: '8 live apps & enterprise systems',
    thumb: PROJECTS[0].thumbSrc,
  },
  {
    to: '/services/',
    title: 'Services',
    desc: 'React, Next.js, MERN, AI & SEO',
    thumb: '/wp-content/themes/ashish/assets/img/sv-p-websites.webp',
  },
  {
    to: '/about/',
    title: 'About',
    desc: 'Experience, skills & education',
    thumb: '/img/about-desk.jpg',
  },
  {
    to: '/contact/',
    title: 'Contact',
    desc: 'Roles, projects & direct email',
    thumb: '/img/contact-next.jpg',
  },
];

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const dragRef = useRef(null);

  useEffect(() => {
    document.title = 'Page not found — Nishant Sharma';
  }, []);

  // Elastic GSAP draggable 4 0 4 numerals from notFoundJs
  useEffect(() => {
    const container = dragRef.current;
    if (!container) return;
    const spans = Array.from(container.querySelectorAll('span'));
    const cleanups = [];

    spans.forEach((span) => {
      let sx = 0;
      let sy = 0;
      let prevX = 0;
      let vx = 0;
      let dragging = false;

      const onDown = (e) => {
        dragging = true;
        sx = e.clientX - Number(gsap.getProperty(span, 'x') || 0);
        sy = e.clientY - Number(gsap.getProperty(span, 'y') || 0);
        prevX = e.clientX;
        span.setPointerCapture(e.pointerId);
        span.classList.add('held');
        gsap.killTweensOf(span);
        gsap.to(span, { scale: 1.04, duration: 0.3, ease: 'power3.out' });
      };

      const onMove = (e) => {
        if (!dragging) return;
        vx = vx * 0.7 + (e.clientX - prevX) * 0.3;
        prevX = e.clientX;
        gsap.set(span, {
          x: e.clientX - sx,
          y: e.clientY - sy,
          rotation: gsap.utils.clamp(-18, 18, vx * 1.6),
        });
      };

      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        span.classList.remove('held');
        gsap.to(span, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 1.4,
          ease: 'elastic.out(1, 0.38)',
        });
      };

      span.addEventListener('pointerdown', onDown);
      span.addEventListener('pointermove', onMove);
      span.addEventListener('pointerup', onUp);
      span.addEventListener('pointercancel', onUp);
      cleanups.push(() => {
        span.removeEventListener('pointerdown', onDown);
        span.removeEventListener('pointermove', onMove);
        span.removeEventListener('pointerup', onUp);
        span.removeEventListener('pointercancel', onUp);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {}

  return (
    <section className="nf">
      <div className="wrap">
        <div className="nf-num" data-drag="" ref={dragRef}>
          <span data-cur="Drag">4</span>
          <span className="o" data-cur="Drag">
            0
          </span>
          <span data-cur="Drag">4</span>
        </div>

        <div className="nf-low">
          <div>
            <p className="nf-url">
              <i aria-hidden="true" />
              <s data-path="">nishant-sharma-portfolio-henna.vercel.app{decodedPath}</s>
            </p>
            <h1 className="nf-t">That page isn&apos;t here anymore.</h1>
            <p className="nf-p">
              It may have moved, or the address might be slightly off. Head back home or pick a destination on the right.
            </p>
            <div className="nf-cta">
              <Link className="btn acc" to="/">
                <span>Back to home</span>
                <SlideArrows />
              </Link>
              <span className="nf-hint mono">Tip: try dragging the numerals above</span>
            </div>
          </div>

          <nav className="nf-ix" aria-label="Suggested pages">
            {QUICK_ROUTES.map((r) => (
              <Link key={r.to} className="nf-r" to={r.to}>
                <span className="nf-n">{r.title}</span>
                <span className="nf-d">{r.desc}</span>
                <span className="nf-th" aria-hidden="true">
                  <img src={r.thumb} alt="" loading="lazy" />
                </span>
                <span className="nf-a" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                  </svg>
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                  </svg>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
