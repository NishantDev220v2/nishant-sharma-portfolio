import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import { BandSvg, JaaliSvg, KolamSvg } from '../components/CulturalMotifs';
import { Reveal, SlideArrows, WordReveal } from '../components/Reveal';
import ClosingCTA from '../components/ClosingCTA';
import {
  HOME_FAQS,
  HOME_SELECTED_WORKS,
  PLATFORMS,
  PROCESS_BENTO,
  RESUME_ITEMS,
  RESUME_SKILL_GROUPS,
  RESUME_TOOLS,
  SERVICES_LIST,
  SITE_INFO,
  TRAIL_IMAGES,
} from '../data/siteData';

export default function HomePage() {
  const [activeSvc, setActiveSvc] = useState(0);
  const [prevSvc, setPrevSvc] = useState(-1);
  const [hoverSvc, setHoverSvc] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const trailSectionRef = useRef(null);
  const worksRef = useRef(null);
  const ixRef = useRef(null);
  const ixHlRef = useRef(null);
  const floatPrevRef = useRef(null);
  const bentoRef = useRef(null);
  const cvListRef = useRef(null);
  const cvProgRef = useRef(null);
  const [cvActiveIdx, setCvActiveIdx] = useState(0);

  const svcEngagedRef = useRef(false);
  const activeSvcRef = useRef(0);

  useEffect(() => {
    document.title = 'Nishant Sharma — Full Stack Developer (MERN & Java / Spring Boot)';
  }, []);

  // Mouse pointer image trail inside .intro
  useEffect(() => {
    const section = trailSectionRef.current;
    if (!section) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const imgs = Array.from(section.querySelectorAll('.trail img'));
    if (!imgs.length) return;

    gsap.set(imgs, { opacity: 0, scale: 0.6 });
    let count = 0;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (Math.hypot(x - lastX, y - lastY) < 110) return;
      lastX = x;
      lastY = y;

      const img = imgs[count++ % imgs.length];
      const w = img.offsetWidth;
      const h = img.offsetHeight;
      gsap.killTweensOf(img);
      gsap.set(img, {
        x: x - w / 2,
        y: y - h / 2,
        opacity: 1,
        scale: 0.6,
        rotate: gsap.utils.random(-8, 8),
        zIndex: count,
      });
      gsap
        .timeline()
        .to(img, { scale: 1, duration: 0.5, ease: 'expo.out' })
        .to(img, { opacity: 0, scale: 0.85, y: '+=40', duration: 0.7, ease: 'power2.in' }, 0.55);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      section.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(imgs);
    };
  }, []);

  // Selected work sticky stacking scale + dim & Process bento batch reveal
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1001px)', () => {
      const cards = gsap.utils.toArray('.wkc', worksRef.current);
      cards.forEach((card, idx) => {
        const next = cards[idx + 1];
        if (!next) return;
        const st = {
          trigger: next,
          start: 'top bottom',
          end: 'top 96px',
          scrub: true,
        };
        const inner = card.querySelector('.wkc-in');
        const dim = card.querySelector('.wkc-dim');
        if (inner) gsap.to(inner, { scale: 0.93, ease: 'none', scrollTrigger: st });
        if (dim) gsap.to(dim, { opacity: 0.55, ease: 'none', scrollTrigger: { ...st } });
      });
    });

    const ctx = gsap.context(() => {
      const bento = bentoRef.current;
      if (bento) {
        const items = bento.querySelectorAll('.b2');
        gsap.set(items, { opacity: 0, y: 40 });
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: 'expo.out',
              stagger: 0.08,
            }),
        });
      }

      // Single-scroll pinned résumé progress bar + staggered row reveal
      const cvList = cvListRef.current;
      const cvProg = cvProgRef.current;
      if (cvList) {
        const rows = Array.from(cvList.querySelectorAll(':scope > div'));
        if (cvProg) {
          gsap.fromTo(
            cvProg,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: cvList,
                start: 'top 65%',
                end: 'bottom 70%',
                scrub: true,
              },
            }
          );
        }

        rows.forEach((row, idx) => {
          gsap.fromTo(
            row,
            { y: 26, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                once: true,
              },
            }
          );

          ScrollTrigger.create({
            trigger: row,
            start: 'top 58%',
            end: 'bottom 58%',
            onToggle: (self) => {
              if (self.isActive) setCvActiveIdx(idx);
            },
          });
        });
      }
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Sliding dark bar (.ix-hl) & floating velocity-tilted preview (.prev) in Services section
  useEffect(() => {
    const ix = ixRef.current;
    const hl = ixHlRef.current;
    const prev = floatPrevRef.current;
    if (!ix || !hl) return;

    const onResize = () => {
      if (!svcEngagedRef.current) return;
      const rows = ix.querySelectorAll('.ix-r');
      const row = rows[activeSvcRef.current];
      if (row) {
        gsap.set(hl, { y: row.offsetTop, height: row.offsetHeight });
      }
    };
    window.addEventListener('resize', onResize);

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prev || !fine || reduced) {
      return () => window.removeEventListener('resize', onResize);
    }

    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let inside = false;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onEnter = (e) => {
      px = mx = e.clientX;
      py = my = e.clientY;
      inside = true;
      prev.classList.add('on');
    };
    const onLeave = () => {
      inside = false;
      prev.classList.remove('on');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    ix.addEventListener('pointerenter', onEnter);
    ix.addEventListener('pointerleave', onLeave);

    const tick = () => {
      if (!inside && getComputedStyle(prev).opacity === '0') return;
      const dx = mx - px;
      px += dx * 0.14;
      py += (my - py) * 0.14;
      prev.style.transform = `translate3d(${(px + 40).toFixed(1)}px, ${(py - prev.offsetHeight / 2).toFixed(1)}px, 0) rotate(${gsap.utils.clamp(-8, 8, dx * 0.05).toFixed(2)}deg)`;
    };
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      ix.removeEventListener('pointerenter', onEnter);
      ix.removeEventListener('pointerleave', onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  const activateServiceRow = (idx) => {
    const ix = ixRef.current;
    const hl = ixHlRef.current;
    if (!ix || !hl) return;

    if (idx !== activeSvcRef.current) {
      setPrevSvc(activeSvcRef.current);
      setActiveSvc(idx);
      activeSvcRef.current = idx;
    }
    setHoverSvc(true);

    const row = ix.querySelectorAll('.ix-r')[idx];
    if (!row) return;
    const engaged = svcEngagedRef.current;
    gsap.to(hl, {
      y: row.offsetTop,
      height: row.offsetHeight,
      opacity: 1,
      duration: engaged ? 0.55 : 0.01,
      ease: 'expo.out',
      overwrite: true,
    });
    if (!engaged) {
      gsap.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
    }
    svcEngagedRef.current = true;
  };

  const leaveServiceList = () => {
    svcEngagedRef.current = false;
    setHoverSvc(false);
    if (ixHlRef.current) {
      gsap.to(ixHlRef.current, { opacity: 0, duration: 0.4, ease: 'power2.out', overwrite: true });
    }
  };

  return (
    <>
      <Hero />

      {/* Section 2: Intro + Jaali + Pointer Trail + Platform Bar */}
      <section className="intro" data-trail="" ref={trailSectionRef}>
        <JaaliSvg />

        <div className="trail" aria-hidden="true">
          {TRAIL_IMAGES.map((src, idx) => (
            <img key={idx} src={src} alt="" loading="lazy" />
          ))}
        </div>

        <div className="wrap">
          <h2 className="stmt rv">
            Scalable MERN, Next.js &amp; Java / Spring Boot applications{' '}
            <span className="dim2">with Microservices, Kafka, Cloud &amp; AI-powered automation.</span>
          </h2>

          <div className="plats rv" aria-label="Core engineering areas">
            {PLATFORMS.map((p) => (
              <Link key={p.key} to={`/works/?filter=${p.key}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={p.icon} />
                </svg>
                {p.label}
                <span>
                  {p.count}
                  {p.suffix ? <i>{p.suffix}</i> : null}
                </span>
              </Link>
            ))}
          </div>

          <div className="cols">
            <Reveal>
              <h3>{SITE_INFO.experience} years of production builds</h3>
              <p>
                Delivered 7+ end-to-end projects across product, gaming, visa processing, construction project
                management, and event management domains.
              </p>
            </Reveal>
            <Reveal>
              <h3>AI-accelerated engineering</h3>
              <p>
                Implemented in-app AI personas for prompt-driven automation and used Cursor AI, Copilot, and SonarCloud
                AI to speed up delivery by up to 400%.
              </p>
            </Reveal>
            <Reveal>
              <h3>Enterprise speed &amp; quality</h3>
              <p>
                Next.js SSR/SSG/ISR, Core Web Vitals, MongoDB indexing, JWT/RBAC security, and CI/CD pipelines built
                for 99% defect-free releases.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Selected Work (7 sticky stacking cards) */}
      <section className="works" id="works" ref={worksRef}>
        <div className="wrap shead">
          <WordReveal
            as="h2"
            id="wk-h"
            className="h2"
            lines={[[{ text: 'Selected' }, { text: 'work', sup: '8' }]]}
          />
          <div className="r rv">
            <p>Four live production apps plus four enterprise systems from my work experience.</p>
            <Link className="btn" to="/works/">
              <span>View all 8</span>
              <SlideArrows />
            </Link>
          </div>
        </div>

        <div className="wrap">
          {HOME_SELECTED_WORKS.map((w) => (
            <article key={w.slug} className={`wkc${w.fit ? ' wkc--fit' : ''}`}>
              <div className="wkc-in">
                <div className="wkc-dim" aria-hidden="true" />
                <div className="wkc-tx">
                  <div>
                    <div className="wkc-top">
                      <span className="mono tn">{w.num}</span>
                      <span className="mono">{w.platform}</span>
                    </div>
                    <h3>{w.title}</h3>
                    <p className="wkc-sec mono">{w.subtitle}</p>
                    <p className="wkc-desc">{w.desc}</p>
                    <ul className="wkc-tags">
                      {w.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="wkc-bot">
                    {w.liveUrl ? (
                      <a
                        className="wkc-res"
                        href={w.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cur="Open site"
                        aria-label={`Open ${w.title} live website (${w.metricLabel})`}
                        style={{ display: 'inline-block', cursor: 'pointer', textDecoration: 'none' }}
                      >
                        <b className="tn">{w.metric} ↗</b>
                        <span
                          className="mono"
                          style={{
                            textDecoration: 'underline',
                            textUnderlineOffset: '3px',
                            textDecorationColor: 'rgba(255,255,255,.35)',
                            color: 'rgba(255,255,255,.82)',
                          }}
                        >
                          {w.metricLabel}
                        </span>
                      </a>
                    ) : (
                      <div className="wkc-res">
                        <b className="tn">{w.metric}</b>
                        <span className="mono">{w.metricLabel}</span>
                      </div>
                    )}
                    <Link className="btn acc" to={`/works/${w.slug}/`} data-cur="View case">
                      <span>View case</span>
                      <SlideArrows />
                    </Link>
                  </div>
                </div>

                <Link className="wkc-img" to={`/works/${w.slug}/`} data-cur="View case" tabIndex={-1} aria-hidden="true">
                  <img
                    src={w.src}
                    srcSet={w.srcSet}
                    sizes="(max-width: 900px) 100vw, 55vw"
                    alt=""
                    loading="lazy"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BandSvg />

      {/* Section 4: Five Services with sliding dark bar + sticky dock + floating preview */}
      <section className="svc" id="services" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="shead">
            <WordReveal as="h2" id="svc-h" className="h2" lines={[['Five areas of engineering']]} />
          </div>

          <div className="ix-wrap">
            <div className="ix" data-ix="" ref={ixRef} onPointerLeave={leaveServiceList}>
              <div className="ix-hl" aria-hidden="true" ref={ixHlRef} />
              {SERVICES_LIST.map((svc, idx) => (
                <Link
                  key={svc.id}
                  to={`/services/#${svc.id}`}
                  className={`ix-r${hoverSvc && activeSvc === idx ? ' act' : ''}`}
                  data-i={idx}
                  onPointerEnter={() => window.innerWidth > 900 && activateServiceRow(idx)}
                  onFocus={() => activateServiceRow(idx)}
                >
                  <img className="th" src={svc.img} alt="" loading="lazy" />
                  <span className="k tn">
                    {svc.num}
                    <span className="ai-dv" aria-hidden="true">
                      {svc.dv}
                    </span>
                  </span>
                  <h3>{svc.title}</h3>
                  <p>{svc.shortDesc}</p>
                  <span className="ar" aria-hidden="true">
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

            <div className="dock" aria-hidden="true">
              {SERVICES_LIST.map((svc, idx) => (
                <img
                  key={svc.id}
                  src={svc.img}
                  alt=""
                  loading="lazy"
                  className={idx === activeSvc ? 'on' : idx === prevSvc ? 'was' : ''}
                />
              ))}
              <span className="mono" data-dock-n="">
                {String(activeSvc + 1).padStart(2, '0')} / {String(SERVICES_LIST.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        <div className="prev" ref={floatPrevRef} aria-hidden="true">
          {SERVICES_LIST.map((svc, idx) => (
            <img key={svc.id} src={svc.img} alt="" className={idx === activeSvc ? 'on' : ''} />
          ))}
        </div>
      </section>

      {/* Section 5: Process Bento2 + Devanagari Numerals + Kolam */}
      <section className="proc">
        <div className="wrap shead">
          <WordReveal as="h2" className="h2" lines={[['How I build & ship']]} />
          <div className="r rv">
            <p>From schema and API architecture to responsive React/Next.js UI, AI workflows, and CI/CD deployment.</p>
          </div>
        </div>

        <div className="wrap bento2" data-bento="" ref={bentoRef}>
          {PROCESS_BENTO.map((card) => (
            <article key={card.num} className={card.cls}>
              {card.img && <img src={card.img} alt="" loading="lazy" />}
              {card.hasKolam && <KolamSvg />}
              <span className="mono tn b2-m">
                {card.num}{' '}
                <span className="ai-dv" aria-hidden="true">
                  {card.dv}
                </span>
                <span>{card.week}</span>
              </span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 7: My Résumé — sticky left card (80vh), unified smooth page scroll with GSAP animations */}
      <section className="cv" id="resume" aria-labelledby="cv-h">
        <style>{`
          @media (min-width: 901px) {
            #resume .cv-in {
              align-items: start;
            }
            #resume .cv-card {
              height: min(80vh, 650px);
              position: sticky;
              top: 100px;
              gap: 24px;
            }
            #resume .cv-role {
              font-size: clamp(1.45rem, 0.9rem + 1.1vw, 2.05rem);
              line-height: 1.14;
              max-width: 22ch;
            }
          }
          #resume .cv-prog {
            height: 2px;
            width: 100%;
            background: rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            overflow: hidden;
          }
          #resume .cv-prog > i {
            display: block;
            height: 100%;
            width: 100%;
            background: var(--acc);
            transform-origin: 0 50%;
            transform: scaleX(0);
          }
          #resume .cv-list > div {
            transition: border-color 0.4s var(--ease);
          }
          #resume .cv-list > div.is-active {
            border-bottom-color: var(--acc);
          }
          #resume .cv-list > div.is-active dt {
            color: var(--acc);
          }
        `}</style>
        <div className="wrap shead">
          <WordReveal as="h2" id="cv-h" className="h2" lines={[['Experience & résumé']]} />
          <div className="r rv">
            <p>Work history, education, certifications, and full-stack technical skills.</p>
          </div>
        </div>

        <div className="wrap cv-in">
          <div className="cv-card rv">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <p className="mono">{SITE_INFO.fullName}</p>
                <span className="mono tn" style={{ color: 'rgba(255,255,255,.55)' }}>
                  {String(cvActiveIdx + 1).padStart(2, '0')} / {String(RESUME_ITEMS.length + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="cv-role">
                Full Stack Developer with {SITE_INFO.experienceFull} experience ({SITE_INFO.fullTimeExperience} full-time) delivering MERN, Next.js, Java / Spring Boot microservices &amp; AI automation.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div className="cv-prog" aria-hidden="true">
                <i ref={cvProgRef} />
              </div>
              <div className="cv-act">
                <a
                  className="btn acc"
                  href="/nishant-sharma-cv.pdf"
                  download="Nishant-Sharma-CV.pdf"
                >
                  <span>Download CV</span>
                  <SlideArrows />
                </a>
                <a
                  className="tl"
                  href="/nishant-sharma-cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View PDF in browser
                </a>
              </div>
              <p className="mono cv-meta">
                {SITE_INFO.location} · {SITE_INFO.phoneDisplay}
              </p>
            </div>
          </div>

          <dl className="cv-list" ref={cvListRef}>
            {RESUME_ITEMS.map((item, idx) => (
              <div key={item.title} className={cvActiveIdx === idx ? 'is-active' : undefined}>
                <dt className="mono">{item.label}</dt>
                <dd>
                  <b>{item.title}</b>
                  <span className="mono">{item.period}</span>
                  <p>{item.desc}</p>
                </dd>
              </div>
            ))}
            <div className={cvActiveIdx === RESUME_ITEMS.length ? 'is-active' : undefined}>
              <dt className="mono">Skills</dt>
              <dd>
                {RESUME_SKILL_GROUPS.map((grp) => (
                  <p key={grp.group} style={{ marginBottom: '8px' }}>
                    <b>{grp.group}:</b> {grp.items.join(', ')}
                  </p>
                ))}
                <ul className="cv-tools" style={{ marginTop: '14px' }}>
                  {RESUME_TOOLS.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <BandSvg />

      {/* Section 8: FAQ Single-Open Accordion */}
      <section className="faq" aria-labelledby="faq-h">
        <div className="wrap faq-in">
          <div>
            <WordReveal as="h2" id="faq-h" className="h2" lines={[['Questions, answered']]} />
            <div className="faq-card rv">
              <img src="/img/nishant-avatar.jpg" alt="Nishant Sharma" loading="lazy" />
              <div>
                <p>Want to discuss a React/Next.js role, product build, or AI automation workflow? Reach out directly.</p>
                <a className="tl" href={`mailto:${SITE_INFO.email}`}>
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="acc" data-acc="">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`acc-i${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="acc-b"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${idx}`}
                    id={`faq-b-${idx}`}
                    onClick={() => setOpenFaq((cur) => (cur === idx ? -1 : idx))}
                  >
                    {item.q}
                    <span className="pm" aria-hidden="true" />
                  </button>
                  <div className="acc-p" id={`faq-${idx}`} role="region" aria-labelledby={`faq-b-${idx}`}>
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 9: Closing CTA with Stepwell & p-face / p-grin hover swap */}
      <ClosingCTA />
    </>
  );
}
