const services = {
  strategy: {
    name: 'Marketing strategy',
    tag: 'Positioning & GTM planning',
    ideal: 'Pre-launch brands, category pivots & Seed–Series B teams',
    kpis: ['CAC Payback', 'Qualified Pipeline', 'Message Clarity'],
    tools: ['ICP Research', 'Messaging Matrix', 'Channel Roadmap'],
    copy: 'Before buying a placement or writing a headline, we work out who needs to hear from you, what they care about and what you want them to do next.',
    files: [
      'Audience, competitor and positioning research',
      'Core value proposition, messaging hierarchy and campaign brief',
      '90-day GTM channel roadmap tied to commercial revenue goals'
    ]
  },
  paid: {
    name: 'Paid media',
    tag: 'Meta Ads, Google Ads & PMax',
    ideal: 'D2C brands, SaaS products & high-intent service offers',
    kpis: ['Blended ROAS', 'MER', 'Cost Per Qualified Lead'],
    tools: ['Meta Ads Manager', 'Google Search & PMax', 'Creative Sprints'],
    copy: 'Reach people while they are discovering a category or actively searching for a solution. We pair audience and keyword choices with creative built to convert.',
    files: [
      'Audience, keyword and high-intent offer architecture',
      'Weekly creative testing sprints (hooks, UGC, static & motion)',
      'Dedicated landing-page message match & attribution reporting'
    ]
  },
  social: {
    name: 'Social, content & creators',
    tag: 'Editorial direction & UGC',
    ideal: 'Consumer brands & founder-led category stories',
    kpis: ['Saves & Shares', 'Organic Reach', 'Creator EMV'],
    tools: ['Content Pillars', 'Creator Seeding', 'Short-Form Reels'],
    copy: 'Give people a reason to follow your brand between launches. We shape a publishing rhythm around the questions, stories and formats your audience comes back for.',
    files: [
      'Content pillars, tone system and monthly editorial calendar',
      'Platform-native copy, short-form scripts and art direction',
      'Creator vetting, seeding briefs and whitelisting direction'
    ]
  },
  seo: {
    name: 'Search & SEO',
    tag: 'Organic capture & authority',
    ideal: 'Compounding inbound pipelines & comparison shoppers',
    kpis: ['Non-Brand Traffic', 'BOFU Conversions', 'Topic Share'],
    tools: ['Intent Mapping', 'Comparison Pages', 'Internal Linking'],
    copy: 'Turn the language your customers search for into pages that answer their questions. We connect search intent with site structure, proof and a clear next step.',
    files: [
      'Bottom-of-funnel keyword & competitor comparison mapping',
      'On-page architecture, schema markup and internal link graph',
      'Editorial briefs written for buyers rather than generic bots'
    ]
  },
  email: {
    name: 'Email & lifecycle',
    tag: 'Flows, retention & CRM',
    ideal: 'E-commerce repeat purchase & SaaS onboarding',
    kpis: ['Flow Revenue %', 'Repeat Rate', 'Activation'],
    tools: ['Klaviyo', 'HubSpot', 'Lifecycle Triggers'],
    copy: 'A first-time subscriber and a returning customer need different messages. We plan email and CRM touchpoints around every stage from signup to advocacy.',
    files: [
      'Audience segmentation and behavior-triggered flow mapping',
      'Welcome, cart recovery, post-purchase and win-back sequences',
      'Campaign launch calendar synced with paid & seasonal offers'
    ]
  },
  pr: {
    name: 'PR & personal branding',
    tag: 'Founder voice & media outreach',
    ideal: 'Founders, executives & category challengers',
    kpis: ['Inbound Deals', 'Tier-1 Features', 'Executive Reach'],
    tools: ['Founder LinkedIn', 'Press Angles', 'Podcast Tour'],
    copy: 'Make the people behind the business easier to understand and remember. We find the stories a founder can speak to with authority and place them in the right rooms.',
    files: [
      'Founder positioning, narrative pillars and voice guidelines',
      'Editorial angles, media pitches and press kit assets',
      'Weekly publishing engine for LinkedIn, X and newsletters'
    ]
  },
  cro: {
    name: 'CRO & landing pages',
    tag: 'Funnel speed & persuasion',
    ideal: 'Brands spending on traffic that leaks at the click',
    kpis: ['CVR Lift', 'Bounce Reduction', 'Lead Quality'],
    tools: ['Figma', 'Webflow / Next.js', 'GA4 & Hotjar'],
    copy: 'Better ads cannot save a confusing landing page. We design and ship focused campaign pages that match the ad promise and guide visitors straight to action.',
    files: [
      'Above-the-fold clarity audit, proof blocks and offer framing',
      'High-speed custom landing pages tailored per paid campaign',
      'Form friction reduction, event tracking and A/B test hypotheses'
    ]
  },
  brand: {
    name: 'Brand & web systems',
    tag: 'Identity, packaging & web',
    ideal: 'Studios, consumer products & software relaunches',
    kpis: ['Brand Recall', 'Direct Traffic', 'Price Power'],
    tools: ['Visual Identity', 'Design Systems', 'Interactive Web'],
    copy: 'A memorable brand earns attention twice—first in the feed and again on the shelf or screen. We craft identities and flagship websites people remember.',
    files: [
      'Logo systems, typography, color direction and brand guidelines',
      'Packaging, campaign key visuals and launch film direction',
      'Production-grade interactive web design and front-end build'
    ]
  }
};

const projects = {
  realtrip: {
    name: 'Realtrip',
    image: 'realtrip.webp',
    url: 'https://realtrip.in',
    tag: 'Travel platform',
    challenge: 'Travelers juggle fragmented tabs before booking. Realtrip needed a unified journey that converts early curiosity into planned itineraries.',
    strategy: 'Paired product discovery positioning with frictionless UX and performance-ready landing architecture.',
    files: ['Product & GTM strategy', 'User experience & booking flow', 'Full-stack web development']
  },
  amata: {
    name: 'Amata Jute Tea',
    image: 'amata.webp',
    url: 'https://amatajutetea.com',
    tag: 'Consumer brand',
    challenge: 'Introducing a distinctive botanical tea category required immediate shelf credibility and a direct-to-consumer store that tells the origin story.',
    strategy: 'Unified brand identity, tactile packaging design and conversion-focused e-commerce storefront.',
    files: ['Brand identity & positioning', 'Packaging design system', 'E-commerce storefront & launch web']
  },
  vivi: {
    name: 'Tales by Vivi',
    image: 'vivi.webp',
    url: 'https://talesbyvivi.com',
    tag: 'Creative portfolio',
    challenge: 'Creative practices often scatter work across social feeds. Tales by Vivi needed an editorial flagship home that commands client confidence.',
    strategy: 'Art-directed visual identity with curated project storytelling and responsive web craft.',
    files: ['Visual identity', 'Editorial portfolio direction', 'Web design and development']
  },
  ishan: {
    name: 'Ishan Mitra',
    url: 'https://ishan.vryks.com',
    tag: 'Personal brand',
    challenge: 'Standing out as an independent voice requires clear positioning and memorable presentation from the first scroll.',
    strategy: 'Distilled personal narrative, editorial content structure and custom portfolio build.',
    files: ['Personal branding & narrative', 'Portfolio content architecture', 'Custom web design']
  },
  misus: {
    name: 'Misus Refactories',
    url: 'https://misus-refactories-psi.vercel.app/',
    tag: 'Industrial software',
    challenge: 'Industrial teams adopt software only when complex operational workflows feel intuitive and reliable.',
    strategy: 'Streamlined enterprise UX alongside scalable SaaS engineering and clear product messaging.',
    files: ['SaaS engineering', 'User experience design', 'Product positioning']
  }
};

const playbooks = {
  launch: {
    name: 'Full-Funnel Launch Playbook',
    kicker: 'GTM Architecture · 6 Weeks',
    summary: 'Coordinate positioning, waitlist capture, creator seeding and paid media so launch week compounds instead of spiking once.',
    steps: [
      'Week 1–2: ICP interviews, offer angle matrix & waitlist landing page live',
      'Week 3–4: Seed 15–25 creators with launch briefs + build Meta/Google creative variants',
      'Week 5: Warm audience email teaser + retargeting pixel warm-up',
      'Week 6: Launch wave across Paid Search, Paid Social, Founder PR & VIP email sequence'
    ]
  },
  creative: {
    name: 'Paid Creative Testing Matrix',
    kicker: 'Performance Media · Weekly',
    summary: 'Never scale on one lucky ad. Structure every sprint around distinct psychological hooks, proof formats and landing page match.',
    steps: [
      '3 Opening Hooks: Problem-agitation, contrarian insight, and rapid visual demo',
      '2 Proof Formats: Founder POV talking head vs. kinetic editorial product showcase',
      'Diagnostic Rule: Measure Thumbstop (3s view) separately from Hold Rate & LP CVR',
      'Graduation: Promote winning hooks into broad prospecting + refresh fatigued variants'
    ]
  },
  bofu: {
    name: 'BOFU Search & Authority Engine',
    kicker: 'Organic Inbound · Compounding',
    summary: 'Capture buyers already comparing options instead of burning budget on generic top-of-funnel blog posts.',
    steps: [
      'Map "vs competitor", "best for [use case]" and pricing intent queries first',
      'Pair every comparison page with real client proof and interactive Scope Estimator CTA',
      'Connect topic clusters with clean internal anchor paths and structured schema',
      'Repurpose high-performing search articles into founder LinkedIn carousels & emails'
    ]
  },
  lifecycle: {
    name: 'Lifecycle & Retention Flywheel',
    kicker: 'CRM & Email · Automated',
    summary: 'Turn acquired traffic into repeat buyers by tailoring every automated message to buyer timing and behavior.',
    steps: [
      'Day 0–5 Welcome Flow: Founder story, social proof & first-conversion incentive',
      'Browse & Cart Abandonment: Objection-handling sequence tailored by category',
      'Post-Purchase Onboarding: Usage tips at Day 3, review/referral ask at Day 14',
      'Win-back & VIP: Early access drops and replenishment nudges based on cohort cadence'
    ]
  }
};

const studioNotes = {
  manifesto: {
    title: 'How VRYKS Works',
    date: 'Updated Dec 2026',
    tag: 'Studio Philosophy',
    body: [
      { h: 'Start with the decision', p: 'What should someone do after they see the work? Visit a store, try a product, book a call? That single answer guides the audience, the message and every channel we invest in.' },
      { h: 'Make the whole journey feel connected', p: 'We bring marketing strategy, brand design, engineering and media production together. The promise in an ad must carry seamlessly through to the landing page, product UI and follow-up email.' },
      { h: 'Give us the starting point', p: 'A commercial goal, an audience and a target launch date are enough to begin a focused conversation. Bring existing analytics or creative assets and we will audit them in week one.' }
    ]
  },
  mediakit: {
    title: 'VRYKS Media Kit 2026',
    date: 'Studio Credentials',
    tag: 'Agency Overview',
    body: [
      { h: 'Independent creative & growth studio', p: 'Based in India and partnering across global time zones (US, UK, EU, APAC). VRYKS pairs senior brand & web craft with accountable performance marketing.' },
      { h: 'Core disciplines', p: 'GTM & Positioning Strategy · Paid Acquisition (Meta, Google, LinkedIn) · Conversion Landing Pages & Web Engineering · SEO & Editorial Systems · Email Lifecycle & Founder PR.' },
      { h: 'Industries we love', p: 'D2C Consumer Brands, Travel & Hospitality Tech, B2B SaaS, Industrial Software and Founder-Led Portfolios.' }
    ]
  },
  checklist: {
    title: 'Pre-Launch Marketing Checklist',
    date: 'Playbook Memo',
    tag: 'Launch Readiness',
    body: [
      { h: '1. Positioning & above-the-fold clarity', p: 'Can a cold visitor tell what you sell, who it is for, and why it matters within 4 seconds on mobile?' },
      { h: '2. Attribution & event hygiene', p: 'Verify GA4 conversion events, Meta CAPI / Pixel deduplication, UTM naming conventions and CRM lead routing before spending $1.' },
      { h: '3. Creative & lifecycle baseline', p: 'Launch with at least 6 distinct ad angles across static and motion, plus an automated 3-part welcome email series.' }
    ]
  },
  retainers: {
    title: 'Engagement Models',
    date: 'Commercial Guide',
    tag: 'Sprints & Retainers',
    body: [
      { h: '2-Week Growth or Launch Sprint', p: 'Rapid positioning audit, landing page revamp or paid creative batch shipped fast ahead of a launch window.' },
      { h: 'Full-Stack Launch (4–6 Weeks)', p: 'End-to-end brand system, flagship website or campaign pages, analytics wiring and initial paid/organic acquisition rollout.' },
      { h: 'Monthly Marketing Retainer', p: 'Embedded creative & growth partner managing ongoing Meta/Google optimization, SEO content sprints, CRO experiments and email flows.' }
    ]
  }
};

const apps = {
  finder:    { label: 'Finder',       icon: 'desktop',     art: 'finder',      size: [840, 520] },
  services:  { label: 'Services',     icon: 'grid',        art: 'services',    size: [790, 540] },
  projects:  { label: 'Projects',     icon: 'folder-line', art: 'projects',    size: [810, 545] },
  cases:     { label: 'Case Studies', icon: 'chart',       art: 'cases',       size: [800, 540] },
  playbooks: { label: 'Playbooks',    icon: 'book',        art: 'playbooks',   size: [790, 535] },
  notes:     { label: 'Studio Notes', icon: 'notes',       art: 'notes',       size: [760, 505] },
  estimator: { label: 'Estimator',    icon: 'calculator',  art: 'estimator',   size: [730, 515] },
  terminal:  { label: 'Terminal',     icon: 'terminal',    art: 'terminal',    size: [690, 445] },
  portal:    { label: 'Client Portal',icon: 'compass',     art: 'portal',      size: [690, 505] },
  lab:       { label: 'Glass Lab',    icon: 'lab',         art: 'lab',         size: [640, 460] },
  contact:   { label: 'Mail',         icon: 'mail',        art: 'contact-app', size: [640, 525], utility: true },
  settings:  { label: 'Settings',     icon: 'controls',    art: 'settings',    size: [720, 490], utility: true }
};

const desktopFolders = [
  { id: 'd-services',  label: 'Marketing Services', art: 'folder-services',  route: 'finder/folder:services' },
  { id: 'd-projects',  label: 'Client Projects',    art: 'folder-projects',  route: 'finder/folder:projects' },
  { id: 'd-cases',     label: 'Case Studies & ROI', art: 'folder-cases',     route: 'cases' },
  { id: 'd-playbooks', label: 'Growth Playbooks',   art: 'folder-playbooks', route: 'playbooks' },
  { id: 'd-mediakit',  label: 'VRYKS Media Kit.pdf',art: 'pdf',              route: 'notes/mediakit' },
  { id: 'd-metrics',   label: 'Funnel Metrics.csv', art: 'sheet',            route: 'cases' },
  { id: 'd-brief',     label: 'Start Brief.txt',    art: 'document',         route: 'contact' },
  { id: 'd-estimator', label: 'Scope Estimator',  art: 'estimator',        route: 'estimator' }
];

const deliverables = [
  { id: 'strategy', name: 'GTM & Positioning', desc: 'ICP research, offer matrix & 90-day roadmap', price: 3200, weeks: 2 },
  { id: 'brand',    name: 'Brand Identity',    desc: 'Visual system, typography & guidelines', price: 4500, weeks: 2 },
  { id: 'web',      name: 'Web & CRO Build',   desc: 'Interactive site, landing pages & front-end', price: 6500, weeks: 3 },
  { id: 'paid',     name: 'Paid Media Engine', desc: 'Meta & Google campaigns + creative testing', price: 3400, weeks: 1 },
  { id: 'seo',      name: 'SEO & Content',     desc: 'BOFU keyword architecture & editorial briefs', price: 2800, weeks: 2 },
  { id: 'social',   name: 'Social & Creators', desc: 'Editorial calendar, reels & creator seeding', price: 3000, weeks: 2 },
  { id: 'email',    name: 'Email & Lifecycle', desc: 'Klaviyo/CRM flows & retention sequences', price: 2400, weeks: 1 },
  { id: 'ui',       name: 'Product UI',        desc: 'App flows, components & design system', price: 5500, weeks: 2 }
];

const paces = [
  { id: 'standard', label: 'Standard 4–6w',    mult: 1,    timeline: '4–6 weeks' },
  { id: 'sprint',   label: 'Sprint 2w',        mult: 1.35, timeline: '2 weeks (accelerated)' },
  { id: 'retainer', label: 'Monthly Retainer', mult: .62,  timeline: 'Ongoing monthly' }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);

const windowLayer = $('#window-layer');
const pop = $('#menu-pop');
const trayPop = $('#tray-pop');
const searchLayer = $('#search-layer');
const loginLayer = $('#login-layer');
const dock = $('#dock');
const notch = $('#notch');
const nav = $('#studio-nav');

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointerFine = matchMedia('(hover:hover) and (pointer:fine)');
const ease = 'cubic-bezier(.23,1,.32,1)';

