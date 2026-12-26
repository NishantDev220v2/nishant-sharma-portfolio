import React, { useState } from 'react';
import { StepwellSvg } from './CulturalMotifs';
import { SlideArrows, WordReveal } from './Reveal';
import { SITE_INFO } from '../data/siteData';

export default function ClosingCTA() {
  const [grin, setGrin] = useState(false);

  return (
    <section className="closing">
      <div className="wrap">
        <div className="cl-t ai-wbox">
          <StepwellSvg />
          <WordReveal
            as="h2"
            id="cta-h"
            className="h2"
            lines={[
              [{ text: 'Your next product' }],
              [{ text: 'starts with' }],
              [{ text: 'one short message.', em: true }],
            ]}
          />
          <div className="row">
            <a
              className="btn acc"
              href={`mailto:${SITE_INFO.email}`}
              onMouseEnter={() => setGrin(true)}
              onMouseLeave={() => setGrin(false)}
              onFocus={() => setGrin(true)}
              onBlur={() => setGrin(false)}
            >
              <span>Write to me</span>
              <SlideArrows />
            </a>
            <span className="mono" style={{ display: 'inline-block', lineHeight: 1.55 }}>
              <span className="live" />
              <b style={{ color: '#fff' }}>{SITE_INFO.availabilityLong}</b>
              <br />
              <a href={`mailto:${SITE_INFO.email}`} style={{ color: 'rgba(255,255,255,.72)' }}>
                {SITE_INFO.email}
              </a>
            </span>
          </div>
        </div>

        <div className={`cl-i${grin ? ' is-grin' : ''}`} data-grin="">
          <img
            src="/img/nishant-face.jpg"
            alt="Illustrated portrait of Nishant Sharma on a warm orange backdrop"
            loading="lazy"
            width="1100"
            height="1100"
          />
          <img
            className="cl-grin"
            src="/img/nishant-grin.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width="1100"
            height="1100"
          />
        </div>
      </div>
    </section>
  );
}
