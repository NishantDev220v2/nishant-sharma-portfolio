import React, { useEffect, useRef, useState } from 'react';
import { useLenis } from '../context/LenisContext';

/**
 * .ai-jaali — Carved sandstone lattice behind intro section with subtle pointer/scroll parallax (--jx / --jy)
 */
export function JaaliSvg() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e) => {
      const rx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 40;
      const ry = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 28;
      svg.style.setProperty('--jx', `${rx.toFixed(1)}px`);
      svg.style.setProperty('--jy', `${ry.toFixed(1)}px`);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <svg
      ref={svgRef}
      className="ai-jaali"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 384 320"
      preserveAspectRatio="none"
      style={{ '--jx': '0px', '--jy': '0px' }}
    >
      <defs>
        <pattern id="ai-jp" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            fillRule="evenodd"
            fill="#6b3511"
            d="M0 0H64V64H0ZM32 6L39.46 13.98L50.38 13.62L50.02 24.54L58 32L50.02 39.46L50.38 50.38L39.46 50.02L32 58L24.54 50.02L13.62 50.38L13.98 39.46L6 32L13.98 24.54L13.62 13.62L24.54 13.98ZM0 -14L14 0L0 14L-14 0ZM64 -14L78 0L64 14L50 0ZM0 50L14 64L0 78L-14 64ZM64 50L78 64L64 78L50 64Z"
          />
        </pattern>
        <radialGradient id="ai-jg" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#ffd59a" />
          <stop offset="1" stopColor="#ffd59a" stopOpacity=".35" />
        </radialGradient>
      </defs>
      <rect width="384" height="320" fill="url(#ai-jg)" opacity=".3" />
      <rect width="384" height="320" fill="url(#ai-jp)" opacity=".11" />
    </svg>
  );
}

/**
 * .ai-band / .ai-print — Repeating block-printed orange stamp divider (37 stars + diamonds)
 */
const BAND_STAMPS = Array.from({ length: 37 }, (_, i) => i * 34);