const draft = { brand: '', email: '', brief: '' };
const estState = { selected: new Set(['strategy', 'web', 'paid']), pace: 'standard' };
const termChips = ['help', 'services', 'projects', 'playbooks', 'funnel', 'network', 'theme dark', 'theme light', 'music', 'estimator', 'clear'];
const termLogs = [{ cls: 'term-accent', text: 'vryks-sh v3.0 — VRYKS Marketing Studio OS. Type "help" or click a command chip.' }];
const termHistory = [];
let termHistIdx = -1;

const storage = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  remove(k) { try { localStorage.removeItem(k); } catch {} }
};

/* System State (Wi-Fi, Sound, Battery, Control Center, Glass) */
const sysState = {
  wifiOn: true,
  wifiNetwork: 'VRYKS-Network',
  nearbyNetworks: [
    { ssid: 'VRYKS-Network', speed: '1.2 Gbps Studio Fiber · WPA3', bars: 3 },
    { ssid: 'VRYKS-Creative-6GHz', speed: 'Studio Upload Mesh', bars: 3 },
    { ssid: 'Client-Review-Hotspot', speed: 'Staging Tunnel', bars: 2 },
    { ssid: 'VRYKS-Guest', speed: 'Visitor Wi-Fi', bars: 2 }
  ],
  volume: 0.55,
  muted: false,
  outputDevice: 'VRYKS Studio Monitors',
  batteryPct: 97,
  powerSource: 'Battery',
  lowPower: false,
  focusMode: false,
  bluetoothOn: true,
  airdropMode: 'Contacts Only',
  wallpaperDim: 0,
  calOffset: 0
};

const glassState = {
  blur: Math.min(48, Math.max(18, Number(storage.get('vryks-glass-blur')) || 36)),
  sheen: Math.min(2, Math.max(0, Number(storage.get('vryks-acrylic-sheen') ?? 1)))
};

function applyGlass() {
  document.documentElement.style.setProperty('--glass-blur', glassState.blur + 'px');
  document.documentElement.style.setProperty('--acrylic-sheen', String(glassState.sheen));
  document.documentElement.style.setProperty('--wallpaper-dim', String(sysState.wallpaperDim));
}

function getUser() { try { const r = storage.get('vryks-user'); return r ? JSON.parse(r) : null; } catch { return null; } }
function setUser(u) { if (u) storage.set('vryks-user', JSON.stringify(u)); else storage.remove('vryks-user'); }
function getStarred() { try { const r = storage.get('vryks-starred'); const a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; } catch { return []; } }
function isStarred(route) { return getStarred().includes(route); }
function toggleStar(route) {
  const list = getStarred(), i = list.indexOf(route);
  if (i >= 0) list.splice(i, 1); else list.push(route);
  storage.set('vryks-starred', JSON.stringify(list));
  return i < 0;
}

/* Live Battery API if available */
if (navigator.getBattery) {
  navigator.getBattery().then(bat => {
    const sync = () => {
      sysState.batteryPct = Math.round(bat.level * 100);
      sysState.powerSource = bat.charging ? 'Power Adapter' : 'Battery';
      updateTrayIcons();
    };
    sync();
    bat.addEventListener('levelchange', sync);
    bat.addEventListener('chargingchange', sync);
  }).catch(() => {});
}

/* Audio Engine */
const ambient = {
  el: null, playing: false, current: 0, duration: 0,
  fmt: s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); },
  audio() {
    if (this.el) return this.el;
    const a = new Audio('assets/bg.mp3');
    a.loop = true; a.volume = sysState.muted ? 0 : sysState.volume; a.preload = 'metadata';
    a.addEventListener('loadedmetadata', () => { if (isFinite(a.duration)) { this.duration = a.duration; updateNotchAudio(); } });
    a.addEventListener('timeupdate', () => { if (Math.floor(a.currentTime) !== Math.floor(this.current)) { this.current = a.currentTime; updateNotchAudio(); } });
    a.addEventListener('play', () => { this.playing = true; notch.classList.add('playing'); updateNotchAudio(); });
    a.addEventListener('pause', () => { this.playing = false; notch.classList.remove('playing'); updateNotchAudio(); });
    return this.el = a;
  },
  applyVol() { if (this.el) this.el.volume = sysState.muted ? 0 : sysState.volume; },
  toggle() { const a = this.audio(); if (a.paused) a.play().catch(() => { this.playing = false; updateNotchAudio(); }); else a.pause(); },
  restart() { const a = this.audio(); a.currentTime = 0; this.current = 0; updateNotchAudio(); },
  seek(r) { const a = this.audio(); if (!isFinite(a.duration)) return; a.currentTime = Math.min(1, Math.max(0, r)) * a.duration; this.current = a.currentTime; updateNotchAudio(); }
};

/* Multi-Window Manager */
const windows = new Map();
let topZ = 10;
let activeApp = null; // null => Finder / Desktop active
let activeTopMenu = null;
let activeTray = null;
let menuTrigger = null;
let searchTrigger = null;
let loginTrigger = null;
let loginMode = 'signin';
let clockTimer = 0;

function getFocusedApp() {
  if (activeApp && windows.has(activeApp) && !windows.get(activeApp).minimized) return activeApp;
  let best = null, bestZ = -1;
  for (const w of windows.values()) {
    if (!w.minimized && w.z > bestZ) { bestZ = w.z; best = w.app; }
  }
  return best;
}

function getContextApp() {
  return getFocusedApp() || 'finder';
}

function syncDockAndHash() {
  const focused = getFocusedApp();
  for (const b of dock.querySelectorAll('button[data-app]')) {
    const id = b.dataset.app;
    const w = windows.get(id);
    b.classList.toggle('running', !!w);
    b.classList.toggle('focused', focused === id);
  }
  for (const b of nav.querySelectorAll('button[data-app]')) {
    b.classList.toggle('running', windows.has(b.dataset.app));
  }
  const win = focused ? windows.get(focused) : null;
  const targetHash = win ? '#' + win.route : '';
  if (loginLayer.hidden && location.hash !== targetHash) {
    history.replaceState(null, '', targetHash || (location.pathname + location.search));
  }
  renderMenuBar();
}

function focusWindow(app) {
  const w = windows.get(app);
  if (!w) return;
  if (w.minimized) {
    w.minimized = false;
    w.el.classList.remove('minimized');
    if (!reduced.matches) {
      w.el.animate([{ opacity: 0, transform: w.posTransform + ' scale(.92)' }, { opacity: 1, transform: w.posTransform + ' scale(1)' }], { duration: 200, easing: ease });
    }
  }
  topZ += 1;
  w.z = topZ;
  w.el.style.zIndex = String(w.z);
  activeApp = app;
  for (const other of windows.values()) {
    other.el.classList.toggle('active', other.app === app);
  }
  syncDockAndHash();
}

function createWindowEl(app) {
  const cfg = apps[app] || apps.finder;
  const hasRail = app === 'finder' || app === 'notes' || app === 'settings';
  const el = document.createElement('section');
  el.className = 'app-window win-' + app + (hasRail ? ' has-rail' : '');
  el.dataset.windowApp = app;
  el.setAttribute('aria-label', cfg.label);

  const count = windows.size;
  const maxW = Math.max(320, innerWidth - 28);
  const maxH = Math.max(300, innerHeight - 134);
  const w = Math.min(cfg.size[0], maxW);
  const h = Math.min(cfg.size[1], maxH);
  const offsets = [[-130, -34], [95, 22], [-30, 64], [150, -24], [-170, 36]];
  const [ox, oy] = offsets[count % offsets.length];
  const left = Math.max(16, Math.min(Math.round((innerWidth - w) / 2 + ox), innerWidth - w - 16));
  const top = Math.max(44, Math.min(Math.round((innerHeight - h - 44) / 2 + oy), innerHeight - h - 86));

  const trafficHtml = '<div class="traffic"><button type="button" data-win-act="close" aria-label="Close ' + cfg.label + '">×</button><button type="button" data-win-act="minimize" aria-label="Minimize ' + cfg.label + '">−</button><button type="button" data-win-act="zoom" aria-label="Zoom ' + cfg.label + '">+</button></div>';

  if (hasRail) {
    el.innerHTML =
      '<div class="window-rail">' + trafficHtml + '<nav class="sidebar" aria-label="' + cfg.label + ' sidebar"></nav></div>'
      + '<div class="pane">'
        + '<header class="titlebar"><div class="history-controls"><button type="button" data-win-act="back" aria-label="Back"><i>' + symbol('back') + '</i></button><button type="button" data-win-act="forward" aria-label="Forward"><i>' + symbol('next') + '</i></button></div><strong class="win-title"></strong><div class="titlebar-tools"></div></header>'
        + '<article class="win-body" tabindex="-1"></article>'
      + '</div>'
      + '<div class="win-resize" aria-hidden="true"></div>';
  } else {
    el.innerHTML =
      '<div class="pane">'
        + '<header class="titlebar">' + trafficHtml + '<strong class="win-title"></strong><div class="titlebar-tools"></div></header>'
        + '<article class="win-body" tabindex="-1"></article>'
      + '</div>'
      + '<div class="win-resize" aria-hidden="true"></div>';
  }

  el.style.width = w + 'px';
  el.style.height = h + 'px';
  el.style.left = '0px';
  el.style.top = '0px';
  const posTransform = 'translate3d(' + left + 'px,' + top + 'px,0)';
  el.style.transform = posTransform;

  windowLayer.appendChild(el);
  return { el, x: left, y: top, w, h, posTransform };
}

function openApp(route, { recordVisit = true, focusInput = true } = {}) {
  if (route === 'login') { openLogin(); return; }
  if (!valid(route)) return;

  const [app] = route.split('/');
  toggleNav(false); closeMenu(); closeTray(); closeSearch(false);

  let win = windows.get(app);
  const isNew = !win;
  if (!win) {
    const created = createWindowEl(app);
    win = {
      app,
      route,
      el: created.el,
      x: created.x,
      y: created.y,
      w: created.w,
      h: created.h,
      posTransform: created.posTransform,
      max: false,
      minimized: false,
      z: ++topZ,
      trail: [route],
      cursor: 0,
      viewMode: 'grid',
      noteId: 'manifesto',
      settingsTab: 'appearance'
    };
    windows.set(app, win);
    attachWindowHandlers(win);
  } else {
    win.route = route;
    if (recordVisit && win.trail[win.cursor] !== route) {
      win.trail.splice(win.cursor + 1);
      win.trail.push(route);
      win.cursor = win.trail.length - 1;
    }
  }

  renderWindow(win, focusInput);
  focusWindow(app);

  if (isNew && !reduced.matches) {
    win.el.animate([
      { opacity: 0, transform: win.posTransform + ' scale(.94)' },
      { opacity: 1, transform: win.posTransform + ' scale(1)' }
    ], { duration: 220, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
}

function closeWindow(app) {
  const win = windows.get(app);
  if (!win) return;
  windows.delete(app);
  const done = () => {
    win.el.remove();
    if (activeApp === app) activeApp = getFocusedApp();
    if (activeApp) focusWindow(activeApp);
    else syncDockAndHash();
  };
  if (reduced.matches || win.minimized) { done(); return; }
  const anim = win.el.animate([
    { opacity: 1, transform: win.max ? 'scale(1)' : win.posTransform + ' scale(1)' },
    { opacity: 0, transform: win.max ? 'scale(.97)' : win.posTransform + ' scale(.95)' }
  ], { duration: 150, easing: ease });
  anim.onfinish = done;
}

function minimizeWindow(app) {
  const win = windows.get(app);
  if (!win || win.minimized) return;
  const finish = () => {
    win.minimized = true;
    win.el.classList.add('minimized');
    win.el.classList.remove('active');
    if (activeApp === app) activeApp = getFocusedApp();
    if (activeApp) focusWindow(activeApp);
    else syncDockAndHash();
  };
  if (reduced.matches) { finish(); return; }
  const anim = win.el.animate([
    { opacity: 1, transform: win.max ? 'scale(1)' : win.posTransform + ' scale(1)' },
    { opacity: 0, transform: win.max ? 'translateY(80px) scale(.85)' : win.posTransform + ' translateY(80px) scale(.82)' }
  ], { duration: 200, easing: ease });
  anim.onfinish = finish;
}

function toggleZoomWindow(app) {
  const win = windows.get(app);
  if (!win) return;
  win.max = !win.max;
  win.el.classList.toggle('max', win.max);
  if (!win.max) win.el.style.transform = win.posTransform;
}

function stepWindow(app, dir) {
  const win = windows.get(app);
  if (!win) return;
  const next = win.cursor + dir;
  if (next < 0 || next >= win.trail.length) return;
  win.cursor = next;
  win.route = win.trail[next];
  renderWindow(win, false);
  syncDockAndHash();
}

function closeAllWindows() {
  for (const id of [...windows.keys()]) closeWindow(id);
}

function attachWindowHandlers(win) {
  const el = win.el;
  el.addEventListener('pointerdown', () => focusWindow(win.app));

  const titlebar = el.querySelector('.titlebar');
  let drag = null;
  titlebar.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || win.max || innerWidth <= 650 || e.button !== 0) return;
    drag = { sx: e.clientX - win.x, sy: e.clientY - win.y };
    document.body.classList.add('is-dragging');
    titlebar.setPointerCapture(e.pointerId);
  });
  titlebar.addEventListener('pointermove', e => {
    if (!drag) return;
    win.x = Math.min(Math.max(0, e.clientX - drag.sx), Math.max(0, innerWidth - win.w));
    win.y = Math.min(Math.max(36, e.clientY - drag.sy), Math.max(36, innerHeight - 80));
    win.posTransform = 'translate3d(' + win.x + 'px,' + win.y + 'px,0)';
    el.style.transform = win.posTransform;
  });
  const endDrag = () => { drag = null; document.body.classList.remove('is-dragging'); };
  titlebar.addEventListener('lostpointercapture', endDrag);
  titlebar.addEventListener('pointerup', endDrag);
  titlebar.addEventListener('dblclick', e => {
    if (!e.target.closest('button')) toggleZoomWindow(win.app);
  });

  const resizer = el.querySelector('.win-resize');
  let resize = null;
  resizer.addEventListener('pointerdown', e => {
    if (win.max || innerWidth <= 650 || e.button !== 0) return;
    e.stopPropagation();
    resize = { sx: e.clientX, sy: e.clientY, sw: win.w, sh: win.h };
    resizer.setPointerCapture(e.pointerId);
  });
  resizer.addEventListener('pointermove', e => {
    if (!resize) return;
    win.w = Math.max(420, Math.min(innerWidth - win.x - 12, resize.sw + (e.clientX - resize.sx)));
    win.h = Math.max(320, Math.min(innerHeight - win.y - 84, resize.sh + (e.clientY - resize.sy)));
    el.style.width = win.w + 'px';
    el.style.height = win.h + 'px';
  });
  resizer.addEventListener('lostpointercapture', () => { resize = null; });
}

/* Content Views */
const headings = (title, desc) => '<h2>' + title + '</h2><p>' + desc + '</p>';
const cta = (id, label) => '<button type="button" data-app="' + id + '" class="action-button">' + label + '</button>';

function detailView(group, key, item, backRoute) {
  const isProject = group === 'projects';
  const route = group + '/' + key;
  const starred = isStarred(route);
  const backTarget = backRoute || group;
  const backLabel = backTarget.startsWith('finder') ? 'Finder' : apps[group].label;

  let extra = '';
  if (isProject) {
    extra =
      '<div class="kpi-row">'
        + '<div class="kpi-box"><strong>' + esc(item.tag) + '</strong><small>Engagement vertical</small></div>'
        + '<div class="kpi-box"><strong>' + item.files.length + ' Disciplines</strong><small>Delivered end-to-end</small></div>'
        + '<div class="kpi-box"><strong>Live Site</strong><small>Production shipped</small></div>'
      + '</div>'
      + '<p><strong>Challenge:</strong> ' + esc(item.challenge) + '</p>'
      + '<p><strong>Marketing &amp; Product Approach:</strong> ' + esc(item.strategy) + '</p>';
  } else {
    extra =
      '<div class="pill-row">' + item.tools.map(t => '<span class="tag-pill">' + esc(t) + '</span>').join('') + '</div>'
      + '<div class="kpi-row">' + item.kpis.map(k => '<div class="kpi-box"><strong>' + esc(k) + '</strong><small>Core tracked KPI</small></div>').join('') + '</div>'
      + '<p><strong>Best suited for:</strong> ' + esc(item.ideal) + '</p>';
  }

  return '<button type="button" class="back-link" data-win-nav="' + backTarget + '"><i>' + symbol('back') + '</i>' + esc(backLabel) + '</button>'
    + '<div class="detail-head"><h2>' + esc(item.name) + '</h2><button type="button" class="star-btn" data-star="' + route + '" aria-pressed="' + starred + '"><i>' + symbol('star') + '</i><span>' + (starred ? 'Starred' : 'Star') + '</span></button></div>'
    + (item.copy ? '<p>' + esc(item.copy) + '</p>' : '')
    + (item.image ? '<img class="project-img project-' + key + '" src="assets/' + item.image + '" alt="' + esc(item.name) + ' preview">' : '')
    + extra
    + '<h3>' + (isProject ? 'Project scope &amp; deliverables' : 'What VRYKS builds with you') + '</h3>'
    + '<ul class="detail-list">' + item.files.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>'
    + '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">'
      + cta('contact', isProject ? 'Discuss a project like this' : 'Brief the studio')
      + (!isProject ? '<button type="button" class="ghost-button" data-app="estimator">Estimate scope</button>' : '')
      + (isProject ? '<a class="visit-project" href="' + item.url + '" target="_blank" rel="noopener noreferrer">Visit live site ↗</a>' : '')
    + '</div>';
}

