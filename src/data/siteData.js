// Dynamic experience calculation from resume dates (auto-updates while at Duple IT Solutions)
const NOW = new Date();
const diffMonths = (sy, sm, ey = NOW.getFullYear(), em = NOW.getMonth() + 1) =>
  Math.max(0, (ey - sy) * 12 + (em - sm));
const fmtDur = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y && m) return `${y} yr${y > 1 ? 's' : ''} ${m} mo${m > 1 ? 's' : ''}`;
  if (y) return `${y} yr${y > 1 ? 's' : ''}`;
  return `${m} mo${m > 1 ? 's' : ''}`;
};

const INTERN_MONTHS = diffMonths(2022, 11, 2023, 5); // Nov 2022 – May 2023 (6 mos)
const FARENEXUS_MONTHS = diffMonths(2023, 8, 2025, 5); // Aug 2023 – May 2025 (1 yr 9 mos)
const DUPLE_MONTHS = diffMonths(2025, 6); // Jun 2025 – Present
const FULLTIME_MONTHS = FARENEXUS_MONTHS + DUPLE_MONTHS;
const TOTAL_MONTHS = INTERN_MONTHS + FULLTIME_MONTHS;

export const EXPERIENCE = {
  internDuration: fmtDur(INTERN_MONTHS),
  farenexusDuration: fmtDur(FARENEXUS_MONTHS),
  dupleDuration: fmtDur(DUPLE_MONTHS),
  fullTimeDuration: fmtDur(FULLTIME_MONTHS),
  totalDuration: fmtDur(TOTAL_MONTHS),
  totalYearsPlus: `${(Math.floor((TOTAL_MONTHS / 12) * 10) / 10).toFixed(1)}+`,
  fullTimeYearsPlus: `${(Math.floor((FULLTIME_MONTHS / 12) * 10) / 10).toFixed(1)}+`,
};

export const SITE_INFO = {
  fullName: 'Nishant Sharma',
  firstName: 'Nishant',
  upperName: 'NISHANT',
  role: 'Full Stack Developer',
  roleLong: 'Full Stack Developer (MERN · Java / Spring Boot · Next.js)',
  email: 'nishantdeveloper983@gmail.com',
  phone: '8894315752',
  phoneDisplay: '+91 88943 15752',
  phoneHref: 'tel:+918894315752',
  location: 'Mohali, India',
  timezone: 'IST · UTC+5:30',
  linkedin: 'https://www.linkedin.com/in/nishantsharma8',
  portfolioUrl: 'https://nishant-sharma-portfolio-henna.vercel.app/',
  experience: EXPERIENCE.totalYearsPlus,
  experienceFull: EXPERIENCE.totalDuration,
  fullTimeExperience: EXPERIENCE.fullTimeDuration,
  projectsCount: '8+',
  availabilityShort: 'Open for Full Stack roles & projects',
  availabilityLong: 'Available for roles & freelance projects',
};

export const PLATFORM_ICONS = {
  nextjs: 'M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z',
  frontend: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2a8 8 0 0 1 7.75 6H4.25A8 8 0 0 1 12 4zm-8 8c0-.34.03-.67.07-1h15.86c.04.33.07.66.07 1a8 8 0 0 1-16 0z',
  fullstack: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
  ai: 'M12 1.5l2.6 7.4L22 11.5l-7.4 2.6L12 21.5l-2.6-7.4L2 11.5l7.4-2.6L12 1.5z',
  backend: 'M4 5h16v4H4V5zm0 6h16v4H4v-4zm0 6h16v4H4v-4z',
  database: 'M12 2C7.03 2 3 3.79 3 6v12c0 2.21 4.03 4 9 4s9-1.79 9-4V6c0-2.21-4.03-4-9-4zm0 2c3.87 0 7 1.12 7 2s-3.13 2-7 2-7-1.12-7-2 3.13-2 7-2zm7 14c0 .88-3.13 2-7 2s-7-1.12-7-2v-3.2c1.69.98 4.24 1.5 7 1.5s5.31-.52 7-1.5V18zm0-6c0 .88-3.13 2-7 2s-7-1.12-7-2V8.8c1.69.98 4.24 1.5 7 1.5s5.31-.52 7-1.5V12z',
  devops: 'M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
};

