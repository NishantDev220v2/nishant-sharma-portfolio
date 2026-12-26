import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SlideArrows, WordReveal } from '../components/Reveal';
import { SITE_INFO } from '../data/siteData';

export default function ThankYouPage() {
  const enquiry = useMemo(() => {
    try {
      const raw = sessionStorage.getItem('nishant-enquiry');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    document.title = 'Thank you — Nishant Sharma';
  }, []);

  const firstName = enquiry?.name ? enquiry.name.split(/\s+/)[0] : '';

  return (
    <section className="ty">
      <div className="wrap ty-grid">
        <div className="ty-tx">
          <WordReveal
            as="h1"
            className="ty-t"
            immediate
            lines={[[{ text: 'Enquiry' }, { text: 'received.', em: true }]]}
          />

          <p className="lead">
            {firstName ? `Thanks, ${firstName}. ` : 'Thanks for writing in. '}
            Your project details are in my inbox — I read every brief personally and reply within one business day.
          </p>

          {enquiry && (
            <dl className="ty-sum">
              <div>
                <dt className="mono">Services</dt>
                <dd>{enquiry.services?.join(', ') || '—'}</dd>
              </div>
              <div>
                <dt className="mono">Scope</dt>
                <dd>{enquiry.budget || '—'}</dd>
              </div>
              <div>
                <dt className="mono">Budget</dt>
                <dd>{enquiry.price || '—'}</dd>
              </div>
              <div>
                <dt className="mono">Timeline</dt>
                <dd>{enquiry.timeline || '—'}</dd>
              </div>
            </dl>
          )}

          <div className="ty-note">
            <i aria-hidden="true" />
            <div>
              <p>
                <b>Need to share a link, JD, or spec right away?</b> Email me directly at{' '}
                <a className="tl" href={`mailto:${SITE_INFO.email}`}>
                  {SITE_INFO.email}
                </a>{' '}
                or call <a className="tl" href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>.
              </p>
            </div>
          </div>

          <ul className="ty-next">
            <li>
              <span className="mono">01 · Day 1</span>
              <b>Brief review &amp; reply</b>
            </li>
            <li>
              <span className="mono">02 · Day 2</span>
              <b>Platform &amp; scope notes</b>
            </li>
            <li>
              <span className="mono">03 · Start</span>
              <b>Kick-off call</b>
            </li>
          </ul>

          <div className="ty-links">
            <Link className="btn acc" to="/works/">
              <span>Browse 8 projects</span>
              <SlideArrows />
            </Link>
            <Link className="tl" to="/">
              Back to home
            </Link>
          </div>
        </div>

        <div className="ty-im">
          <img src="/img/contact-next.jpg" alt="Nishant Sharma" style={{ objectPosition: '50% 25%' }} />
        </div>
      </div>
    </section>
  );
}
