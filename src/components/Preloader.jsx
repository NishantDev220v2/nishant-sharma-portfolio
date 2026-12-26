import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLenis } from '../context/LenisContext';

const WORDS = ['REACT', 'NEXT.JS', 'MERN', 'AI'];
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NAME = 'Nishant';

export default function Preloader() {
  const { markLdrDone } = useLenis();
  const [active, setActive] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('ld');
  });
  const [topWord, setTopWord] = useState('DESIGN');
  const [pctText, setPctText] = useState('000');

  const ldrRef = useRef(null);
  const barRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const ldr = ldrRef.current;
    const bar = barRef.current;
    const nameEl = nameRef.current;
    if (!ldr || !nameEl) return;

    const letters = Array.from(nameEl.querySelectorAll('span'));
    let scrambleInterval = null;
    let wordInterval = null;
    let wordIdx = 0;
    let cancelled = false;
    let started = false;
    let ctx = null;

    const scrambleTo = (target) => {
      if (scrambleInterval) clearInterval(scrambleInterval);
      let iter = 0;
      scrambleInterval = setInterval(() => {
        if (cancelled) return;
        const out = target
          .split('')
          .map((ch, idx) => (idx < iter ? target[idx] : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join('');
        setTopWord(out);
        iter += 0.45;
        if (iter >= target.length) {
          clearInterval(scrambleInterval);
          setTopWord(target);
        }
      }, 30);
    };

    const runSequence = () => {
      if (cancelled || started) return;
      started = true;

      ctx = gsap.context(() => {
        gsap.fromTo(
          letters,
          { y: '105%' },
          { y: 0, duration: 0.85, ease: 'expo.out', stagger: 0.04 }
        );

        scrambleTo(WORDS[0]);
        wordInterval = setInterval(() => {
          wordIdx = (wordIdx + 1) % WORDS.length;
          scrambleTo(WORDS[wordIdx]);
        }, 420);

        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          duration: 1.85,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (cancelled) return;
            const p = state.p;
            setPctText(String(Math.round(p * 100)).padStart(3, '0'));
            if (bar) bar.style.transform = `scaleX(${p})`;
            const len = letters.length;
            letters.forEach((sp, i) => {
              const fill = Math.max(0, Math.min(1, p * (len + 1.5) - i));
              sp.style.fontWeight = String(100 + 20 * Math.round((460 * fill) / 20));
            });
          },
          onComplete: () => {
            if (cancelled) return;
            if (wordInterval) clearInterval(wordInterval);
            if (scrambleInterval) clearInterval(scrambleInterval);
            setTopWord('READY');
            setPctText('100');
            if (bar) bar.style.transform = 'scaleX(1)';
            letters.forEach((sp) => {
              sp.style.fontWeight = '560';
            });

            const main = document.getElementById('main');
            const tl = gsap.timeline({
              delay: 0.18,
              onStart: () => {
                markLdrDone();
              },
              onComplete: () => {
                if (!cancelled) setActive(false);
              },
            });

            tl.to(
              ldr,
              {
                yPercent: -100,
                clipPath: 'inset(0 0 0 0 round 0 0 48px 48px)',
                duration: 0.85,
                ease: 'expo.inOut',
              },
              0
            );

            if (main) {
              tl.fromTo(
                main,
                { y: window.innerHeight * 0.12 },
                { y: 0, duration: 0.85, ease: 'expo.out', clearProps: 'transform' },
                0.04
              );
            }
          },
        });
      });
    };

    const timer = setTimeout(runSequence, 140);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        clearTimeout(timer);
        runSequence();
      });
    }

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (wordInterval) clearInterval(wordInterval);
      if (scrambleInterval) clearInterval(scrambleInterval);
      if (ctx) ctx.revert();
    };
  }, [active, markLdrDone]);

  if (!active) return null;

  return (
    <div className="ldr" ref={ldrRef} aria-hidden="true">
      <div className="ldr-top mono">
        <span className="ldr-w">
          <i />
          <b>{topWord}</b>
        </span>
        <span className="ldr-n tn">{pctText}</span>
      </div>
      <div className="ldr-bot">
        <div className="ldr-bar">
          <i ref={barRef} />
        </div>
        <div className="ldr-word ok" ref={nameRef}>
          {NAME.split('').map((ch, i) => (
            <span key={i}>{ch}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
