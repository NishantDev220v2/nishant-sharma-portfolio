import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

const LenisContext = createContext(null);

export function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const { pathname, hash } = useLocation();
  const [ldrDone, setLdrDone] = useState(() => {
    if (typeof document === 'undefined') return true;
    return !document.documentElement.classList.contains('ld');
  });

  // Track footer overlap (.over-ft) & home body class (.ah-home)
  useEffect(() => {
    const isHome = pathname === '/';
    document.body.classList.toggle('ah-home', isHome);
    if (!isHome) {
      document.body.classList.remove('ah-past');
    }
    document.body.classList.remove('menu-open');
  }, [pathname]);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      document.documentElement.classList.remove('ld');
      document.documentElement.classList.add('ldp');
      setLdrDone(true);
      window.__ldrDone = true;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    if (document.documentElement.classList.contains('ld')) {
      lenis.stop();
    } else {
      window.__ldrDone = true;
    }

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to top or hash target on route transitions
  useEffect(() => {
    const lenis = lenisRef.current;
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.1 });
          else el.scrollIntoView({ behavior: 'smooth' });
        }
        ScrollTrigger.refresh();
      });
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  // Observe all .rv elements on route changes so plain className="rv" sections always reveal cleanly
  useEffect(() => {
    if (!ldrDone) return;
    const els = Array.from(document.querySelectorAll('.rv:not(.in)'));
    if (!els.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    );
    els.forEach((el) => io.observe(el));

    // Also reveal any elements already above the fold immediately
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    });

    return () => io.disconnect();
  }, [pathname, ldrDone]);

  // Observe footer intersection for body.over-ft & .logo-bar.in-ft
  useEffect(() => {
    const ft = document.querySelector('footer.ft');
    if (!ft) return;
    const io = new IntersectionObserver(
      (entries) => {
        const over = entries[0]?.isIntersecting ?? false;
        document.body.classList.toggle('over-ft', over);
        const lb = document.getElementById('logo-bar');
        if (lb) lb.classList.toggle('in-ft', over);
      },
      { threshold: 0.06 }
    );
    io.observe(ft);
    return () => io.disconnect();
  }, [pathname]);

  const markLdrDone = useCallback(() => {
    setLdrDone(true);
    window.__ldrDone = true;
    try {
      sessionStorage.setItem('vl', '1');
    } catch (_) {}
    document.documentElement.classList.remove('ld');
    document.documentElement.classList.add('ldp');
    lenisRef.current?.start();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, options);
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' });
    } else if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    if (!document.documentElement.classList.contains('ld')) {
      lenisRef.current?.start();
    }
  }, []);

  const value = {
    lenisRef,
    ldrDone,
    markLdrDone,
    scrollTo,
    stopScroll,
    startScroll,
  };

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}