export const PLATFORMS = [
  { key: 'ai', label: 'AI & Automation', count: 1, suffix: ' shipped', icon: PLATFORM_ICONS.ai },
  { key: 'fullstack', label: 'Full Stack & MERN', count: 3, suffix: ' shipped', icon: PLATFORM_ICONS.fullstack },
  { key: 'frontend', label: 'React / Vue / Angular', count: 2, suffix: ' shipped', icon: PLATFORM_ICONS.frontend },
  { key: 'nextjs', label: 'Next.js', count: 2, suffix: ' shipped', icon: PLATFORM_ICONS.nextjs },
];

export const TRAIL_IMAGES = [
  '/wp-content/themes/ashish/assets/img/w/forma/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/alvara-house/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/agency/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/norholm-freight/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/oriel/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/tarn/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/w/future-flow/mock-sm.webp',
  '/wp-content/themes/ashish/assets/img/trail/p-desk.webp',
];

export const HOME_SELECTED_WORKS = [
  {
    num: '01 / 08',
    platform: 'Full Stack · Live',
    title: 'My Life My Story',
    slug: 'my-life-my-story',
    subtitle: 'Digital Legacy & Obituary Platform',
    desc: 'A digital legacy platform with a secure vault for wills and personal documents accessible by designated successors, RBAC security, Canva-like template editor, and interactive 3D memorial booklets.',
    tags: ['Secure Vault', 'Template Editor', '3D Booklets', 'RBAC'],
    metric: 'Live',
    metricLabel: 'mylifemystoryobituaryservices.com',
    liveUrl: 'https://mylifemystoryobituaryservices.com/',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/alvara-house/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/alvara-house/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/alvara-house/mock.webp 2400w',
  },
  {
    num: '02 / 08',
    platform: 'React.js · Live',
    title: 'JPEW Exports',
    slug: 'jpew-exports',
    subtitle: 'Product Showcase & Admin Management Platform',
    desc: 'A product showcase website with a full CRUD admin dashboard for product and content management, inquiry-based lead capture without user login, and responsive cross-device UI.',
    tags: ['React.js', 'Admin CRUD', 'Lead System', 'Responsive UI'],
    metric: 'Live',
    metricLabel: 'jpewexports.vercel.app',
    liveUrl: 'https://jpewexports.vercel.app/',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/agency/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/agency/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/agency/mock.webp 2400w',
  },
  {
    num: '03 / 08',
    platform: 'Next.js · Live',
    title: 'EverBond',
    slug: 'everbond',
    subtitle: 'Events-First Dating & Social Discovery App',
    desc: 'A modern dating and social app centered around real-world plans — discover local events, mark interest, meet fellow attendees, and build meaningful connections.',
    tags: ['Dating App', 'Next.js', 'Social Discovery', 'Mobile-First'],
    metric: 'Live',
    metricLabel: 'everbond.live',
    liveUrl: 'https://everbond.live/',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/holm/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/holm/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/holm/mock.webp 2400w',
  },
  {
    num: '04 / 08',
    platform: 'Full Stack · Live',
    title: 'GuardianFlow',
    slug: 'guardianflow',
    subtitle: 'Zero-Trust School Safety & Dismissal Platform',
    desc: 'K–12 dismissal platform with real-time zone tracking, custody-aware handoffs, biometric auth, trusted device registry, tamper alerts, and 8 admin workspace modules.',
    tags: ['Zero-Trust Auth', 'Next.js', '8 Admin Modules', 'Audit Logging'],
    metric: 'Live',
    metricLabel: 'guardianflow.up.railway.app',
    liveUrl: 'https://guardianflow.up.railway.app/',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/parley/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/parley/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/parley/mock.webp 2400w',
  },
  {
    num: '05 / 08',
    platform: 'MERN Stack',
    title: 'Shipment Management',
    slug: 'shipment-management-system',
    subtitle: 'Enterprise Delivery Tracking · Duple IT Solutions',
    desc: 'Developed a shipment management system enabling 5K+ active users to track deliveries in real time, backed by Node.js/Express REST APIs and optimized MongoDB aggregations.',
    tags: ['MERN Stack', 'REST APIs', 'MongoDB', '5K+ Users'],
    metric: '25%',
    metricLabel: 'reduction in support queries',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/norholm-freight/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/norholm-freight/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/norholm-freight/mock.webp 2400w',
  },
  {
    num: '06 / 08',
    platform: 'Next.js',
    title: 'Custom CMS & SEO',
    slug: 'custom-cms-platform',
    subtitle: 'Enterprise Content Systems · Duple IT Solutions',
    desc: 'Built customized, responsive CMS platforms tailored for client content curation with Next.js SSR, SSG, ISR, dynamic routing, XML sitemaps, structured data, and Core Web Vitals tuning.',
    tags: ['Next.js', 'SSR / SSG / ISR', 'SEO', 'WCAG 2.1'],
    metric: '30%',
    metricLabel: 'higher customer satisfaction',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/oriel/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/oriel/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/oriel/mock.webp 2400w',
  },
  {
    num: '07 / 08',
    platform: 'AI Automation',
    title: 'AI Persona Workflows',
    slug: 'ai-persona-automation',
    subtitle: 'Prompt-Driven Task Automation · Duple IT Solutions',
    desc: 'Implemented AI-powered personas inside web applications so users can execute project tasks via prompt-driven automation, alongside AI-assisted workflows that accelerated delivery by up to 400%.',
    tags: ['AI Personas', 'Prompt Automation', 'Cursor AI', 'SonarCloud AI'],
    metric: '240+',
    metricLabel: 'engineering hours saved',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/tarn/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/tarn/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/tarn/mock.webp 2400w',
  },
  {
    num: '08 / 08',
    platform: 'React.js',
    title: 'Client Analytics Suite',
    slug: 'client-analytics-dashboards',
    subtitle: 'Dashboards & Third-Party APIs · Farenexus Solutions',
    desc: 'Built analytics dashboards used by 1K+ clients, integrated Google Maps, Distance Matrix, and Reslynx APIs, and optimized SSR/ISR rendering to cut load times by 35%.',
    tags: ['React.js', 'SSR / ISR', 'Google Maps API', 'Recharts / D3.js'],
    metric: '35%',
    metricLabel: 'faster load time for 1K+ clients',
    fit: false,
    src: '/wp-content/themes/ashish/assets/img/w/future-flow/mock-sm.webp',
    srcSet: '/wp-content/themes/ashish/assets/img/w/future-flow/mock-sm.webp 1200w, /wp-content/themes/ashish/assets/img/w/future-flow/mock.webp 2400w',
  },
];

