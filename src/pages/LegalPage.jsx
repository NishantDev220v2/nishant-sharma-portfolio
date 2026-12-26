import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WordReveal } from '../components/Reveal';
import { useLenis } from '../context/LenisContext';
import { SITE_INFO } from '../data/siteData';

const PRIVACY_SECTIONS = [
  {
    id: 'who',
    num: '01',
    title: 'Who is responsible',
    short: 'Nishant Sharma runs this portfolio and answers every message directly from Mohali, India.',
    paragraphs: [
      'This site is the portfolio of Nishant Sharma, Full Stack React.js and Next.js Developer based in Mohali, India.',
      'Any personal details shared through email, phone, or the contact form are used solely to respond to your enquiry or role opportunity.',
    ],
  },
  {
    id: 'what',
    num: '02',
    title: 'Information collected',
    short: 'Only what you voluntarily enter in the enquiry form or send by email.',
    paragraphs: [
      'When you use the enquiry wizard, the details you type — name, email address, country, website link, service scope and project notes — are held in browser session storage for the thank-you summary and submitted with your enquiry.',
      'No advertising trackers, third-party remarketing pixels or behavioural profiles are used on this website.',
    ],
  },
  {
    id: 'use',
    num: '03',
    title: 'How it is used',
    short: 'To respond to role inquiries, freelance proposals, and technical collaboration.',
    bullets: [
      'Responding to job opportunities, contract roles, and project enquiries',
      'Sharing technical approaches, timelines, and project updates',
      'Following up on active software builds or collaboration',
    ],
  },
  {
    id: 'rights',
    num: '04',
    title: 'Your choices & retention',
    short: 'Write anytime to update or delete any record of your correspondence.',
    paragraphs: [
      `Enquiry messages are kept only as long as useful for active discussions. You may ask for a copy or deletion at any time by writing to ${SITE_INFO.email}.`,
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: 'scope',
    num: '01',
    title: 'Project scope & proposals',
    short: 'Every engagement begins with an agreed written scope, architecture plan, and milestones.',
    paragraphs: [
      'Before development starts, deliverables, tech stack, integrations, timeline, and milestone schedules are confirmed in writing.',
      'Work requested outside the agreed scope is estimated transparently before implementation begins.',
    ],
  },
  {
    id: 'rights',
    num: '02',
    title: 'Ownership & intellectual property',
    short: 'Once final milestones are settled, custom code and deliverables belong to you.',
    paragraphs: [
      'Upon full settlement of agreed fees, ownership rights to custom source code, components, and project setups transfer directly to the client.',
      'Open-source packages, third-party APIs, and hosting services remain governed by their respective licences.',
    ],
  },
  {
    id: 'payments',
    num: '03',
    title: 'Schedule & collaboration',
    short: 'Clear milestones and Agile feedback keep delivery on schedule.',
    bullets: [
      'Agreed milestones kick off architecture and frontend/backend development',
      'Regular check-ins keep requirements, APIs, and QA aligned',
      'Delays in access, API credentials, or feedback shift target dates proportionally',
    ],
  },
  {
    id: 'liability',
    num: '04',
    title: 'Quality & support',
    short: 'Responsive QA, code reviews, and CI/CD standards come built in.',
    paragraphs: [
      'Every application is tested across desktop and mobile viewports with attention to accessibility (WCAG 2.1), SEO, and Core Web Vitals before deployment.',
    ],
  },
];

export default function LegalPage({ mode = 'privacy' }) {
  const isPrivacy = mode === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollTo } = useLenis();
  const listRef = useRef(null);
  const indRef = useRef(null);

  useEffect(() => {
    document.title = isPrivacy ? 'Privacy policy — Nishant Sharma' : 'Terms — Nishant Sharma';
    setActiveIdx(0);
  }, [isPrivacy]);

  useEffect(() => {
    const updateInd = () => {
      const ol = listRef.current;
      const ind = indRef.current;
      if (!ol || !ind) return;
      const link = ol.querySelectorAll('a')[activeIdx];
      if (!link) return;
      ind.style.setProperty('--y', `${link.offsetTop}px`);
      ind.style.height = `${link.offsetHeight}px`;
    };
    updateInd();
    window.addEventListener('resize', updateInd);
    return () => window.removeEventListener('resize', updateInd);
  }, [activeIdx, isPrivacy]);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = sections.findIndex((s) => s.id === e.target.id);
            if (idx !== -1) setActiveIdx(idx);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      <section className="lg-h">
        <div className="wrap">
          <div className="lg-top">
            <Link className="tl" to="/">
              ← Home
            </Link>
            <nav className="lg-sw" aria-label="Legal documents">
              <Link to="/privacy-policy/" aria-current={isPrivacy ? 'page' : undefined}>
                Privacy policy
              </Link>
              <Link to="/terms/" aria-current={!isPrivacy ? 'page' : undefined}>
                Terms
              </Link>
            </nav>
          </div>

          <WordReveal
            as="h1"
            className="lg-t"
            immediate
            lines={[[{ text: isPrivacy ? 'Privacy policy' : 'Terms of work' }]]}
          />
          <p className="lg-intro lead">
            {isPrivacy
              ? 'Written in plain language: what information is collected when you get in touch, and how it is handled.'
              : 'Plain terms covering project scoping, milestones, ownership transfer and post-launch support.'}
          </p>
        </div>
      </section>

      <section className="lg-b">
        <div className="wrap lg-grid">
          <aside className="lg-ix">
            <h2 className="mono">Contents</h2>
            <div className="lg-ix-l">
              <span className="lg-ind" ref={indRef} aria-hidden="true" />
              <ol ref={listRef}>
                {sections.map((s, idx) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className={activeIdx === idx ? 'on' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveIdx(idx);
                        const el = document.getElementById(s.id);
                        if (el) scrollTo(el, { offset: -96, duration: 1.1 });
                      }}
                    >
                      <span className="mono tn">{s.num}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg-ask">
              <p className="mono">Questions?</p>
              <a className="tl" href={`mailto:${SITE_INFO.email}`}>
                {SITE_INFO.email}
              </a>
            </div>
          </aside>

          <div className="lg-doc">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="lg-s">
                <h2>
                  <span className="mono tn">{s.num}</span>
                  <span>{s.title}</span>
                </h2>
                <div className="lg-short">
                  <span className="mono">In short</span>
                  <span>{s.short}</span>
                </div>
                {s.paragraphs?.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