function finderView(win) {
  const parts = win.route.split('/');
  const sub = parts[1] || 'folder:desktop';

  if (sub === 'detail:services' && parts[2] && services[parts[2]]) {
    return detailView('services', parts[2], services[parts[2]], 'finder/folder:services');
  }
  if (sub === 'detail:projects' && parts[2] && projects[parts[2]]) {
    return detailView('projects', parts[2], projects[parts[2]], 'finder/folder:projects');
  }

  const folderHeading = (title, count) =>
    '<div class="folder-group"><span>' + esc(title) + '</span><span>' + count + ' items</span></div>';

  if (sub === 'folder:services') {
    const items = Object.entries(services);
    if (win.viewMode === 'list') {
      return folderHeading('Macintosh HD / VRYKS / Marketing Services', items.length)
        + '<div class="list">' + items.map(([k, s]) =>
          '<button type="button" class="entry" data-win-nav="finder/detail:services/' + k + '"><i class="mini-art">' + artwork('folder-services') + '</i><span><strong>' + esc(s.name) + '</strong><small>' + esc(s.tag) + '</small></span><i>' + symbol('next') + '</i></button>'
        ).join('') + '</div>';
    }
    return folderHeading('Macintosh HD / VRYKS / Marketing Services', items.length)
      + '<div class="project-grid">' + items.map(([k, s]) =>
        '<button type="button" class="project-tile" data-win-nav="finder/detail:services/' + k + '"><i class="project-icon">' + artwork('folder-services') + '</i><strong>' + esc(s.name) + '</strong><small>' + esc(s.tag) + '</small></button>'
      ).join('') + '</div>';
  }

  if (sub === 'folder:projects') {
    const items = Object.entries(projects);
    if (win.viewMode === 'list') {
      return folderHeading('Macintosh HD / VRYKS / Client Projects', items.length)
        + '<div class="list">' + items.map(([k, p]) =>
          '<button type="button" class="entry" data-win-nav="finder/detail:projects/' + k + '"><i class="mini-art">' + artwork('folder-projects') + '</i><span><strong>' + esc(p.name) + '</strong><small>' + esc(p.tag) + '</small></span><i>' + symbol('next') + '</i></button>'
        ).join('') + '</div>';
    }
    return folderHeading('Macintosh HD / VRYKS / Client Projects', items.length)
      + '<div class="project-grid">' + items.map(([k, p]) =>
        '<button type="button" class="project-tile" data-win-nav="finder/detail:projects/' + k + '"><i class="project-icon">' + artwork('folder-projects') + '</i><strong>' + esc(p.name) + '</strong><small>' + esc(p.tag) + '</small></button>'
      ).join('') + '</div>';
  }

  if (sub === 'folder:docs') {
    return folderHeading('Macintosh HD / VRYKS / Documents', 4)
      + '<div class="list">'
        + '<button type="button" class="entry" data-app="notes/mediakit"><i class="mini-art">' + artwork('pdf') + '</i><span><strong>VRYKS_Media_Kit_2026.pdf</strong><small>Studio credentials, industries &amp; engagement models</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="notes/checklist"><i class="mini-art">' + artwork('document') + '</i><span><strong>Pre_Launch_Checklist.txt</strong><small>Positioning, attribution &amp; ad readiness</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="cases"><i class="mini-art">' + artwork('sheet') + '</i><span><strong>Funnel_Metrics_Guide.csv</strong><small>MER, CAC, LTV:CAC &amp; conversion benchmarks</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="contact"><i class="mini-art">' + artwork('contact') + '</i><span><strong>Start_Project_Brief.txt</strong><small>Open Mail composer to brief VRYKS</small></span><i>' + symbol('next') + '</i></button>'
      + '</div>';
  }

  // Desktop root inside Finder
  const items = [
    { label: 'Marketing Services', desc: '8 full-funnel capabilities', art: 'folder-services', nav: 'finder/folder:services' },
    { label: 'Client Projects',    desc: '5 shipped brand & web builds', art: 'folder-projects', nav: 'finder/folder:projects' },
    { label: 'Case Studies & ROI', desc: 'Strategy, channels & metrics', art: 'folder-cases', app: 'cases' },
    { label: 'Growth Playbooks',   desc: 'Launch, paid & SEO systems', art: 'folder-playbooks', app: 'playbooks' },
    { label: 'Studio Documents',   desc: 'Media kit, checklists & briefs', art: 'folder', nav: 'finder/folder:docs' },
    { label: 'Scope Estimator',    desc: 'Interactive budget calculator', art: 'estimator', app: 'estimator' }
  ];

  if (win.viewMode === 'list') {
    return folderHeading('Desktop — VRYKS Studio', items.length)
      + '<div class="list">' + items.map(it =>
        '<button type="button" class="entry" ' + (it.nav ? 'data-win-nav="' + it.nav + '"' : 'data-app="' + it.app + '"') + '><i class="mini-art">' + artwork(it.art) + '</i><span><strong>' + esc(it.label) + '</strong><small>' + esc(it.desc) + '</small></span><i>' + symbol('next') + '</i></button>'
      ).join('') + '</div>';
  }
  return folderHeading('Desktop — VRYKS Studio', items.length)
    + '<div class="project-grid">' + items.map(it =>
      '<button type="button" class="project-tile" ' + (it.nav ? 'data-win-nav="' + it.nav + '"' : 'data-app="' + it.app + '"') + '><i class="project-icon">' + artwork(it.art) + '</i><strong>' + esc(it.label) + '</strong><small>' + esc(it.desc) + '</small></button>'
    ).join('') + '</div>';
}

function servicesAppView(win) {
  const [, key] = win.route.split('/');
  if (key && services[key]) return detailView('services', key, services[key], 'services');
  return headings('Marketing Services', 'Full-funnel strategy, creative production, paid acquisition, organic search and lifecycle engineering under one roof.')
    + '<div class="card-grid-2">'
      + Object.entries(services).map(([k, s]) =>
        '<button type="button" class="mkt-card" data-win-nav="services/' + k + '">'
          + '<div><div class="mkt-card__kicker">' + esc(s.tag) + '</div><h4>' + esc(s.name) + '</h4><p>' + esc(s.copy) + '</p></div>'
          + '<div class="pill-row" style="margin:0">' + s.kpis.map(m => '<span class="tag-pill">' + esc(m) + '</span>').join('') + '</div>'
        + '</button>'
      ).join('')
    + '</div>';
}

function projectsAppView(win) {
  const [, key] = win.route.split('/');
  if (key && projects[key]) return detailView('projects', key, projects[key], 'projects');
  return headings('Selected Client Projects', 'Brand identities, consumer stores, personal narratives and software platforms shipped by VRYKS.')
    + '<div class="card-grid-2">'
      + Object.entries(projects).map(([k, p]) =>
        '<button type="button" class="mkt-card" data-win-nav="projects/' + k + '">'
          + '<div>'
            + (p.image ? '<img class="project-img project-' + k + '" style="max-height:115px;margin-bottom:10px" src="assets/' + p.image + '" alt="">' : '')
            + '<div class="mkt-card__kicker">' + esc(p.tag) + '</div><h4>' + esc(p.name) + '</h4><p>' + esc(p.challenge) + '</p>'
          + '</div>'
          + '<div class="pill-row" style="margin:0">' + p.files.map(f => '<span class="tag-pill">' + esc(f) + '</span>').join('') + '</div>'
        + '</button>'
      ).join('')
    + '</div>';
}

function casesAppView() {
  return headings('Case Studies &amp; Marketing Telemetry', 'How VRYKS pairs positioning, creative systems and clean funnel measurement across industries.')
    + '<div class="kpi-row">'
      + '<div class="kpi-box"><strong>MER &amp; Blended CAC</strong><small>North-star efficiency over siloed platform metrics</small></div>'
      + '<div class="kpi-box"><strong>3s Thumbstop + Hold</strong><small>Creative retention scored before scaling spend</small></div>'
      + '<div class="kpi-box"><strong>Ad → LP Message Match</strong><small>Every campaign promise mirrored above the fold</small></div>'
    + '</div>'
    + '<h3>Client Case Breakdowns</h3>'
    + '<div class="list" style="margin-bottom:16px">'
      + Object.entries(projects).map(([k, p]) =>
        '<button type="button" class="entry" data-app="projects/' + k + '"><i class="mini-art">' + artwork('cases') + '</i><span><strong>' + esc(p.name) + ' — ' + esc(p.tag) + '</strong><small>' + esc(p.strategy) + '</small></span><i>' + symbol('next') + '</i></button>'
      ).join('')
    + '</div>'
    + '<div class="info-card"><h3 style="margin-top:0">Ready to audit your funnel?</h3><p style="margin-bottom:12px">Send your current site or ad account goals and VRYKS will outline your fastest conversion wins.</p>' + cta('contact', 'Request a marketing audit') + '</div>';
}

function playbooksAppView(win) {
  const [, key] = win.route.split('/');
  const activeKey = (key && playbooks[key]) ? key : 'launch';
  const pb = playbooks[activeKey];
  return headings('Growth Playbooks', 'Repeatable launch, creative testing, search and lifecycle frameworks used on VRYKS engagements.')
    + '<div class="pill-row">'
      + Object.entries(playbooks).map(([k, item]) =>
        '<button type="button" class="ghost-button" data-win-nav="playbooks/' + k + '" aria-pressed="' + (k === activeKey) + '">' + esc(item.name.replace(' Playbook', '')) + '</button>'
      ).join('')
    + '</div>'
    + '<div class="info-card">'
      + '<div class="mkt-card__kicker">' + esc(pb.kicker) + '</div>'
      + '<h3 style="margin-top:4px">' + esc(pb.name) + '</h3>'
      + '<p>' + esc(pb.summary) + '</p>'
      + '<ul class="detail-list">' + pb.steps.map(st => '<li>' + esc(st) + '</li>').join('') + '</ul>'
      + '<div style="display:flex;gap:10px;flex-wrap:wrap">' + cta('estimator', 'Price this playbook') + '<button type="button" class="ghost-button" data-app="contact">Discuss with VRYKS</button></div>'
    + '</div>';
}

function notesAppView(win) {
  const [, key] = win.route.split('/');
  const activeKey = (key && studioNotes[key]) ? key : (win.noteId || 'manifesto');
  win.noteId = activeKey;
  const note = studioNotes[activeKey];
  return '<div style="border-top:3px solid #facc15;padding-top:12px">'
      + '<img class="note-mark" src="assets/v-mark.png" alt="VRYKS mark">'
      + '<div class="mkt-card__kicker" style="color:#facc15">' + esc(note.tag) + ' · ' + esc(note.date) + '</div>'
      + '<h2>' + esc(note.title) + '</h2>'
      + note.body.map(sec => '<h3>' + esc(sec.h) + '</h3><p>' + esc(sec.p) + '</p>').join('')
      + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">'
        + cta('contact', 'Start a project brief')
        + '<button type="button" class="ghost-button" data-app="estimator">Open Scope Estimator</button>'
      + '</div>'
    + '</div>';
}

function calcEstimate() {
  const picked = deliverables.filter(d => estState.selected.has(d.id));
  const pace = paces.find(p => p.id === estState.pace) || paces[0];
  const base = picked.reduce((s, d) => s + d.price, 0);
  const low = Math.round((base * pace.mult) / 100) * 100;
  const high = Math.round((low * 1.28) / 100) * 100;
  const wks = picked.reduce((s, d) => s + d.weeks, 0);
  const timeline = pace.id === 'standard' ? (picked.length ? Math.max(3, wks - 1) + '–' + Math.max(4, wks + 1) + ' weeks' : 'Select deliverables') : pace.timeline;
  const fmt = n => '$' + n.toLocaleString('en-US');
  const range = picked.length ? fmt(low) + ' – ' + fmt(high) + (pace.id === 'retainer' ? ' / mo' : '') : '$0';
  return { picked, pace, range, timeline };
}

function estimatorView() {
  const { picked, range, timeline } = calcEstimate();
  return headings('Scope Estimator', 'Combine brand, web, paid acquisition, SEO and lifecycle deliverables to estimate investment and delivery cadence.')
    + '<div class="estimator-grid">'
      + '<div class="estimator-list">'
        + deliverables.map(d => {
          const on = estState.selected.has(d.id);
          return '<button type="button" class="deliverable-chip" data-est-deliv="' + d.id + '" aria-pressed="' + on + '"><span><strong>' + esc(d.name) + '</strong><small>' + esc(d.desc) + ' · ~$' + d.price.toLocaleString('en-US') + '</small></span><span class="deliverable-check" aria-hidden="true">' + symbol('check') + '</span></button>';
        }).join('')
      + '</div>'
      + '<div class="estimator-card"><div class="estimator-summary">'
        + '<div><small style="color:var(--muted);font-weight:600">Delivery pace</small><div class="pace-group">' + paces.map(p => '<button type="button" class="pace-btn" data-est-pace="' + p.id + '" aria-pressed="' + (estState.pace === p.id) + '">' + esc(p.label) + '</button>').join('') + '</div></div>'
        + '<div><small style="color:var(--muted);font-weight:600">Estimated investment</small><div class="estimator-price" id="est-price">' + range + '</div><div class="estimator-meta"><span class="estimator-pill" id="est-time">' + timeline + '</span><span class="estimator-pill" id="est-count">' + picked.length + ' selected</span></div></div>'
        + '<button type="button" class="action-button" data-action="send-scope"' + (picked.length ? '' : ' disabled') + '>Send scope to brief</button>'
      + '</div></div>'
    + '</div>';
}