export const SERVICES_LIST = [
  {
    id: 'frontend',
    num: '01',
    dv: '०१',
    title: 'Frontend',
    shortDesc: 'Scalable React.js, Next.js, Vue.js & Angular interfaces built with TypeScript, Tailwind CSS, HTML/SCSS & WCAG 2.1.',
    img: '/wp-content/themes/ashish/assets/img/sv-p-websites.webp',
    proj: 'JPEW Exports',
    timingShort: 'React · Next · Vue · Angular',
    timingFull: 'Component architecture, hooks & responsive UI',
    builtOn: 'React.js, Next.js, Vue.js, Angular, TypeScript, ES6+, HTML, Tailwind CSS, SCSS, Material UI, Styled Components',
    detailIntro: 'High-performance, responsive interfaces engineered with reusable component libraries and custom hooks that cut integration time by up to 40%.',
    deliverables: [
      'Reusable React, Next.js, Vue.js & Angular component systems',
      'TypeScript & modern ES6+ architecture',
      'HTML, Tailwind CSS, SCSS, Material UI & Styled Components',
      'Custom React hooks for faster API integration',
      'Cross-browser, mobile-first responsive layouts',
      'WCAG 2.1 accessibility & smooth UI states',
    ],
    ctaLabel: 'Ask about frontend engineering',
  },
  {
    id: 'fullstack',
    num: '02',
    dv: '०२',
    title: 'Full Stack',
    shortDesc: 'MERN & Java / Spring Boot microservices with Kafka, REST/SOAP APIs, OAuth, JWT, RBAC, MongoDB & MySQL.',
    img: '/wp-content/themes/ashish/assets/img/sv-p-redesign.webp',
    proj: 'My Life My Story',
    timingShort: 'MERN · Java · Spring Boot',
    timingFull: 'Microservices, APIs, databases & secure auth',
    builtOn: 'Node.js, Express.js, Java, Spring Boot, Spring Security, Microservices, OOPs, Kafka, REST/SOAP, MongoDB, MySQL, OAuth, JWT',
    detailIntro: 'End-to-end web products and microservices engineered across MERN and Java/Spring Boot stacks with OAuth/JWT/RBAC security and optimized databases.',
    deliverables: [
      'REST, SOAP & GraphQL API design and documentation (Swagger)',
      'Java, Spring Boot, Spring MVC & Microservices architecture',
      'Node.js & Express.js middleware and modular services',
      'OAuth, JWT, Spring Security & Role-Based Access Control (RBAC)',
      'MongoDB indexing/aggregations & MySQL relational modeling',
      'Kafka event-driven messaging & Redis caching',
    ],
    ctaLabel: 'Ask about full stack builds',
  },
  {
    id: 'ai-automation',
    num: '03',
    dv: '०३',
    title: 'AI Workflows',
    shortDesc: 'Prompt-driven AI personas inside web apps plus AI-assisted delivery cycles up to 400% faster.',
    img: '/wp-content/themes/ashish/assets/img/sv-p-brand-motion.webp',
    proj: 'AI Workflows',
    timingShort: 'AI Personas · Automation',
    timingFull: 'In-app automation & accelerated engineering',
    builtOn: 'Cursor AI, GitHub Copilot, Gemini, ChatGPT, SonarCloud AI, SonarQube',
    detailIntro: 'Embedded AI-powered personas that let users execute complex project tasks through natural prompts while dramatically cutting manual effort.',
    deliverables: [
      'In-app AI persona & prompt-driven workflows',
      'Automated task execution & smart assistants',
      'Real-time collaboration & Kafka/Redis chat systems',
      'Code quality audits with SonarQube & SonarCloud AI',
      'AI-accelerated prototyping & debugging',
      '90% faster debugging cycles via structured workflows',
    ],
    ctaLabel: 'Ask about AI integration',
  },
  {
    id: 'cms-seo',
    num: '04',
    dv: '०४',
    title: 'CMS & SEO',
    shortDesc: 'Customized CMS platforms with Next.js SSR, SSG, ISR, structured metadata, and Core Web Vitals optimization.',
    img: '/wp-content/themes/ashish/assets/img/sv-p-ecommerce.webp',
    proj: 'Custom CMS',
    timingShort: 'SSR · SSG · ISR · SEO',
    timingFull: 'Performance, crawlability & content curation',
    builtOn: 'Next.js SSR/SSG/ISR, XML Sitemaps, Robots.txt, JSON/XML, Core Web Vitals',
    detailIntro: 'Tailored content management systems engineered for effortless curation, fast initial loads, and strong search engine visibility.',
    deliverables: [
      'Custom CMS tailored to client workflows',
      'Next.js SSR, SSG & ISR rendering strategies',
      'Dynamic routing, metadata & structured data',
      'Automated XML sitemaps & robots.txt',
      'Code-splitting, lazy loading & image optimization',
      'Core Web Vitals & SEO ranking improvements',
    ],
    ctaLabel: 'Ask about CMS & SEO',
  },
  {
    id: 'dashboards',
    num: '05',
    dv: '०५',
    title: 'Cloud & QA',
    shortDesc: 'AWS & Azure delivery, Jenkins/TeamCity CI/CD, JUnit/Mockito testing, SonarQube, Swagger, Postman & dashboards.',
    img: '/wp-content/themes/ashish/assets/img/sv-p-care.webp',
    proj: 'Analytics Suite',
    timingShort: 'AWS · Azure · CI/CD · QA',
    timingFull: 'Cloud pipelines, automated testing & data viz',
    builtOn: 'AWS, Azure, Jenkins, TeamCity, Gradle, Maven, JUnit, Mockito, SonarQube, Swagger, Postman, Recharts, D3.js',
    detailIntro: 'Cloud-ready deployments, comprehensive automated testing, API verification, and interactive analytics dashboards shipped through reliable CI/CD.',
    deliverables: [
      'AWS & Azure deployments with Jenkins & TeamCity CI/CD',
      'Unit & mock testing using JUnit and Mockito',
      'API documentation & testing with Swagger & Postman',
      'Static code analysis with SonarQube & SonarCloud AI',
      'Build automation with Gradle, Maven, Git & JIRA',
      'Interactive analytics views with Recharts & D3.js',
    ],
    ctaLabel: 'Ask about cloud, QA & APIs',
  },
];

