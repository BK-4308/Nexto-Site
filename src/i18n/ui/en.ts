/**
 * 화면 문구 — 영어. 키는 ko.ts 와 같아야 한다(UiDict 타입 — 빠지면 빌드 오류).
 * 번역 원칙·용어 = docs/설계/08_다국어.md §5(간결한 B2B 영어 · 사실은 한국어와 같게).
 */
import type { UiDict } from './ko';

export const en: UiDict = {
  meta: {
    siteName: 'NEXTO Co., Ltd.',
    titleTemplate: '%s — NEXTO',
    defaultTitle: 'NEXTO Co., Ltd. — WE ARE ALWAYS NEXT TO YOU',
    description:
      'NEXTO Co., Ltd. builds software and systems for industrial and factory automation (PLC, HMI, SCADA), MES and smart factories, AI and big data, RemoteSupport remote access and digital signage (DID).',
  },

  common: {
    contact: 'Contact Us',
    viewAll: 'View all',
    learnMore: 'Learn more',
    comingSoon: 'Coming soon',
    home: 'Home',
    skipToContent: 'Skip to content',
  },

  lang: {
    switchLabel: 'Language',
  },

  theme: {
    toggle: 'Toggle light/dark mode',
    light: 'Light',
    dark: 'Dark',
  },

  nav: {
    about: 'About',
    business: 'Business',
    businessAll: 'All business areas',
    projects: 'Projects',
    news: 'News',
    contact: 'Contact',
    footerCompany: 'Company',
    footerBusiness: 'Business',
    footerContact: 'Contact',
    ceo: 'CEO',
    bizNo: 'Business Registration No.',
    mailOrderNo: 'Mail-order Business Reg. No.',
  },

  keywords: {
    techTagline: 'Technologies',
    techTitle: 'Related Technologies',
    techSubtitle: 'Select a term to see a plain-language explanation in our glossary.',
    faqTagline: 'FAQ',
    faqTitle: 'Frequently Asked Questions',
    glossaryNav: 'Glossary',
    glossaryTagline: 'Glossary',
    glossaryHeadline: 'From factory automation to AI —\na technology glossary',
    glossaryIntro:
      'Factory and industrial automation, PLC, HMI and SCADA, MES and smart factory, AI, deep learning, big data, digital twin and remote access — common industry terms explained in plain language.',
    aka: 'Also known as',
    related: 'Related service',
  },

  projects: {
    title: 'Projects',
    tagline: 'Projects',
    headline: 'Automation projects\nproven in the field',
    intro: 'From production and shipping automation at feed mills to public environmental facilities — featured factory and industrial automation projects designed and built by NEXTO.',
  },

  blog: {
    title: 'News',
    subtitle: 'Technology trends, industry news and NEXTO announcements.',
    pageSuffix: (n: number) => ` — Page ${n}`,
    newer: 'Newer',
    older: 'Older',
    backToList: 'Back to News',
    backToProjects: 'Back to Projects',
    all: 'All',
    empty: 'No posts in this category yet.',
    related: 'Related news',
    allNews: 'All news',
    readingTime: (min: number) => `${min} min read`,
    yearSuffix: '',
    categories: { tech: 'Tech Trends', industry: 'Industry News', notice: 'Notice', etc: 'Other', project: 'Project' },
    rssTitle: 'NEXTO News',
  },

  share: {
    label: 'Share:',
    x: 'Share on X (Twitter)',
    facebook: 'Share on Facebook',
    linkedin: 'Share on LinkedIn',
    whatsapp: 'Share on WhatsApp',
    email: 'Share by email',
  },

  notFound: {
    title: 'Page not found',
    error: 'Error',
    heading: 'We couldn’t find that page.',
    body: 'The address may have changed or the page may have been removed. Please start again from the home page.',
    home: 'Go to home',
  },

  home: {
    whoTitle: 'A technology partner that’s always by your side',
    whoItems: [
      {
        title: 'We start on the ground',
        description: 'We learn how your plant, facility or store actually runs, then design a system that fits it.',
      },
      {
        title: 'Software we build ourselves',
        description: 'From control systems to signage CMS and remote support products, we develop our core software in-house.',
      },
      {
        title: 'With you after go-live',
        description: 'Remote support lets us check and fix issues quickly without a site visit — and we stay responsible for operation and maintenance.',
      },
    ],
    whoBody:
      'NEXTO connects on-site equipment, screens and people through software, making our customers’ work simpler and more reliable.',
    casesTitle: 'Featured Industrial Automation Projects',
    casesSubtitle:
      'From production and shipping automation at feed mills to operations automation at public environmental facilities — systems NEXTO has built and operates.',
    ctaTitle: 'Planning a project?',
    ctaSubtitle: 'Industrial automation, digital signage or remote support — let’s work it out together.',
  },

  about: {
    title: 'About',
    description: (_name: string, nameEn: string) =>
      `${nameEn} — a technology company building industrial automation, digital signage and remote support software. Company overview and directions.`,
    heroTitle: 'A technology partner\nalways by your side',
    heroSubtitle: (_name: string, slogan: string) =>
      `NEXTO is a technology company that develops and deploys its own software for plant process control and production management, digital signage and remote support. "${slogan}" — always by our customers’ side.`,
    overviewTitle: 'Company Overview',
    rows: {
      name: 'Company',
      ceo: 'CEO',
      founded: 'Founded',
      bizNo: 'Business Reg. No.',
      business: 'Business areas',
      address: 'Address',
      contact: 'Contact',
    },
    foundedYear: (y: string) => y,
  },

  contact: {
    title: 'Contact',
    heroTitle: 'Contact Us',
    heroSubtitle: 'Automation, smart factory or AI adoption — feel free to ask us anything.',
    formTitle: 'Online Inquiry',
    formIntro: 'Fill out the form below and we’ll reply within 24 business hours.',
    name: 'Name *',
    company: 'Company',
    email: 'Email *',
    phone: 'Phone',
    type: 'Inquiry type',
    message: 'Message *',
    consent: 'I agree to the collection and use of my personal information (used only to handle and answer this inquiry).',
    submit: 'Send inquiry',
    sending: 'Sending…',
    typeAutomation: (s: string) => `Industrial Automation — ${s}`,
    typeOther: 'Other',
    mailSubject: '[NEXTO website · EN] New inquiry received',
    mailFrom: 'NEXTO website (English)',
    sentTitle: 'Your inquiry has been received',
    sentMessage: 'We’ll reply to the email you provided within 24 business hours. Thank you.',
    ok: 'OK',
    infoTitle: 'Contact',
    infoSubtitle: 'Reach out anytime.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    addressLabel: 'Address',
  },

  businessHub: {
    title: 'Business',
    description: 'NEXTO’s business areas — industrial automation, digital signage (DID) and RemoteSupport remote support.',
    heroTitle: 'Software that connects\nthe field and the screen',
    heroIntro:
      'From automation systems that control plant equipment, to signage that manages displays across many locations, to RemoteSupport for supporting devices remotely — NEXTO builds products and services with technology proven in the field.',
    areasSubtitle: 'Select an area to learn more.',
    ctaTitle: 'Questions about any of our areas?',
    ctaSubtitle: 'Tell us about your site and we’ll propose the right solution.',
  },

  businessDetail: {
    features: 'Key Features',
    useCases: 'Where It’s Used',
    others: 'Other Business Areas',
    ctaTitle: (area: string) => `Considering ${area}?`,
    ctaSubtitle: 'Tell us about your site and we’ll propose the right setup.',
  },

  automationHub: {
    heroTitle: 'Automation built for your site,\nso your process never stops',
    heroIntro:
      'We design and build process control and production management (MES) for feed mills, sewage treatment plants, incineration plants and general factories — and stay with you through operation and maintenance.',
    serviceType: 'Industrial automation system deployment and operation',
    solutionsSubtitle:
      'From assessment to deployment and operation — the technology your site needs. Explore each solution for details.',
    industriesSubtitle: 'Centered on feed manufacturing, we apply process automation across a wide range of sites.',
    roadmapTitle: 'Built together, step by step.',
    roadmapSubtitle: 'Start where the impact is greatest, then move forward one phase at a time — confirming results at each step.',
    casesTitle: 'Featured Projects',
    whyTitle: 'Why NEXTO',
    whySubtitle: 'From design to operation, we keep your site running.',
    ctaTitle: 'Considering automation?',
    ctaSubtitle: 'From assessing where you are today to full deployment — let’s work it out together.',
  },

  solution: {
    pageTitle: (s: string, hub: string) => `${s} — ${hub}`,
    allSolutions: 'All solutions',
    challenge: 'The Challenge',
    approachTitle: 'How we work',
    approachSubtitle: 'From on-site assessment to stabilization, confirming results at every step.',
    scopeTitle: 'Scope',
    scopeSubtitle: 'The core deliverables NEXTO provides.',
    outcomes: 'Expected Outcomes',
    more: 'Other Solutions',
    ctaTitle: 'Need this solution?',
    ctaSubtitle: 'From on-site assessment to deployment and operation — let’s work it out together.',
    stepPrefix: /^Phase \d+:\s*/,
  },

  sections: {
    businessAreas: 'Our Business',
    businessLinks: 'Business areas',
    cases: 'Featured Industrial Automation Projects',
    valuesTitle: 'Our Values',
    valuesSubtitle: 'How NEXTO works.',
    historyTitle: 'Our Journey',
    historySubtitle:
      'From production and shipping automation at feed mills to public environmental facilities — the projects we’ve delivered in the field.',
    historyCases: 'featured projects',
    historyFounded: 'Company founded',
    historyFoundedDetail: (name: string) => `${name} founded`,
    historyRound: (client: string, n: number) => `${client} (Phase ${n})`,
    industries: 'Industries',
    featured: 'Core strength',
    solutions: 'Solutions',
    location: 'Location',
  },

  location: {
    phone: 'Phone',
    email: 'Email',
    hq: 'Headquarters',
    copy: 'Copy address',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    naver: 'Naver Map',
    kakao: 'Kakao Map',
    mapTitle: (name: string) => `${name} location map`,
  },

  heroSlider: {
    label: 'About NEXTO',
    tabs: 'Choose a slide',
    pause: 'Pause autoplay',
    resume: 'Resume autoplay',
    remoteBadge: 'Encrypted · 4 devices connected',
    linuxServer: 'Linux server',
  },

  art: {
    cyberAlt: 'Illustration of an AI chip, circuits and a neural network',
    twin: {
      cloud: 'Cloud',
      analytics: 'Analytics',
      ai: 'AI',
      equipment: 'Equipment',
      robotics: 'Robotics',
      gateway: 'Gateway',
      control: 'Control',
      up: '▲ IoT signals',
      down: '▼ Optimized decisions',
      status: 'DIGITAL TWIN · LIVE SYNC',
    },
    card: {
      utilization: 'Uptime',
      autoRun: 'RUN · AUTO',
      ticker: 'Today’s notice · Upcoming events · Sunny 18℃ · Today’s notice · Upcoming events',
      remoteSession: 'Remote session · Encrypted',
      liveStatus: 'Live status',
      anomaly: 'Anomaly',
      justNow: 'Just now · Alert',
      log: 'Log',
    },
    factory: {
      siloTemp: 'SILO B-2 · TEMP',
      normal: 'Normal',
      mixLine: 'Mixing line · Uptime',
      batch: 'Batch 3/5',
      bulk: 'Bulk loading',
      loading: '2 trucks · Loading',
      predictive: 'Predictive maint.',
      pellet: 'Pellet mill #2 · D-12',
    },
    mes: {
      status: { done: 'Done', run: 'Running', wait: 'Queued' },
      title: 'Operations Overview',
      site: 'Feed Plant 1',
      target: 'Today’s target',
      produced: 'Produced today',
      rate: 'Achieved',
      running: 'Equipment running',
      units: '',
      production: 'Production',
      cols: ['Status', 'Product', 'Target', 'Produced'],
      equipment: 'Equipment status',
      check: 'Check',
      stock: 'Bulk stock',
      shipped: 'Shipped · Weighbridge linked',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
    signage: {
      location: 'HQ 1F Lobby',
      weather: 'Sunny · Air quality good',
      fx: 'Exchange rates',
      fxBase: 'Base rate',
      notice: 'Notice',
      elevatorWeather: '12° Sunny',
      ticket: 'Now serving',
      deskPrefix: 'Desk ',
      deskSuffix: '',
      waitPrefix: '',
      waitSuffix: ' waiting',
      devices: '128 devices · 128 online',
      schedule: 'Billboards · Lobby · Elevators · Stores — 6 scheduled',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    },
    why: {
      toastTitle: 'Remote check complete',
      toastSub: 'Fixed without a site visit',
    },
    challenge: {
      dataCards: { LOGBOOK: 'Handwritten', EXCEL: 'Spreadsheets', PLC: 'Equipment', QC: 'Quality', SHIP: 'Shipping' },
      manual: 'Manual',
      autoLine: 'Automated',
    },
  },
};
