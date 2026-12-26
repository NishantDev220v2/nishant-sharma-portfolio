import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroArrows } from './Reveal';
import { useLenis } from '../context/LenisContext';
import { SITE_INFO } from '../data/siteData';

const TURN_FRAMES = [0, 1, 2, 3, 4];
const TOTAL_FRAMES = TURN_FRAMES.length;
const REST_FRAME = 3; // slight confident right-facing hero gaze matching ashishtewari.in

export default function Hero() {
  const { ldrDone } = useLenis();
  const [isIn, setIsIn] = useState(() => !document.documentElement.classList.contains('ld'));

  const ahwRef = useRef(null);
  const heroRef = useRef(null);
  const boxRef = useRef(null);
  const panelRef = useRef(null);
  const nameRef = useRef(null);
  const logoRef = useRef(null);
  const tagORef = useRef(null);
  const tagCRef = useRef(null);
  const cutRef = useRef(null);
  const frameImgRefs = useRef([]);

  // Measure and position giant NISHANT display heading + <h1>/</h1> tags accurately
  useEffect(() => {
    const ahw = ahwRef.current;
    const hero = heroRef.current;
    const box = boxRef.current;
    const panel = panelRef.current;
    const name = nameRef.current;
    const logo = logoRef.current;
    const tagO = tagORef.current;
    const tagC = tagCRef.current;
    if (!ahw || !hero || !box || !panel || !name || !logo || !tagO || !tagC) return;

    const isDesktop = () => window.innerWidth > 900;

    const positionTags = () => {
      const nameRect = name.getBoundingClientRect();
      const boxRect = box.getBoundingClientRect();
      if (!nameRect.width || !nameRect.height) return;
      tagO.style.left = `${nameRect.left - boxRect.left}px`;
      tagO.style.top = `${nameRect.top - boxRect.top - 24}px`;
      tagC.style.left = `${nameRect.right - boxRect.left - tagC.offsetWidth}px`;
      tagC.style.top = `${nameRect.bottom - boxRect.top + 8}px`;
    };

    const layoutName = () => {
      const l = parseFloat(getComputedStyle(logo).left) || 24;
      const pr = parseFloat(getComputedStyle(panel).right) || 12;
      const availW = isDesktop()
        ? hero.clientWidth - panel.offsetWidth - pr * 2 - l * 0.4
        : box.clientWidth;

      name.style.fontSize = '100px';
      const rect100 = name.getBoundingClientRect();
      const topPos = isDesktop() ? l + 92 : 76;
      const maxDesktopH = isDesktop() ? hero.clientHeight - topPos - 210 : 1e4;
      const targetH = isDesktop()
        ? Math.min(hero.clientHeight * 0.48, maxDesktopH)
        : box.clientHeight * 0.25;

      if (rect100.width > 0 && rect100.height > 0) {
        const size = Math.min(
          (100 * (availW - 2 * l)) / rect100.width,
          (100 * targetH) / rect100.height
        );
        name.style.fontSize = `${size}px`;
      }

      name.style.left = `${l}px`;
      name.style.top = `${topPos}px`;

      // Wait a frame so browser paints updated fontSize before measuring tag corners
      requestAnimationFrame(positionTags);
    };

    layoutName();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(layoutName) : null;
    if (ro) {
      ro.observe(hero);
      ro.observe(name);
    }

    let fontCancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (fontCancelled) return;
        layoutName();
        setTimeout(layoutName, 120);
        if (ldrDone) requestAnimationFrame(() => setIsIn(true));
      });
    } else if (ldrDone) {
      requestAnimationFrame(() => setIsIn(true));
    }

    window.addEventListener('resize', layoutName);
    return () => {
      fontCancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', layoutName);
    };
  }, [ldrDone]);

  // Body.ah-past scroll toggle + GPU-composited 5-angle head-turn & parallax tracking
  useEffect(() => {
    const hero = heroRef.current;
    const cut = cutRef.current;
    if (!hero || !cut) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const onScroll = () => {
      document.body.classList.toggle('ah-past', hero.getBoundingClientRect().bottom < 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let targetPos = REST_FRAME;
    let currentPos = REST_FRAME;
    let targetShiftX = 0;
    let currentShiftX = 0;
    let targetShiftY = 0;
    let currentShiftY = 0;
    let raf = 0;

    let lastShownIdx = REST_FRAME;

    const showFrame = (idx) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
      if (clamped === lastShownIdx) return;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        const el = frameImgRefs.current[i];
        if (!el) continue;
        el.style.opacity = i === clamped ? '1' : '0';
      }
      lastShownIdx = clamped;
    };

    // Ensure resting frame is strictly opaque on mount
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const el = frameImgRefs.current[i];
      if (el) el.style.opacity = i === REST_FRAME ? '1' : '0';
    }

    const onMove = (e) => {
      if (reduced || !finePointer) return;
      const nx = Math.max(0, Math.min(1, e.clientX / (window.innerWidth || 1)));
      const ny = Math.max(0, Math.min(1, e.clientY / (window.innerHeight || 1)));
      // Map across all 5 discrete head-turn angles cleanly
      targetPos = Math.min(TOTAL_FRAMES - 1, Math.floor(nx * TOTAL_FRAMES));
      targetShiftX = nx - 0.5;
      targetShiftY = ny - 0.5;
    };

    const onLeave = () => {
      targetPos = REST_FRAME;
      targetShiftX = 0;
      targetShiftY = 0;
    };

    const tick = () => {
      currentPos += (targetPos - currentPos) * 0.24;
      currentShiftX += (targetShiftX - currentShiftX) * 0.1;
      currentShiftY += (targetShiftY - currentShiftY) * 0.1;

      if (!reduced && finePointer) {
        showFrame(Math.round(currentPos));
      }

      if (!reduced && window.innerWidth > 900) {
        cut.style.transform = `translate3d(${(currentShiftX * 18).toFixed(2)}px, ${(currentShiftY * 6).toFixed(2)}px, 0)`;
      } else {
        cut.style.transform = '';
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      document.body.classList.remove('ah-past');
    };
  }, []);

  return (
    <section className={`ahw${isIn ? ' is-in' : ''}`} data-ahw="" ref={ahwRef} aria-label="Introduction">
      <div className="ah-hero" data-hero="" ref={heroRef}>
        <div className="ah-stagebox" data-box="" ref={boxRef}>
          <div className="ah-glow" aria-hidden="true" />
          <div className="ah-haze" aria-hidden="true" />

          <Link className="ah-logo" to="/" ref={logoRef} aria-label="Nishant Sharma — Home">
            <img className="ah-logo-av" src="/img/nishant-avatar.jpg" alt="Nishant Sharma avatar" />
            <span>Nishant</span>
          </Link>

          <button
            type="button"
            className="ah-menu"
            data-ah-burger=""
            aria-label="Open menu"
            onClick={() => document.querySelector('.hd .burger')?.click()}
          >
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </button>

          <div className="ah-clip">
            <span className="ah-tag" data-tag-o="" ref={tagORef} aria-hidden="true">
              &lt;h1&gt;
            </span>
            <h1 className="ah-name" data-name="" ref={nameRef}>
              {SITE_INFO.upperName.split('').map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </h1>
            <span className="ah-tag" data-tag-c="" ref={tagCRef} aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </div>

          {/* Interactive 5-angle Ghibli cutout portrait tracking mouse left-to-right */}
          <div
            className="ah-cut"
            ref={cutRef}
            aria-hidden="true"
            style={{
              scale: 1,
              translate: 'none',
              width: '100%',
              height: '100%',
              left: 0,
              right: 0,
              bottom: '-2px',
              pointerEvents: 'none',
              opacity: 1,
              transition: 'none',
            }}
          >
            {TURN_FRAMES.map((idx) => (
              <img
                key={idx}
                ref={(el) => {
                  frameImgRefs.current[idx] = el;
                }}
                src={`/img/hero-turn/${idx}.webp`}
                alt=""
                draggable={false}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '36%',
                  transform: 'translateX(-50%)',
                  height: '92%',
                  width: 'auto',
                  maxWidth: 'none',
                  objectFit: 'contain',
                  objectPosition: '50% 100%',
                  opacity: idx === REST_FRAME ? 1 : 0,
                  willChange: 'opacity',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              />
            ))}
          </div>

          <div className="ah-lede ah-fade">
            <p className="ah-role">
              <i aria-hidden="true" />
              Full Stack Developer · MERN &amp; Java
            </p>
            <div className="ah-actions">
              <Link className="ah-cta" to="/works/">
                <span>Selected works</span>
                <HeroArrows />
              </Link>
              <Link className="ah-link" to="/about/">
                About me
              </Link>
            </div>
            <div className="ah-proof">
              <div className="ah-faces" aria-hidden="true">
                <img src="/wp-content/themes/ashish/assets/img/ah/av-1.jpg" alt="" />
                <img src="/wp-content/themes/ashish/assets/img/ah/av-2.jpg" alt="" />
                <img src="/wp-content/themes/ashish/assets/img/ah/av-3.jpg" alt="" />
                <img src="/wp-content/themes/ashish/assets/img/ah/av-4.jpg" alt="" />
                <span>8+</span>
              </div>
              <p>
                End-to-end projects shipped
                <br />
                {SITE_INFO.experience} yrs · Mohali, India
              </p>
            </div>
          </div>
        </div>

        <nav className="ah-pnav" aria-label="Primary navigation">
          <Link to="/works/">Work</Link>
          <Link to="/about/">About</Link>
          <Link to="/services/">Services</Link>
          <Link to="/contact/">Contact</Link>
        </nav>

        <aside className="ah-panel" data-panel="" ref={panelRef} aria-label="Overview and CV">
          <div className="ah-pbody" style={{ justifyContent: 'space-between', paddingBottom: '26px' }}>
            <p className="ah-intro">
              Hi, I&apos;m <em>Nishant</em>. I build <em>scalable, modern</em> web apps for teams, products and founders.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="ah-cv-block" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: 'var(--ah-mono, var(--fm))',
                    fontSize: '10.5px',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: 'rgba(29, 9, 2, 0.52)',
                  }}
                >
                  Résumé
                </span>

                <div className="ah-cv-card" style={{ margin: 0 }}>
                  <div className="ah-cv-tx">
                    <b>Nishant Sharma</b>
                    <span>Full Stack Developer · Duple IT Solutions</span>
                  </div>
                  <a
                    className="ah-cv-btn"
                    href="/nishant-sharma-cv.pdf"
                    download="Nishant-Sharma-CV.pdf"
                  >
                    <span>Download CV</span>
                    <HeroArrows />
                  </a>
                </div>

                <a
                  href="/nishant-sharma-cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'var(--ah-mono, var(--fm))',
                    fontSize: '10.5px',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: 'rgba(29, 9, 2, 0.55)',
                    textDecoration: 'none',
                    display: 'inline-block',
                    marginTop: '2px',
                  }}
                >
                  View PDF · 2 pages
                </a>
              </div>

              <div className="ah-pfoot" style={{ marginTop: '6px', paddingTop: '14px', borderTop: '1px solid rgba(29, 9, 2, 0.08)' }}>
                <div
                  className="ah-avail"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '6px',
                  }}
                >
                  <span className="ah-label">
                    <i aria-hidden="true" />
                    Available for work
                  </span>
                  <span className="ah-when">{SITE_INFO.location} · Remote</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