export const PROCESS_BENTO = [
  {
    num: '01',
    dv: '०१',
    week: 'Phase 1',
    title: 'Discover & Architect',
    desc: 'Clarify requirements, user flows, MongoDB schema design, and API contracts before writing code.',
    img: '/img/about-sketch.jpg',
    cls: 'b2 b2-1 b2-ph',
  },
  {
    num: '02',
    dv: '०२',
    week: 'Phase 2',
    title: 'Component Design',
    desc: 'Translate wireframes and mockups into responsive, accessible React and Next.js component systems.',
    cls: 'b2 b2-2',
  },
  {
    num: '03',
    dv: '०३',
    week: 'Phase 3',
    title: 'Full Stack & AI Build',
    desc: 'Ship Express APIs, JWT/RBAC auth, dashboards, and AI personas — accelerated with Cursor AI and SonarCloud.',
    cls: 'b2 b2-3',
    hasKolam: true,
  },
  {
    num: '04',
    dv: '०४',
    week: 'Phase 4',
    title: 'Optimize & Deploy',
    desc: 'Tune SSR/ISR, Core Web Vitals, SEO metadata, and launch via CI/CD with clean post-deployment reliability.',
    img: '/img/about-hero.jpg',
    cls: 'b2 b2-4 b2-ph',
  },
];