export function BandSvg() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`ai-band${on ? ' on' : ''}`} aria-hidden="true">
      <div className="wrap">
        <svg className="ai-print" aria-hidden="true" focusable="false" viewBox="0 0 1279 34">
          <g className="ai-ln">
            <path d="M0 .8H1279M0 33.2H1279" stroke="#9a2b12" strokeWidth="1.6" />
            <path d="M2 4H1279M2 30H1279" stroke="#ff4d1f" strokeWidth="1.9" strokeDasharray="0 4.6" strokeLinecap="round" />
          </g>
          <g>
            {BAND_STAMPS.map((dx, i) => (
              <g key={i} className="ai-st" style={{ '--st-i': i }} transform={`translate(${dx}, 0)`}>
                <path
                  d="M27.5 5.8L30.33 10.16L35.42 9.08L34.34 14.17L38.7 17L34.34 19.83L35.42 24.92L30.33 23.84L27.5 28.2L24.67 23.84L19.58 24.92L20.66 19.83L16.3 17L20.66 14.17L19.58 9.08L24.67 10.16Z"
                  fill="#ff4d1f"
                />
                <circle cx="27.5" cy="17" r="4.1" fill="#f4f2ee" />
                <circle cx="28" cy="17.4" r="1.8" fill="#9a2b12" />
                {i > 0 && <path d="M10.5 11.2L13.8 17L10.5 22.8L7.2 17Z" fill="#9a2b12" />}
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * .ai-kolam — Continuous single-stroke kolam threshold drawing over 7x5 pulli dot grid
 */
const KOLAM_DOTS = [];
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 7; c++) {
    KOLAM_DOTS.push({ cx: 28 + c * 24, cy: 28 + r * 24 });
  }
}

export function KolamSvg() {
  const pathRef = useRef(null);
  const svgRef = useRef(null);
  const { ldrDone } = useLenis() || { ldrDone: true };

  useEffect(() => {
    if (!ldrDone) return;
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;

    const len = 2474;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0';
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.19, 1, .22, 1)';
          path.style.strokeDashoffset = '0';
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    path.style.strokeDasharray = `${len}, ${len}`;
    path.style.strokeDashoffset = `${len}`;
    io.observe(svg);
    return () => io.disconnect();
  }, [ldrDone]);

  return (
    <svg ref={svgRef} className="ai-kolam" aria-hidden="true" focusable="false" viewBox="0 0 200 152">
      <g fill="#1d0902" opacity=".55">
        {KOLAM_DOTS.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r="1.7" />
        ))}
      </g>
      <path
        ref={pathRef}
        className="ai-kl"
        d="M40 28Q43.96 36.04 52 40Q60.04 43.96 64 52Q67.96 60.04 76 64Q84.04 67.96 88 76Q91.96 84.04 100 88Q108.04 91.96 112 100Q115.96 108.04 124 112Q132.04 115.96 136 124C144.27 140.79 151.73 140.79 160 124Q163.96 115.96 172 112C188.79 103.73 188.79 96.27 172 88Q163.96 84.04 160 76Q156.04 67.96 148 64Q139.96 60.04 136 52Q132.04 43.96 124 40Q115.96 36.04 112 28C103.73 11.21 96.27 11.21 88 28Q84.04 36.04 76 40Q67.96 43.96 64 52Q60.04 60.04 52 64Q43.96 67.96 40 76Q36.04 84.04 28 88C11.21 96.27 11.21 103.73 28 112Q36.04 115.96 40 124C48.27 140.79 55.73 140.79 64 124Q67.96 115.96 76 112Q84.04 108.04 88 100Q91.96 91.96 100 88Q108.04 84.04 112 76Q115.96 67.96 124 64Q132.04 60.04 136 52Q139.96 43.96 148 40Q156.04 36.04 160 28C168.27 11.21 192.27 11.21 184 28Q180.04 36.04 172 40Q163.96 43.96 160 52Q156.04 60.04 148 64Q139.96 67.96 136 76Q132.04 84.04 124 88Q115.96 91.96 112 100Q108.04 108.04 100 112Q91.96 115.96 88 124C79.73 140.79 72.27 140.79 64 124Q60.04 115.96 52 112Q43.96 108.04 40 100Q36.04 91.96 28 88C11.21 79.73 11.21 72.27 28 64Q36.04 60.04 40 52Q43.96 43.96 52 40Q60.04 36.04 64 28C72.27 11.21 79.73 11.21 88 28Q91.96 36.04 100 40Q108.04 43.96 112 52Q115.96 60.04 124 64Q132.04 67.96 136 76Q139.96 84.04 148 88Q156.04 91.96 160 100Q163.96 108.04 172 112C188.79 120.27 188.79 144.27 172 136Q163.96 132.04 160 124Q156.04 115.96 148 112Q139.96 108.04 136 100Q132.04 91.96 124 88Q115.96 84.04 112 76Q108.04 67.96 100 64Q91.96 60.04 88 52Q84.04 43.96 76 40Q67.96 36.04 64 28C55.73 11.21 48.27 11.21 40 28Q36.04 36.04 28 40C11.21 48.27 11.21 55.73 28 64Q36.04 67.96 40 76Q43.96 84.04 52 88Q60.04 91.96 64 100Q67.96 108.04 76 112Q84.04 115.96 88 124C96.27 140.79 103.73 140.79 112 124Q115.96 115.96 124 112Q132.04 108.04 136 100Q139.96 91.96 148 88Q156.04 84.04 160 76Q163.96 67.96 172 64C188.79 55.73 188.79 48.27 172 40Q163.96 36.04 160 28C151.73 11.21 144.27 11.21 136 28Q132.04 36.04 124 40Q115.96 43.96 112 52Q108.04 60.04 100 64Q91.96 67.96 88 76Q84.04 84.04 76 88Q67.96 91.96 64 100Q60.04 108.04 52 112Q43.96 115.96 40 124C31.73 140.79 7.73 140.79 16 124Q19.96 115.96 28 112Q36.04 108.04 40 100Q43.96 91.96 52 88Q60.04 84.04 64 76Q67.96 67.96 76 64Q84.04 60.04 88 52Q91.96 43.96 100 40Q108.04 36.04 112 28C120.27 11.21 127.73 11.21 136 28Q139.96 36.04 148 40Q156.04 43.96 160 52Q163.96 60.04 172 64C188.79 72.27 188.79 79.73 172 88Q163.96 91.96 160 100Q156.04 108.04 148 112Q139.96 115.96 136 124C127.73 140.79 120.27 140.79 112 124Q108.04 115.96 100 112Q91.96 108.04 88 100Q84.04 91.96 76 88Q67.96 84.04 64 76Q60.04 67.96 52 64Q43.96 60.04 40 52Q36.04 43.96 28 40C11.21 31.73 11.21 7.73 28 16Q36.04 19.96 40 28"
        fill="none"
        stroke="#ff4d1f"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: '2474, 2474', strokeDashoffset: 2474 }}
      />
    </svg>
  );
}

