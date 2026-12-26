import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProjectBySlug } from '../data/projects';
import { SlideArrows, WordReveal } from '../components/Reveal';
import NotFoundPage from './NotFoundPage';

export default function ProjectPage() {
  const { slug } = useParams();
  const data = getProjectBySlug(slug);
  const pageRef = useRef(null);

  useEffect(() => {
    if (!data) return;
    document.title = `${data.project.title} — Works — Nishant Sharma`;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const heroImg = pageRef.current?.querySelector('.cs-fig-in img');
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: heroImg.closest('.cs-fig'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      pageRef.current?.querySelectorAll('.ch-im img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug, data]);

  if (!data) {
    return <NotFoundPage />;
  }

  const { project, nextProject, detail } = data;

  const subtitle = detail ? detail.subtitle : project.summary;
  const metaLine1 = detail ? detail.metaLine1 : project.sector;
  const metaLine2 = detail ? detail.metaLine2 : `${project.platform} · ${project.pagesOrScreens}`;
  const fitHero = detail ? detail.fitHero : project.isFit;

  const facts = detail
    ? detail.facts
    : [
        { label: 'Project', value: project.title, sub: `${project.sector} website`, isBrief: true },
        { label: 'Role', value: 'Full Stack Developer', sub: 'React.js, Next.js, Node.js, MongoDB' },
        { label: 'Stack', value: project.platform },
        { label: 'Scope', value: project.pagesOrScreens },
        { label: 'Index', value: `#${String(project.index).padStart(2, '0')} of 8` },
      ];

  const brief = detail ? detail.brief : project.summary;
  const briefImg = detail ? detail.briefImg : project.thumbSrc;
  const briefImgAlt = detail ? detail.briefImgAlt : `${project.title} preview`;
  const briefImgFit = detail ? detail.briefImgFit : project.isFit;

  const approach = detail
    ? detail.approach
    : `Built from first principles in ${project.platform} to give visitors clear orientation, fast responsive layouts, and an editorial structure tailored to ${project.sector.toLowerCase()}.`;

  const tags = detail
    ? detail.tags
    : [
        { label: 'Frontend', to: '/services/#frontend' },
        { label: 'Full Stack', to: '/services/#fullstack' },
        { label: project.platform, to: `/works/?filter=${project.tag}` },
      ];

  const resultNum = detail ? detail.resultNum : project.countNum;
  const resultLabel = detail ? detail.resultLabel : `${project.countUnit}, designed and built`;
  const resultHeading = detail ? detail.resultHeading : 'Outcome';
  const resultBody = detail
    ? detail.resultBody
    : `${project.title} delivers ${project.pagesOrScreens} across desktop and mobile with crisp typography, responsive layout architecture, and straightforward content updates.`;

  return (
    <article ref={pageRef}>
      {/* Hero */}
      <section className="cs-hero">
        <div className="wrap">
          <div className="cs-top">
            <Link className="tl" to="/works/">
              ← All works
            </Link>
            <span className="mono">{metaLine1}</span>
          </div>

          <WordReveal as="h1" className="cs-h1" immediate lines={[[{ text: project.title }]]} />

          <div className="cs-sub">
            <p className="cs-out">{subtitle}</p>
            <p className="cs-meta mono">
              <span>{metaLine1}</span>
              <br />
              <span>{metaLine2}</span>
            </p>
          </div>
        </div>

        <figure className={`cs-fig${fitHero ? ' cs-fig--fit' : ''}`}>
          <div className="cs-fig-in">
            <img src={project.heroSrc} alt={detail?.heroAlt || `${project.title} hero mockup`} />
          </div>
        </figure>
      </section>

      {/* Facts grid */}
      <section className="cs-facts" aria-label="Project facts">
        <div className="wrap">
          <dl className="cs-dl">
            {facts.map((f) => (
              <div key={f.label} className={f.isBrief ? 'brief' : undefined}>
                <dt className="mono">{f.label}</dt>
                <dd>
                  {f.href ? (
                    <a className="tl" href={f.href} target="_blank" rel="noopener noreferrer">
                      {f.value} ↗
                    </a>
                  ) : (
                    f.value
                  )}
                  {f.sub && <span>{f.sub}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story chapters */}
      <section className="cs-story">
        <div className="wrap">
          <div className="ch ch-a">
            <h2 className="ch-h">The brief</h2>
            <div className="ch-b">
              <p className="ch-st">{brief}</p>
            </div>
            <figure className={`ch-im${briefImgFit ? ' img-fit' : ''}`}>
              <img src={briefImg} alt={briefImgAlt} loading="lazy" />
            </figure>
          </div>

          <div className="ch">
            <h2 className="ch-h">The approach</h2>
            <div className="ch-b">
              <p className="ch-p">{approach}</p>
              {detail?.highlights?.length > 0 && (
                <ul className="sv-inc" style={{ marginTop: '24px' }}>
                  {detail.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <ul className="ch-tags">
                {tags.map((t) => (
                  <li key={t.label}>
                    {t.external ? (
                      <a href={t.to} target="_blank" rel="noopener noreferrer">
                        {t.label} ↗
                      </a>
                    ) : (
                      <Link to={t.to}>{t.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {detail?.liveUrl && (
        <section className="cs-res" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <span className="mono">Live deployment</span>
              <p className="lead" style={{ marginTop: '6px' }}>{detail.liveDomain}</p>
            </div>
            <a className="btn acc" href={detail.liveUrl} target="_blank" rel="noopener noreferrer">
              <span>Visit live site</span>
              <SlideArrows />
            </a>
          </div>
        </section>
      )}

      {/* Result Summary */}
      <section className="cs-res">
        <div className="wrap cs-res-in">
          <div className="cs-big">
            <b className="tn">{resultNum}</b>
            <span className="mono">{resultLabel}</span>
          </div>
          <div className="cs-res-tx">
            <WordReveal as="h2" className="h2" lines={[[{ text: resultHeading }]]} />
            {resultBody && <p className="ch-p">{resultBody}</p>}
          </div>
        </div>
      </section>

      {/* Next Project Card */}
      <section className="cs-next">
        <div className="wrap">
          <Link className="nx" to={`/works/${nextProject.slug}/`} data-cur="Next case">
            <img src={nextProject.heroSrc} alt="" loading="lazy" />
            <div className="nx-top">
              <span className="mono">Next project</span>
              <span className="mono">
                {nextProject.platform} · {nextProject.pagesOrScreens}
              </span>
            </div>
            <div className="nx-bot">
              <span className="nx-name">{nextProject.title}</span>
              <span className="nx-meta">
                <span>{nextProject.sector}</span>
                <span className="nx-go" aria-hidden="true">
                  <svg viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1 6h11M7.5 1.5 12 6l-4.5 4.5" />
                  </svg>
                  <svg viewBox="0 0 14 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M1 6h11M7.5 1.5 12 6l-4.5 4.5" />
                  </svg>
                </span>
              </span>
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}
