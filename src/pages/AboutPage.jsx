import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_PRINCIPLES, EXPERIENCE, RESUME_SKILL_GROUPS, SITE_INFO } from '../data/siteData';
import { SlideArrows, WordReveal } from '../components/Reveal';
import ClosingCTA from '../components/ClosingCTA';

export default function AboutPage() {
  const frameRef = useRef(null);
  const capRef = useRef(null);
  const prListRef = useRef(null);

  useEffect(() => {
    document.title = 'About — Nishant Sharma';
  }, []);

  // Expanding hero frame on desktop + word-by-word principle opacity scrub matching ashishtewari.in/about/
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    const frame = frameRef.current;
    const cap = capRef.current;
    if (frame) {
      const img = frame.querySelector('img');
      mm.add('(min-width: 901px)', () => {
        if (reduced) {
          gsap.set(frame, { width: '100%' });
          if (img) gsap.set(img, { scale: 1 });
          if (cap) gsap.set(cap, { opacity: 0 });
          return;
        }
        const st = {
          trigger: frame,
          start: () => 0,
          end: () => frame.getBoundingClientRect().top + window.scrollY - 90,
          scrub: 0.6,
          invalidateOnRefresh: true,
        };
        const anim = gsap.fromTo(
          frame,
          { width: '64%' },
          {
            width: '100%',
            ease: 'none',
            scrollTrigger: st,
            onUpdate: () => {
              if (!cap) return;
              const gap = frame.getBoundingClientRect().left - cap.getBoundingClientRect().right;
              cap.style.opacity = String(Math.min(1, Math.max(0, (gap - 8) / 48)));
            },
          }
        );
        return () => {
          anim.kill();
          if (cap) cap.style.opacity = '';
        };
      });

      if (!reduced && img) {
        gsap.fromTo(
          img,
          { opacity: 0, scale: 1.08 },
          { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' }
        );
      }
    }

    // Scrub word opacity across each principle row
    const prRows = prListRef.current ? Array.from(prListRef.current.querySelectorAll('[data-pr]')) : [];
    const prTriggers = [];
    prRows.forEach((row) => {
      const words = Array.from(row.querySelectorAll('.pr-s .w'));
      if (reduced) {
        row.classList.add('done');
        return;
      }
      const tr = ScrollTrigger.create({
        trigger: row,
        start: 'top 82%',
        end: 'top 38%',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress * (words.length + 2);
          words.forEach((w, idx) => {
            w.style.opacity = String(gsap.utils.clamp(0.16, 1, 0.16 + (progress - idx) * 0.84));
          });
          row.classList.toggle('done', self.progress > 0.92);
        },
      });
      prTriggers.push(tr);
    });

    return () => {
      mm.revert();
      prTriggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* 1. Hero with expanding Ghibli desk illustration */}
      <section className="ab-hero">
        <div className="wrap">
          <div className="ab-top">
            <WordReveal
              as="h1"
              className="ab-h1"
              immediate
              lines={[
                [{ text: 'I build web apps, then I scale them.' }],
              ]}
            />
            <div className="ab-lead">
              <p className="lead">
                Full Stack Developer in {SITE_INFO.location} with {EXPERIENCE.totalDuration} total experience ({EXPERIENCE.fullTimeDuration} full-time) across MERN, Next.js, Vue.js, Angular, and Java / Spring Boot.
              </p>
              <Link className="btn acc" to="/contact/">
                <span>Start a project</span>
                <SlideArrows />
              </Link>
            </div>
          </div>

          <div className="ab-stage">
            <p className="ab-cap mono" ref={capRef}>
              <b>{SITE_INFO.fullName}</b>
              <br />
              Full Stack Developer
              <br />
              {SITE_INFO.location} · {SITE_INFO.timezone}
              <br />
              8+ projects in the portfolio
              <br />
              MERN · Java / Spring Boot · AI
            </p>
            <div className="ab-frame" data-ab-frame="" ref={frameRef}>
              <img
                src="/img/about-hero.jpg"
                alt="Illustrated portrait of Nishant Sharma working at his sunlit developer desk"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Story & Core Stack Breakdown */}
      <section className="ab-story">
        <div className="wrap ab-story-in">
          <WordReveal
            as="h2"
            className="h2"
            lines={[
              [{ text: 'One engineer,' }],
              [{ text: 'start to finish' }],
            ]}
          />

          <div className="ab-story-tx">
            <p className="lead rv">
              I combine full-stack architecture with disciplined AI-assisted engineering to ship reliable, high-speed software.
            </p>
            <p className="rv">
              After earning my BCA in Software Development &amp; Web Technology at Gautam Group of Colleges, Hamirpur
              (2018–2021) and completing full-stack certifications including Edureka, I started as a Frontend Intern at
              Netweb Tech (Amritsar, {EXPERIENCE.internDuration}), shipping 10+ production React modules.
            </p>
            <p className="rv">
              At Farenexus Solutions (Aug 2023–May 2025, {EXPERIENCE.farenexusDuration}), I cut load times by 35% with
              Next.js SSR/ISR and built analytics dashboards for 1K+ clients. Today at Duple IT Solutions
              (Jun 2025–Present, {EXPERIENCE.dupleDuration}), I work across <strong>Java / Spring Boot / Microservices</strong>{' '}
              (Kafka, Spring Security, OAuth, REST/SOAP, AWS, Azure, MySQL, Vue.js, Angular, JUnit/Mockito, SonarQube,
              Jenkins &amp; TeamCity) and the <strong>MERN stack</strong> (MongoDB, Express.js, React.js, Next.js, Node.js),
              building custom CMS platforms, shipment trackers (5K+ active users), and prompt-driven AI personas.
            </p>

            <ul className="ab-plats rv" aria-label="Technical skill categories">
              {RESUME_SKILL_GROUPS.map((g) => (
                <li key={g.group}>
                  <b>{g.group}</b>
                  <span className="mono tn">{g.items.length} skills</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Principles ("What I hold to") with word-by-word scrubbed reveal */}
      <section className="prn" aria-labelledby="prn-h">
        <div className="wrap">
          <div className="shead">
            <WordReveal as="h2" id="prn-h" className="h2" lines={[['What I hold to']]} />
            <div className="r rv">
              <p>Four things every release has to get right before it goes live.</p>
            </div>
          </div>

          <ol className="pr-list" ref={prListRef}>
            {ABOUT_PRINCIPLES.map((item) => {
              const words = item.title.split(/\s+/);
              return (
                <li key={item.num} className="pr" data-pr="">
                  <span className="pr-k mono tn">{item.num}</span>
                  <p className="pr-s">
                    {words.map((w, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 ? ' ' : ''}
                        <span className="w">{w}</span>
                      </React.Fragment>
                    ))}
                  </p>
                  <p className="pr-d">{item.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. Behind the work — 3-column staggered Ghibli editorial grid */}
      <section className="ab-shots" aria-labelledby="shots-h">
        <div className="wrap">
          <div className="shead">
            <WordReveal as="h2" id="shots-h" className="h2" lines={[['Behind the work']]} />
            <div className="r rv">
              <p>Architecture first, then clean code, then the people who rely on it.</p>
              <Link className="tl" to="/works/">
                See the work
              </Link>
            </div>
          </div>

          <div className="ab-shots-g">
            <figure className="rv">
              <div className="ph">
                <img
                  src="/img/about-sketch.jpg"
                  alt="Illustration of sketching system architecture and wireframes in a notebook"
                  loading="lazy"
                />
              </div>
              <figcaption className="mono">Schemas and flows sketched before code moves</figcaption>
            </figure>
            <figure className="rv">
              <div className="ph">
                <img
                  src="/img/about-desk.jpg"
                  alt="Illustrated sunlit developer desk setup with mechanical keyboard and architecture UI"
                  loading="lazy"
                />
              </div>
              <figcaption className="mono">Full-stack builds across MERN, Vue, Angular &amp; Java</figcaption>
            </figure>
            <figure className="rv">
              <div className="ph">
                <img
                  src="/img/about-wall.jpg"
                  alt="Peaceful golden-hour workspace window view with geometric art and potted plant"
                  loading="lazy"
                />
              </div>
              <figcaption className="mono">Built in {SITE_INFO.location} for teams worldwide</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Closing CTA with Nishant's matching Ghibli portrait hover-swap */}
      <ClosingCTA />
    </>
  );
}