/**
 * .ai-kite — Patang (paper kite) floating gently behind `.me` about band
 */
export function KiteSvg() {
  const kiteRef = useRef(null);
  const tailRef = useRef(null);
  const threadRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) * 0.001;
      const sx = 1228 + Math.sin(t * 0.7) * 8;
      const sy = 69 + Math.cos(t * 0.9) * 5;
      const rot = Math.sin(t * 0.8) * 6;
      const tailRot = Math.cos(t * 1.4) * 14;
      if (kiteRef.current) {
        kiteRef.current.setAttribute('transform', `translate(${sx.toFixed(2)} ${sy.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(1.05)`);
      }
      if (tailRef.current) {
        tailRef.current.setAttribute('transform', `rotate(${tailRot.toFixed(2)} 0 31)`);
      }
      if (threadRef.current) {
        threadRef.current.setAttribute('d', `M${sx.toFixed(2)} ${(sy + 6).toFixed(2)}Q1285.72 229.26 1343 311.91`);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg className="ai-kite" aria-hidden="true" focusable="false" viewBox="0 0 1339 766.5">
      <path
        ref={threadRef}
        className="ai-th"
        fill="none"
        stroke="#c2410c"
        strokeWidth="1"
        opacity="0.55"
        d="M1228.45 75.22Q1285.72 229.26 1343 311.91"
      />
      <g ref={kiteRef} className="ai-kt" transform="translate(1227.94 68.94) rotate(-4.61) scale(1.05)" opacity="1">
        <g ref={tailRef} className="ai-tail" transform="rotate(13.88 0 31)">
          <path d="M0 31 L-7 45 L0 42 L7 45Z" fill="#f5b01e" />
        </g>
        <path d="M0-30 L27 0 L0 32 L-27 0Z" fill="#f4730f" />
        <path d="M0-30 L0 32 L-27 0Z" fill="#ff4d1f" />
        <circle cy="1" r="8.5" fill="#fdd04b" />
        <circle cy="1" r="3" fill="#ff4d1f" />
        <path d="M0-30V32" stroke="#6b260c" strokeWidth=".9" />
        <path d="M-27 0Q0-17 27 0" fill="none" stroke="#6b260c" strokeWidth=".9" />
      </g>
    </svg>
  );
}

/**
 * .ai-well — Architectural stepwell geometry inside Closing CTA card
 */
const WELL_PATHS = Array.from({ length: 24 }, (_, idx) => {
  const y0 = -161 + idx * 21;
  let d = `M0 ${y0}`;
  for (let i = 1; i <= 26; i++) {
    d += `H${i * 10}V${y0 + i * 7}`;
  }
  for (let i = 25; i >= 0; i--) {
    d += `V${y0 + i * 7}H${520 - i * 10}`;
  }
  return {
    d,
    accent: idx % 4 === 3,
  };
});

export function StepwellSvg() {
  return (
    <svg className="ai-well" aria-hidden="true" focusable="false" viewBox="0 0 520 340" preserveAspectRatio="xMaxYMax slice">
      <g fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {WELL_PATHS.map((p, i) => (
          <path key={i} d={p.d} pathLength="1" className={p.accent ? 'ai-wl ai-wa' : 'ai-wl'} />
        ))}
      </g>
    </svg>
  );
}