function terminalView() {
  const user = getUser(), host = (user ? user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') : 'guest') || 'guest';
  return '<div class="terminal-shell">'
    + '<div class="terminal-chips" role="group" aria-label="Quick commands">' + termChips.map(c => '<button type="button" class="term-chip" data-term-chip="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>'
    + '<div class="terminal-output" id="term-output" aria-live="polite">' + termLogs.map(l => '<div class="term-line ' + esc(l.cls || '') + '">' + esc(l.text) + '</div>').join('') + '</div>'
    + '<form class="terminal-prompt" id="term-form"><label for="term-input" hidden>Terminal command</label><span>' + esc(host) + '@vryks ~ %</span><input id="term-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type a command (help)…" aria-label="Terminal command"></form>'
  + '</div>';
}

function portalView() {
  const user = getUser(), starred = getStarred();
  const userCard = user
    ? '<div class="info-card portal-user"><div class="portal-user__info"><div class="portal-avatar" aria-hidden="true">' + esc(user.name[0]?.toUpperCase() || 'V') + '</div><div><strong>' + esc(user.name) + '</strong><div style="font-size:12.5px;color:var(--muted)">' + esc(user.email || (user.account === 'guest' ? 'Guest Workstation Session' : 'VRYKS Studio Workstation')) + '</div><div class="portal-badge"><span class="user-dot" aria-hidden="true"></span>Unlocked · VRYKS OS</div></div></div><div class="portal-actions"><button type="button" class="ghost-button" data-action="login">Lock Screen…</button><button type="button" class="ghost-button" data-action="logout">Log Out</button></div></div>'
    : '<div class="info-card portal-user"><div><strong>VRYKS Workstation Session</strong><p style="margin:4px 0 0;font-size:13px">Switch system user or lock screen to personalize your brief and starred items.</p></div><button type="button" class="action-button" data-action="login">Switch User…</button></div>';
  const starHtml = starred.length
    ? '<div class="list" style="gap:7px">' + starred.map(r => {
      const [g, k] = r.split('/'), item = (g === 'projects' ? projects : services)[k];
      return item ? '<div class="portal-starred-item"><button type="button" data-app="' + r + '">' + esc(item.name) + '<small>' + esc(item.tag) + '</small></button><button type="button" class="ghost-button" data-star="' + r + '">Remove</button></div>' : '';
    }).join('') + '</div>'
    : '<p style="margin:0;font-size:13.5px">No starred services or projects yet. Open any item and click <strong>Star</strong>.</p>';
  const briefHtml = (draft.brand || draft.email || draft.brief)
    ? '<p style="margin:0 0 10px;font-size:13.5px"><strong>Brand:</strong> ' + esc(draft.brand || '—') + (draft.email ? '<br><strong>Email:</strong> ' + esc(draft.email) : '') + '<br><strong>Brief:</strong> ' + esc(draft.brief || '—') + '</p>' + cta('contact', 'Edit brief in Mail')
    : '<p style="margin:0 0 10px;font-size:13.5px">No draft brief saved yet. Use the Scope Estimator or Mail app to start one.</p>' + cta('estimator', 'Open Scope Estimator');
  return headings('Client Portal', 'Your workspace session, starred items and project brief.')
    + '<div class="portal-grid">' + userCard
      + '<div class="info-card"><h3 style="margin-top:0">Starred services &amp; projects</h3>' + starHtml + '</div>'
      + '<div class="info-card"><h3 style="margin-top:0">Saved draft brief</h3>' + briefHtml + '</div>'
    + '</div>';
}

function labView() {
  const themeNow = document.documentElement.dataset.theme || 'dark';
  return headings('Glass Lab', 'Tune real-time acrylic blur, specular sheen, wallpaper and studio ambience.')
    + '<div class="lab-grid">'
      + '<div class="info-card lab-control"><div class="lab-head"><label for="lab-blur">Acrylic blur</label><span class="lab-readout" id="lab-blur-val">' + glassState.blur + 'px</span></div><input id="lab-blur" class="lab-slider" data-lab="blur" type="range" min="18" max="48" step="1" value="' + glassState.blur + '"><small style="color:var(--muted)">Adjusts backdrop blur across windows, Dock and menus.</small></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><label for="lab-sheen">Specular sheen</label><span class="lab-readout" id="lab-sheen-val">' + Math.round(glassState.sheen * 100) + '%</span></div><input id="lab-sheen" class="lab-slider" data-lab="sheen" type="range" min="0" max="2" step="0.05" value="' + glassState.sheen + '"><small style="color:var(--muted)">Controls diagonal specular reflection on acrylic glass.</small></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><span>Appearance</span><span class="lab-readout">' + themeNow[0].toUpperCase() + themeNow.slice(1) + '</span></div><div class="lab-toggles"><button type="button" class="ghost-button" data-theme-choice="dark" aria-pressed="' + (themeNow === 'dark') + '">Dark obsidian</button><button type="button" class="ghost-button" data-theme-choice="light" aria-pressed="' + (themeNow === 'light') + '">Light studio</button></div></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><span>Studio ambience</span><span class="lab-readout" id="lab-audio-state">' + (ambient.playing ? 'Playing' : 'Paused') + '</span></div><div class="lab-toggles"><button type="button" class="action-button" id="lab-audio-btn" data-action="lab-audio">' + (ambient.playing ? 'Pause ambience' : 'Play ambience') + '</button><button type="button" class="ghost-button" data-action="lab-reset">Reset glass</button></div></div>'
    + '</div>';
}

function contactView() {
  return headings('New Project Brief', 'Tell us what you are launching, who it is for and what commercial outcome matters most.')
    + '<div class="pill-row">'
      + '<button type="button" class="ghost-button" data-brief-tpl="launch">Template: Product Launch</button>'
      + '<button type="button" class="ghost-button" data-brief-tpl="paid">Template: Paid Growth</button>'
      + '<button type="button" class="ghost-button" data-brief-tpl="rebrand">Template: Brand + Web</button>'
    + '</div>'
    + '<div class="mail-compose-head">'
      + '<div class="mail-row"><span>To:</span><strong><a href="mailto:contact@vryks.com">contact@vryks.com</a> (VRYKS New Business)</strong></div>'
      + '<div class="mail-row"><span>SLA:</span><small style="color:var(--muted)">Direct founder &amp; strategy response within 24 hours</small></div>'
    + '</div>'
    + '<form class="brief-form">'
      + '<label>Brand or company<input name="brand" required autocomplete="organization" maxlength="120" placeholder="Acme Labs"></label>'
      + '<label>Your email<input name="email" type="email" autocomplete="email" maxlength="120" placeholder="you@company.com"></label>'
      + '<label>Project brief<textarea name="brief" required maxlength="2000" placeholder="Target audience, channels, goals and launch timeline"></textarea></label>'
      + '<button type="submit" class="action-button">Open email draft</button>'
    + '</form>';
}

function settingsView(win) {
  const tab = win.settingsTab || 'appearance';
  const themeNow = document.documentElement.dataset.theme || 'dark';
  if (tab === 'wifi') {
    return headings('Wi-Fi &amp; Network', 'Studio connectivity status and wireless routing.')
      + '<div class="info-card" style="margin-bottom:12px"><div class="tp-row" style="padding:0"><div class="tp-row-left"><span class="' + (sysState.wifiOn ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol(sysState.wifiOn ? 'wifi' : 'wifi-off') + '</span><div><strong>Wi-Fi</strong><div class="tp-sub">' + (sysState.wifiOn ? 'Connected to ' + esc(sysState.wifiNetwork) : 'Wi-Fi is turned off') + '</div></div></div><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.wifiOn + '" data-sys="toggle-wifi" aria-label="Toggle Wi-Fi"></button></div></div>'
      + (sysState.wifiOn ? '<div class="info-card"><h3 style="margin-top:0">Available Studio Networks</h3>' + sysState.nearbyNetworks.map(n => '<button type="button" class="tp-row" data-sys-wifi="' + esc(n.ssid) + '"><span class="tp-row-left"><i>' + symbol('wifi') + '</i><span><strong>' + esc(n.ssid) + '</strong><small style="display:block;color:var(--muted)">' + esc(n.speed) + '</small></span></span>' + (sysState.wifiNetwork === n.ssid ? '<i>' + symbol('check') + '</i>' : '') + '</button>').join('') + '</div>' : '');
  }
  if (tab === 'sound') {
    return headings('Sound &amp; Studio Ambience', 'Configure output level, audio device and background studio soundtrack.')
      + '<div class="info-card" style="display:grid;gap:12px">'
        + '<div class="lab-head"><span>Output volume</span><span class="lab-readout">' + (sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%') + '</span></div>'
        + '<input type="range" class="lab-slider" data-sys-vol="1" min="0" max="1" step="0.02" value="' + (sysState.muted ? 0 : sysState.volume) + '">'
        + '<div class="lab-toggles"><button type="button" class="action-button" data-action="lab-audio">' + (ambient.playing ? 'Pause Studio Ambience' : 'Play Studio Ambience') + '</button><button type="button" class="ghost-button" data-sys="toggle-mute">' + (sysState.muted ? 'Unmute' : 'Mute') + '</button></div>'
        + '<div style="border-top:1px solid var(--edge);padding-top:10px">' + ['VRYKS Studio Monitors', 'MacBook Pro Speakers', 'AirPods Max (Creative Dir.)'].map(d => '<button type="button" class="tp-row" data-sys-out="' + esc(d) + '"><span>' + esc(d) + '</span>' + (sysState.outputDevice === d ? '<i>' + symbol('check') + '</i>' : '') + '</button>').join('') + '</div>'
      + '</div>';
  }
  if (tab === 'battery') {
    return headings('Battery &amp; Energy', 'Power profile and VRYKS Creative Engine efficiency.')
      + '<div class="info-card" style="display:grid;gap:10px">'
        + '<div class="lab-head"><span>Charge level</span><span class="lab-readout">' + sysState.batteryPct + '%</span></div>'
        + '<p style="margin:0;font-size:13.5px">Power Source: <strong>' + esc(sysState.powerSource) + '</strong></p>'
        + '<div class="tp-row" style="padding:4px 0"><span>Low Power Mode</span><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.lowPower + '" data-sys="toggle-lowpower" aria-label="Toggle Low Power Mode"></button></div>'
      + '</div>';
  }
  if (tab === 'about') {
    return headings('About VRYKS Desktop', 'macOS-inspired interactive marketing studio workspace.')
      + '<div class="info-card">'
        + '<p style="margin-bottom:10px"><strong>VRYKS Studio OS 15.2</strong> — Built for founders, marketing teams and brand builders.</p>'
        + '<p style="margin-bottom:0">Network: <strong>' + esc(sysState.wifiNetwork) + '</strong> · Email: <a href="mailto:contact@vryks.com">contact@vryks.com</a></p>'
      + '</div>';
  }
  return headings('Appearance', 'Choose how the studio desktop looks and feels on this device.')
    + '<div class="settings-list" style="margin-bottom:16px">' + ['dark', 'light'].map(v => '<button type="button" class="settings-option" data-theme-choice="' + v + '" aria-pressed="' + (v === themeNow) + '"><div class="theme-preview ' + v + '"></div>' + v[0].toUpperCase() + v.slice(1) + '</button>').join('') + '</div>'
    + '<div class="info-card"><div class="lab-head"><span>Glass &amp; Blur Controls</span>' + cta('lab', 'Open Glass Lab') + '</div></div>';
}

function renderSidebar(win) {
  const sb = win.el.querySelector('.sidebar');
  if (!sb) return;
  if (win.app === 'finder') {
    const items = [
      { id: 'finder/folder:desktop',  label: 'Desktop',   icon: 'desktop' },
      { id: 'finder/folder:services', label: 'Services',  icon: 'grid' },
      { id: 'finder/folder:projects', label: 'Projects',  icon: 'folder-line' },
      { id: 'finder/folder:docs',     label: 'Documents', icon: 'notes' }
    ];
    sb.innerHTML = '<small>Favourites</small>' + items.map(it =>
      '<button type="button" data-win-nav="' + it.id + '" class="' + (win.route === it.id || (win.route === 'finder' && it.id === 'finder/folder:desktop') ? 'current' : '') + '"><i>' + symbol(it.icon) + '</i>' + esc(it.label) + '</button>'
    ).join('') + '<small style="margin-top:12px">Apps</small>'
      + '<button type="button" data-app="cases"><i>' + symbol('chart') + '</i>Case Studies</button>'
      + '<button type="button" data-app="playbooks"><i>' + symbol('book') + '</i>Playbooks</button>'
      + '<button type="button" data-app="estimator"><i>' + symbol('calculator') + '</i>Estimator</button>'
      + '<button type="button" data-app="terminal"><i>' + symbol('terminal') + '</i>Terminal</button>';
  } else if (win.app === 'notes') {
    sb.innerHTML = '<small>Studio Memos</small>' + Object.entries(studioNotes).map(([k, n]) =>
      '<button type="button" class="notes-list-btn ' + (win.noteId === k ? 'current' : '') + '" data-win-nav="notes/' + k + '"><strong>' + esc(n.title) + '</strong><small>' + esc(n.date) + '</small></button>'
    ).join('');
  } else if (win.app === 'settings') {
    const tabs = [
      ['appearance', 'Appearance', 'sun'],
      ['wifi', 'Wi-Fi & Network', 'wifi'],
      ['sound', 'Sound', 'volume'],
      ['battery', 'Battery', 'battery'],
      ['about', 'About VRYKS', 'sparkles']
    ];
    sb.innerHTML = '<small>System Settings</small>' + tabs.map(([id, label, ico]) =>
      '<button type="button" data-settings-tab="' + id + '" class="' + ((win.settingsTab || 'appearance') === id ? 'current' : '') + '"><i>' + symbol(ico) + '</i>' + esc(label) + '</button>'
    ).join('');
  }
}

function renderTitlebarTools(win) {
  const tools = win.el.querySelector('.titlebar-tools');
  if (!tools) return;
  if (win.app === 'finder') {
    tools.innerHTML =
      '<button type="button" class="window-tool-btn ' + (win.viewMode === 'grid' ? 'active' : '') + '" data-finder-view="grid" title="Icon View" aria-label="Icon view"><i>' + symbol('grid') + '</i></button>'
      + '<button type="button" class="window-tool-btn ' + (win.viewMode === 'list' ? 'active' : '') + '" data-finder-view="list" title="List View" aria-label="List view"><i>' + symbol('list') + '</i></button>'
      + '<button type="button" class="window-tool-btn" data-action="search" title="Spotlight Search" aria-label="Search"><i>' + symbol('search') + '</i></button>';
  } else {
    tools.innerHTML = '<button type="button" class="window-tool-btn" data-action="search" title="Search studio" aria-label="Search studio"><i>' + symbol('search') + '</i></button>';
  }
}

function renderWindow(win, focusInput = false) {
  const [app, key] = win.route.split('/');
  const titleEl = win.el.querySelector('.win-title');
  const bodyEl = win.el.querySelector('.win-body');

  let title = apps[app]?.label || 'VRYKS';
  if (app === 'finder') {
    if (key === 'folder:services') title = 'Finder — Marketing Services';
    else if (key === 'folder:projects') title = 'Finder — Client Projects';
    else if (key === 'folder:docs') title = 'Finder — Documents';
    else if (key === 'detail:services' && win.route.split('/')[2]) title = services[win.route.split('/')[2]]?.name || 'Service';
    else if (key === 'detail:projects' && win.route.split('/')[2]) title = projects[win.route.split('/')[2]]?.name || 'Project';
    else title = 'Finder — Desktop';
  } else if (app === 'terminal') {
    title = 'vryks-sh — -zsh — 84×26';
  } else if (key) {
    title = (app === 'services' ? services[key]?.name : app === 'projects' ? projects[key]?.name : app === 'playbooks' ? playbooks[key]?.name : app === 'notes' ? studioNotes[key]?.title : null) || title;
  }
  titleEl.textContent = title;

  renderSidebar(win);
  renderTitlebarTools(win);

  const backBtn = win.el.querySelector('[data-win-act="back"]');
  const fwdBtn = win.el.querySelector('[data-win-act="forward"]');
  if (backBtn) backBtn.disabled = win.cursor <= 0;
  if (fwdBtn) fwdBtn.disabled = win.cursor >= win.trail.length - 1;

  let html = '';
  switch (app) {
    case 'finder': html = finderView(win); break;
    case 'services': html = servicesAppView(win); break;
    case 'projects': html = projectsAppView(win); break;
    case 'cases': html = casesAppView(); break;
    case 'playbooks': html = playbooksAppView(win); break;
    case 'notes': html = notesAppView(win); break;
    case 'estimator': html = estimatorView(); break;
    case 'terminal': html = terminalView(); break;
    case 'portal': html = portalView(); break;
    case 'lab': html = labView(); break;
    case 'contact': html = contactView(); break;
    case 'settings': html = settingsView(win); break;
    case 'help': html = headings('Desktop Guide', 'Open desktop folders, launch apps from the always-visible Dock, or inspect contextual menus in the top bar.') + '<h3>Multi-window workspace</h3><p>Every app opens in its own draggable, resizable window. Use the red button to close, yellow to minimize to the Dock, or green to zoom.</p><h3>Contextual top bar</h3><p>Notice how the top-left menu bar updates automatically for whichever app is in focus—just like macOS.</p>'; break;
  }
  bodyEl.innerHTML = html;
  bodyEl.scrollTop = 0;

  if (app === 'contact') {
    for (const field of bodyEl.querySelectorAll('[name]')) field.value = draft[field.name] || '';
  }
  if (app === 'terminal') {
    const out = bodyEl.querySelector('#term-output');
    if (out) out.scrollTop = out.scrollHeight;
    if (focusInput) bodyEl.querySelector('#term-input')?.focus({ preventScroll: true });
  } else if (focusInput) {
    bodyEl.focus({ preventScroll: true });
  }
}

function valid(route) {
  const parts = route.split('/');
  const [app, key, detailKey, ...rest] = parts;
  if (rest.length) return false;
  if (!key) return Object.hasOwn(apps, app) || app === 'help';
  if (app === 'finder') {
    if (['folder:desktop', 'folder:services', 'folder:projects', 'folder:docs'].includes(key)) return !detailKey;
    if (key === 'detail:services') return !!detailKey && Object.hasOwn(services, detailKey);
    if (key === 'detail:projects') return !!detailKey && Object.hasOwn(projects, detailKey);
    return false;
  }
  if (detailKey) return false;
  if (app === 'projects') return Object.hasOwn(projects, key);
  if (app === 'services') return Object.hasOwn(services, key);
  if (app === 'playbooks') return Object.hasOwn(playbooks, key);
  if (app === 'notes') return Object.hasOwn(studioNotes, key);
  return false;
}

/* Contextual Top Menu Bar (Changes with Each Open App!) */
const appMenuDefs = {
  finder: [
    { name: 'File', items: [['New Project Brief', 'mail', 'app:contact', '⌘N'], ['Open Services', 'grid', 'app:services'], ['Open Projects', 'folder-line', 'app:projects'], ['Open Case Studies', 'chart', 'app:cases'], null, ['Close Window', 'desktop', 'win:close', '⌘W']] },
    { name: 'Edit', items: [['Copy Studio Email', 'copy', 'act:copy-email'], ['Spotlight Search…', 'search', 'act:search', '⌘K']] },
    { name: 'View', items: [['as Icons', 'grid', 'finder:grid'], ['as List', 'list', 'finder:list'], null, ['Toggle Dark/Light Theme', 'sun', 'act:theme']] },
    { name: 'Go', items: [['Desktop', 'desktop', 'app:finder/folder:desktop'], ['Marketing Services', 'grid', 'app:finder/folder:services'], ['Client Projects', 'folder-line', 'app:finder/folder:projects'], ['Documents', 'notes', 'app:finder/folder:docs'], null, ['Growth Playbooks', 'book', 'app:playbooks']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], null, ['Close All Windows', 'desktop', 'act:close-all']] },
    { name: 'Help', items: [['VRYKS Desktop Guide', 'sparkles', 'app:help'], ['Open Terminal CLI', 'terminal', 'app:terminal']] }
  ],
  terminal: [
    { name: 'Shell', items: [['Run services', 'grid', 'term:services'], ['Run projects', 'folder-line', 'term:projects'], ['Run funnel', 'chart', 'term:funnel'], ['Run network', 'wifi', 'term:network'], null, ['Close Window', 'desktop', 'win:close', '⌘W']] },
    { name: 'Edit', items: [['Clear Scrollback', 'terminal', 'term:clear'], ['Copy Studio Email', 'copy', 'act:copy-email']] },
    { name: 'View', items: [['Switch Dark / Light', 'sun', 'act:theme'], ['Glass Lab Settings…', 'lab', 'app:lab']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close All Windows', 'desktop', 'act:close-all']] },
    { name: 'Help', items: [['List vryks-sh Commands', 'terminal', 'term:help'], ['Open Finder', 'desktop', 'app:finder']] }
  ],
  services: [
    { name: 'Capabilities', items: [['Marketing Strategy', 'sparkles', 'app:services/strategy'], ['Paid Media', 'chart', 'app:services/paid'], ['Social & Creators', 'user', 'app:services/social'], ['Search & SEO', 'search', 'app:services/seo'], ['Email & Lifecycle', 'mail', 'app:services/email'], ['CRO & Landing Pages', 'compass', 'app:services/cro']] },
    { name: 'Brief', items: [['Estimate Scope…', 'calculator', 'app:estimator'], ['Start Project Brief', 'mail', 'app:contact']] },
    { name: 'View', items: [['All Capabilities', 'grid', 'app:services'], ['Growth Playbooks', 'book', 'app:playbooks']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['How VRYKS Works', 'notes', 'app:notes/manifesto']] }
  ],
  projects: [
    { name: 'Portfolio', items: Object.entries(projects).map(([k, p]) => [p.name, 'folder-line', 'app:projects/' + k]) },
    { name: 'Actions', items: [['View Case Breakdowns', 'chart', 'app:cases'], ['Discuss Similar Project', 'mail', 'app:contact'], ['Client Portal (Starred)', 'star', 'app:portal']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['VRYKS Media Kit', 'notes', 'app:notes/mediakit']] }
  ],
  cases: [
    { name: 'Studies', items: Object.entries(projects).map(([k, p]) => [p.name + ' Case', 'chart', 'app:projects/' + k]) },
    { name: 'Frameworks', items: [['Growth Playbooks', 'book', 'app:playbooks'], ['Scope Estimator', 'calculator', 'app:estimator']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['Request Funnel Audit', 'mail', 'app:contact']] }
  ],
  playbooks: [
    { name: 'Playbooks', items: Object.entries(playbooks).map(([k, pb]) => [pb.name, 'book', 'app:playbooks/' + k]) },
    { name: 'Export', items: [['Price in Scope Estimator', 'calculator', 'app:estimator'], ['Brief the Studio', 'mail', 'app:contact']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['Services Overview', 'grid', 'app:services']] }
  ],
  notes: [
    { name: 'Memos', items: Object.entries(studioNotes).map(([k, n]) => [n.title, 'notes', 'app:notes/' + k]) },
    { name: 'Share', items: [['Start Project Brief', 'mail', 'app:contact'], ['Copy Studio Email', 'copy', 'act:copy-email']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['Desktop Guide', 'sparkles', 'app:help']] }
  ],
  estimator: [
    { name: 'Pace', items: paces.map(p => [p.label, 'calculator', 'pace:' + p.id]) },
    { name: 'Export', items: [['Send Scope to Brief', 'mail', 'act:send-scope'], ['Reset Deliverables', 'calculator', 'act:est-reset']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] },
    { name: 'Help', items: [['Engagement Models', 'notes', 'app:notes/retainers']] }
  ],
  portal: [
    { name: 'Session', items: [['Switch User / Lock Screen…', 'user', 'act:login'], ['Log Out…', 'lock', 'act:logout']] },
    { name: 'Workspace', items: [['Browse Services', 'grid', 'app:services'], ['Browse Projects', 'folder-line', 'app:projects'], ['Open Mail Brief', 'mail', 'app:contact']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] }
  ],
  lab: [
    { name: 'Presets', items: [['Reset Default Glass', 'lab', 'act:lab-reset'], ['Toggle Ambience Audio', 'volume', 'act:lab-audio']] },
    { name: 'Theme', items: [['Dark Obsidian', 'moon', 'theme:dark'], ['Light Studio', 'sun', 'theme:light']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] }
  ],
  contact: [
    { name: 'Message', items: [['Load Launch Template', 'sparkles', 'tpl:launch'], ['Load Paid Growth Template', 'chart', 'tpl:paid'], ['Load Brand + Web Template', 'grid', 'tpl:rebrand'], null, ['Copy contact@vryks.com', 'copy', 'act:copy-email']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] }
  ],
  settings: [
    { name: 'Sections', items: [['Appearance', 'sun', 'settab:appearance'], ['Wi-Fi & Network', 'wifi', 'settab:wifi'], ['Sound', 'volume', 'settab:sound'], ['Battery', 'battery', 'settab:battery'], ['About VRYKS', 'sparkles', 'settab:about']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] }
  ]
};

function renderMenuBar() {
  const ctx = getContextApp();
  const label = apps[ctx]?.label || 'Finder';
  const defs = appMenuDefs[ctx] || appMenuDefs.finder;
  const container = $('#app-menus');
  container.innerHTML =
    '<button type="button" class="app-menu-btn app-menu-title" data-topmenu="app" aria-haspopup="menu">' + esc(label) + '</button>'
    + defs.map((m, i) => '<button type="button" class="app-menu-btn" data-topmenu="' + i + '" aria-haspopup="menu">' + esc(m.name) + '</button>').join('');
}

function runMenuCommand(cmd) {
  closeMenu();
  if (!cmd) return;
  const ctx = getContextApp();
  const [kind, val] = cmd.split(':');
  if (kind === 'app') { openApp(val); return; }
  if (kind === 'act') { handleAction(val); return; }
  if (kind === 'theme') { setTheme(val); return; }
  if (kind === 'win') {
    if (val === 'close') closeWindow(ctx);
    else if (val === 'minimize') minimizeWindow(ctx);
    else if (val === 'zoom') toggleZoomWindow(ctx);
    return;
  }
  if (kind === 'finder') {
    const w = windows.get('finder');
    if (w) { w.viewMode = val; renderWindow(w, false); }
    else { openApp('finder'); windows.get('finder').viewMode = val; renderWindow(windows.get('finder'), false); }
    return;
  }
  if (kind === 'term') {
    openApp('terminal');
    runCommand(val);
    return;
  }
  if (kind === 'pace') {
    estState.pace = val;
    if (windows.has('estimator')) renderWindow(windows.get('estimator'), false);
    return;
  }
  if (kind === 'tpl') {
    applyBriefTemplate(val);
    return;
  }
  if (kind === 'settab') {
    openApp('settings');
    const w = windows.get('settings');
    if (w) { w.settingsTab = val; renderWindow(w, false); }
  }
}

function openTopMenu(key, btn) {
  closeTray(); toggleNav(false);
  if (activeTopMenu === key && !pop.hidden) { closeMenu(); return; }
  activeTopMenu = key;
  for (const el of document.querySelectorAll('.studio-button, .app-menu-btn')) el.classList.remove('open');
  btn.classList.add('open');

  const ctx = getContextApp();
  const label = apps[ctx]?.label || 'Finder';
  let items = [];

  if (key === 'apple') {
    items = [
      ['About VRYKS Studio', 'sparkles', 'app:notes/mediakit'],
      null,
      ['System Settings…', 'controls', 'app:settings'],
      ['Glass Lab…', 'lab', 'app:lab'],
      ['App Store / Services…', 'grid', 'app:services'],
      null,
      ['Recent: Realtrip Case', 'folder-line', 'app:projects/realtrip'],
      ['Recent: Growth Playbooks', 'book', 'app:playbooks'],
      null,
      ['Close All Windows', 'desktop', 'act:close-all'],
      ['Switch Appearance', 'sun', 'act:theme'],
      null,
      ['Lock Screen', 'lock', 'act:login'],
      ['Log Out…', 'user', 'act:logout']
    ];
  } else if (key === 'app') {
    items = [
      ['About ' + label, 'sparkles', 'app:' + ctx],
      null,
      ['Settings…', 'controls', 'app:settings'],
      null,
      ['Minimize ' + label, 'desktop', 'win:minimize'],
      ['Close ' + label, 'desktop', 'win:close', '⌘W']
    ];
  } else {
    const defs = appMenuDefs[ctx] || appMenuDefs.finder;
    items = defs[Number(key)]?.items || [];
  }

  pop.innerHTML = items.map(o =>
    o
      ? '<button type="button" role="menuitem" data-menu-cmd="' + esc(o[2]) + '"><i>' + symbol(o[1]) + '</i><span>' + esc(o[0]) + '</span>' + (o[3] ? '<kbd>' + esc(o[3]) + '</kbd>' : '') + '</button>'
      : '<div role="separator"></div>'
  ).join('');

  const r = btn.getBoundingClientRect();
  pop.hidden = false;
  const left = Math.max(6, Math.min(r.left, innerWidth - pop.offsetWidth - 6));
  pop.style.left = left + 'px';
  pop.style.top = (r.bottom + 4) + 'px';
  pop.style.setProperty('--origin-x', '16px');
  pop.style.setProperty('--origin-y', '0px');
  if (!reduced.matches) pop.animate([{ opacity: 0, transform: 'translateY(-4px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 120, easing: ease });
}

/* Right-Click Context Menu (Also Changes Contextually with Active / Clicked App!) */
function openContextMenu(x, y, target) {
  closeTray(); toggleNav(false); closeSearch(false); closeMenu();
  activeTopMenu = null;

  const deskItemEl = target.closest('.desktop-item');
  const winEl = target.closest('.app-window');
  const appTarget = target.closest('[data-app]')?.dataset.app;
  const winApp = winEl?.dataset.windowApp;

  const options = [];
  if (deskItemEl) {
    const dItem = desktopFolders.find(d => d.id === deskItemEl.dataset.deskId);
    if (dItem) {
      options.push({ hdr: dItem.label });
      options.push(['Open ' + dItem.label, 'folder-line', 'app:' + dItem.route]);
      options.push(['Get Info (Media Kit)', 'notes', 'app:notes/mediakit']);
      options.push(null);
    }
  } else if (winApp) {
    const label = apps[winApp]?.label || winApp;
    options.push({ hdr: label + ' Actions' });
    if (winApp === 'terminal') {
      options.push(['Run services', 'grid', 'term:services'], ['Run funnel metrics', 'chart', 'term:funnel'], ['Clear Terminal', 'terminal', 'term:clear']);
    } else if (winApp === 'estimator') {
      options.push(['Send Scope to Brief', 'mail', 'act:send-scope'], ['Sprint 2w Mode', 'calculator', 'pace:sprint'], ['Reset Scope', 'calculator', 'act:est-reset']);
    } else if (winApp === 'contact') {
      options.push(['Load Product Launch Template', 'sparkles', 'tpl:launch'], ['Load Paid Growth Template', 'chart', 'tpl:paid'], ['Copy contact@vryks.com', 'copy', 'act:copy-email']);
    } else if (winApp === 'projects') {
      options.push(['View Case Breakdowns', 'chart', 'app:cases'], ['Discuss Similar Project', 'mail', 'app:contact']);
    } else if (winApp === 'services') {
      options.push(['Estimate Scope…', 'calculator', 'app:estimator'], ['Growth Playbooks', 'book', 'app:playbooks']);
    } else {
      options.push(['Search Studio…', 'search', 'act:search', '⌘K']);
    }
    options.push(null, ['Minimize ' + label, 'desktop', 'win:minimize'], ['Zoom ' + label, 'desktop', 'win:zoom'], ['Close ' + label, 'desktop', 'win:close']);
  } else {
    options.push({ hdr: 'Desktop — Finder' });
    if (appTarget && apps[appTarget.split('/')[0]]) {
      options.push(['Open ' + apps[appTarget.split('/')[0]].label, 'folder-line', 'app:' + appTarget], null);
    }
    options.push(
      ['New Project Brief', 'mail', 'app:contact'],
      ['Explore Marketing Services', 'grid', 'app:services'],
      ['Open Case Studies', 'chart', 'app:cases'],
      ['Open Scope Estimator', 'calculator', 'app:estimator'],
      ['Open Terminal (vryks-sh)', 'terminal', 'app:terminal'],
      null,
      ['Spotlight Search…', 'search', 'act:search', '⌘K'],
      ['Switch Dark / Light Theme', 'sun', 'act:theme'],
      ['Glass Lab & Wallpaper…', 'lab', 'app:lab']
    );
    if (windows.size) options.push(null, ['Close All Windows', 'desktop', 'act:close-all']);
  }

  menuTrigger = target.closest('button') || document.body;
  pop.innerHTML = options.map(o => {
    if (!o) return '<div role="separator"></div>';
    if (o.hdr) return '<div class="menu-header">' + esc(o.hdr) + '</div>';
    return '<button type="button" role="menuitem" data-menu-cmd="' + esc(o[2]) + '"><i>' + symbol(o[1]) + '</i><span>' + esc(o[0]) + '</span>' + (o[3] ? '<kbd>' + esc(o[3]) + '</kbd>' : '') + '</button>';
  }).join('');

  pop.hidden = false;
  const left = Math.max(6, Math.min(x, innerWidth - pop.offsetWidth - 6));
  const top = Math.max(38, Math.min(y, innerHeight - pop.offsetHeight - 6));
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
  pop.style.setProperty('--origin-x', Math.max(0, x - left) + 'px');
  pop.style.setProperty('--origin-y', Math.max(0, y - top) + 'px');
  pop.querySelector('button')?.focus({ preventScroll: true });
  if (!reduced.matches) pop.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 120, easing: ease });
}

function closeMenu(restore = false) {
  if (!pop.hidden) pop.hidden = true;
  activeTopMenu = null;
  for (const el of document.querySelectorAll('.studio-button, .app-menu-btn')) el.classList.remove('open');
  if (restore && menuTrigger?.isConnected) menuTrigger.focus({ preventScroll: true });
}

/* Tray Popovers: Wi-Fi, Sound, Battery, Control Center, Calendar */
function updateTrayIcons() {
  const wifiEl = $('#tray-wifi');
  if (wifiEl) {
    wifiEl.innerHTML = '<i>' + symbol(sysState.wifiOn ? 'wifi' : 'wifi-off') + '</i>';
    wifiEl.title = sysState.wifiOn ? 'Wi-Fi: Connected to ' + sysState.wifiNetwork : 'Wi-Fi: Off';
  }
  const sndEl = $('#tray-sound');
  if (sndEl) {
    const ico = (sysState.muted || sysState.volume === 0) ? 'volume-mute' : sysState.volume < 0.45 ? 'volume-low' : 'volume';
    sndEl.innerHTML = '<i>' + symbol(ico) + '</i>';
  }
  const pctEl = $('#battery-pct');
  if (pctEl) pctEl.textContent = sysState.batteryPct + '%';
  const lockBat = $('#sys-login-bat');
  if (lockBat) lockBat.textContent = sysState.batteryPct + '%';
  const lockWifi = $('.sys-login-bar .sys-login-status');
  if (lockWifi) lockWifi.innerHTML = '<i>' + symbol(sysState.wifiOn ? 'wifi' : 'wifi-off') + '</i><span>' + esc(sysState.wifiOn ? sysState.wifiNetwork : 'Wi-Fi Off') + '</span>';
}

function renderTrayContent(kind) {
  if (kind === 'wifi') {
    return '<div class="tp-head"><div><div class="tp-title">Wi-Fi</div><div class="tp-sub">' + (sysState.wifiOn ? 'Connected · ' + esc(sysState.wifiNetwork) : 'Wi-Fi Off') + '</div></div><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.wifiOn + '" data-sys="toggle-wifi" aria-label="Toggle Wi-Fi"></button></div>'
      + (sysState.wifiOn
        ? '<div class="tp-section">'
            + '<div class="tp-sub" style="margin-bottom:6px;font-weight:600">Current Network</div>'
            + '<div class="tp-row" style="cursor:default;background:var(--selected)"><div class="tp-row-left"><span class="tp-badge-on">' + symbol('wifi') + '</span><div><strong>' + esc(sysState.wifiNetwork) + '</strong><div class="tp-sub">' + esc((sysState.nearbyNetworks.find(n => n.ssid === sysState.wifiNetwork)?.speed) || '1.2 Gbps Studio Fiber') + '</div></div></div><i>' + symbol('check') + '</i></div>'
          + '</div>'
          + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:4px;font-weight:600">Other Studio Networks</div>'
            + sysState.nearbyNetworks.filter(n => n.ssid !== sysState.wifiNetwork).map(n =>
              '<button type="button" class="tp-row" data-sys-wifi="' + esc(n.ssid) + '"><span class="tp-row-left"><i>' + symbol('wifi') + '</i><span>' + esc(n.ssid) + '</span></span><small class="tp-sub">' + esc(n.speed) + '</small></button>'
            ).join('')
          + '</div>'
        : '<div class="tp-section"><p style="margin:0;font-size:12.5px;color:var(--muted)">Turn on Wi-Fi to connect to VRYKS-Network.</p></div>')
      + '<button type="button" class="tp-row" data-sys-settings="wifi"><span>Wi-Fi Settings…</span><i>' + symbol('next') + '</i></button>';
  }

  if (kind === 'sound') {
    return '<div class="tp-head"><div class="tp-title">Sound</div><button type="button" class="ghost-button" style="padding:4px 10px;font-size:11.5px" data-sys="toggle-mute">' + (sysState.muted ? 'Unmute' : 'Mute') + '</button></div>'
      + '<div class="tp-section"><div class="lab-head" style="margin-bottom:8px"><span>Output Volume</span><span class="lab-readout">' + (sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%') + '</span></div>'
        + '<input type="range" class="lab-slider" data-sys-vol="1" min="0" max="1" step="0.02" value="' + (sysState.muted ? 0 : sysState.volume) + '">'
      + '</div>'
      + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:6px;font-weight:600">Studio Ambience</div>'
        + '<button type="button" class="tp-row" data-action="lab-audio"><span class="tp-row-left"><span class="' + (ambient.playing ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('volume') + '</span><span><strong>VRYKS Studio Track</strong><div class="tp-sub">' + (ambient.playing ? 'Playing' : 'Paused') + ' · bg.mp3</div></span></span><span>' + (ambient.playing ? 'Pause' : 'Play') + '</span></button>'
      + '</div>'
      + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:4px;font-weight:600">Output Device</div>'
        + ['VRYKS Studio Monitors', 'MacBook Pro Speakers', 'AirPods Max (Creative Dir.)'].map(d =>
          '<button type="button" class="tp-row" data-sys-out="' + esc(d) + '"><span>' + esc(d) + '</span>' + (sysState.outputDevice === d ? '<i>' + symbol('check') + '</i>' : '') + '</button>'
        ).join('')
      + '</div>'
      + '<button type="button" class="tp-row" data-sys-settings="sound"><span>Sound Settings…</span><i>' + symbol('next') + '</i></button>';
  }

  if (kind === 'battery') {
    return '<div class="tp-head"><div class="tp-title">Battery</div><div class="tp-title">' + sysState.batteryPct + '%</div></div>'
      + '<div class="tp-section">'
        + '<div class="tp-sub">Power Source: <strong>' + esc(sysState.powerSource) + '</strong></div>'
        + '<div class="tp-sub" style="margin-top:6px">Using Significant Energy:</div>'
        + '<div style="font-size:12px;margin-top:4px">• VRYKS Creative Engine<br>• Live Acrylic Glass Renderer</div>'
      + '</div>'
      + '<div class="tp-section"><div class="tp-row" style="padding:2px 4px"><span>Low Power Mode</span><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.lowPower + '" data-sys="toggle-lowpower" aria-label="Toggle Low Power Mode"></button></div></div>'
      + '<button type="button" class="tp-row" data-sys-settings="battery"><span>Battery Preferences…</span><i>' + symbol('next') + '</i></button>';
  }

  if (kind === 'control') {
    const themeNow = document.documentElement.dataset.theme || 'dark';
    return '<div class="tp-head"><div class="tp-title">Control Center</div><div class="tp-sub">VRYKS Studio OS</div></div>'
      + '<div class="cc-grid">'
        + '<button type="button" class="cc-tile" data-sys="toggle-wifi"><span class="' + (sysState.wifiOn ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('wifi') + '</span><span><strong>Wi-Fi</strong><small>' + (sysState.wifiOn ? esc(sysState.wifiNetwork) : 'Off') + '</small></span></button>'
        + '<button type="button" class="cc-tile" data-sys="toggle-bt"><span class="' + (sysState.bluetoothOn ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('bluetooth') + '</span><span><strong>Bluetooth</strong><small>' + (sysState.bluetoothOn ? 'Studio Peripherals' : 'Off') + '</small></span></button>'
        + '<button type="button" class="cc-tile" data-sys="toggle-focus"><span class="' + (sysState.focusMode ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('moon') + '</span><span><strong>Focus</strong><small>' + (sysState.focusMode ? 'Campaign Deep Work' : 'Off') + '</small></span></button>'
        + '<button type="button" class="cc-tile" data-action="theme"><span class="tp-badge-on">' + symbol(themeNow === 'dark' ? 'moon' : 'sun') + '</span><span><strong>Appearance</strong><small>' + (themeNow === 'dark' ? 'Dark Obsidian' : 'Light Studio') + '</small></span></button>'
      + '</div>'
      + '<div class="tp-section"><div class="lab-head" style="margin-bottom:6px"><span>Display Dimming</span><span class="lab-readout">' + Math.round((1 - sysState.wallpaperDim * 1.4) * 100) + '%</span></div><input type="range" class="lab-slider" data-sys-dim="1" min="0" max="0.45" step="0.03" value="' + sysState.wallpaperDim + '"></div>'
      + '<div class="tp-section"><div class="lab-head" style="margin-bottom:6px"><span>Sound</span><span class="lab-readout">' + (sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%') + '</span></div><input type="range" class="lab-slider" data-sys-vol="1" min="0" max="1" step="0.02" value="' + (sysState.muted ? 0 : sysState.volume) + '"></div>'
      + '<button type="button" class="tp-row" data-app="lab"><span>Open Glass Lab…</span><i>' + symbol('next') + '</i></button>';
  }

  if (kind === 'calendar') {
    const now = new Date();
    const viewDate = new Date(now.getFullYear(), now.getMonth() + sysState.calOffset, 1);
    const year = viewDate.getFullYear(), month = viewDate.getMonth();
    const firstDow = viewDate.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const isThisMonth = year === now.getFullYear() && month === now.getMonth();
    const cells = [];
    for (let i = 0; i < firstDow; i++) cells.push('<div class="cal-cell muted"></div>');
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push('<div class="cal-cell ' + (isThisMonth && d === now.getDate() ? 'today' : '') + '">' + d + '</div>');
    }
    return '<div class="tp-head"><div><div class="tp-title">' + viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + '</div><div class="tp-sub">' + now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) + '</div></div><div style="display:flex;gap:4px"><button type="button" class="window-tool-btn" data-cal-step="-1" aria-label="Previous month"><i>' + symbol('back') + '</i></button><button type="button" class="window-tool-btn" data-cal-step="1" aria-label="Next month"><i>' + symbol('next') + '</i></button></div></div>'
      + '<div class="tp-section"><div class="cal-grid">' + ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => '<div class="cal-dow">' + d + '</div>').join('') + cells.join('') + '</div></div>'
      + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:6px;font-weight:600">VRYKS Studio Today</div>'
        + '<button type="button" class="tp-row" data-app="contact"><span class="tp-row-left"><i>' + symbol('calendar') + '</i><span>Book 30m Discovery Call</span></span><small class="tp-sub">Open</small></button>'
        + '<button type="button" class="tp-row" data-app="estimator"><span class="tp-row-left"><i>' + symbol('calculator') + '</i><span>Scope &amp; Retainer Calculator</span></span><i>' + symbol('next') + '</i></button>'
      + '</div>';
  }
  return '';
}

function openTray(kind, btn) {
  closeMenu(); toggleNav(false); closeSearch(false);
  if (activeTray === kind && !trayPop.hidden) { closeTray(); return; }
  activeTray = kind;
  for (const b of document.querySelectorAll('.tray-btn, .tray-clock')) b.classList.remove('open');
  btn.classList.add('open');

  trayPop.innerHTML = renderTrayContent(kind);
  trayPop.hidden = false;
  const r = btn.getBoundingClientRect();
  const right = Math.max(10, innerWidth - r.right);
  trayPop.style.right = Math.min(right, Math.max(10, innerWidth - trayPop.offsetWidth - 10)) + 'px';
  trayPop.style.left = 'auto';
  if (!reduced.matches) trayPop.animate([{ opacity: 0, transform: 'translateY(-6px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 150, easing: ease });
}

function closeTray() {
  if (!trayPop.hidden) trayPop.hidden = true;
  activeTray = null;
  for (const b of document.querySelectorAll('.tray-btn, .tray-clock')) b.classList.remove('open');
}

/* Desktop Icons & Sonoma Widgets */
function renderDesktopSurface() {
  const iconsEl = $('#desktop-icons');
  iconsEl.innerHTML = desktopFolders.map(item =>
    '<button type="button" class="desktop-item" role="listitem" data-desk-id="' + item.id + '" data-desk-route="' + item.route + '">'
      + '<i class="desktop-item__icon">' + artwork(item.art) + '</i>'
      + '<span class="desktop-item__label">' + esc(item.label) + '</span>'
    + '</button>'
  ).join('');

  // Support dragging desktop folders freely while preserving single-click open
  for (const el of iconsEl.querySelectorAll('.desktop-item')) {
    let down = null;
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      for (const o of iconsEl.querySelectorAll('.desktop-item')) o.classList.remove('selected');
      el.classList.add('selected');
      const tx = Number(el.dataset.tx || 0), ty = Number(el.dataset.ty || 0);
      down = { x: e.clientX, y: e.clientY, tx, ty, moved: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved && Math.hypot(dx, dy) > 6) down.moved = true;
      if (down.moved) {
        const nx = down.tx + dx, ny = down.ty + dy;
        el.dataset.tx = String(nx);
        el.dataset.ty = String(ny);
        el.style.transform = 'translate3d(' + nx + 'px,' + ny + 'px,0)';
      }
    });
    el.addEventListener('pointerup', e => {
      if (!down) return;
      const wasDrag = down.moved;
      down = null;
      if (!wasDrag) openApp(el.dataset.deskRoute);
    });
    el.addEventListener('pointercancel', () => { down = null; });
  }

  renderDesktopWidgets();
}

function renderDesktopWidgets() {
  const now = new Date();
  const dayNum = String(now.getDate()).padStart(2, '0');
  const dow = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const mon = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  $('#desktop-widgets').innerHTML =
    '<div class="widget-card">'
      + '<div class="widget-cal-head"><div><div class="widget-cal-dow">' + dow + '</div><div class="widget-cal-day">' + dayNum + '</div></div><div class="widget-cal-sub">' + mon + '</div></div>'
      + '<div class="widget-events">'
        + '<button type="button" class="widget-event" style="--evt-color:#38bdf8" data-app="services/strategy"><strong>GTM &amp; Positioning Sprint</strong><small>10:00 – 11:30 AM · Brand &amp; ICP</small></button>'
        + '<button type="button" class="widget-event" style="--evt-color:#a855f7" data-app="playbooks/creative"><strong>Paid Creative Testing Lab</strong><small>02:00 – 03:30 PM · Meta &amp; Google</small></button>'
        + '<button type="button" class="widget-event" style="--evt-color:#34d399" data-app="contact"><strong>Book 30m Discovery Call</strong><small>Open today · Reply within 24h</small></button>'
      + '</div>'
    + '</div>'
    + '<div class="widget-card">'
      + '<div class="widget-pulse-top"><span class="widget-pulse-brand"><img src="assets/v-mark.png" alt="">VRYKS Studio</span><span class="widget-badge"><span class="user-dot"></span>2 Retainer Slots</span></div>'
      + '<p class="widget-pulse-copy">Creative, web &amp; performance marketing engineered as one connected funnel.</p>'
      + '<div class="widget-pills">'
        + '<button type="button" class="widget-pill" data-app="services/paid">Paid Media</button>'
        + '<button type="button" class="widget-pill" data-app="services/seo">SEO Engine</button>'
        + '<button type="button" class="widget-pill" data-app="cases">Case Studies</button>'
        + '<button type="button" class="widget-pill" data-app="estimator">Estimator</button>'
      + '</div>'
    + '</div>';
}

/* Clock, Theme, Boot, Dock Magnification, Notch, Spotlight, Login */
function clock() {
  const date = new Date(), digits = v => String(v).padStart(2, '0');
  const h = date.getHours(), ap = h >= 12 ? 'PM' : 'AM', h12 = digits(h % 12 || 12);
  const time12 = h12 + ':' + digits(date.getMinutes()) + ' ' + ap;
  const mb = $('#menubar-clock');
  if (mb) {
    mb.textContent = innerWidth <= 650
      ? time12
      : date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + '  ' + time12;
  }
  const lockDate = $('#sys-login-date');
  if (lockDate) lockDate.textContent = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const lockTime = $('#sys-login-time');
  if (lockTime) {
    lockTime.textContent = digits(h % 12 || 12) + ':' + digits(date.getMinutes());
    lockTime.dateTime = digits(h) + ':' + digits(date.getMinutes());
  }
  clearTimeout(clockTimer);
  clockTimer = setTimeout(clock, 60000 - date.getSeconds() * 1000 - date.getMilliseconds() + 30);
}

function finishBoot() {
  if (!document.documentElement.classList.contains('starting')) return;
  document.documentElement.classList.remove('starting');
  if (!loginLayer.hidden) setTimeout(() => $('#login-input')?.focus(), 140);
}

function boot() {
  if (!document.documentElement.classList.contains('starting')) return;
  const ready = Promise.all([...document.querySelectorAll('.wallpaper')].map(img => img.decode?.().catch(() => {})));
  Promise.race([Promise.all([ready, new Promise(r => setTimeout(r, 700))]), new Promise(r => setTimeout(r, 1400))]).then(finishBoot);
  $('.boot').addEventListener('pointerdown', finishBoot, { once: true });
}

function theme(value) {
  document.documentElement.dataset.theme = value;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', value === 'dark' ? '#0b0d14' : '#edf1f8');
  const lockThemeBtn = $('.sys-login-theme');
  if (lockThemeBtn) lockThemeBtn.innerHTML = '<i>' + symbol(value === 'dark' ? 'sun' : 'moon') + '</i>';
  if (windows.has('settings')) renderWindow(windows.get('settings'), false);
  if (windows.has('lab')) renderWindow(windows.get('lab'), false);
  if (activeTray === 'control') trayPop.innerHTML = renderTrayContent('control');
}

function setTheme(value) { storage.set('vryks-appearance', value); theme(value); }

function toggleNav(open) {
  $('.notch-area').classList.toggle('open', open);
  nav.inert = !open;
  notch.setAttribute('aria-expanded', String(open));
  if (open) { closeMenu(); closeTray(); }
}

/* Always-Visible Dock Magnification */
function resetMagnification() {
  for (const b of dock.children) if (b.tagName === 'BUTTON') b.removeAttribute('style');
}

function launchMotion(button) {
  if (!button || reduced.matches) return;
  const art = button.querySelector('svg');
  if (art) art.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-10px)', offset: .38 }, { transform: 'translateY(0)' }], { duration: 280, easing: ease });
}

let frame = 0, pointerX = 0;
dock.addEventListener('pointermove', event => {
  if (!pointerFine.matches || reduced.matches) return;
  pointerX = event.clientX;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!dock.matches(':hover')) return;
    const buttons = [...dock.querySelectorAll('button')];
    const centers = buttons.map(b => { const r = b.getBoundingClientRect(); return r.x + r.width / 2; });
    buttons.forEach((b, i) => {
      const distance = Math.min(1, Math.abs(pointerX - centers[i]) / 92);
      const weight = (1 + Math.cos(distance * Math.PI)) / 2;
      b.style.setProperty('--magnify', (1 + weight * .34).toFixed(3));
      b.style.setProperty('--lift', (-weight * 7).toFixed(2) + 'px');
      b.style.setProperty('--spread', ((centers[i] < pointerX ? -1 : 1) * Math.sin(distance * Math.PI) * 7).toFixed(2) + 'px');
    });
  });
});
dock.addEventListener('pointerleave', resetMagnification);
notch.addEventListener('click', () => toggleNav(nav.inert));

/* Spotlight Search */
const searchable = [
  ...Object.entries(apps).map(([id, a]) => [id, a.label, 'Application']),
  ...Object.entries(services).map(([id, s]) => ['services/' + id, s.name, s.tag]),
  ...Object.entries(projects).map(([id, p]) => ['projects/' + id, p.name, p.tag]),
  ...Object.entries(playbooks).map(([id, pb]) => ['playbooks/' + id, pb.name, pb.kicker]),
  ...Object.entries(studioNotes).map(([id, n]) => ['notes/' + id, n.title, n.tag])
];

function results() {
  const query = $('#search-field').value.trim().toLowerCase();
  const found = searchable.filter(([, s, t]) => (s + ' ' + t).toLowerCase().includes(query));
  $('#results').innerHTML = found.map(([r, s, t]) => '<button type="button" class="result" data-app="' + r + '">' + esc(s) + '<small>' + esc(t) + '</small></button>').join('') || '<p class="empty">No matching services, playbooks, or projects.</p>';
}
function openSearch() { closeMenu(); closeTray(); toggleNav(false); searchTrigger = document.activeElement; searchLayer.hidden = false; $('#search-field').value = ''; results(); $('#search-field').focus(); }
function closeSearch(focus = true) { if (searchLayer.hidden) return; searchLayer.hidden = true; if (focus && searchTrigger?.isConnected) searchTrigger.focus(); }

/* macOS System Login & Lock Screen */
let sysAccount = 'studio';
let pendingDeepRoute = '';
let loginAnim = null;

function setSysAccount(kind) {
  sysAccount = kind;
  const isGuest = kind === 'guest';
  const saved = getUser();
  const avatar = $('#sys-avatar');
  if (avatar) avatar.classList.toggle('is-guest', isGuest);
  for (const btn of document.querySelectorAll('[data-sys-account]')) {
    btn.classList.toggle('active', btn.dataset.sysAccount === kind);
  }
  const inp = $('#login-input');
  $('#sys-login-name').textContent = isGuest ? 'Guest User' : ((saved && saved.account !== 'guest') ? saved.name : 'VRYKS Studio');
  $('#sys-login-sub').textContent = isGuest ? 'Temporary Guest Session · VRYKS OS' : 'Marketing Workstation · VRYKS OS';
  $('#sys-login-hint').textContent = isGuest ? 'Press Return or click → to start a Guest session' : 'Press Return or click → to log in (enter name to personalize)';
  if (inp) {
    inp.placeholder = isGuest ? 'Click → to enter as Guest' : 'Enter name or press Return';
    if (!isGuest && saved && saved.account !== 'guest' && !inp.value) inp.value = saved.name;
    else if (isGuest) inp.value = '';
  }
}

function openLogin(mode = 'studio', animate = true) {
  closeMenu(); closeTray(); toggleNav(false); closeSearch(false);
  loginAnim?.cancel(); loginAnim = null;
  loginTrigger = document.activeElement;
  document.documentElement.classList.add('locked');
  setSysAccount(mode === 'guest' ? 'guest' : 'studio');
  loginLayer.classList.remove('sleeping');
  loginLayer.hidden = false;
  if (animate && !reduced.matches) {
    loginAnim = loginLayer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: ease });
  }
  if (!document.documentElement.classList.contains('starting')) {
    $('#login-input')?.focus();
  }
}

function closeLogin(focus = true) {
  if (loginLayer.hidden) return;
  try { sessionStorage.setItem('vryks-unlocked', '1'); } catch {}
  document.documentElement.classList.remove('locked');
  loginAnim?.cancel();
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    loginLayer.hidden = true;
    loginAnim?.cancel(); loginAnim = null;
    syncDockAndHash();
    if (pendingDeepRoute && valid(pendingDeepRoute)) {
      const r = pendingDeepRoute;
      pendingDeepRoute = '';
      openApp(r);
      return;
    }
    if (focus && loginTrigger?.isConnected && !loginTrigger.closest('[hidden],[inert]')) loginTrigger.focus({ preventScroll: true });
  };
  if (reduced.matches) { finish(); return; }
  loginAnim = loginLayer.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.035)' }], { duration: 220, easing: ease, fill: 'forwards' });
  loginAnim.onfinish = finish;
  setTimeout(finish, 260);
}

function updateUserUI() {
  const user = getUser(), pill = $('#user-pill');
  if (pill) {
    pill.classList.toggle('signed-in', !!user);
    if (user) {
      pill.innerHTML = '<span class="user-dot" aria-hidden="true"></span><span>' + esc(user.name) + '</span>';
      pill.title = 'Logged in as ' + user.name + ' (click to Lock Screen / Switch User)';
    } else {
      pill.innerHTML = '<i>' + symbol('user') + '</i><span>VRYKS</span>';
      pill.title = 'Lock Screen / Switch User';
    }
  }
  if (user) {
    if (!draft.email && user.email) draft.email = user.email;
    if (!draft.brand && user.name && user.account !== 'guest' && user.name !== 'VRYKS Studio') draft.brand = user.name;
  }
  if (windows.has('portal')) renderWindow(windows.get('portal'), false);
  if (windows.has('contact')) renderWindow(windows.get('contact'), false);
}

function completeLogin(user) { setUser(user); updateUserUI(); closeLogin(true); }
function logoutUser() {
  setUser(null);
  try { sessionStorage.removeItem('vryks-unlocked'); } catch {}
  updateUserUI();
  openLogin('studio', true);
}

/* Estimator & Terminal Helpers */
function updateEstDOM() {
  const estWin = windows.get('estimator');
  if (!estWin) return;
  const { picked, range, timeline } = calcEstimate();
  const p = estWin.el.querySelector('#est-price'), t = estWin.el.querySelector('#est-time'), c = estWin.el.querySelector('#est-count'), btn = estWin.el.querySelector('[data-action="send-scope"]');
  if (p) p.textContent = range;
  if (t) t.textContent = timeline;
  if (c) c.textContent = picked.length + ' selected';
  if (btn) btn.disabled = !picked.length;
}

function appendTerm(text, cls = '') {
  termLogs.push({ text, cls });
  if (termLogs.length > 90) termLogs.shift();
  const out = windows.get('terminal')?.el.querySelector('#term-output');
  if (out) {
    const line = document.createElement('div');
    line.className = 'term-line ' + cls;
    line.textContent = text;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  }
}

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  if (termHistory[termHistory.length - 1] !== cmd) termHistory.push(cmd);
  termHistIdx = termHistory.length;
  const user = getUser(), host = (user ? user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') : 'guest') || 'guest';
  appendTerm(host + '@vryks ~ % ' + cmd, 'term-cmd');
  const low = cmd.toLowerCase(), parts = low.split(/\s+/);

  if (low === 'clear') { termLogs.length = 0; const out = windows.get('terminal')?.el.querySelector('#term-output'); if (out) out.innerHTML = ''; return; }
  if (low === 'help') { appendTerm('Commands: help, services, projects, playbooks, funnel, network, theme dark, theme light, music, lock, logout, estimator, portal, lab, contact, whoami, clear', 'term-dim'); return; }
  if (low === 'services') { Object.entries(services).forEach(([k, s]) => appendTerm('  services/' + k + ' — ' + s.name + ' (' + s.tag + ')')); return; }
  if (low === 'projects') { Object.entries(projects).forEach(([k, p]) => appendTerm('  projects/' + k + ' — ' + p.name + ' (' + p.tag + ')')); return; }
  if (low === 'playbooks') { Object.entries(playbooks).forEach(([k, pb]) => appendTerm('  playbooks/' + k + ' — ' + pb.name + ' (' + pb.kicker + ')')); return; }
  if (low === 'funnel') {
    appendTerm('VRYKS Funnel Architecture:', 'term-accent');
    appendTerm('  1. Positioning & Offer Clarity  ->  2. Paid & BOFU Search Capture');
    appendTerm('  3. High-Speed CRO Landing Page  ->  4. Klaviyo / CRM Lifecycle Retention');
    return;
  }
  if (low === 'network') {
    appendTerm('Wi-Fi: ' + (sysState.wifiOn ? 'Connected to ' + sysState.wifiNetwork + ' (1.2 Gbps Studio Fiber)' : 'Disabled'), 'term-accent');
    return;
  }
  if (low === 'theme dark' || low === 'theme light') { const mode = parts[1]; setTheme(mode); appendTerm('Appearance switched to ' + mode + '.', 'term-accent'); return; }
  if (low === 'music') { const willPlay = !ambient.playing; ambient.toggle(); appendTerm('Studio ambience: ' + (willPlay ? 'playing' : 'paused') + '.', 'term-accent'); return; }
  if (low === 'login' || low === 'lock') { appendTerm('Locking VRYKS Studio OS…', 'term-accent'); openLogin(); return; }
  if (low === 'logout') { appendTerm('Logging out…', 'term-accent'); logoutUser(); return; }
  if (low === 'whoami') { appendTerm(user ? user.name + (user.email ? ' <' + user.email + '>' : '') + ' (' + sysState.wifiNetwork + ')' : 'VRYKS Studio (connected via ' + sysState.wifiNetwork + ')', 'term-dim'); return; }
  if (apps[low]) { appendTerm('Launching ' + apps[low].label + '…', 'term-accent'); openApp(low); return; }
  if (parts[0] === 'open' && parts[1]) {
    if (parts[1] === 'login') { openLogin(); return; }
    if (valid(parts[1])) { appendTerm('Opening ' + parts[1] + '…', 'term-accent'); openApp(parts[1]); return; }
  }
  appendTerm('vryks-sh: command not found: ' + cmd + '. Try "help".', 'term-dim');
}

function applyBriefTemplate(tpl) {
  const templates = {
    launch: 'Goal: Full-funnel product launch in the next 6 weeks.\nTarget audience:\nChannels needed: Positioning, Landing Page, Paid Media & Creator Seeding.\nTarget launch window:',
    paid: 'Goal: Scale qualified pipeline & lower blended CAC across Meta + Google Search.\nCurrent monthly ad spend:\nMain landing page URL:\nCore conversion bottleneck:',
    rebrand: 'Goal: Refresh brand identity & ship a high-converting flagship website.\nBrand stage:\nKey deliverables:\nLaunch deadline:'
  };
  draft.brief = templates[tpl] || draft.brief;
  openApp('contact');
}

function handleAction(id) {
  switch (id) {
    case 'theme': setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); break;
    case 'search': openSearch(); break;
    case 'exit-search': closeSearch(); break;
    case 'login': openLogin(); break;
    case 'exit-login': closeLogin(); break;
    case 'logout': logoutUser(); break;
    case 'sys-sleep': loginLayer.classList.add('sleeping'); break;
    case 'sys-restart':
      try { sessionStorage.removeItem('vryks-unlocked'); } catch {}
      document.documentElement.classList.add('locked', 'starting');
      loginLayer.classList.remove('sleeping');
      openLogin('studio', false);
      boot();
      break;
    case 'close-all': closeAllWindows(); break;
    case 'copy-email': navigator.clipboard?.writeText('contact@vryks.com').catch(() => {}); break;
    case 'est-reset': estState.selected.clear(); if (windows.has('estimator')) renderWindow(windows.get('estimator'), false); break;
    case 'send-scope': {
      const { picked, pace, range, timeline } = calcEstimate();
      if (!picked.length) return;
      draft.brief = 'Scope deliverables: ' + picked.map(d => d.name).join(', ') + '\nPace: ' + pace.label + ' (' + timeline + ')\nEstimated budget: ' + range + '\n\nProject goals & launch notes:\n';
      openApp('contact');
      break;
    }
    case 'lab-audio': ambient.toggle(); break;
    case 'lab-reset':
      glassState.blur = 36; glassState.sheen = 1; sysState.wallpaperDim = 0;
      storage.set('vryks-glass-blur', '36'); storage.set('vryks-acrylic-sheen', '1');
      applyGlass();
      if (windows.has('lab')) renderWindow(windows.get('lab'), false);
      break;
  }
}

/* Notch Nudge Audio + Calendar */
const ICONS = {
  play: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 3.2a.7.7 0 0 1 1.06-.6l7.5 4.8a.7.7 0 0 1 0 1.2l-7.5 4.8a.7.7 0 0 1-1.06-.6V3.2Z"/></svg>',
  pause: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="2.8" height="10" rx="1"/><rect x="9.2" y="3" width="2.8" height="10" rx="1"/></svg>',
  restart: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 7.5A4.8 4.8 0 1 1 4.6 11.4"/><path d="M3.2 4.2v3.3h3.3"/></svg>',
  arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5"/><path d="M6 4.5h5.5V10"/></svg>'
};
let notchTab = 'nudge', notchDay = 0;

function updateNotchAudio() {
  const fill = $('#nudge-fill'), cur = $('#nudge-cur'), dur = $('#nudge-dur'), play = $('#nudge-play'), eq = $('#nudge-eq'), pill = $('#nudge-pill-time'), scrub = $('#nudge-scrub'), art = $('.nudge-track__art');
  const pct = ambient.duration ? Math.min(100, (ambient.current / ambient.duration) * 100) : 0;
  if (fill) fill.style.transform = 'scaleX(' + (pct / 100) + ')';
  if (scrub) scrub.setAttribute('aria-valuenow', String(Math.round(pct)));
  if (art) art.classList.toggle('playing', ambient.playing);
  if (cur) cur.textContent = ambient.fmt(ambient.current);
  if (dur) dur.textContent = ambient.fmt(ambient.duration);
  if (play) { play.innerHTML = ambient.playing ? ICONS.pause : ICONS.play; play.setAttribute('aria-label', ambient.playing ? 'Pause' : 'Play'); }
  if (eq) eq.style.display = ambient.playing ? 'inline-flex' : 'none';
  if (pill) pill.textContent = ambient.playing ? ambient.fmt(ambient.current) : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const labWin = windows.get('lab');
  if (labWin) {
    const ls = labWin.el.querySelector('#lab-audio-state'), lb = labWin.el.querySelector('#lab-audio-btn');
    if (ls) ls.textContent = ambient.playing ? 'Playing' : 'Paused';
    if (lb) lb.textContent = ambient.playing ? 'Pause ambience' : 'Play ambience';
  }
  if (activeTray === 'sound') trayPop.innerHTML = renderTrayContent('sound');
}

function renderNotch() {
  const now = new Date();
  const days = [0, 1, 2, 3, 4].map(o => {
    const d = new Date(now.getTime() + o * 86400000);
    return '<button type="button" class="nudge-day" data-nudge-day="' + o + '" aria-pressed="' + (notchDay === o) + '"><span class="nudge-day__dow">' + d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2) + '</span><span>' + d.getDate() + '</span></button>';
  }).join('');
  const appsHtml = '<div class="notch-apps">' + Object.entries(apps).map(([id, a]) => '<button type="button" data-app="' + id + '">' + artwork(a.art) + '<span>' + esc(a.label) + '</span></button>').join('') + '</div>';
  const nudgeHtml = '<div class="nudge-drawer">'
    + '<div class="nudge-card">'
      + '<div class="nudge-track">'
        + '<div class="nudge-track__art"><img src="assets/notch-cover.webp" alt=""></div>'
        + '<div class="nudge-track__meta">'
          + '<div class="nudge-track__title">Studio ambience <span class="nudge-eq" id="nudge-eq" style="display:' + (ambient.playing ? 'inline-flex' : 'none') + '"><span></span><span></span><span></span></span></div>'
          + '<div class="nudge-track__sub">Recorded for this site</div>'
          + '<div class="nudge-track__controls">'
            + '<button type="button" class="nudge-bare" data-nudge="restart" aria-label="Restart track">' + ICONS.restart + '</button>'
            + '<button type="button" class="nudge-bare nudge-bare--play" id="nudge-play" data-nudge="toggle" aria-label="' + (ambient.playing ? 'Pause' : 'Play') + '">' + (ambient.playing ? ICONS.pause : ICONS.play) + '</button>'
          + '</div>'
        + '</div>'
      + '</div>'
      + '<div class="nudge-scrub"><span id="nudge-cur">' + ambient.fmt(ambient.current) + '</span><div class="nudge-scrub__bar" id="nudge-scrub" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><div class="nudge-scrub__fill" id="nudge-fill"></div></div><span id="nudge-dur">' + ambient.fmt(ambient.duration) + '</span></div>'
    + '</div>'
    + '<div class="nudge-col">'
      + '<div class="nudge-card"><div class="nudge-cal__head"><span>' + now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) + '</span><span>' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + '</span></div><div class="nudge-cal__days">' + days + '</div></div>'
      + '<button type="button" class="nudge-row" data-app="contact"><span>30-minute working session</span><i class="nudge-arrow">' + ICONS.arrow + '</i></button>'
    + '</div>'
    + '<button type="button" class="nudge-pod" data-app="contact"><span class="nudge-pod__icon">' + ICONS.arrow + '</span><div><div class="nudge-pod__title">Book a call</div><div class="nudge-pod__sub">Reply within 24h</div></div></button>'
  + '</div>';
  nav.innerHTML = '<div class="notch-bar"><div class="notch-tabs" data-tab="' + notchTab + '"><span class="notch-tabs__pill" aria-hidden="true"></span><button type="button" class="notch-tab" data-notch-tab="nudge" aria-pressed="' + (notchTab === 'nudge') + '">Nudge</button><button type="button" class="notch-tab" data-notch-tab="apps" aria-pressed="' + (notchTab === 'apps') + '">Apps</button></div><button type="button" class="notch-pill-btn" data-nudge="toggle" aria-label="Toggle studio ambience"><img src="assets/notch-cover.webp" alt=""><span id="nudge-pill-time">' + (ambient.playing ? ambient.fmt(ambient.current) : now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) + '</span></button></div>' + (notchTab === 'nudge' ? nudgeHtml : appsHtml);
  updateNotchAudio();
}

