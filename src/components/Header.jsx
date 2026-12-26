import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SERVICES_LIST, SITE_INFO } from '../data/siteData';
import { SlideArrows } from './Reveal';
import { useLenis } from '../context/LenisContext';

export default function Header() {
  const { pathname } = useLocation();
  const { stopScroll, startScroll } = useLenis();

  const [ddOpen, setDdOpen] = useState(false);
  const [ddActiveIdx, setDdActiveIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobSvcOpen, setMobSvcOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);

  const ddCloseTimer = useRef(null);
  const ddRef = useRef(null);
  const lastY = useRef(0);

  // Close dropdown & mobile menu on route change
  useEffect(() => {
    setDdOpen(false);
    setMenuOpen(false);
    setMobSvcOpen(false);
    document.body.classList.remove('menu-open');
    startScroll();
  }, [pathname, startScroll]);

  // Body class & scroll lock when mobile menu toggles
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (menuOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen, stopScroll, startScroll]);

  // Escape key closes desktop dropdown & mobile menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDdOpen(false);
        setMenuOpen(false);
      }
    };
    const onDocClick = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) {
        setDdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onDocClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  // Track scroll for .hd.solid and .hd.away / .logo-bar.away
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const isHome = pathname === '/';
      const pastThreshold = isHome ? window.innerHeight * 0.85 : 140;
      if (menuOpen || ddOpen) {
        setAway(false);
      } else if (y > pastThreshold && y - lastY.current > 8) {
        setAway(true);
      } else if (lastY.current - y > 6 || y < 80) {
        setAway(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname, menuOpen, ddOpen]);

  const openDd = () => {
    if (ddCloseTimer.current) clearTimeout(ddCloseTimer.current);
    setDdOpen(true);
  };

  const scheduleCloseDd = () => {
    if (ddCloseTimer.current) clearTimeout(ddCloseTimer.current);
    ddCloseTimer.current = setTimeout(() => setDdOpen(false), 160);
  };

  const activeService = SERVICES_LIST[ddActiveIdx] || SERVICES_LIST[0];

  const isCurrent = (prefix) => {
    if (prefix === '/works/') return pathname.startsWith('/works');
    return pathname.startsWith(prefix);
  };

  return (
    <>
      <div id="logo-bar" className={`logo-bar${away ? ' away' : ''}`}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Nishant Sharma — Home">
            Nishant<sup>®</sup>
          </Link>
        </div>
      </div>

      <header className={`hd${solid ? ' solid' : ''}${away ? ' away' : ''}`}>
        <div className="wrap hd-in">
          <span className="logo-slot" aria-hidden="true" />
          <div className="hd-meta">
            <span className="small">
              <b>Full Stack Developer</b> — MERN · Java / Spring Boot · Next.js
            </span>
            <span className="small">
              <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            </span>
          </div>

          <nav className="nav" aria-label="Main navigation">
            <Link to="/works/" aria-current={isCurrent('/works/') ? 'page' : undefined}>
              Works
            </Link>

            <div
              ref={ddRef}
              className={`dd${ddOpen ? ' open' : ''}`}
              onMouseEnter={openDd}
              onMouseLeave={scheduleCloseDd}
            >
              <button
                type="button"
                aria-expanded={ddOpen}
                aria-haspopup="true"
                onClick={() => setDdOpen((o) => !o)}
              >
                Services
                <svg className="chev" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 3.5 5 6.5 8 3.5" />
                </svg>
              </button>

              <div className="dd-p" role="menu">
                <div className="dd-list">
                  {SERVICES_LIST.map((svc, idx) => (
                    <Link
                      key={svc.id}
                      to={`/services/#${svc.id}`}
                      className={idx === ddActiveIdx ? 'on' : ''}
                      onMouseEnter={() => setDdActiveIdx(idx)}
                      onFocus={() => setDdActiveIdx(idx)}
                      onClick={() => setDdOpen(false)}
                    >
                      <span className="dd-k mono tn">{svc.num}</span>
                      <span className="dd-t">
                        <b>{svc.title}</b>
                        <span>{svc.shortDesc}</span>
                      </span>
                      <span className="dd-ar" aria-hidden="true">
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                        </svg>
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                        </svg>
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="dd-side">
                  <div className="dd-img">
                    {SERVICES_LIST.map((svc, idx) => (
                      <img
                        key={svc.id}
                        src={svc.img}
                        alt=""
                        loading="lazy"
                        className={idx === ddActiveIdx ? 'on' : ''}
                      />
                    ))}
                  </div>
                  <div className="dd-foot">
                    <span className="mono">{activeService.timingShort}</span>
                    <Link className="tl" to="/services/" onClick={() => setDdOpen(false)}>
                      All services
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/about/" aria-current={isCurrent('/about/') ? 'page' : undefined}>
              About
            </Link>
            <Link to="/contact/" aria-current={isCurrent('/contact/') ? 'page' : undefined}>
              Contact
            </Link>
          </nav>

          <Link className="btn acc" to="/contact/">
            <span>Start a project</span>
            <SlideArrows />
          </Link>

          <button
            type="button"
            className="burger"
            aria-expanded={menuOpen}
            aria-controls="mnav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <div id="mnav" className={`mnav${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mn-list" aria-label="Mobile menu">
          <Link
            className="mn-l"
            to="/works/"
            style={{ '--i': 0 }}
            aria-current={isCurrent('/works/') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mn-t">
              <span>Works</span>
            </span>
            <sup className="tn">8</sup>
          </Link>

          <div className={`mn-g${mobSvcOpen ? ' on' : ''}`}>
            <button
              type="button"
              className="mn-l"
              style={{ '--i': 1 }}
              aria-expanded={mobSvcOpen}
              onClick={() => setMobSvcOpen((v) => !v)}
            >
              <span className="mn-t">
                <span>Services</span>
              </span>
              <sup className="tn">5</sup>
              <span className="mn-pl" aria-hidden="true" />
            </button>
            <div className="mn-sub">
              <div>
                {SERVICES_LIST.map((svc) => (
                  <Link key={svc.id} to={`/services/#${svc.id}`} onClick={() => setMenuOpen(false)}>
                    <img src={svc.img} alt="" loading="lazy" />
                    <span>{svc.title}</span>
                    <span className="mn-ar" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
                      </svg>
                    </span>
                  </Link>
                ))}
                <Link className="mn-all" to="/services/" onClick={() => setMenuOpen(false)}>
                  All services
                </Link>
              </div>
            </div>
          </div>

          <Link
            className="mn-l"
            to="/about/"
            style={{ '--i': 2 }}
            aria-current={isCurrent('/about/') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mn-t">
              <span>About</span>
            </span>
          </Link>

          <Link
            className="mn-l"
            to="/contact/"
            style={{ '--i': 3 }}
            aria-current={isCurrent('/contact/') ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mn-t">
              <span>Contact</span>
            </span>
          </Link>
        </nav>

        <div className="mn-foot">
          <Link className="btn acc" to="/contact/" onClick={() => setMenuOpen(false)}>
            <span>Start a project</span>
            <SlideArrows />
          </Link>

          <div className="mn-meta">
            <div>
              <span className="mono">Say hello</span>
              <p>
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              </p>
            </div>
            <div>
              <span className="mono">Follow</span>
              <p>
                <a href={SITE_INFO.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>

          <p className="mn-bk">
            <span className="live" />
            {SITE_INFO.availabilityShort}
          </p>
        </div>
      </div>
    </>
  );
}
