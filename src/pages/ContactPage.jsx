import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  COUNTRIES,
  ENQUIRY_BUDGETS,
  ENQUIRY_PROJECT_TYPES,
  ENQUIRY_TIMELINES,
  SERVICES_LIST,
  SITE_INFO,
} from '../data/siteData';
import { SlideArrows, WordReveal } from '../components/Reveal';
import { useLenis } from '../context/LenisContext';

const STEP_LABELS = [
  { num: '01', name: 'Services' },
  { num: '02', name: 'Scope' },
  { num: '03', name: 'Details' },
  { num: '04', name: 'Review' },
];

const NEXT_STEPS = [
  {
    num: '01 · Within 24 hours',
    title: 'I review your brief or role',
    desc: 'Every message comes straight to me — whether it is a full-stack project, contract, or engineering role.',
  },
  {
    num: '02 · Day 1 to 2',
    title: 'Technical approach & timeline',
    desc: 'You get a direct reply covering stack recommendations, architecture notes, and availability.',
  },
  {
    num: '03 · Kick-off',
    title: 'Intro call & next steps',
    desc: 'We align on goals, deliverables, or team needs and get moving quickly.',
  },
];

function CheckSvg() {
  return (
    <span className="chip-ck" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2.5 6.2 5 8.7 9.5 3.6" />
      </svg>
    </span>
  );
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { scrollTo } = useLenis();

  const preselectedService = useMemo(() => {
    const s = searchParams.get('service');
    if (!s) return [];
    const match = SERVICES_LIST.find((svc) => svc.title.toLowerCase() === s.toLowerCase());
    return match ? [match.title] : [];
  }, [searchParams]);

  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [dir, setDir] = useState(1);

  const [services, setServices] = useState(preselectedService);
  const [projectType, setProjectType] = useState('');
  const [pkOpen, setPkOpen] = useState(false);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('India');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const formRef = useRef(null);
  const bodyRef = useRef(null);
  const seqRef = useRef(null);
  const nxImgRef = useRef(null);

  useEffect(() => {
    document.title = 'Contact — Nishant Sharma';
  }, []);

  // Sync smooth dynamic height whenever step or validation messages change
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const syncH = () => {
      const activeSt = body.querySelectorAll('.st')[step];
      if (!activeSt) return;
      const cs = getComputedStyle(body);
      const h = activeSt.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      body.style.height = `${h}px`;
    };
    const raf = requestAnimationFrame(syncH);
    const timer = setTimeout(() => {
      if (bodyRef.current) bodyRef.current.style.height = '';
    }, 680);
    window.addEventListener('resize', syncH);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener('resize', syncH);
    };
  }, [step, errors, pkOpen]);

  // "What happens next" scrubbed timeline + image zoom
  useEffect(() => {
    const seq = seqRef.current;
    const img = nxImgRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seq) return;

    const items = Array.from(seq.querySelectorAll('.nx-it'));
    const fill = seq.querySelector('[data-seq-fill]');
    const updateSeq = (p) => {
      if (fill) fill.style.setProperty('--p', p.toFixed(3));
      items.forEach((it, idx) => it.classList.toggle('on', p >= idx / Math.max(1, items.length - 1) - 0.02));
    };

    if (reduced) {
      updateSeq(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: seq,
        start: 'top 75%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => updateSeq(self.progress),
      });

      if (img) {
        gsap.fromTo(
          img,
          { '--z': 1.08 },
          {
            '--z': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom 40%',
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const urlRe = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i;

  const validateField = (field, override = {}) => {
    const val = {
      services,
      budget: projectType,
      price: budget,
      timeline,
      name,
      email,
      website,
      ...override,
    };

    switch (field) {
      case 'services':
        return val.services.length ? '' : 'Choose at least one service, or the closest match.';
      case 'budget':
        return val.budget ? '' : 'Pick the closest project type. “Not sure yet” is fine.';
      case 'price':
        return val.price ? '' : 'Pick the budget range closest to yours.';
      case 'timeline':
        return val.timeline ? '' : 'Let me know roughly when you’d like to launch.';
      case 'name':
        return val.name.trim().length > 1 ? '' : 'Please add your name.';
      case 'email':
        if (!val.email.trim()) return 'I need an email address to reply to.';
        return emailRe.test(val.email.trim()) ? '' : 'That email address doesn’t look complete.';
      case 'website':
        return !val.website.trim() || urlRe.test(val.website.trim())
          ? ''
          : 'Enter a web address like yourcompany.com, or leave it blank.';
      default:
        return '';
    }
  };

  const stepFields = [
    ['services'],
    ['budget', 'price', 'timeline'],
    ['name', 'email', 'website'],
    [],
  ];

  const validateStep = (sIdx) => {
    const nextErrors = { ...errors };
    const nextTouched = { ...touched };
    let firstBad = null;
    for (const f of stepFields[sIdx]) {
      const msg = validateField(f);
      nextErrors[f] = msg;
      nextTouched[f] = true;
      if (msg && !firstBad) firstBad = f;
    }
    setErrors(nextErrors);
    setTouched(nextTouched);
    return !firstBad;
  };

  const goStep = (target) => {
    if (target === step || target < 0 || target > 3) return;
    setDir(target > step ? 1 : -1);
    setStep(target);
    setMaxStep((m) => Math.max(m, target));
    setPkOpen(false);
    const rect = formRef.current?.getBoundingClientRect();
    if (rect && (rect.top < 0 || rect.top > window.innerHeight * 0.6)) {
      scrollTo(window.scrollY + rect.top - 90, { duration: 0.9 });
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (step < 3) {
      if (validateStep(step)) goStep(step + 1);
      return;
    }

    for (let s = 0; s < 3; s++) {
      if (!validateStep(s)) {
        goStep(s);
        return;
      }
    }

    try {
      sessionStorage.setItem(
        'nishant-enquiry',
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          location,
          website: website.trim(),
          services,
          budget: projectType,
          price: budget,
          timeline,
          message: message.trim(),
        })
      );
    } catch {}
    navigate('/contact/thank-you/');
  };

  const toggleService = (title) => {
    const next = services.includes(title) ? services.filter((x) => x !== title) : [...services, title];
    setServices(next);
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: validateField('services', { services: next }) }));
    }
  };

  return (
    <>
      <section className="ct">
        <div className="wrap ct-grid">
          <div className="ct-head">
            <WordReveal as="h1" className="ct-t" immediate lines={[['Let’s connect']]} />
            <p className="lead">
              Hiring for a React.js / Next.js / Full Stack role or planning a web app? Send a quick note — every message gets a direct reply.
            </p>
          </div>

          <aside className="ct-info" aria-label="Direct contact information">
            <a className="ct-mail" href={`mailto:${SITE_INFO.email}`}>
              <span className="mono">Direct email</span>
              <b>{SITE_INFO.email}</b>
            </a>

            <dl className="ct-dl">
              <div>
                <dt className="mono">Availability</dt>
                <dd>
                  <span className="live" />
                  {SITE_INFO.availabilityShort}
                </dd>
              </div>
              <div>
                <dt className="mono">Phone</dt>
                <dd>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="mono">Location</dt>
                <dd>
                  <address>
                    {SITE_INFO.location} ({SITE_INFO.timezone})
                  </address>
                </dd>
              </div>
              <div>
                <dt className="mono">Profile</dt>
                <dd>
                  <a href={SITE_INFO.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="ct-form">
            <form
              ref={formRef}
              className={`enq${step === 3 ? ' last' : ''}`}
              data-enq=""
              noValidate
              onSubmit={handleContinue}
            >
              <div className="enq-hd">
                <ol className="enq-steps-nav" aria-label="Form progress">
                  {STEP_LABELS.map((s, idx) => (
                    <li key={s.num}>
                      <button
                        type="button"
                        disabled={idx > maxStep || idx === step}
                        className={idx <= maxStep && idx !== step ? 'done' : undefined}
                        aria-current={idx === step ? 'step' : undefined}
                        onClick={() => goStep(idx)}
                      >
                        <span className="mono tn">{s.num}</span>
                        <span>{s.name}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="enq-track" aria-hidden="true">
                  <i style={{ '--s': step + 1 }} />
                </div>
              </div>

              <div className="enq-body" data-body="" ref={bodyRef}>
                {/* Step 0: Services */}
                <fieldset
                  className={`st${step === 0 ? ' on' : ''}`}
                  style={{ '--x': step === 0 ? '0px' : `${-48 * dir}px` }}
                  disabled={step !== 0}
                >
                  <legend className="st-h">What do you need help with?</legend>
                  <p className="st-s">Select one or more services — we&apos;ll shape the exact scope together.</p>

                  <div className={`chips${errors.services ? ' bad' : ''}`}>
                    {SERVICES_LIST.map((svc) => (
                      <label key={svc.id} className="chip">
                        <input
                          type="checkbox"
                          name="services"
                          value={svc.title}
                          checked={services.includes(svc.title)}
                          onChange={() => toggleService(svc.title)}
                        />
                        <span className="chip-in">
                          <CheckSvg />
                          <span>
                            <b>{svc.title}</b>
                            <span>{svc.shortDesc}</span>
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <p className={`err${errors.services ? ' on' : ''}`} data-err="services">
                    {errors.services || ''}
                  </p>
                </fieldset>

                {/* Step 1: Scope & Timing */}
                <fieldset
                  className={`st${step === 1 ? ' on' : ''}`}
                  style={{ '--x': step === 1 ? '0px' : step < 1 ? '48px' : '-48px' }}
                  disabled={step !== 1}
                >
                  <legend className="st-h">Scope, budget and launch window</legend>
                  <p className="st-s">A rough idea helps me suggest the right platform and timeline.</p>

                  <div className={`grp${errors.budget ? ' bad' : ''}`}>
                    <span className="grp-l">Project type</span>
                    <div className={`pk${pkOpen ? ' open' : ''}`}>
                      <button
                        type="button"
                        className="pk-btn"
                        aria-expanded={pkOpen}
                        onClick={() => setPkOpen((o) => !o)}
                      >
                        <span className={`pk-v${projectType ? '' : ' ph'}`}>
                          <b>{projectType || 'Choose project size or type'}</b>
                        </span>
                        <span className="pk-ch" aria-hidden="true">
                          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M2 3.5 5 6.5 8 3.5" />
                          </svg>
                        </span>
                      </button>

                      <div className="pk-pop">
                        <div className="pk-in">
                          <div className="chips chips-r">
                            {ENQUIRY_PROJECT_TYPES.map((pt) => (
                              <label key={pt.value} className="chip sm">
                                <input
                                  type="radio"
                                  name="budget"
                                  value={pt.value}
                                  checked={projectType === pt.value}
                                  onChange={() => {
                                    setProjectType(pt.value);
                                    setPkOpen(false);
                                    setErrors((prev) => ({ ...prev, budget: '' }));
                                  }}
                                />
                                <span className="chip-in">
                                  <CheckSvg />
                                  <span>
                                    <b>{pt.value}</b>
                                    <span>{pt.sub}</span>
                                  </span>
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className={`err${errors.budget ? ' on' : ''}`} data-err="budget">
                      {errors.budget || ''}
                    </p>
                  </div>

                  <div className={`grp${errors.price ? ' bad' : ''}`}>
                    <span className="grp-l">Estimated budget</span>
                    <div className="chips">
                      {ENQUIRY_BUDGETS.map((b) => (
                        <label key={b} className="chip sm">
                          <input
                            type="radio"
                            name="price"
                            value={b}
                            checked={budget === b}
                            onChange={() => {
                              setBudget(b);
                              setErrors((prev) => ({ ...prev, price: '' }));
                            }}
                          />
                          <span className="chip-in">
                            <CheckSvg />
                            <span>
                              <b>{b}</b>
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className={`err${errors.price ? ' on' : ''}`} data-err="price">
                      {errors.price || ''}
                    </p>
                  </div>

                  <div className={`grp${errors.timeline ? ' bad' : ''}`}>
                    <span className="grp-l">When would you like to launch?</span>
                    <div className="chips-t" style={{ display: 'flex' }}>
                      {ENQUIRY_TIMELINES.map((tl) => (
                        <label key={tl} className="chip pill">
                          <input
                            type="radio"
                            name="timeline"
                            value={tl}
                            checked={timeline === tl}
                            onChange={() => {
                              setTimeline(tl);
                              setErrors((prev) => ({ ...prev, timeline: '' }));
                            }}
                          />
                          <span className="chip-in">
                            <CheckSvg />
                            <span>
                              <b>{tl}</b>
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className={`err${errors.timeline ? ' on' : ''}`} data-err="timeline">
                      {errors.timeline || ''}
                    </p>
                  </div>
                </fieldset>

                {/* Step 2: Details */}
                <fieldset
                  className={`st${step === 2 ? ' on' : ''}`}
                  style={{ '--x': step === 2 ? '0px' : step < 2 ? '48px' : '-48px' }}
                  disabled={step !== 2}
                >
                  <legend className="st-h">About you and your project</legend>
                  <p className="st-s">Where should I reply, and is there an existing link or brief?</p>

                  <div className="flds">
                    <div className={`fld${!errors.name && touched.name && name.trim().length > 1 ? ' ok' : ''}`}>
                      <label htmlFor="enq-name">
                        Your name <span>Required</span>
                      </label>
                      <input
                        id="enq-name"
                        name="name"
                        type="text"
                        placeholder="Priya Sharma"
                        value={name}
                        aria-invalid={Boolean(errors.name)}
                        onBlur={() => {
                          setTouched((t) => ({ ...t, name: true }));
                          setErrors((e) => ({ ...e, name: validateField('name') }));
                        }}
                        onChange={(e) => {
                          const v = e.target.value;
                          setName(v);
                          if (touched.name || errors.name) {
                            setErrors((prev) => ({ ...prev, name: validateField('name', { name: v }) }));
                          }
                        }}
                      />
                      <p className={`err${errors.name ? ' on' : ''}`} data-err="name">
                        {errors.name || ''}
                      </p>
                    </div>

                    <div
                      className={`fld${
                        !errors.email && touched.email && emailRe.test(email.trim()) ? ' ok' : ''
                      }`}
                    >
                      <label htmlFor="enq-email">
                        Email address <span>Required</span>
                      </label>
                      <input
                        id="enq-email"
                        name="email"
                        type="email"
                        placeholder="priya@company.com"
                        value={email}
                        aria-invalid={Boolean(errors.email)}
                        onBlur={() => {
                          setTouched((t) => ({ ...t, email: true }));
                          setErrors((e) => ({ ...e, email: validateField('email') }));
                        }}
                        onChange={(e) => {
                          const v = e.target.value;
                          setEmail(v);
                          if (touched.email || errors.email) {
                            setErrors((prev) => ({ ...prev, email: validateField('email', { email: v }) }));
                          }
                        }}
                      />
                      <p className={`err${errors.email ? ' on' : ''}`} data-err="email">
                        {errors.email || ''}
                      </p>
                    </div>

                    <div className="fld">
                      <label htmlFor="enq-location">Country</label>
                      <div className="sel">
                        <select
                          id="enq-location"
                          name="location"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <span className="sel-ch" aria-hidden="true">
                          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M2 3.5 5 6.5 8 3.5" />
                          </svg>
                        </span>
                      </div>
                    </div>

                    <div className={`fld${!errors.website && website.trim() && urlRe.test(website.trim()) ? ' ok' : ''}`}>
                      <label htmlFor="enq-website">
                        Current website <span>Optional</span>
                      </label>
                      <input
                        id="enq-website"
                        name="website"
                        type="text"
                        placeholder="yourcompany.com"
                        value={website}
                        aria-invalid={Boolean(errors.website)}
                        onBlur={() => {
                          setTouched((t) => ({ ...t, website: true }));
                          setErrors((e) => ({ ...e, website: validateField('website') }));
                        }}
                        onChange={(e) => {
                          const v = e.target.value;
                          setWebsite(v);
                          if (errors.website) {
                            setErrors((prev) => ({ ...prev, website: validateField('website', { website: v }) }));
                          }
                        }}
                      />
                      <p className={`err${errors.website ? ' on' : ''}`} data-err="website">
                        {errors.website || ''}
                      </p>
                    </div>

                    <div className="fld full">
                      <label htmlFor="enq-message">
                        A short brief or goals <span>Optional</span>
                      </label>
                      <textarea
                        id="enq-message"
                        name="message"
                        placeholder="What does the business do, and what do you want the new site to achieve?"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Step 3: Review */}
                <fieldset
                  className={`st${step === 3 ? ' on' : ''}`}
                  style={{ '--x': step === 3 ? '0px' : '48px' }}
                  disabled={step !== 3}
                >
                  <legend className="st-h">Check everything before sending</legend>
                  <p className="st-s">Click Edit on any row to adjust before submitting.</p>

                  <dl className="rvw">
                    <div>
                      <dt className="mono">Services</dt>
                      <dd>{services.join(', ') || '—'}</dd>
                      <button type="button" className="tl" onClick={() => goStep(0)}>
                        Edit
                      </button>
                    </div>
                    <div>
                      <dt className="mono">Project</dt>
                      <dd>{projectType || '—'}</dd>
                      <button type="button" className="tl" onClick={() => goStep(1)}>
                        Edit
                      </button>
                    </div>
                    <div>
                      <dt className="mono">Budget</dt>
                      <dd>{budget || '—'}</dd>
                      <button type="button" className="tl" onClick={() => goStep(1)}>
                        Edit
                      </button>
                    </div>
                    <div>
                      <dt className="mono">Launch</dt>
                      <dd>{timeline || '—'}</dd>
                      <button type="button" className="tl" onClick={() => goStep(1)}>
                        Edit
                      </button>
                    </div>
                    <div>
                      <dt className="mono">You</dt>
                      <dd>
                        {name}
                        <span>
                          {email}
                          {location ? ` · ${location}` : ''}
                          {website ? ` · ${website}` : ''}
                        </span>
                      </dd>
                      <button type="button" className="tl" onClick={() => goStep(2)}>
                        Edit
                      </button>
                    </div>
                    {message && (
                      <div>
                        <dt className="mono">Notes</dt>
                        <dd className="rvw-msg">{message}</dd>
                        <button type="button" className="tl" onClick={() => goStep(2)}>
                          Edit
                        </button>
                      </div>
                    )}
                  </dl>

                  <p className="consent mono">
                    By sending this, you agree to me replying by email under the{' '}
                    <Link className="tl" to="/privacy-policy/">
                      Privacy policy
                    </Link>
                    .
                  </p>
                </fieldset>
              </div>

              <div className="enq-ft">
                <button
                  type="button"
                  className="enq-back"
                  disabled={step === 0}
                  onClick={() => goStep(step - 1)}
                >
                  <span aria-hidden="true">←</span> Back
                </button>
                <span className="enq-n mono tn" data-n="">
                  Step {step + 1} of 4
                </span>
                <button type="submit" className="btn">
                  <span>{step === 3 ? 'Send enquiry' : 'Continue'}</span>
                  <SlideArrows />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* What happens next sequence — custom illustration left, content right */}
      <section className="nx">
        <div className="wrap nx-grid">
          <div className="nx-im" style={{ width: '100%', minHeight: '420px' }}>
            <img
              ref={nxImgRef}
              src="/img/contact-next.jpg"
              alt="Illustrated portrait of Nishant Sharma reviewing a project roadmap over coffee"
              style={{ opacity: 1, objectPosition: '50% 25%' }}
            />
          </div>

          <div>
            <WordReveal as="h2" className="h2" lines={[['What happens next']]} />

            <div className="nx-seq" data-seq="" ref={seqRef}>
              <div className="nx-line" aria-hidden="true">
                <i data-seq-fill="" style={{ '--p': 0 }} />
              </div>
              <ol>
                {NEXT_STEPS.map((n) => (
                  <li key={n.num} className="nx-it">
                    <span className="nx-dot" aria-hidden="true" />
                    <span className="mono">{n.num}</span>
                    <h3>{n.title}</h3>
                    <p>{n.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