let scrubbing = false;
nav.addEventListener('pointerdown', e => {
  const scrub = e.target.closest('#nudge-scrub');
  if (!scrub) return;
  e.stopPropagation(); scrubbing = true; scrub.setPointerCapture?.(e.pointerId);
  const r = scrub.getBoundingClientRect(); ambient.seek((e.clientX - r.left) / r.width);
});
nav.addEventListener('pointermove', e => {
  if (!scrubbing) return;
  const scrub = $('#nudge-scrub'); if (!scrub) return;
  const r = scrub.getBoundingClientRect(); ambient.seek((e.clientX - r.left) / r.width);
});
nav.addEventListener('pointerup', () => { scrubbing = false; });
nav.addEventListener('pointercancel', () => { scrubbing = false; });
nav.addEventListener('click', e => {
  const tab = e.target.closest('[data-notch-tab]');
  if (tab) { e.stopPropagation(); notchTab = tab.dataset.notchTab; renderNotch(); return; }
  const day = e.target.closest('[data-nudge-day]');
  if (day) { e.stopPropagation(); notchDay = +day.dataset.nudgeDay; for (const d of nav.querySelectorAll('[data-nudge-day]')) d.setAttribute('aria-pressed', String(+d.dataset.nudgeDay === notchDay)); return; }
  const act = e.target.closest('[data-nudge]');
  if (act) { e.stopPropagation(); if (act.dataset.nudge === 'toggle') ambient.toggle(); else if (act.dataset.nudge === 'restart') ambient.restart(); return; }
  const scrub = e.target.closest('#nudge-scrub');
  if (scrub) { e.stopPropagation(); const r = scrub.getBoundingClientRect(); ambient.seek((e.clientX - r.left) / r.width); }
});

