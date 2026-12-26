import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLATFORMS_DETAIL, SERVICES_LIST, SITE_INFO } from '../data/siteData';
import { SlideArrows, WordReveal } from '../components/Reveal';
import ClosingCTA from '../components/ClosingCTA';
import { useLenis } from '../context/LenisContext';

const PLATFORM_FILTERS = [
  { key: 'all', label: 'All capabilities' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend & DB' },
  { key: 'ai', label: 'AI & Automation' },
  { key: 'seo', label: 'SEO & CI/CD' },
];

const STEPS_OVERVIEW = [
  {
    num: '01',
    week: 'Phase 1',
    title: 'Architecture & scope',
    desc: 'User flows, MongoDB schema design, REST/GraphQL contracts, and milestone planning aligned with team goals.',
  },
  {
    num: '02',
    week: 'Phase 2',
    title: 'Reusable UI & hooks',
    desc: 'Component libraries in React.js, Next.js, Vue.js & Angular with TypeScript, Tailwind CSS, SCSS, and WCAG 2.1 accessibility.',
  },
  {
    num: '03',
    week: 'Phase 3',
    title: 'Microservices, MERN & AI',
    desc: 'Java/Spring Boot & Node.js/Express APIs, Kafka, OAuth/JWT/RBAC security, MongoDB/MySQL, and AI personas.',
  },
  {
    num: '04',
    week: 'Phase 4',
    title: 'QA, Cloud & CI/CD',
    desc: 'JUnit/Mockito tests, SonarQube checks, Swagger/Postman docs, SEO/Core Web Vitals, and AWS/Azure via Jenkins & TeamCity.',
  },
];

const ENGAGEMENT_TIERS = [
  {
    title: 'Frontend / Dashboard',
    sub: 'React.js, Next.js, TypeScript, Recharts & D3.js',
    price: 'Custom',
    from: 'Scope',
  },
  {
    title: 'Full Stack MERN App',
    sub: 'APIs, MongoDB, JWT/RBAC, Admin CRUD & CMS',
    price: 'Custom',
    from: 'Scope',
  },
  {
    title: 'Full-Time / Contract',
    sub: 'React.js, Next.js & Full Stack engineering teams',
    price: 'Open',
    from: 'Status',
  },
];

export default function ServicesPage() {
  const { scrollTo } = useLenis();
  const [activeSvc, setActiveSvc] = useState(0);
  const [prevSvc, setPrevSvc] = useState(-1);
  const [platFilter, setPlatFilter] = useState('all');

  const splitRef = useRef(null);
  const togRef = useRef(null);
  const togIndRef = useRef(null);
  const activeSvcRef = useRef(0);

  useEffect(() => {
    document.title = 'Services & Skills — Nishant Sharma';
  }, []);

  // Sticky left visual sync across 5 service blocks (servicesJs)
  useEffect(() => {
    const split = splitRef.current;
    if (!split) return;
    const blocks = Array.from(split.querySelectorAll('.sv-b'));
    if (!blocks.length) return;

    const triggers = blocks.map((block, idx) =>
      ScrollTrigger.create({
        trigger: block,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive && idx !== activeSvcRef.current) {
            setPrevSvc(activeSvcRef.current);
            setActiveSvc(idx);
            activeSvcRef.current = idx;
          }
        },
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Platform filter pill indicator position
  useEffect(() => {
    const syncTog = () => {
      const tog = togRef.current;
      const ind = togIndRef.current;
      if (!tog || !ind) return;
      const btn = tog.querySelector('button[aria-pressed="true"]');
      if (!btn) return;
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
    };
    const raf = requestAnimationFrame(syncTog);
    window.addEventListener('resize', syncTog);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', syncTog);
    };
  }, [platFilter]);

  const scrollToBlock = (id) => {
    const el = document.getElementById(id);
    if (el) scrollTo(el, { offset: -90, duration: 1.4 });
  };

  const currentSvc = SERVICES_LIST[activeSvc] || SERVICES_LIST[0];

  return (
    <>
      <section className="sv-hero">
        <div className="wrap">
          <div className="sv-top">
            <WordReveal as="h1" className="sv-h1" immediate lines={[['What I engineer']]} />
            <div className="sv-lead">
              <p className="lead">
                React.js, Next.js, Vue.js &amp; Angular frontends, MERN &amp; Java/Spring Boot microservices, AI automation, CMS/SEO, and AWS/Azure CI/CD.
              </p>
              <Link className="btn acc" to="/contact/">
                <span>Start a project</span>
                <SlideArrows />
              </Link>
            </div>
          </div>

          <nav className="sv-toc" aria-label="Service directory">
            {SERVICES_LIST.map((svc, idx) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                data-toc=""
                className={activeSvc === idx ? 'on' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToBlock(svc.id);
                }}
              >
                <span className="mono tn">{svc.num}</span>
                <b>{svc.title}</b>
                <span className="mono">{svc.timingShort}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Split sticky image + 5 detailed service sections */}
      <section className="sv-split" data-split="" ref={splitRef}>
        <div className="wrap sv-grid">
          <div className="sv-media" aria-hidden="true">
            {SERVICES_LIST.map((svc, idx) => (
              <img
                key={svc.id}
                src={svc.img}
                alt=""
                className={idx === activeSvc ? 'on' : idx === prevSvc ? 'was' : ''}
              />
            ))}
            <div className="sv-rail">
              {SERVICES_LIST.map((svc, idx) => (
                <span
                  key={svc.id}
                  className={idx <= activeSvc ? 'on' : undefined}
                  onClick={() => scrollToBlock(svc.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <i />
                </span>
              ))}
            </div>
            <span className="sv-tag mono" data-sv-tag="">
              {String(activeSvc + 1).padStart(2, '0')} / {String(SERVICES_LIST.length).padStart(2, '0')} · {currentSvc.proj}
            </span>
          </div>

          <div className="sv-blocks">
            {SERVICES_LIST.map((svc) => (
              <article key={svc.id} id={svc.id} className="sv-b" data-proj={svc.proj}>
                <div className="sv-im">
                  <img src={svc.img} alt={svc.title} loading="lazy" />
                </div>

                <span className="mono tn">
                  {svc.num}
                  <span className="ai-dv" aria-hidden="true">
                    {svc.dv}
                  </span>
                </span>
                <h2 className="sv-n">
                  <Link to={`/contact/?service=${encodeURIComponent(svc.title)}`}>{svc.title}</Link>
                </h2>
                <p className="sv-p">{svc.detailIntro}</p>

                <dl className="sv-facts">
                  <div>
                    <dt className="mono">Timing</dt>
                    <dd className="sm">{svc.timingFull}</dd>
                  </div>
                  <div>
                    <dt className="mono">Tools &amp; stack</dt>
                    <dd className="sm">{svc.builtOn}</dd>
                  </div>
                  <div>
                    <dt className="mono">Featured example</dt>
                    <dd>
                      {svc.proj}
                    </dd>
                  </div>
                </dl>

                <ul className="sv-inc">
                  {svc.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="sv-act">
                  <Link className="btn acc" to={`/contact/?service=${encodeURIComponent(svc.title)}`}>
                    <span>{svc.ctaLabel}</span>
                    <SlideArrows />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms filter section */}
      <section className="plat" data-plat="">
        <div className="wrap">
          <div className="shead">
            <WordReveal as="h2" className="h2" lines={[['Core stack & tools']]} />
            <div className="r">
              <div className="tog" ref={togRef} role="group" aria-label="Filter platforms by type">
                <span className="ind" aria-hidden="true" ref={togIndRef} />
                {PLATFORM_FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    data-f={f.key}
                    aria-pressed={platFilter === f.key}
                    onClick={() => setPlatFilter(f.key)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ul className="pf-list">
            {PLATFORMS_DETAIL.map((p) => {
              const dim = platFilter !== 'all' && !p.tags.split(' ').includes(platFilter);
              return (
                <li key={p.key} className={`pf${dim ? ' dim' : ''}`} data-for={p.tags}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={p.icon} />
                  </svg>
                  <b>{p.name}</b>
                  <p>{p.desc}</p>
                  <Link className="mono tl" to={`/works/?filter=${p.key}`}>
                    {p.count} →
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Process steps summary */}
      <section className="sv-steps">
        <div className="wrap">
          <ol className="stp">
            {STEPS_OVERVIEW.map((s) => (
              <li key={s.num}>
                <span className="mono tn">
                  {s.num} · {s.week}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dark Pricing / Scope CTA */}
      <section className="sv-cta">
        <div className="wrap">
          <div className="svc-in">
            <div className="svc-l">
              <WordReveal
                as="h2"
                className="h2"
                lines={[
                  [{ text: 'Hiring or building' }],
                  [{ text: 'something new?' }],
                ]}
              />
              <div className="svc-row">
                <Link className="btn acc" to="/contact/">
                  <span>Get in touch</span>
                  <SlideArrows />
                </Link>
                <a className="tl" href={`mailto:${SITE_INFO.email}`}>
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <ul className="svc-prices">
              {ENGAGEMENT_TIERS.map((tier) => (
                <li key={tier.title}>
                  <span>
                    {tier.title}
                    <small className="mono">{tier.sub}</small>
                  </span>
                  <b className="tn">
                    <small>{tier.from}</small>
                    {tier.price}
                  </b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