export const RESUME_ITEMS = [
  {
    label: 'Now',
    title: 'Full Stack Developer, Duple IT Solutions Pvt. Ltd.',
    period: `Jun 2025 – Present (${EXPERIENCE.dupleDuration}) · Mohali, IN`,
    desc: 'Building scalable enterprise applications using Java, Spring Boot, Spring Security, Microservices, Kafka, REST/SOAP APIs, OAuth, JWT, RBAC, AWS, Azure, MySQL, Vue.js, Angular, and MERN stack (MongoDB, Express.js, React.js, Node.js). Testing and shipping with JUnit/Mockito, SonarQube, Swagger, Postman, Gradle/Maven, Jenkins & TeamCity. Also delivered responsive CMS platforms (+30% satisfaction), AI-powered automation personas, and a shipment management system for 5K+ active users (-25% support queries).',
  },
  {
    label: 'Before',
    title: 'Frontend Developer, Farenexus Solutions Pvt. Ltd.',
    period: `Aug 2023 – May 2025 (${EXPERIENCE.farenexusDuration}) · Mohali, IN`,
    desc: 'Optimized platform performance with SSR/ISR (-35% load time), built analytics dashboards for 1K+ clients, integrated Google Maps, Distance Matrix & Reslynx APIs (+20% feature adoption), cut dev time by 25% with reusable component libraries, and maintained 99% defect-free releases.',
  },
  {
    label: 'Intern',
    title: 'Frontend Intern, Netweb Tech',
    period: `Nov 2022 – May 2023 (${EXPERIENCE.internDuration}) · Amritsar, IN`,
    desc: 'Delivered 10+ production-ready React modules, enhanced UI/UX consistency (+15% satisfaction), reduced API data rendering time by 20%, and supported 100% on-time feature milestones.',
  },
  {
    label: 'Education',
    title: 'BCA — Software Development & Web Technology',
    period: 'Aug 2018 – Jul 2021',
    desc: 'Gautam Group of Colleges, Hamirpur, HP. Coursework: Web Development, JavaScript, C++, DBMS.',
  },
  {
    label: 'Certs',
    title: 'Certifications',
    period: '2021 – 2022',
    desc: 'The Web Development Bootcamp (2021) · Front-End Web Development Ultimate Guide (2022) · Edureka Full Stack Web Development Program (2022).',
  },
];