/* Global Event Listeners */
document.addEventListener('pointerover', e => {
  if (!activeTopMenu || pop.hidden) return;
  const topBtn = e.target.closest('[data-topmenu]');
  if (topBtn && topBtn.dataset.topmenu !== activeTopMenu) openTopMenu(topBtn.dataset.topmenu, topBtn);
});

document.addEventListener('contextmenu', e => {
  if (e.target.closest('input, textarea, a, .spotlight, .login-layer') || window.getSelection()?.toString()) return;
  e.preventDefault();
  openContextMenu(e.clientX, e.clientY, e.target);
});

document.addEventListener('click', e => {
  const path = e.composedPath();
  const b = e.target.closest('button');

  if (!path.includes($('.notch-area'))) toggleNav(false);
  if (!path.includes(pop) && !b?.dataset.topmenu) closeMenu();
  if (!path.includes(trayPop) && !b?.dataset.tray) closeTray();

  if (e.target === $('#desktop-surface') || e.target === $('#desktop-icons')) {
    for (const o of document.querySelectorAll('.desktop-item')) o.classList.remove('selected');
    if (activeApp) {
      activeApp = null;
      for (const w of windows.values()) w.el.classList.remove('active');
      syncDockAndHash();
    }
  }

  if (b?.dataset.topmenu) { openTopMenu(b.dataset.topmenu, b); return; }
  if (b?.dataset.tray) { openTray(b.dataset.tray, b); return; }
  if (b?.dataset.menuCmd) { runMenuCommand(b.dataset.menuCmd); return; }

  if (b?.dataset.winAct) {
    const winEl = b.closest('.app-window');
    const app = winEl?.dataset.windowApp;
    if (!app) return;
    if (b.dataset.winAct === 'close') closeWindow(app);
    else if (b.dataset.winAct === 'minimize') minimizeWindow(app);
    else if (b.dataset.winAct === 'zoom') toggleZoomWindow(app);
    else if (b.dataset.winAct === 'back') stepWindow(app, -1);
    else if (b.dataset.winAct === 'forward') stepWindow(app, 1);
    return;
  }

  if (b?.dataset.winNav) {
    const winEl = b.closest('.app-window');
    const app = winEl?.dataset.windowApp;
    if (app && windows.has(app)) openApp(b.dataset.winNav);
    return;
  }

  if (b?.dataset.finderView) {
    const w = windows.get('finder');
    if (w) { w.viewMode = b.dataset.finderView; renderWindow(w, false); }
    return;
  }

  if (b?.dataset.settingsTab) {
    const w = windows.get('settings');
    if (w) { w.settingsTab = b.dataset.settingsTab; renderWindow(w, false); }
    return;
  }

  if (b?.dataset.app) {
    const isDock = !!b.closest('#dock');
    if (isDock) launchMotion(b);
    const appId = b.dataset.app.split('/')[0];
    const w = windows.get(appId);
    if (isDock && w && !w.minimized && getFocusedApp() === appId && b.dataset.app === appId) {
      minimizeWindow(appId);
      return;
    }
    openApp(b.dataset.app);
    return;
  }

  if (b?.dataset.action) { handleAction(b.dataset.action); return; }
  if (b?.dataset.themeChoice) { setTheme(b.dataset.themeChoice); return; }

  if (b?.dataset.star) {
    const on = toggleStar(b.dataset.star);
    b.setAttribute('aria-pressed', String(on));
    const sp = b.querySelector('span'); if (sp) sp.textContent = on ? 'Starred' : 'Star';
    if (windows.has('portal')) renderWindow(windows.get('portal'), false);
    return;
  }

  if (b?.dataset.estDeliv) {
    const id = b.dataset.estDeliv;
    if (estState.selected.has(id)) estState.selected.delete(id); else estState.selected.add(id);
    b.setAttribute('aria-pressed', String(estState.selected.has(id)));
    updateEstDOM();
    return;
  }

  if (b?.dataset.estPace) {
    estState.pace = b.dataset.estPace;
    const estWin = windows.get('estimator');
    if (estWin) for (const p of estWin.el.querySelectorAll('[data-est-pace]')) p.setAttribute('aria-pressed', String(p.dataset.estPace === estState.pace));
    updateEstDOM();
    return;
  }

  if (b?.dataset.termChip) { runCommand(b.dataset.termChip); windows.get('terminal')?.el.querySelector('#term-input')?.focus(); return; }
  if (b?.dataset.briefTpl) { applyBriefTemplate(b.dataset.briefTpl); return; }

  if (b?.dataset.sys) {
    if (b.dataset.sys === 'toggle-wifi') sysState.wifiOn = !sysState.wifiOn;
    else if (b.dataset.sys === 'toggle-bt') sysState.bluetoothOn = !sysState.bluetoothOn;
    else if (b.dataset.sys === 'toggle-focus') sysState.focusMode = !sysState.focusMode;
    else if (b.dataset.sys === 'toggle-lowpower') sysState.lowPower = !sysState.lowPower;
    else if (b.dataset.sys === 'toggle-mute') { sysState.muted = !sysState.muted; ambient.applyVol(); }
    updateTrayIcons();
    if (activeTray) trayPop.innerHTML = renderTrayContent(activeTray);
    if (windows.has('settings')) renderWindow(windows.get('settings'), false);
    return;
  }
  if (b?.dataset.sysWifi) {
    sysState.wifiNetwork = b.dataset.sysWifi; sysState.wifiOn = true; updateTrayIcons();
    if (activeTray === 'wifi') trayPop.innerHTML = renderTrayContent('wifi');
    if (windows.has('settings')) renderWindow(windows.get('settings'), false);
    return;
  }
  if (b?.dataset.sysOut) {
    sysState.outputDevice = b.dataset.sysOut;
    if (activeTray === 'sound') trayPop.innerHTML = renderTrayContent('sound');
    if (windows.has('settings')) renderWindow(windows.get('settings'), false);
    return;
  }
  if (b?.dataset.sysSettings) {
    closeTray();
    openApp('settings');
    const w = windows.get('settings');
    if (w) { w.settingsTab = b.dataset.sysSettings; renderWindow(w, false); }
    return;
  }
  if (b?.dataset.calStep) {
    sysState.calOffset += Number(b.dataset.calStep);
    if (activeTray === 'calendar') trayPop.innerHTML = renderTrayContent('calendar');
    return;
  }

  if (loginLayer.classList.contains('sleeping')) {
    loginLayer.classList.remove('sleeping');
    $('#login-input')?.focus();
    return;
  }

  if (b?.dataset.sysAccount) {
    const kind = b.dataset.sysAccount;
    if (kind === 'guest' && sysAccount === 'guest') {
      completeLogin({ name: 'Guest User', email: '', account: 'guest' });
    } else {
      setSysAccount(kind);
      if (kind === 'guest') $('#login-input')?.blur();
      else $('#login-input')?.focus();
    }
    return;
  }
  if (e.target === searchLayer) closeSearch();
});

