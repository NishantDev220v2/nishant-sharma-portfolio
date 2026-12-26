import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_LIST, SITE_INFO } from '../data/siteData';
import { useLenis } from '../context/LenisContext';

const FOOTER_NAME = 'Nishant'.split('');

export default function Footer() {
  const ftRef = useRef(null);
  const inRef = useRef(null);
  const wordRef = useRef(null);
  const { scrollTo } = useLenis();

  // Scrubbed parallax (.ft-in) and .ft-word staggered upward reveal matching baseTail
  useEffect(() => {
    const ft = ftRef.current;
    const ftIn = inRef.current;
    const word = wordRef.current;
    if (!ft || !ftIn || !word) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letterInners = Array.from(word.querySelectorAll('.fwc > span'));
    let ctx;

    if (!reduced) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ftIn,
          { yPercent: -28 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: ft,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          letterInners,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 1.3,
            ease: 'expo.out',
            stagger: 0.07,
            scrollTrigger: {
              trigger: word,
              start: 'top 95%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }, ftRef);
    } else {
      gsap.set(ftIn, { yPercent: 0 });
      gsap.set(letterInners, { yPercent: 0 });
    }

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  // Exact 17-step advance width measurement + 26-iteration binary search weight wave from baseTail
  useEffect(() => {
    const ft = ftRef.current;
    const word = wordRef.current;
    if (!ft || !word) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = Array.from(word.querySelectorAll('.fwc'));
    let widths = [];
    let centers = [];
    let restTotal = 0;

    const setWeight = (idx, w) => {
      cells[idx]?.style.setProperty('--w', w.toFixed(1));
    };

    const interpWidth = (idx, w) => {
      if (!widths[idx]) return 0;
      const r = (w - 100) / 50;
      const i = Math.min(15, Math.max(0, Math.floor(r)));
      const frac = r - i;
      return widths[idx][i] * (1 - frac) + widths[idx][i + 1] * frac;
    };

    const measure = () => {
      const matrix = Array.from({ length: 17 }, (_, step) => {
        cells.forEach((_, idx) => setWeight(idx, 100 + step * 50));
        return cells.map((c) => c.getBoundingClientRect().width);
      });
      widths = cells.map((_, idx) => matrix.map((row) => row[idx]));
      cells.forEach((_, idx) => setWeight(idx, 500));
      restTotal = cells.reduce((sum, _, idx) => sum + interpWidth(idx, 500), 0);
      const wordRect = word.getBoundingClientRect();
      centers = cells.map((c) => {
        const cr = c.getBoundingClientRect();
        return (cr.left + cr.width / 2 - wordRect.left) / (wordRect.width || 1);
      });
    };

    let io = null;
    const fitSize = () => {
      cells.forEach((_, idx) => setWeight(idx, 500));
      word.style.setProperty('--fw', '100px');
      const parent = word.parentElement;
      if (!parent) return;
      const avail = parent.clientWidth - parseFloat(getComputedStyle(parent).paddingLeft) * 2;
      if (word.scrollWidth > 0) {
        word.style.setProperty('--fw', `${(100 * avail) / word.scrollWidth}px`);
      }
      if (finePointer && !reduced && !io) {
        io = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              io.disconnect();
              io = null;
              measure();
            }
          },
          { rootMargin: '400px 0px' }
        );
        io.observe(word);
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(fitSize);
    } else {
      fitSize();
    }

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(fitSize, 150);
    };
    window.addEventListener('resize', onResize);

    if (!finePointer || reduced) {
      return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(resizeTimer);
        io?.disconnect();
      };
    }

    const solveWeights = (normX, amp) => {
      const gauss = centers.map((c) => Math.exp(-(((c - normX) ** 2) / (2 * 0.16 ** 2))));
      const avg = gauss.reduce((a, b) => a + b, 0) / (gauss.length || 1);
      const compute = (base) => gauss.map((g) => Math.max(100, Math.min(900, base + amp * (g - avg) * 2.2)));
      let lo = 100 - 2 * amp;
      let hi = 900 + 2 * amp;
      for (let iter = 0; iter < 26; iter++) {
        const mid = (lo + hi) / 2;
        const wSum = compute(mid).reduce((acc, w, idx) => acc + interpWidth(idx, w), 0);
        if (wSum > restTotal) hi = mid;
        else lo = mid;
      }
      return compute((lo + hi) / 2);
    };

    let smoothX = 0.5;
    let targetX = 0.5;
    let amp = 0;
    let clean = true;
    let mx = -1;
    let my = -1;
    let lastMove = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      lastMove = performance.now();
    };
    const onLeave = () => {
      mx = -1;
      my = -1;
    };

    ft.addEventListener('pointermove', onMove, { passive: true });
    ft.addEventListener('pointerleave', onLeave);

    const tick = () => {
      if (!widths.length || (mx < 0 && amp < 0.5 && clean)) return;
      const rect = word.getBoundingClientRect();
      const inside =
        mx >= rect.left &&
        mx <= rect.right &&
        my >= rect.top &&
        my <= rect.bottom &&
        performance.now() - lastMove < 1600;
      if (inside) {
        targetX = Math.min(1, Math.max(0, (mx - rect.left) / (rect.width || 1)));
      }
      smoothX += (targetX - smoothX) * 0.12;
      amp += ((inside ? 400 : 0) - amp) * 0.09;
      if (amp < 0.5 && !inside) {
        if (!clean) {
          cells.forEach((_, idx) => setWeight(idx, 500));
          clean = true;
        }
      } else {
        clean = false;
        solveWeights(smoothX, amp).forEach((w, idx) => setWeight(idx, w));
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
      io?.disconnect();
      ft.removeEventListener('pointermove', onMove);
      ft.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <footer className="ft" data-ft="" ref={ftRef}>
      <div className="ft-in" ref={inRef}>
        <div className="wrap">
          <div className="ft-grid">
            <div className="ft-mail">
              <span className="mono">Say hello</span>
              <a href={`mailto:${SITE_INFO.email}`} className="ft-big">
                {SITE_INFO.email}
                <span className="ft-big-ar" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                  </svg>
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                  </svg>
                </span>
              </a>
              <div className="ft-now">
                <p>
                  <span className="live" />
                  {SITE_INFO.availabilityLong}
                </p>
                <p className="mono">{SITE_INFO.location} · {SITE_INFO.phoneDisplay}</p>
              </div>
            </div>

            <nav className="ft-links" aria-label="Footer">
              <div>
                <h4 aria-level="2">Site</h4>
                <ul>
                  <li>
                    <Link to="/works/">Works</Link>
                  </li>
                  <li>
                    <Link to="/about/">About</Link>
                  </li>
                  <li>
                    <Link to="/contact/">Contact</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 aria-level="2">Services</h4>
                <ul>
                  {SERVICES_LIST.map((svc) => (
                    <li key={svc.id}>
                      <Link to={`/services/#${svc.id}`}>{svc.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 aria-level="2">Connect</h4>
                <ul>
                  <li>
                    <a href={SITE_INFO.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <p className="ft-word" aria-hidden="true" data-word="" ref={wordRef}>
            {FOOTER_NAME.map((ch, i) => (
              <span key={i} className="fwc" style={{ '--w': '500.0' }}>
                <span>{ch}</span>
              </span>
            ))}
          </p>

          <div className="ft-bot">
            <span>© 2026 Nishant Sharma. Full Stack React.js &amp; Next.js Developer.</span>
            <nav aria-label="Legal">
              <Link to="/privacy-policy/">Privacy</Link>
              <Link to="/terms/">Terms</Link>
              <button
                type="button"
                className="ft-top-btn"
                data-top=""
                onClick={() => scrollTo(0, { duration: 1.6 })}
              >
                Back to top <span aria-hidden="true">↑</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