export const KEY_ACHIEVEMENTS = [
  { metric: '4', label: 'production-ready apps delivered in 6 months' },
  { metric: '240+', label: 'hours saved via AI-assisted development' },
  { metric: '90%', label: 'reduction in debugging cycles with AI tooling' },
  { metric: '100%', label: 'completion rate, zero critical post-launch issues' },
];

export const RESUME_SKILL_GROUPS = [
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Vue.js', 'Angular', 'JavaScript (ES6+)', 'TypeScript', 'HTML', 'Tailwind CSS', 'SCSS', 'Material UI', 'Styled Components', 'Responsive Design'],
  },
  {
    group: 'Backend & Microservices',
    items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Microservices', 'OOPs', 'Kafka', 'Node.js', 'Express.js', 'REST API', 'SOAP', 'Middleware', 'OAuth', 'JWT', 'RBAC'],
  },
  {
    group: 'Databases & Data',
    items: ['MongoDB (Schema, Indexing, Aggregations)', 'MySQL', 'Redis', 'JSON', 'XML'],
  },
  {
    group: 'Cloud, Build & DevOps',
    items: ['AWS', 'Azure', 'Jenkins', 'TeamCity', 'CI/CD', 'Gradle', 'Maven', 'Git', 'GitHub / GitLab', 'JIRA'],
  },
  {
    group: 'Testing & Code Quality',
    items: ['JUnit / Mockito', 'SonarQube', 'SonarCloud AI', 'Swagger', 'Postman'],
  },
  {
    group: 'Tools & AI Productivity',
    items: ['IntelliJ IDE', 'VS Code', 'Eclipse', 'Cursor AI', 'GitHub Copilot', 'Gemini', 'ChatGPT'],
  },
  {
    group: 'Other & Soft Skills',
    items: ['GraphQL', 'WCAG 2.1', 'SEO (SSR/SSG/ISR)', 'Recharts', 'D3.js', 'Draw.io', 'MS Office / Excel / PowerPoint', 'Teamwork', 'Communication', 'Problem-solving', 'Adaptability'],
  },
];

export const RESUME_TOOLS = [
  'Java',
  'Spring Boot',
  'Microservices',
  'Kafka',
  'React.js',
  'Next.js',
  'Vue.js',
  'Angular',
  'Node.js',
  'MongoDB',
  'MySQL',
  'AWS',
  'Azure',
  'OAuth & JWT',
  'JUnit / Mockito',
  'SonarQube',
  'Swagger',
  'Postman',
  'Jenkins',
  'TeamCity',
  'Gradle / Maven',
  'Cursor AI',
];

export const HOME_FAQS = [
  {
    q: 'What is your core tech stack?',
    a: 'I work across both MERN/Next.js and Java/Spring Boot enterprise stacks — React.js, Next.js, Vue.js, Angular, TypeScript, Tailwind CSS on the frontend; Java, Spring Boot, Microservices, Kafka, Node.js, Express.js, REST/SOAP/GraphQL APIs, OAuth, JWT & RBAC on the backend; MongoDB & MySQL for data; and AWS, Azure, Jenkins, TeamCity, Gradle & Maven for cloud delivery.',
  },
  {
    q: 'What kinds of projects have you built?',
    a: 'I have delivered 8+ end-to-end projects across product, gaming, dating, EdTech safety, visa processing, construction project management, and event management domains — including My Life My Story, JPEW Exports, EverBond, GuardianFlow, enterprise CMS platforms, shipment tracking systems, and analytics dashboards.',
  },
  {
    q: 'How do you use AI in applications and development?',
    a: 'Inside applications, I implement AI-powered personas that let users execute project tasks via prompt-driven automation. In engineering, I use Cursor AI, GitHub Copilot, Gemini, ChatGPT, and SonarCloud AI to accelerate delivery by up to 400% while keeping code quality high.',
  },
  {
    q: 'Are your builds optimized for SEO and performance?',
    a: 'Yes. I use Next.js SSR, SSG, and ISR, dynamic metadata, structured data, XML sitemaps, robots.txt, code-splitting, lazy loading, and image optimization to improve Core Web Vitals and SEO rankings — including cutting load times by 35% in production.',
  },
  {
    q: 'Do you handle both frontend and backend architecture?',
    a: 'Yes. At Duple IT Solutions I build end-to-end MERN applications — covering UI/UX wireframes, reusable React component libraries, Node.js/Express APIs, authentication middleware, MongoDB schema tuning, and CI/CD deployment.',
  },
  {
    q: 'Are you open to remote or international opportunities?',
    a: 'Yes. I am based in Mohali, India (IST · UTC+5:30) and available to collaborate with product teams and founders worldwide via email or phone.',
  },
];

