import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { PROJECTS } from '../data/projects';
import { PLATFORM_ICONS } from '../data/siteData';
import { SlideArrows, WordReveal } from '../components/Reveal';
import ClosingCTA from '../components/ClosingCTA';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All', count: 8, icon: null },
  { key: 'ai', label: 'AI & Automation', count: 1, icon: PLATFORM_ICONS.ai },
  { key: 'fullstack', label: 'Full Stack & MERN', count: 3, icon: PLATFORM_ICONS.fullstack },
  { key: 'frontend', label: 'React / Vue / Angular', count: 2, icon: PLATFORM_ICONS.frontend },
  { key: 'nextjs', label: 'Next.js', count: 2, icon: PLATFORM_ICONS.nextjs },
];

export default function WorksPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFilter = useMemo(() => {
    const f = searchParams.get('filter') || 'all';
    return FILTER_OPTIONS.some((opt) => opt.key === f) ? f : 'all';
  }, [searchParams]);

  const [filter, setFilter] = useState(initialFilter);
  const [view, setView] = useState(() => {
    try {
      return localStorage.getItem('nishant-works-view') === 'list' ? 'list' : 'grid';
    } catch {
      return 'grid';
    }
  });
  const [viewFading, setViewFading] = useState(false);

  const wxRef = useRef(null);
  const wfRef = useRef(null);
  const wfIndRef = useRef(null);
  const wvRef = useRef(null);
  const wvIndRef = useRef(null);
  const gridRef = useRef(null);
  const listRef = useRef(null);
  const wlPrevRef = useRef(null);

  useEffect(() => {
    document.title = 'Works — Nishant Sharma';
  }, []);

  // Sync URL filter change into state
  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const moveFilterInd = (key, immediate = false) => {
    const wf = wfRef.current;
    const ind = wfIndRef.current;
    if (!wf || !ind) return;
    const btn = wf.querySelector(`button[data-f="${key}"]`);
    if (!btn) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(ind, {
      x: btn.offsetLeft,
      y: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
      duration: immediate || reduced ? 0 : 0.6,
      ease: 'expo.out',
      overwrite: true,
    });
  };

  const moveViewInd = (v) => {
    const wv = wvRef.current;
    const ind = wvIndRef.current;
    if (!wv || !ind) return;
    const btn = wv.querySelector(`button[data-v="${v}"]`);
    if (!btn) return;
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft}px)`;
  };

  // Reposition filter & view indicators after mount, font load, and resize
  useEffect(() => {
    const sync = () => {
      moveFilterInd(filter, true);
      moveViewInd(view);
    };
    const raf = requestAnimationFrame(sync);
    document.fonts?.ready?.then(sync);

    let timer = 0;
    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(sync, 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [filter, view]);

  // Update modulo s0..s4 layout pattern & Flip animation when changing filters
  const applyFilter = (nextKey) => {
    if (nextKey === filter) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = view === 'grid' ? gridRef.current : listRef.current;
    const selector = view === 'grid' ? '.wg' : '.wl-r';

    const nextParams = new URLSearchParams(searchParams);
    if (nextKey === 'all') nextParams.delete('filter');
    else nextParams.set('filter', nextKey);
    setSearchParams(nextParams, { replace: true });

    moveFilterInd(nextKey, false);
    const wf = wfRef.current;
    const scroller = wf?.parentElement;
    const btn = wf?.querySelector(`button[data-f="${nextKey}"]`);
    if (scroller && btn && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollTo({ left: Math.max(0, btn.offsetLeft - 40), behavior: 'smooth' });
    }

    if (!container || reduced) {
      setFilter(nextKey);
      return;
    }

    const items = Array.from(container.querySelectorAll(selector));
    const state = Flip.getState(items);
    const oldHeight = container.offsetHeight;

    setFilter(nextKey);

    requestAnimationFrame(() => {
      const updatedItems = Array.from(container.querySelectorAll(selector));
      const newHeight = container.offsetHeight;
      Flip.from(state, {
        targets: updatedItems,
        duration: 0.78,
        ease: 'expo.out',
        prune: true,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.75, ease: 'expo.out', stagger: 0.04 }),
      });
      gsap.fromTo(container, { height: oldHeight }, { height: newHeight, duration: 0.78, ease: 'expo.out', clearProps: 'height' });
    });
  };

  const switchView = (nextView) => {
    if (nextView === view) return;
    moveViewInd(nextView);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      localStorage.setItem('nishant-works-view', nextView);
    } catch {}

    if (reduced) {
      setView(nextView);
      return;
    }

    setViewFading(true);
    setTimeout(() => {
      setView(nextView);
      setViewFading(false);
    }, 340);
  };

  // Floating preview cursor follower in Index (list) view
  useEffect(() => {
    const list = listRef.current;
    const prev = wlPrevRef.current;
    if (!list || !prev || view !== 'list') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const imgs = Array.from(prev.querySelectorAll('img'));
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let active = false;
    let curIdx = -1;

    const showIdx = (idx) => {
      if (idx === curIdx) return;
      curIdx = idx;
      imgs.forEach((im) => im.classList.remove('was'));
      imgs.forEach((im) => {
        if (im.classList.contains('on')) {
          im.classList.remove('on');
          im.classList.add('was');
        }
      });
      imgs[idx]?.classList.add('on');
    };

    const rows = Array.from(list.querySelectorAll('.wl-r'));
    const onRowEnter = (e) => {
      const idx = Number(e.currentTarget.dataset.i);
      if (!active) {
        px = mx = e.clientX;
        py = my = e.clientY;
      }
      active = true;
      prev.classList.add('on');
      showIdx(idx);
    };

    const onListLeave = () => {
      active = false;
      prev.classList.remove('on');
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onScroll = () => {
      if (active && !list.matches(':hover')) {
        active = false;
        prev.classList.remove('on');
      }
    };

    rows.forEach((r) => r.addEventListener('pointerenter', onRowEnter));
    list.addEventListener('pointerleave', onListLeave);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = () => {
      if (!active && getComputedStyle(prev).opacity === '0') return;
      const dx = mx - px;
      px += dx * 0.13;
      py += (my - py) * 0.13;
      const pw = prev.offsetWidth;
      const ph = prev.offsetHeight;
      const left = px + 36 + pw > window.innerWidth - 16 ? px - 36 - pw : px + 36;
      const top = Math.min(window.innerHeight - ph - 16, Math.max(16, py - ph / 2));
      prev.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${gsap.utils.clamp(-7, 7, dx * 0.04).toFixed(2)}deg) scale(${active ? 1 : 0.9})`;
    };
    gsap.ticker.add(tick);

    return () => {
      rows.forEach((r) => r.removeEventListener('pointerenter', onRowEnter));
      list.removeEventListener('pointerleave', onListLeave);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(tick);
      prev.classList.remove('on');
    };
  }, [view, filter]);

  const filteredList = useMemo(() => {
    return PROJECTS.filter((p) => filter === 'all' || p.tag === filter);
  }, [filter]);

  // Compute visible slot index for s0..s4 layout pattern
  let visibleGridOrder = 0;

  return (
    <>
      <section className="wx-hero">
        <div className="wrap wx-hero-in">
          <WordReveal
            as="h1"
            className="wx-h1"
            immediate
            lines={[[{ text: 'Works', sup: String(PROJECTS.length) }]]}
          />
          <div className="wx-intro">
            <p className="lead">
              Live deployed products and enterprise systems built across React.js, Next.js, Node.js, MongoDB, and AI automation.
            </p>
          </div>
        </div>
      </section>

      <section className="wx" data-wx="" ref={wxRef}>
        <div className="wrap">
          <div className="wx-bar">
            <div className="wf-scroll">
              <div className="wf" data-wf="" ref={wfRef}>
                <span className="wf-ind" aria-hidden="true" ref={wfIndRef} />
                <div className="wf-row">
                  <span className="wf-lab mono">Stack</span>
                  {FILTER_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      data-f={opt.key}
                      aria-pressed={filter === opt.key}
                      onClick={() => applyFilter(opt.key)}
                    >
                      {opt.icon && (
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={opt.icon} />
                        </svg>
                      )}
                      {opt.label}
                      <sup className="tn">{opt.count}</sup>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="wx-side">
              <span className="mono">
                <b data-count="">{filteredList.length}</b> shown
              </span>

              <div className="wv" ref={wvRef} role="group" aria-label="View layout">
                <span className="wv-ind" aria-hidden="true" ref={wvIndRef} />
                <button
                  type="button"
                  data-v="grid"
                  aria-pressed={view === 'grid'}
                  onClick={() => switchView('grid')}
                >
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <rect x="1" y="1" width="5" height="5" rx="1" />
                    <rect x="8" y="1" width="5" height="5" rx="1" />
                    <rect x="1" y="8" width="5" height="5" rx="1" />
                    <rect x="8" y="8" width="5" height="5" rx="1" />
                  </svg>
                  Grid
                </button>
                <button
                  type="button"
                  data-v="list"
                  aria-pressed={view === 'list'}
                  onClick={() => switchView('list')}
                >
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <rect x="1" y="2" width="12" height="1.6" rx=".8" />
                    <rect x="1" y="6.2" width="12" height="1.6" rx=".8" />
                    <rect x="1" y="10.4" width="12" height="1.6" rx=".8" />
                  </svg>
                  Index
                </button>
              </div>
            </div>
          </div>

          <div className="wx-views">
            {/* Grid View */}
            <div
              ref={gridRef}
              className={`wg-grid${viewFading ? ' out' : ''}`}
              data-view="grid"
              hidden={view !== 'grid'}
            >
              {PROJECTS.map((p) => {
                const match = filter === 'all' || p.tag === filter;
                const slot = match ? visibleGridOrder++ % 5 : 0;
                return (
                  <article
                    key={p.slug}
                    className={`wg s${slot}${p.isFit ? ' wg--fit' : ''}`}
                    data-tags={p.tag}
                    hidden={!match}
                  >
                    <Link
                      to={`/works/${p.slug}/`}
                      className="wg-im"
                      data-cur="View case"
                      style={{ display: 'block' }}
                    >
                      <img
                        src={p.thumbSrc}
                        srcSet={p.thumbSrcSet}
                        sizes="(max-width: 640px) 100vw, 45vw"
                        alt={`${p.title} — ${p.sector} on ${p.platform}`}
                        loading="lazy"
                      />
                    </Link>
                    <div className="wg-cap">
                      <Link to={`/works/${p.slug}/`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        <h2>{p.title}</h2>
                      </Link>
                      <span className="mono">
                        {p.platform} · {p.pagesOrScreens}
                        {p.liveUrl && (
                          <>
                            {' · '}
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cur="Open site"
                              style={{
                                color: 'var(--acc)',
                                textDecoration: 'underline',
                                textUnderlineOffset: '3px',
                              }}
                            >
                              {p.liveDomain} ↗
                            </a>
                          </>
                        )}
                      </span>
                      <p>
                        <b>{p.sector}</b> — {p.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Index View */}
            <div
              ref={listRef}
              className={`wl${viewFading ? ' out' : ''}`}
              data-view="list"
              hidden={view !== 'list'}
            >
              <div className="wl-hd mono">
                <span>Project</span>
                <span>Sector</span>
                <span>Scope</span>
                <span>Platform</span>
                <span></span>
                <span className="r">Size</span>
              </div>

              {PROJECTS.map((p, idx) => {
                const match = filter === 'all' || p.tag === filter;
                return (
                  <Link
                    key={p.slug}
                    to={`/works/${p.slug}/`}
                    className="wl-r"
                    data-tags={p.tag}
                    data-i={idx}
                    data-cur="View case"
                    hidden={!match}
                  >
                    <img className="wl-th" src={p.thumbSrc} alt="" loading="lazy" />
                    <h2>{p.title}</h2>
                    <span className="wl-sec">{p.sector}</span>
                    <span className="wl-svc">Full Stack Engineering</span>
                    <span className="wl-pl">{p.platform}</span>
                    <span className="wl-yr mono tn">{String(p.index).padStart(2, '0')}</span>
                    <span className="wl-res">
                      <b className="tn">{p.countNum}</b>
                      <span className="mono">{p.countUnit}</span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Floating Hover Preview for Index View */}
            <div className="wl-prev" aria-hidden="true" ref={wlPrevRef}>
              {PROJECTS.map((p) => (
                <img key={p.slug} src={p.thumbSrc} alt="" loading="lazy" />
              ))}
            </div>

            {/* Empty State */}
            <div className="wx-empty" data-empty="" hidden={filteredList.length > 0}>
              <p>No projects match this filter yet.</p>
              <button type="button" className="btn" data-reset="" onClick={() => applyFilter('all')}>
                <span>Reset filter</span>
                <SlideArrows />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