document.addEventListener('input', e => {
  if (e.target.closest('.brief-form')) draft[e.target.name] = e.target.value;
  if (e.target.id === 'login-input' && sysAccount === 'studio') {
    const v = e.target.value.trim();
    const display = v ? (v.includes('@') ? v.split('@')[0].split(/[._-]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(' ') : v) : 'VRYKS Studio';
    $('#sys-login-name').textContent = display.slice(0, 28) || 'VRYKS Studio';
  }
  if (e.target.dataset.lab === 'blur') {
    glassState.blur = Number(e.target.value); storage.set('vryks-glass-blur', String(glassState.blur)); applyGlass();
    const el = windows.get('lab')?.el.querySelector('#lab-blur-val'); if (el) el.textContent = glassState.blur + 'px';
  }
  if (e.target.dataset.lab === 'sheen') {
    glassState.sheen = Number(e.target.value); storage.set('vryks-acrylic-sheen', String(glassState.sheen)); applyGlass();
    const el = windows.get('lab')?.el.querySelector('#lab-sheen-val'); if (el) el.textContent = Math.round(glassState.sheen * 100) + '%';
  }
  if (e.target.dataset.sysVol) {
    sysState.volume = Number(e.target.value); sysState.muted = sysState.volume === 0;
    ambient.applyVol(); updateTrayIcons();
    const readout = e.target.closest('.tp-section, .info-card')?.querySelector('.lab-readout');
    if (readout) readout.textContent = sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%';
  }
  if (e.target.dataset.sysDim) {
    sysState.wallpaperDim = Number(e.target.value); applyGlass();
    const readout = e.target.closest('.tp-section')?.querySelector('.lab-readout');
    if (readout) readout.textContent = Math.round((1 - sysState.wallpaperDim * 1.4) * 100) + '%';
  }
});

document.addEventListener('submit', e => {
  if (e.target.matches('.brief-form')) {
    e.preventDefault();
    const data = new FormData(e.target), brand = data.get('brand').trim(), email = (data.get('email') || '').trim(), brief = data.get('brief').trim();
    if (!brand || !brief) return;
    const footer = brand + (email ? ' (' + email + ')' : '');
    location.href = 'mailto:contact@vryks.com?subject=' + encodeURIComponent('Marketing project brief — ' + brand) + '&body=' + encodeURIComponent('Hello VRYKS,\n\n' + brief + '\n\n' + footer);
  } else if (e.target.id === 'login-form') {
    e.preventDefault();
    if (sysAccount === 'guest') {
      completeLogin({ name: 'Guest User', email: '', account: 'guest' });
      return;
    }
    const raw = ($('#login-input')?.value || '').trim();
    if (raw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      const name = raw.split('@')[0].split(/[._-]+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(' ').slice(0, 24) || 'VRYKS Studio';
      completeLogin({ name, email: raw, account: 'studio' });
    } else {
      const name = raw ? raw.slice(0, 28) : 'VRYKS Studio';
      completeLogin({ name, email: '', account: 'studio' });
    }
  } else if (e.target.id === 'term-form') {
    e.preventDefault();
    const inp = e.target.querySelector('#term-input'); if (!inp) return;
    const val = inp.value; inp.value = ''; runCommand(val); inp.focus();
  }
});

document.addEventListener('keydown', e => {
  finishBoot();
  if (loginLayer.classList.contains('sleeping')) {
    loginLayer.classList.remove('sleeping');
    $('#login-input')?.focus();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { if (!loginLayer.hidden) return; e.preventDefault(); if (searchLayer.hidden) openSearch(); else closeSearch(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'w') { const f = getFocusedApp(); if (f && loginLayer.hidden) { e.preventDefault(); closeWindow(f); return; } }
  if (e.key === 'Escape') {
    if (!loginLayer.hidden) { if (sessionStorage.getItem('vryks-unlocked')) closeLogin(); }
    else if (!searchLayer.hidden) closeSearch();
    else if (!pop.hidden) closeMenu(true);
    else if (!trayPop.hidden) closeTray();
    else if (!nav.inert) { toggleNav(false); notch.focus(); }
    else { const f = getFocusedApp(); if (f) closeWindow(f); }
    return;
  }
  if (e.target?.id === 'term-input' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    if (!termHistory.length) return;
    e.preventDefault();
    termHistIdx = e.key === 'ArrowUp' ? Math.max(0, termHistIdx - 1) : Math.min(termHistory.length, termHistIdx + 1);
    e.target.value = termHistory[termHistIdx] || ''; return;
  }
  if (!pop.hidden && ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Tab'].includes(e.key)) {
    if (e.key === 'Tab') { closeMenu(true); return; }
    e.preventDefault();
    const nodes = [...pop.querySelectorAll('button')], i = nodes.indexOf(document.activeElement);
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? nodes.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + nodes.length) % nodes.length;
    nodes[next]?.focus(); return;
  }
  if (!searchLayer.hidden && e.key === 'Enter' && e.target === $('#search-field')) {
    const b = $('.result'); if (b) openApp(b.dataset.app);
  }
});

$('#search-field').addEventListener('input', results);
window.addEventListener('hashchange', () => {
  const route = location.hash.slice(1);
  if (route === 'login') openLogin('signin', false);
  else if (route && valid(route)) openApp(route, { recordVisit: false });
});
window.addEventListener('resize', () => {
  closeMenu(); closeTray(); clock();
  for (const w of windows.values()) {
    if (w.max) continue;
    w.x = Math.max(8, Math.min(w.x, Math.max(8, innerWidth - w.w - 8)));
    w.y = Math.max(38, Math.min(w.y, Math.max(38, innerHeight - 100)));
    w.posTransform = 'translate3d(' + w.x + 'px,' + w.y + 'px,0)';
    w.el.style.transform = w.posTransform;
  }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) clock(); });

function init() {
  applyGlass();
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = symbol(el.dataset.icon); });
  renderDesktopSurface();
  renderNotch();

  const mainApps = Object.entries(apps).filter(([, a]) => !a.utility);
  const utilApps = Object.entries(apps).filter(([, a]) => a.utility);
  dock.innerHTML =
    mainApps.map(([id, a]) => '<button type="button" data-app="' + id + '" aria-label="' + esc(a.label) + '"><i class="dock-art">' + artwork(a.art) + '</i><span class="dock-tip">' + esc(a.label) + '</span></button>').join('')
    + '<span class="dock-sep" aria-hidden="true"></span>'
    + utilApps.map(([id, a]) => '<button type="button" data-app="' + id + '" aria-label="' + esc(a.label) + '"><i class="dock-art">' + artwork(a.art) + '</i><span class="dock-tip">' + esc(a.label) + '</span></button>').join('');

  renderMenuBar();
  updateUserUI();
  updateTrayIcons();
  theme(storage.get('vryks-appearance') === 'light' ? 'light' : 'dark');
  clock();
  boot();

  const initialRoute = location.hash.slice(1);
  let unlocked = false;
  try { unlocked = !!sessionStorage.getItem('vryks-unlocked'); } catch {}

  if (!unlocked) {
    if (initialRoute && initialRoute !== 'login' && valid(initialRoute)) pendingDeepRoute = initialRoute;
    openLogin('studio', false);
  } else {
    document.documentElement.classList.remove('locked');
    if (initialRoute === 'login') openLogin('studio', false);
    else if (initialRoute && valid(initialRoute)) openApp(initialRoute);
  }
}

init();