export const PLATFORMS_DETAIL = [
  {
    key: 'nextjs',
    name: 'Next.js',
    tags: 'frontend seo',
    desc: 'SSR, SSG, and ISR architectures for fast load times, dynamic routing, and strong SEO.',
    count: '2 featured projects',
    icon: PLATFORM_ICONS.nextjs,
  },
  {
    key: 'frontend',
    name: 'React, Vue.js & Angular',
    tags: 'frontend',
    desc: 'Reusable hooks, component libraries, TypeScript, responsive layouts, and WCAG 2.1 accessibility.',
    count: '2 featured projects',
    icon: PLATFORM_ICONS.frontend,
  },
  {
    key: 'fullstack',
    name: 'Java, Spring Boot & MERN',
    tags: 'backend',
    desc: 'Microservices, Kafka, REST/SOAP APIs, Node.js, Express, OAuth/JWT/RBAC, MongoDB & MySQL.',
    count: '3 featured projects',
    icon: PLATFORM_ICONS.fullstack,
  },
  {
    key: 'ai',
    name: 'AI Personas & Tooling',
    tags: 'ai',
    desc: 'Prompt-driven task automation inside apps, powered by Cursor AI, Copilot, Gemini & SonarCloud.',
    count: '1 featured project',
    icon: PLATFORM_ICONS.ai,
  },
  {
    key: 'database',
    name: 'MongoDB & MySQL',
    tags: 'backend',
    desc: 'Indexing, aggregation pipelines, relational modeling, JSON/XML, and high-volume query tuning.',
    count: 'Production-tested',
    icon: PLATFORM_ICONS.database,
  },
  {
    key: 'devops',
    name: 'AWS, Azure, CI/CD & QA',
    tags: 'backend seo',
    desc: 'Jenkins, TeamCity, Gradle, Maven, JUnit/Mockito, SonarQube, Swagger, Postman & JIRA.',
    count: 'Enterprise Agile',
    icon: PLATFORM_ICONS.devops,
  },
];

export const ABOUT_PRINCIPLES = [
  {
    num: '01 / 04',
    title: 'Performance. Fast, indexed, measurable.',
    desc: 'SSR, SSG, ISR, code-splitting, lazy loading, and MongoDB indexing tuned for real-world load speeds.',
  },
  {
    num: '02 / 04',
    title: 'Maintainability. Reusable by default.',
    desc: 'Clean TypeScript components, shared React hooks, and modular Express services that cut dev time.',
  },
  {
    num: '03 / 04',
    title: 'AI-Accelerated. Speed without compromise.',
    desc: 'Leveraging Cursor AI, Copilot, and SonarCloud AI to ship up to 400% faster with enterprise-grade quality.',
  },
  {
    num: '04 / 04',
    title: 'Reliability. Secure, accessible, on time.',
    desc: 'JWT, RBAC, WCAG 2.1 accessibility, and Agile code reviews targeting zero critical post-launch issues.',
  },
];

export const ENQUIRY_PROJECT_TYPES = [
  { value: 'Full Stack Web App', sub: 'MERN / Next.js end-to-end build' },
  { value: 'Frontend / Dashboard', sub: 'React.js, TypeScript, Recharts/D3.js' },
  { value: 'AI Automation / Persona', sub: 'Prompt-driven workflows in your app' },
  { value: 'Custom CMS & SEO', sub: 'SSR/SSG/ISR, Core Web Vitals, admin panel' },
  { value: 'Full-Time / Contract Role', sub: 'Hiring for a React/Next.js/Full Stack team' },
];

export const ENQUIRY_BUDGETS = [
  'Full-time role',
  '₹40,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  'Above ₹1,50,000',
];

export const ENQUIRY_TIMELINES = [
  'As soon as possible',
  'In 1 to 3 months',
  'In 3 to 6 months',
  'Just exploring',
];

export const COUNTRIES = [
  'Afghanistan', 'Åland Islands', 'Albania', 'Algeria', 'American Samoa', 'Andorra', 'Angola', 'Anguilla',
  'Antarctica', 'Antigua & Barbuda', 'Argentina', 'Armenia', 'Aruba', 'Australia', 'Austria', 'Azerbaijan',
  'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bermuda',
  'Bhutan', 'Bolivia', 'Bosnia & Herzegovina', 'Botswana', 'Bouvet Island', 'Brazil', 'British Indian Ocean Territory',
  'British Virgin Islands', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada',
  'Cape Verde', 'Caribbean Netherlands', 'Cayman Islands', 'Central African Republic', 'Chad', 'Chile', 'China',
  'Christmas Island', 'Cocos (Keeling) Islands', 'Colombia', 'Comoros', 'Congo - Brazzaville', 'Congo - Kinshasa',
  'Cook Islands', 'Costa Rica', 'Côte d’Ivoire', 'Croatia', 'Cuba', 'Curaçao', 'Cyprus', 'Czechia', 'Denmark',
  'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea',
  'Estonia', 'Eswatini', 'Ethiopia', 'Falkland Islands', 'Faroe Islands', 'Fiji', 'Finland', 'France',
  'French Guiana', 'French Polynesia', 'French Southern Territories', 'Gabon', 'Gambia', 'Georgia', 'Germany',
  'Ghana', 'Gibraltar', 'Greece', 'Greenland', 'Grenada', 'Guadeloupe', 'Guam', 'Guatemala', 'Guernsey', 'Guinea',
  'Guinea-Bissau', 'Guyana', 'Haiti', 'Heard & McDonald Islands', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland',
  'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Isle of Man', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jersey',
  'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon',
  'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Macao', 'Madagascar', 'Malawi',
  'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Martinique', 'Mauritania', 'Mauritius', 'Mayotte',
  'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Montserrat', 'Morocco', 'Mozambique',
  'Myanmar (Burma)', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Caledonia', 'New Zealand', 'Nicaragua',
  'Niger', 'Nigeria', 'Niue', 'Norfolk Island', 'North Korea', 'North Macedonia', 'Northern Mariana Islands',
  'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestinian Territories', 'Panama', 'Papua New Guinea', 'Paraguay',
  'Peru', 'Philippines', 'Pitcairn Islands', 'Poland', 'Portugal', 'Puerto Rico', 'Qatar', 'Réunion', 'Romania',
  'Russia', 'Rwanda', 'Samoa', 'San Marino', 'São Tomé & Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia',
  'Seychelles', 'Sierra Leone', 'Singapore', 'Sint Maarten', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia',
  'South Africa', 'South Georgia & South Sandwich Islands', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka',
  'St. Barthélemy', 'St. Helena', 'St. Kitts & Nevis', 'St. Lucia', 'St. Martin', 'St. Pierre & Miquelon',
  'St. Vincent & Grenadines', 'Sudan', 'Suriname', 'Svalbard & Jan Mayen', 'Sweden', 'Switzerland', 'Syria',
  'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tokelau', 'Tonga', 'Trinidad & Tobago',
  'Tunisia', 'Türkiye', 'Turkmenistan', 'Turks & Caicos Islands', 'Tuvalu', 'U.S. Outlying Islands',
  'U.S. Virgin Islands', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Wallis & Futuna',
  'Western Sahara', 'Yemen', 'Zambia', 'Zimbabwe',
];
