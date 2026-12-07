/* VRYKS Marketing — macOS Interactive Studio OS (Zero Emojis) */

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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

const storage = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  remove(k) { try { localStorage.removeItem(k); } catch {} }
};

/* Apps Registry */
const apps = {
  site:     { label: 'VRYKS.marketing', icon: 'globe',       art: 'site',        size: [980, 620] },
  finder:   { label: 'Finder',          icon: 'desktop',     art: 'finder',      size: [840, 520] },
  work:     { label: 'Work & Cases',    icon: 'chart',       art: 'cases',       size: [840, 560] },
  services: { label: 'Services',        icon: 'grid',        art: 'services',    size: [820, 560] },
  notes:    { label: 'Studio Notes',    icon: 'notes',       art: 'notes',       size: [790, 530] },
  cpl:      { label: 'CPL Check',       icon: 'calculator',  art: 'estimator',   size: [760, 520] },
  about:    { label: 'About & FAQ',     icon: 'user',        art: 'about',       size: [780, 540] },
  terminal: { label: 'Terminal',        icon: 'terminal',    art: 'terminal',    size: [700, 450] },
  lab:      { label: 'Glass Lab',       icon: 'lab',         art: 'lab',         size: [650, 465] },
  start:    { label: 'Working Session', icon: 'mail',        art: 'contact-app', size: [700, 560], utility: true },
  settings: { label: 'Settings',        icon: 'controls',    art: 'settings',    size: [720, 490], utility: true }
};

const desktopFolders = [
  { id: 'd-site',     label: 'VRYKS Marketing',   art: 'site',             route: 'site/home' },
  { id: 'd-work',     label: 'Work & Cases',      art: 'folder-projects',  route: 'work' },
  { id: 'd-services', label: 'Nine Services',     art: 'folder-services',  route: 'services' },
  { id: 'd-case00',   label: 'Case 00 Audit.pdf', art: 'pdf',              route: 'site/case-00' },
  { id: 'd-notes',    label: 'Studio Notes',      art: 'folder-playbooks', route: 'notes' },
  { id: 'd-how',      label: 'How We Work.txt',   art: 'document',         route: 'site/how-we-work' },
  { id: 'd-about',    label: 'About VRYKS',       art: 'contact',          route: 'about' },
  { id: 'd-cpl',      label: 'CPL Check.csv',     art: 'sheet',            route: 'cpl' },
  { id: 'd-start',    label: 'Book Session',      art: 'contact-app',      route: 'start' }
];

/* Shared Interactive State */
const workFilter = { discipline: 'all', brandType: 'all' };
const notesState = { series: 'all' };
const cplState = { spend: '', enquiries: '', calculated: false, costPerLead: 0, zero: false };
const startDraft = {
  mode: 'session',
  name: '',
  email: '',
  brand: '',
  market: 'India',
  stage: 'Finding its feet',
  need: 'Not sure yet',
  budget: START_DATA.budgets[0],
  targetMetric: '',
  notes: '',
  error: '',
  submitted: false
};
const faqOpen = new Set([0]);

const termChips = ['help', 'home', 'work', 'case00', 'services', 'notes', 'cpl 100000 50', 'start', 'kolkata', 'theme dark', 'theme light', 'clear'];
const termLogs = [{ cls: 'term-accent', text: 'vryks-sh v4.0 — VRYKS Marketing Studio OS. Type "help" or click a command chip.' }];
const termHistory = [];
let termHistIdx = -1;

/* Wallpapers & System State */
const WALLPAPERS = [
  { id: 'obsidian', name: 'Dark Obsidian', theme: 'dark', src: 'assets/wallpaper-dark.jpg' },
  { id: 'studio',   name: 'Studio Light',  theme: 'light', src: 'assets/wallpaper-light.jpg' },
  { id: 'coast',    name: 'Coastal Dusk',  theme: 'dark', src: 'assets/coast.jpg' }
];

const sysState = {
  wifiOn: true,
  wifiNetwork: 'VRYKS Marketing',
  knownLinks: [
    { label: 'vryks.com', sub: 'The whole studio', route: 'site/about', href: 'https://vryks.com' },
    { label: 'scripting.vryks.com', sub: 'VRYKS Copy', href: 'https://scripting.vryks.com' },
    { label: '@vryks.studio', sub: 'Case 00 Audit', route: 'site/case-00' },
    { label: 'Studio Notes', sub: 'Brand teardowns', route: 'site/notes' },
    { label: 'Book a Working Session', sub: 'Open', route: 'site/start' }
  ],
  volume: 0.55,
  muted: false,
  outputDevice: 'VRYKS Studio Monitors',
  batteryPct: 97,
  powerSource: 'Battery',
  lowPower: false,
  focusMode: false,
  wallpaperId: storage.get('vryks-wallpaper') || 'obsidian',
  wallpaperDim: 0,
  calOffset: 0
};

const glassState = {
  blur: Math.min(48, Math.max(18, Number(storage.get('vryks-glass-blur')) || 32)),
  sheen: Math.min(2, Math.max(0, Number(storage.get('vryks-acrylic-sheen') ?? 0.3)))
};

function applyGlass() {
  document.documentElement.style.setProperty('--glass-blur', glassState.blur + 'px');
  document.documentElement.style.setProperty('--acrylic-sheen', String(glassState.sheen));
  document.documentElement.style.setProperty('--wallpaper-dim', String(sysState.wallpaperDim));
}

function applyWallpaper(id) {
  const wp = WALLPAPERS.find(w => w.id === id) || WALLPAPERS[0];
  sysState.wallpaperId = wp.id;
  storage.set('vryks-wallpaper', wp.id);
  const darkImg = $('.wallpaper-dark');
  const lightImg = $('.wallpaper-light');
  if (wp.id === 'coast' && darkImg) {
    darkImg.src = wp.src;
    setTheme('dark');
  } else if (wp.id === 'studio') {
    if (darkImg) darkImg.src = 'assets/wallpaper-dark.jpg';
    if (lightImg) lightImg.src = 'assets/wallpaper-light.jpg';
    setTheme('light');
  } else {
    if (darkImg) darkImg.src = 'assets/wallpaper-dark.jpg';
    setTheme('dark');
  }
}

function cycleWallpaper() {
  const idx = WALLPAPERS.findIndex(w => w.id === sysState.wallpaperId);
  const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
  applyWallpaper(next.id);
}

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

document.addEventListener('fullscreenchange', () => {
  if (activeTray === 'control') trayPop.innerHTML = renderTrayContent('control');
});

function getKolkataTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date()).toUpperCase();
  } catch {
    return '10:30 AM';
  }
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
let activeApp = null;
let activeTopMenu = null;
let activeTray = null;
let menuTrigger = null;
let searchTrigger = null;
let loginTrigger = null;
let loginMode = 'studio';
let clockTimer = 0;

function normalizeRoute(route) {
  if (!route) return '';
  if (route === 'estimator') return 'cpl';
  if (route === 'contact') return 'start';
  if (route === 'cases') return 'work';
  if (route === 'projects') return 'work';
  if (route.startsWith('projects/')) return 'work/' + route.slice(9);
  if (route === 'portal') return 'about';
  return route;
}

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
  updateDocumentMeta(win);
  renderMenuBar();
}

function updateDocumentMeta(win) {
  let meta = PAGE_META.home;
  if (win && win.app === 'site') {
    const sub = win.route.split('/')[1] || 'home';
    if (sub.startsWith('case:')) {
      const c = CASES_LIST.find(x => x.id === sub.slice(5));
      meta = c
        ? { title: c.title + ' | VRYKS Marketing', desc: c.brandType + ' · ' + c.market + ': ' + c.oneLineResult }
        : PAGE_META[404];
    } else {
      meta = PAGE_META[sub] || PAGE_META[404];
    }
  } else if (win) {
    const map = { work: 'work', services: 'services', notes: 'notes', about: 'about', start: 'start', cpl: 'home' };
    meta = PAGE_META[map[win.app]] || PAGE_META.home;
  }
  document.title = meta.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', meta.desc);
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
  const offsets = app === 'site'
    ? [[0, -10]]
    : [[-110, -28], [90, 20], [-25, 52], [135, -20], [-145, 30]];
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

function valid(rawRoute) {
  const route = normalizeRoute(rawRoute);
  const parts = route.split('/');
  const [app, key, detailKey, ...rest] = parts;
  if (rest.length) return false;
  if (app === 'site') return true; // Invalid subroutes inside site render the 404 page
  if (!key) return Object.hasOwn(apps, app) || app === 'help';
  if (app === 'finder') {
    if (['folder:desktop', 'folder:services', 'folder:work', 'folder:notes', 'folder:docs'].includes(key)) return !detailKey;
    if (key === 'detail:services') return !!detailKey && SERVICES_DATA.some(s => s.id === detailKey);
    if (key === 'detail:work') return !!detailKey && (detailKey === 'case-00' || CASES_LIST.some(c => c.id === detailKey));
    return false;
  }
  if (detailKey) return false;
  if (app === 'work') return key === 'case-00' || CASES_LIST.some(c => c.id === key);
  if (app === 'services') return SERVICES_DATA.some(s => s.id === key);
  if (app === 'notes') return key === 'case-00' || key === 'how-we-work' || STUDIO_NOTES_DATA.items.some(n => n.id === key);
  if (app === 'start') return key === 'audit' || key === 'session';
  if (app === 'about') return key === 'faq' || key === 'how-we-work';
  return false;
}

function openApp(rawRoute, { recordVisit = true, focusInput = true } = {}) {
  const route = normalizeRoute(rawRoute);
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
      route: app === 'site' && !route.includes('/') ? 'site/home' : route,
      el: created.el,
      x: created.x,
      y: created.y,
      w: created.w,
      h: created.h,
      posTransform: created.posTransform,
      max: false,
      minimized: false,
      z: ++topZ,
      trail: [app === 'site' && !route.includes('/') ? 'site/home' : route],
      cursor: 0,
      viewMode: 'grid',
      noteId: STUDIO_NOTES_DATA.items[0].id,
      settingsTab: 'appearance'
    };
    windows.set(app, win);
    attachWindowHandlers(win);
  } else {
    const targetRoute = app === 'site' && !route.includes('/') ? 'site/home' : route;
    win.route = targetRoute;
    if (recordVisit && win.trail[win.cursor] !== targetRoute) {
      win.trail.splice(win.cursor + 1);
      win.trail.push(targetRoute);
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
    if (e.target.closest('button, input, select') || win.max || innerWidth <= 650 || e.button !== 0) return;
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
    if (!e.target.closest('button, input, select')) toggleZoomWindow(win.app);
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

/* Shared Content Renderers */
const headings = (title, desc) => '<h2>' + esc(title) + '</h2>' + (desc ? '<p>' + esc(desc) + '</p>' : '');
const ctaBtn = (route, label, cls = 'action-button') => '<button type="button" data-app="' + esc(route) + '" class="' + cls + '">' + esc(label) + '</button>';

function renderCplWidget(inSite) {
  let resultHtml = '';
  if (cplState.calculated) {
    if (cplState.zero) {
      resultHtml = '<div class="cpl-result cpl-result--warn"><p>' + esc(HOME_COPY.cpl.zeroResult) + '</p>'
        + '<button type="button" class="action-button" ' + (inSite ? 'data-site-nav="start"' : 'data-app="start"') + '>' + esc(HOME_COPY.cpl.ctaLabel) + '</button></div>';
    } else {
      const formatted = cplState.costPerLead.toLocaleString('en-IN', { maximumFractionDigits: 0 });
      resultHtml = '<div class="cpl-result"><p>Every enquiry costs you <strong>' + esc(formatted) + '</strong>. Bring that number to the Working Session, and we will show you what moves it.</p>'
        + '<button type="button" class="action-button" ' + (inSite ? 'data-site-nav="start"' : 'data-app="start"') + '>' + esc(HOME_COPY.cpl.ctaLabel) + '</button></div>';
    }
  }
  return '<div class="cpl-box">'
    + '<h3>' + esc(HOME_COPY.cpl.headline) + '</h3>'
    + '<form class="cpl-form" data-cpl-form="1">'
      + '<div class="cpl-fields">'
        + '<label>' + esc(HOME_COPY.cpl.spendLabel) + '<input type="number" name="spend" min="0" step="any" placeholder="100000" value="' + esc(cplState.spend) + '" required></label>'
        + '<label>' + esc(HOME_COPY.cpl.enquiriesLabel) + '<input type="number" name="enquiries" min="0" step="1" placeholder="50" value="' + esc(cplState.enquiries) + '" required></label>'
      + '</div>'
      + '<button type="submit" class="action-button">' + esc(HOME_COPY.cpl.buttonLabel) + '</button>'
    + '</form>'
    + resultHtml
  + '</div>';
}

function renderCase00Html(inSite) {
  const c = CASE_00;
  const navAttr = r => inSite ? 'data-site-nav="' + r + '"' : 'data-app="' + (r === 'audit' ? 'start/audit' : r === 'start' ? 'start' : r) + '"';
  return '<div class="case-wrap">'
    + '<div class="site-kicker">' + esc(c.details) + '</div>'
    + '<h2>' + esc(c.title) + '</h2>'
    + '<p class="lead-copy">' + esc(c.subheadline) + '</p>'
    + '<div class="case-block"><h3>' + esc(c.startingPoint.headline) + '</h3><p>' + esc(c.startingPoint.body) + '</p></div>'
    + '<div class="case-block"><h3>' + esc(c.whatWasBroken.headline) + '</h3><p>' + esc(c.whatWasBroken.body) + '</p></div>'
    + '<div class="case-block"><h3>' + esc(c.whatDataSaid.headline) + '</h3><p>' + esc(c.whatDataSaid.body) + '</p></div>'
    + '<div class="case-block"><h3>What We Decided</h3><ul class="detail-list">' + c.decisions.map(d => '<li>' + esc(d) + '</li>').join('') + '</ul></div>'
    + '<div class="case-block"><h3>What We Built</h3><p>' + esc(c.whatWeBuilt) + '</p></div>'
    + '<div class="case-block"><h3>What Happened</h3>'
      + '<div class="table-wrap"><table class="vryks-table"><thead><tr><th>Metric</th><th>Before (1 Dec 2026)</th><th>After</th><th>Period</th></tr></thead><tbody>'
        + c.metrics.map(m => '<tr><td><strong>' + esc(m.metric) + '</strong></td><td>' + esc(m.before) + '</td><td class="accent-cell">' + esc(m.after) + '</td><td>' + esc(m.period) + '</td></tr>').join('')
      + '</tbody></table></div>'
      + '<p class="micro-note">' + esc(c.metricsNote) + '</p>'
    + '</div>'
    + '<div class="info-card"><h3>What we would tell a founder in the same spot.</h3><p style="margin:0">' + esc(c.lesson) + '</p></div>'
    + '<div class="cta-banner"><h3>' + esc(c.ctaHeadline) + '</h3><p>' + esc(c.ctaBody) + '</p><div class="btn-row">'
      + '<button type="button" class="action-button" ' + navAttr('audit') + '>Get the free Brand Audit</button>'
      + '<button type="button" class="ghost-button" ' + navAttr('start') + '>Book a Working Session</button>'
    + '</div></div>'
  + '</div>';
}

function renderCaseStudyTemplate(c, inSite) {
  const idx = CASES_LIST.findIndex(x => x.id === c.id);
  const nextCase = CASES_LIST[(idx + 1) % CASES_LIST.length];
  const starred = isStarred('work/' + c.id);
  const backAttr = inSite ? 'data-site-nav="work"' : 'data-win-nav="work"';
  const nextAttr = inSite ? 'data-site-nav="case:' + nextCase.id + '"' : 'data-win-nav="work/' + nextCase.id + '"';
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';

  return '<div class="case-wrap">'
    + '<button type="button" class="back-link" ' + backAttr + '><i>' + symbol('back') + '</i>All Work</button>'
    + '<div class="detail-head">'
      + '<div><div class="site-kicker">' + esc(c.brandType + ' · ' + c.market + ' · ' + c.disciplines.join(', ') + ' · ' + c.timeline) + '</div><h2>' + esc(c.title) + '</h2></div>'
      + '<button type="button" class="star-btn" data-star="work/' + esc(c.id) + '" aria-pressed="' + starred + '"><i>' + symbol('star') + '</i><span>' + (starred ? 'Starred' : 'Star') + '</span></button>'
    + '</div>'
    + '<p class="lead-copy">' + esc(c.oneLineResult) + '</p>'
    + (c.image ? '<img class="project-img project-' + esc(c.id) + '" src="assets/' + esc(c.image) + '" alt="' + esc(c.title) + ' preview">' : '')
    + '<div class="case-block"><h3>The Brand</h3><p>' + esc(c.theBrand) + '</p></div>'
    + '<div class="case-block"><h3>What Was Broken</h3><p>' + esc(c.whatWasBroken) + '</p></div>'
    + '<div class="case-block"><h3>What We Decided</h3><p>' + esc(c.whatWeDecided) + '</p></div>'
    + '<div class="case-block"><h3>What We Built</h3>'
      + '<div class="table-wrap"><table class="vryks-table"><thead><tr><th>Area</th><th>What we made</th></tr></thead><tbody>'
        + c.whatWeBuilt.map(row => '<tr><td><strong>' + esc(row.area) + '</strong></td><td>' + esc(row.made) + '</td></tr>').join('')
      + '</tbody></table></div>'
    + '</div>'
    + '<div class="case-block"><h3>What Happened</h3>'
      + '<div class="table-wrap"><table class="vryks-table"><thead><tr><th>Metric</th><th>Before</th><th>After</th><th>Period</th></tr></thead><tbody>'
        + c.whatHappened.map(row => '<tr><td><strong>' + esc(row.metric) + '</strong></td><td>' + esc(row.before) + '</td><td class="accent-cell">' + esc(row.after) + '</td><td>' + esc(row.period) + '</td></tr>').join('')
      + '</tbody></table></div>'
    + '</div>'
    + '<blockquote class="quote-card"><p>' + esc(c.testimonial) + '</p></blockquote>'
    + '<div class="info-card"><h3>What we would tell a founder in the same spot.</h3><p style="margin:0">' + esc(c.lesson) + '</p></div>'
    + '<div class="cta-banner"><h3>Want this for your brand?</h3><div class="btn-row">'
      + '<button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button>'
      + '<button type="button" class="ghost-button" ' + nextAttr + '>Next case: ' + esc(nextCase.title) + '</button>'
      + (c.url ? '<a class="visit-project" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">Visit live site</a>' : '')
    + '</div></div>'
  + '</div>';
}

function renderWorkContent(inSite) {
  const filtered = CASES_LIST.filter(c => {
    const discOk = workFilter.discipline === 'all' || c.disciplines.includes(workFilter.discipline);
    const brandOk = workFilter.brandType === 'all' || c.brandType === workFilter.brandType;
    return discOk && brandOk;
  });

  const caseNav = id => inSite
    ? 'data-site-nav="' + (id === 'case-00' ? 'case-00' : 'case:' + id) + '"'
    : 'data-win-nav="work/' + id + '"';
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';
  const notesAttr = inSite ? 'data-site-nav="notes"' : 'data-app="notes"';

  return '<div class="section-block">'
      + '<h2>Work that had to sell.</h2>'
      + '<p class="lead-copy">Every case runs in the same order: what was broken, what we decided, what we built, and what the numbers did. Where a client asked for privacy, we name the category, not the company.</p>'
    + '</div>'
    + '<div class="filter-sentence">'
      + '<span>Show me</span>'
      + '<select class="inline-select" data-work-filter="discipline" aria-label="Filter by discipline">'
        + WORK_DISCIPLINES.map(d => '<option value="' + esc(d.id) + '"' + (workFilter.discipline === d.id ? ' selected' : '') + '>' + esc(d.label) + '</option>').join('')
      + '</select>'
      + '<span>for</span>'
      + '<select class="inline-select" data-work-filter="brandType" aria-label="Filter by brand type">'
        + WORK_BRAND_TYPES.map(b => '<option value="' + esc(b.id) + '"' + (workFilter.brandType === b.id ? ' selected' : '') + '>' + esc(b.label) + '</option>').join('')
      + '</select><span>.</span>'
    + '</div>'
    + '<div class="info-card case00-banner">'
      + '<div class="mkt-card__kicker">Case 00 · We audited ourselves first.</div>'
      + '<p style="margin:6px 0 8px">' + esc(CASE_00.teaser) + '</p>'
      + '<div class="case00-foot"><span class="micro-note">' + esc(CASE_00.teaserMeta) + '</span><button type="button" class="action-button" ' + caseNav('case-00') + '>Read the case</button></div>'
    + '</div>'
    + (filtered.length
      ? '<div class="card-grid-2" style="margin-top:14px">' + filtered.map(c =>
          '<button type="button" class="mkt-card" ' + caseNav(c.id) + '>'
            + '<div>'
              + (c.image
                ? '<img class="project-img project-' + esc(c.id) + '" style="max-height:112px;margin-bottom:10px" src="assets/' + esc(c.image) + '" alt="' + esc(c.title) + '">'
                : '<div class="case-thumb-placeholder"><span>' + esc(c.title) + '</span><small>' + esc(c.url ? c.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : c.market) + '</small></div>')
              + '<div class="mkt-card__top"><span class="mkt-card__kicker">' + esc(c.brandType + ' · ' + c.market) + '</span><span class="kpi-pill">' + esc(c.keyNumber) + '</span></div>'
              + '<h4>' + esc(c.title) + '</h4>'
              + '<p>' + esc(c.oneLineResult) + '</p>'
            + '</div>'
            + '<div class="pill-row" style="margin:0">' + c.disciplines.map(d => '<span class="tag-pill">' + esc(d) + '</span>').join('') + '</div>'
          + '</button>'
        ).join('') + '</div>'
      : '<div class="info-card" style="margin-top:14px"><h3>Nothing here yet for that mix. Tell us about yours.</h3><button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button></div>')
    + '<p class="micro-note" style="margin-top:12px">Most of our client work is confidential. On the call, we will walk you through what we can.</p>'
    + '<div class="info-card" style="margin-top:16px">'
      + '<div class="mkt-card__kicker">Studio Notes</div>'
      + '<h3>' + esc(STUDIO_NOTES_DATA.headline) + '</h3>'
      + '<p>Famous brand moves, taken apart the way we would brief our own team. What they did, why it worked, and what you can steal for your brand.</p>'
      + '<button type="button" class="ghost-button" ' + notesAttr + '>Read Studio Notes</button>'
    + '</div>'
    + '<div class="cta-banner"><h3>Your brand could be the next case.</h3><button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button></div>';
}

function renderServicesContent(inSite) {
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';
  return '<div class="section-block">'
      + '<h2>Nine services. One number we answer for.</h2>'
      + '<p class="lead-copy">Pick one, or run them together. Every service is planned against the same commercial target, so nothing ends up pulling in a different direction.</p>'
    + '</div>'
    + '<div class="services-stack">'
      + SERVICES_DATA.map(s =>
        '<article class="service-row-card" id="srv-' + esc(s.id) + '">'
          + '<div class="mkt-card__kicker">' + esc(s.num + ' · ' + s.name) + '</div>'
          + '<h3>' + esc(s.headline) + '</h3>'
          + (s.body ? '<p>' + esc(s.body) + '</p>' : '')
          + '<div class="service-meta">'
            + '<div><strong>Includes:</strong> ' + esc(s.includes) + '</div>'
            + '<div><strong>Best for:</strong> ' + esc(s.bestFor) + '</div>'
            + '<div><strong>We measure:</strong> ' + esc(s.measure) + '</div>'
            + (s.note ? '<div class="micro-note"><strong>Note:</strong> ' + esc(s.note) + '</div>' : '')
          + '</div>'
        + '</article>'
      ).join('')
    + '</div>'
    + '<div class="cta-banner"><h3>Not sure where to start? Nobody is, on day one.</h3><p>That is what the Working Session is for. 45 minutes, and you will know which of these nine matter first.</p>'
      + '<button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button>'
    + '</div>';
}

function renderStudioNotesContent(inSite) {
  const items = STUDIO_NOTES_DATA.items.filter(i => notesState.series === 'all' || i.series === notesState.series);
  const auditAttr = inSite ? 'data-site-nav="audit"' : 'data-app="start/audit"';
  return '<div class="section-block">'
      + '<h2>' + esc(STUDIO_NOTES_DATA.headline) + '</h2>'
      + '<p class="lead-copy">' + esc(STUDIO_NOTES_DATA.subheadline) + '</p>'
      + '<div class="pill-row">'
        + '<button type="button" class="ghost-button" data-notes-series="all" aria-pressed="' + (notesState.series === 'all') + '">All Series</button>'
        + STUDIO_NOTES_DATA.series.map(sr => '<button type="button" class="ghost-button" data-notes-series="' + esc(sr) + '" aria-pressed="' + (notesState.series === sr) + '">' + esc(sr) + '</button>').join('')
      + '</div>'
    + '</div>'
    + '<div class="card-grid-2">'
      + items.map(n =>
        '<article class="mkt-card">'
          + '<div>'
            + '<div class="mkt-card__kicker">' + esc(n.brand + ' · ' + n.series) + '</div>'
            + '<h4>' + esc(n.headline) + '</h4>'
            + '<p>' + esc(n.body) + '</p>'
          + '</div>'
          + '<div class="steal-box"><strong>Steal this:</strong> ' + esc(n.stealThis) + '</div>'
        + '</article>'
      ).join('')
    + '</div>'
    + '<div class="cta-banner"><h3>Want this read on your own brand?</h3>'
      + '<button type="button" class="action-button" ' + auditAttr + '>Get the free Brand Audit</button>'
    + '</div>';
}

function renderHowWeWorkContent(inSite) {
  const h = HOW_WE_WORK_DATA;
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';
  return '<div class="section-block"><h2>' + esc(h.headline) + '</h2><p class="lead-copy">' + esc(h.subheadline) + '</p></div>'
    + '<div class="steps-grid">'
      + h.steps.map(st => '<div class="info-card"><div class="mkt-card__kicker">' + esc(st.num) + '</div><h4>' + esc(st.title) + '</h4><p style="margin:0">' + esc(st.copy) + '</p></div>').join('')
    + '</div>'
    + '<div class="section-block"><h3>What We Need From You</h3><ul class="detail-list">' + h.whatWeNeed.map(w => '<li>' + esc(w) + '</li>').join('') + '</ul></div>'
    + '<div class="section-block"><h3>' + esc(h.modelsHeadline) + '</h3>'
      + '<div class="card-grid-3">'
        + h.models.map(m =>
          '<div class="info-card">'
            + '<div class="mkt-card__kicker">' + esc(m.name) + '</div>'
            + '<h4>' + esc(m.line) + '</h4>'
            + '<p>' + esc(m.body) + '</p>'
            + '<ul class="detail-list">' + m.bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>'
            + '<div class="micro-note"><strong>Best for:</strong> ' + esc(m.bestFor) + '</div>'
          + '</div>'
        ).join('')
      + '</div>'
    + '</div>'
    + '<div class="info-card"><h3>' + esc(h.pricingHeadline) + '</h3><p style="margin:0">' + esc(h.pricingBody) + '</p></div>'
    + '<div class="cta-banner"><h3>' + esc(h.ctaHeadline) + '</h3><p>' + esc(h.ctaBody) + '</p><button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button></div>';
}

function renderAboutContent(inSite) {
  const a = ABOUT_DATA;
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';
  return '<div class="section-block"><h2>' + esc(a.headline) + '</h2><p class="lead-copy">' + esc(a.subheadline) + '</p></div>'
    + '<div class="section-block"><h3>What We Believe</h3><div class="card-grid-3">'
      + a.beliefs.map(b => '<div class="info-card"><h4>' + esc(b.title) + '</h4><p style="margin:0">' + esc(b.copy) + '</p></div>').join('')
    + '</div></div>'
    + '<div class="section-block"><h3>' + esc(a.studioHeadline) + '</h3><div class="card-grid-3">'
      + a.directors.map(d => '<div class="info-card"><div class="mkt-card__kicker">Director Pillar</div><h4>' + esc(d.name) + '</h4><p style="margin:0">' + esc(d.desc) + '</p></div>').join('')
    + '</div><div class="pill-row">' + a.pillars.map(p => '<span class="tag-pill">' + esc(p) + '</span>').join('') + '</div></div>'
    + '<div class="info-card"><h3>' + esc(a.whereHeadline) + '</h3><p style="margin:0">' + esc(a.whereBody) + ' <span class="live-ist-pill">Kolkata · ' + esc(getKolkataTime()) + ' IST · Studio open</span></p></div>'
    + '<div class="cta-banner"><h3>' + esc(a.ctaHeadline) + '</h3><button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button></div>';
}

function renderFaqContent(inSite, onlyHome = false) {
  const list = onlyHome ? FAQ_DATA.filter(f => f.home) : FAQ_DATA;
  const startAttr = inSite ? 'data-site-nav="start"' : 'data-app="start"';
  const allAttr = inSite ? 'data-site-nav="faq"' : 'data-win-nav="about/faq"';
  return '<div class="faq-list">'
      + list.map((item, i) => {
        const open = faqOpen.has(i);
        return '<div class="faq-item">'
          + '<button type="button" class="faq-q" data-faq-idx="' + i + '" aria-expanded="' + open + '"><span>' + esc(item.q) + '</span><i>' + symbol('next') + '</i></button>'
          + (open ? '<div class="faq-a"><p>' + esc(item.a) + '</p></div>' : '')
        + '</div>';
      }).join('')
    + '</div>'
    + (onlyHome
      ? '<div style="margin-top:12px"><button type="button" class="ghost-button" ' + allAttr + '>All questions</button></div>'
      : '<div class="cta-banner"><h3>Still have a question? Ask it on the call.</h3><button type="button" class="action-button" ' + startAttr + '>Book a Working Session</button></div>');
}

function renderStartContent(inSite, initialMode) {
  if (initialMode) startDraft.mode = initialMode;
  const isAudit = startDraft.mode === 'audit';
  const s = START_DATA;
  const modeToggle = '<div class="pill-row">'
    + '<button type="button" class="ghost-button" data-start-mode="session" aria-pressed="' + (!isAudit) + '">Book a Working Session</button>'
    + '<button type="button" class="ghost-button" data-start-mode="audit" aria-pressed="' + isAudit + '">Get the free Brand Audit</button>'
  + '</div>';

  const confirmationHtml = startDraft.submitted
    ? '<div class="info-card cpl-result">'
        + '<h3>' + esc(isAudit ? s.auditAlternative.confirmation : s.confirmation) + '</h3>'
        + '<p style="margin:6px 0 12px">Brand: <strong>' + esc(startDraft.brand) + '</strong> · Email: <strong>' + esc(startDraft.email) + '</strong></p>'
        + '<button type="button" class="ghost-button" data-action="reset-start-form">Submit another brief</button>'
      + '</div>'
    : '';

  return '<div class="section-block">'
      + '<h2>' + esc(isAudit ? s.auditAlternative.headline : s.headline) + '</h2>'
      + '<p class="lead-copy">' + esc(isAudit ? s.auditAlternative.body : s.subheadline) + '</p>'
      + modeToggle
    + '</div>'
    + (!isAudit
      ? '<div class="card-grid-3">' + s.whatHappens.map(w => '<div class="info-card"><h4>' + esc(w.title) + '</h4><p style="margin:0">' + esc(w.copy) + '</p></div>').join('') + '</div>'
        + '<div class="info-card" style="margin-top:12px"><h3>What To Bring</h3><ul class="detail-list" style="margin-bottom:6px">' + s.whatToBring.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul><p class="micro-note" style="margin:0">' + esc(s.whatToBringLine) + '</p></div>'
      : '')
    + '<div class="info-card" style="margin-top:14px">'
      + '<h3 style="margin-top:0">' + esc(isAudit ? 'Where should we send your written Brand Audit?' : s.formHeadline) + '</h3>'
      + (startDraft.error ? '<div class="form-err" role="alert">' + esc(startDraft.error) + '</div>' : '')
      + (confirmationHtml || '<form class="brief-form" data-start-form="1" novalidate>'
        + '<div class="form-grid-2">'
          + '<label>Your name<input name="name" type="text" value="' + esc(startDraft.name) + '" placeholder="Your name"></label>'
          + '<label>Work email<input name="email" type="email" value="' + esc(startDraft.email) + '" placeholder="you@company.com"><small class="field-help">We will send the invite here.</small></label>'
        + '</div>'
        + '<div class="form-grid-2">'
          + '<label>Brand name and website<input name="brand" type="text" value="' + esc(startDraft.brand) + '" placeholder="Brand · website.com"></label>'
          + '<label>Where do you sell?<select name="market">' + s.markets.map(o => '<option' + (startDraft.market === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>'
        + '</div>'
        + '<div class="form-grid-2">'
          + '<label>Where is the business?<select name="stage">' + s.stages.map(o => '<option' + (startDraft.stage === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>'
          + '<label>What do you need most?<select name="need">' + s.needs.map(o => '<option' + (startDraft.need === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>'
        + '</div>'
        + '<div class="form-grid-2">'
          + '<label>Monthly or project budget<select name="budget">' + s.budgets.map(o => '<option' + (startDraft.budget === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></label>'
          + '<label>The number you most want to move<input name="targetMetric" type="text" value="' + esc(startDraft.targetMetric) + '" placeholder="e.g. cost per lead, sales from Instagram"></label>'
        + '</div>'
        + '<label>Anything else we should know?<textarea name="notes" placeholder="Context, current channels, or timeline">' + esc(startDraft.notes) + '</textarea></label>'
        + '<div class="btn-row"><button type="submit" class="action-button">' + esc(isAudit ? s.auditAlternative.button : s.submitLabel) + '</button>'
        + '<span class="micro-note">Or email <a href="mailto:' + esc(SITE_META.email) + '">' + esc(SITE_META.email) + '</a></span></div>'
      + '</form>')
    + '</div>'
    + (!isAudit
      ? '<div class="info-card" style="margin-top:14px"><h3>' + esc(s.auditAlternative.headline) + '</h3><p>' + esc(s.auditAlternative.body) + '</p><button type="button" class="ghost-button" data-start-mode="audit">' + esc(s.auditAlternative.button) + '</button></div>'
      : '');
}

function renderHomeContent() {
  const h = HOME_COPY;
  return '<div class="site-section hero-section">'
      + '<div class="site-kicker">' + esc(h.hero.eyebrow) + '</div>'
      + '<h1 class="hero-title">' + esc(h.hero.headline) + '</h1>'
      + '<p class="lead-copy">' + esc(h.hero.subheadline) + '</p>'
      + '<div class="btn-row">'
        + '<button type="button" class="action-button" data-site-nav="start">' + esc(h.hero.btn1) + '</button>'
        + '<button type="button" class="ghost-button" data-site-nav="work">' + esc(h.hero.btn2) + '</button>'
      + '</div>'
      + '<p class="micro-note">' + esc(h.hero.microcopy) + '</p>'
    + '</div>'
    + '<div class="site-section">'
      + '<h2>' + esc(h.socialProof.headline) + '</h2>'
      + '<div class="logo-strip">' + h.socialProof.logos.map(l => '<span class="logo-chip">' + esc(l) + '</span>').join('') + '</div>'
      + '<div class="card-grid-3">' + h.socialProof.testimonials.map(t => '<div class="info-card"><p style="margin:0 0 8px">"' + esc(t.quote) + '"</p><small class="micro-note">' + esc(t.author) + '</small></div>').join('') + '</div>'
      + '<div class="kpi-row">' + h.socialProof.resultsStrip.map(r => '<div class="kpi-box"><strong>' + esc(r.num) + '</strong><small>' + esc(r.label) + '</small></div>').join('') + '</div>'
      + '<div class="info-card case00-banner">'
        + '<div class="mkt-card__kicker">Case 00 · We audited ourselves first.</div>'
        + '<p style="margin:6px 0 8px">' + esc(CASE_00.teaser) + '</p>'
        + '<div class="case00-foot"><span class="micro-note">' + esc(CASE_00.teaserMeta) + '</span><div class="btn-row"><button type="button" class="action-button" data-site-nav="case-00">Read the case</button><button type="button" class="ghost-button" data-site-nav="work">See the case studies</button></div></div>'
      + '</div>'
    + '</div>'
    + '<div class="site-section card-grid-2">'
      + '<div class="info-card"><div class="mkt-card__kicker">The Problem</div><h3>' + esc(h.problem.headline) + '</h3><p style="margin:0">' + esc(h.problem.body) + '</p></div>'
      + '<div class="info-card"><div class="mkt-card__kicker">The Cost</div><h3>' + esc(h.agitation.headline) + '</h3><p style="margin:0">' + esc(h.agitation.body) + '</p></div>'
    + '</div>'
    + '<div class="site-section">'
      + '<h2>' + esc(h.solution.headline) + '</h2>'
      + '<p>' + esc(h.solution.body) + ' <strong>' + esc(h.solution.kicker) + '</strong></p>'
      + '<h3>' + esc(h.solution.methodTitle) + '</h3>'
      + '<div class="card-grid-4">'
        + h.solution.steps.map(st => '<div class="info-card"><div class="mkt-card__kicker">' + esc(st.num + ' · ' + st.name) + '</div><p style="margin:6px 0 0">' + esc(st.copy) + '</p></div>').join('')
      + '</div>'
      + '<p class="closing-line">' + esc(h.solution.closingLine) + '</p>'
    + '</div>'
    + '<div class="site-section">'
      + '<h2>' + esc(h.benefits.headline) + '</h2>'
      + '<div class="card-grid-2">' + h.benefits.items.map(b => '<div class="info-card"><h4>' + esc(b.title) + '</h4><p style="margin:0">' + esc(b.copy) + '</p></div>').join('') + '</div>'
    + '</div>'
    + '<div class="site-section">'
      + '<h3>Nine services. One plan.</h3>'
      + '<div class="card-grid-3">' + SERVICES_DATA.map(s => '<button type="button" class="mkt-card" data-site-nav="services"><div><div class="mkt-card__kicker">' + esc(s.num) + '</div><h4>' + esc(s.name) + '</h4><p>' + esc(s.shortDesc) + '</p></div></button>').join('') + '</div>'
      + '<div style="margin-top:12px"><button type="button" class="ghost-button" data-site-nav="services">See every service</button></div>'
    + '</div>'
    + '<div class="site-section">'
      + '<h3>' + esc(h.rates.subheadline) + '</h3>'
      + '<p>' + esc(h.rates.body) + '</p>'
      + '<div class="table-wrap"><table class="vryks-table"><thead><tr><th>Metric</th><th>The question it answers</th></tr></thead><tbody>'
        + h.rates.rows.map(r => '<tr><td><strong>' + esc(r.metric) + '</strong></td><td>' + esc(r.question) + '</td></tr>').join('')
      + '</tbody></table></div>'
      + '<p class="closing-line">' + esc(h.rates.closingLine) + '</p>'
      + renderCplWidget(true)
    + '</div>'
    + '<div class="site-section">'
      + '<h2>' + esc(h.whyUs.headline) + '</h2>'
      + '<div class="table-wrap"><table class="vryks-table"><thead><tr><th></th><th>The usual agency setup</th><th>A stack of freelancers</th><th class="accent-col">VRYKS</th></tr></thead><tbody>'
        + h.whyUs.table.map(r => '<tr><td><strong>' + esc(r.row) + '</strong></td><td>' + esc(r.agency) + '</td><td>' + esc(r.freelance) + '</td><td class="accent-col">' + esc(r.vryks) + '</td></tr>').join('')
      + '</tbody></table></div>'
      + '<div class="card-grid-3" style="margin-top:12px">' + h.whyUs.pillars.map(p => '<div class="info-card"><h4>' + esc(p.title) + '</h4><p style="margin:0">' + esc(p.copy) + '</p></div>').join('') + '</div>'
      + '<div class="info-card" style="margin-top:12px"><h3>' + esc(h.whyUs.sayNoTitle) + '</h3><ul class="detail-list">' + h.whyUs.sayNo.map(n => '<li>' + esc(n) + '</li>').join('') + '</ul><p class="closing-line" style="margin:0">' + esc(h.whyUs.sayNoClosing) + '</p></div>'
    + '</div>'
    + '<div class="site-section"><h2>Before you book.</h2>' + renderFaqContent(true, true) + '</div>'
    + '<div class="cta-banner">'
      + '<h2>' + esc(h.cta.headline) + '</h2>'
      + '<p>' + esc(h.cta.body) + '</p>'
      + '<div class="btn-row"><button type="button" class="action-button" data-site-nav="start">' + esc(h.cta.btn1) + '</button></div>'
      + '<p class="micro-note" style="margin-top:12px">' + esc(h.cta.secondaryLine) + '</p>'
      + '<button type="button" class="ghost-button" data-site-nav="audit">' + esc(h.cta.btn2) + '</button>'
    + '</div>';
}

function renderSiteFooter() {
  const f = SITE_META.footer;
  const yr = new Date().getFullYear();
  return '<footer class="site-footer">'
    + '<div class="site-footer__top">'
      + '<div><strong>' + esc(f.line) + '</strong><p>' + esc(f.body) + '</p></div>'
      + '<div class="site-footer__clock"><span class="user-dot" aria-hidden="true"></span><span>Kolkata · ' + esc(getKolkataTime()) + ' IST · Studio open</span></div>'
    + '</div>'
    + '<div class="site-footer__links">'
      + f.links.map(l => '<button type="button" data-site-nav="' + esc(l.id) + '">' + esc(l.label) + '</button>').join('')
    + '</div>'
    + '<div class="site-footer__meta">'
      + '<span>Need the words? VRYKS Copy writes them: <a href="https://' + esc(SITE_META.copyDomain) + '" target="_blank" rel="noopener noreferrer">' + esc(SITE_META.copyDomain) + '</a> · The whole studio: <a href="https://' + esc(SITE_META.studioDomain) + '" target="_blank" rel="noopener noreferrer">' + esc(SITE_META.studioDomain) + '</a></span>'
      + '<span><a href="mailto:' + esc(SITE_META.email) + '">' + esc(SITE_META.email) + '</a> · ' + esc(f.origin) + ' · ' + esc(f.signOff) + '</span>'
      + '<span>© VRYKS ' + yr + '</span>'
    + '</div>'
  + '</footer>';
}

function siteAppView(win) {
  const sub = win.route.split('/')[1] || 'home';
  let pageHtml = '';
  if (sub === 'home') pageHtml = renderHomeContent();
  else if (sub === 'work') pageHtml = renderWorkContent(true);
  else if (sub === 'case-00') pageHtml = renderCase00Html(true);
  else if (sub.startsWith('case:') || CASES_LIST.some(x => x.id === sub)) {
    const cid = sub.startsWith('case:') ? sub.slice(5) : sub;
    const c = CASES_LIST.find(x => x.id === cid);
    pageHtml = c ? renderCaseStudyTemplate(c, true) : render404Html();
  }
  else if (sub === 'notes') pageHtml = renderStudioNotesContent(true);
  else if (sub === 'services') pageHtml = renderServicesContent(true);
  else if (sub === 'how-we-work') pageHtml = renderHowWeWorkContent(true);
  else if (sub === 'about') pageHtml = renderAboutContent(true);
  else if (sub === 'faq') pageHtml = '<div class="section-block"><h2>Questions founders ask us.</h2></div>' + renderFaqContent(true, false);
  else if (sub === 'start') pageHtml = renderStartContent(true, 'session');
  else if (sub === 'audit') pageHtml = renderStartContent(true, 'audit');
  else pageHtml = render404Html();

  return '<div class="site-shell">'
    + '<div class="site-nav">'
      + '<button type="button" class="site-brand" data-site-nav="home"><img src="assets/v-mark.png" alt=""><span>VRYKS Marketing</span></button>'
      + '<div class="site-nav__links">'
        + SITE_META.nav.map(n => '<button type="button" data-site-nav="' + esc(n.id) + '" class="' + (sub === n.id ? 'active' : '') + '">' + esc(n.label) + '</button>').join('')
      + '</div>'
      + '<button type="button" class="action-button" data-site-nav="start">' + esc(SITE_META.ctaLabel) + '</button>'
    + '</div>'
    + '<div class="site-content">' + pageHtml + '</div>'
    + renderSiteFooter()
  + '</div>';
}

function render404Html() {
  return '<div class="info-card" style="text-align:center;padding:36px 20px">'
    + '<h2>' + esc(PAGE_404.headline) + '</h2>'
    + '<p>' + esc(PAGE_404.body) + '</p>'
    + '<button type="button" class="action-button" data-site-nav="home">' + esc(PAGE_404.button) + '</button>'
  + '</div>';
}

/* Native App Views */
function finderView(win) {
  const parts = win.route.split('/');
  const sub = parts[1] || 'folder:desktop';

  if (sub === 'detail:services' && parts[2]) {
    const s = SERVICES_DATA.find(x => x.id === parts[2]);
    if (s) {
      return '<button type="button" class="back-link" data-win-nav="finder/folder:services"><i>' + symbol('back') + '</i>Nine Services</button>'
        + '<div class="mkt-card__kicker">' + esc(s.num + ' · ' + s.name) + '</div>'
        + '<h2>' + esc(s.headline) + '</h2>'
        + (s.body ? '<p>' + esc(s.body) + '</p>' : '')
        + '<div class="info-card"><p><strong>Includes:</strong> ' + esc(s.includes) + '</p><p><strong>Best for:</strong> ' + esc(s.bestFor) + '</p><p style="margin:0"><strong>We measure:</strong> ' + esc(s.measure) + '</p></div>'
        + (s.note ? '<p class="micro-note" style="margin-top:10px">' + esc(s.note) + '</p>' : '')
        + '<div style="margin-top:14px">' + ctaBtn('start', 'Book a Working Session') + '</div>';
    }
  }
  if (sub === 'detail:work' && parts[2]) {
    if (parts[2] === 'case-00') return renderCase00Html(false);
    const c = CASES_LIST.find(x => x.id === parts[2]);
    if (c) return renderCaseStudyTemplate(c, false);
  }

  const folderHeading = (title, count) => '<div class="folder-group"><span>' + esc(title) + '</span><span>' + count + ' items</span></div>';

  if (sub === 'folder:services') {
    return folderHeading('Macintosh HD / VRYKS / Nine Services', SERVICES_DATA.length)
      + (win.viewMode === 'list'
        ? '<div class="list">' + SERVICES_DATA.map(s => '<button type="button" class="entry" data-win-nav="finder/detail:services/' + esc(s.id) + '"><i class="mini-art">' + artwork('folder-services') + '</i><span><strong>' + esc(s.num + ' · ' + s.name) + '</strong><small>' + esc(s.shortDesc) + '</small></span><i>' + symbol('next') + '</i></button>').join('') + '</div>'
        : '<div class="project-grid">' + SERVICES_DATA.map(s => '<button type="button" class="project-tile" data-win-nav="finder/detail:services/' + esc(s.id) + '"><i class="project-icon">' + artwork('folder-services') + '</i><strong>' + esc(s.name) + '</strong><small>' + esc(s.num) + '</small></button>').join('') + '</div>');
  }

  if (sub === 'folder:work') {
    const items = [{ id: 'case-00', title: 'Case 00 · We audited ourselves first', sub: 'Instagram Audit · 1 Dec 2026', art: 'pdf' }, ...CASES_LIST.map(c => ({ id: c.id, title: c.title, sub: c.keyNumber + ' · ' + c.brandType, art: 'folder-projects' }))];
    return folderHeading('Macintosh HD / VRYKS / Work & Cases', items.length)
      + (win.viewMode === 'list'
        ? '<div class="list">' + items.map(it => '<button type="button" class="entry" data-win-nav="finder/detail:work/' + esc(it.id) + '"><i class="mini-art">' + artwork(it.art) + '</i><span><strong>' + esc(it.title) + '</strong><small>' + esc(it.sub) + '</small></span><i>' + symbol('next') + '</i></button>').join('') + '</div>'
        : '<div class="project-grid">' + items.map(it => '<button type="button" class="project-tile" data-win-nav="finder/detail:work/' + esc(it.id) + '"><i class="project-icon">' + artwork(it.art) + '</i><strong>' + esc(it.title) + '</strong><small>' + esc(it.sub) + '</small></button>').join('') + '</div>');
  }

  if (sub === 'folder:docs') {
    return folderHeading('Macintosh HD / VRYKS / Documents', 5)
      + '<div class="list">'
        + '<button type="button" class="entry" data-app="site/case-00"><i class="mini-art">' + artwork('pdf') + '</i><span><strong>Case_00_Instagram_Audit.pdf</strong><small>24 posts. Zero reels. 116 profile visits. 5 follows.</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="site/how-we-work"><i class="mini-art">' + artwork('document') + '</i><span><strong>How_We_Work.txt</strong><small>Five steps and three engagement models</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="cpl"><i class="mini-art">' + artwork('sheet') + '</i><span><strong>Cost_Per_Lead_Check.csv</strong><small>What does one enquiry really cost you?</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="about/faq"><i class="mini-art">' + artwork('document') + '</i><span><strong>Studio_FAQ.txt</strong><small>12 straight answers before you book</small></span><i>' + symbol('next') + '</i></button>'
        + '<button type="button" class="entry" data-app="start"><i class="mini-art">' + artwork('contact') + '</i><span><strong>Book_Working_Session.txt</strong><small>45 minutes with a VRYKS director</small></span><i>' + symbol('next') + '</i></button>'
      + '</div>';
  }

  const rootItems = [
    { label: 'VRYKS.marketing', desc: 'Full website experience', art: 'site', app: 'site/home' },
    { label: 'Work & Cases', desc: 'Case 00 + 6 client cases', art: 'folder-projects', nav: 'finder/folder:work' },
    { label: 'Nine Services', desc: '01 through 09', art: 'folder-services', nav: 'finder/folder:services' },
    { label: 'Studio Notes', desc: 'BARK, Docker, Cadbury, Spotify', art: 'folder-playbooks', app: 'notes' },
    { label: 'Documents', desc: 'Audits, FAQ & How We Work', art: 'folder', nav: 'finder/folder:docs' },
    { label: 'CPL Check', desc: 'Enquiry cost calculator', art: 'estimator', app: 'cpl' }
  ];
  return folderHeading('Desktop — VRYKS Marketing', rootItems.length)
    + (win.viewMode === 'list'
      ? '<div class="list">' + rootItems.map(it => '<button type="button" class="entry" ' + (it.nav ? 'data-win-nav="' + it.nav + '"' : 'data-app="' + it.app + '"') + '><i class="mini-art">' + artwork(it.art) + '</i><span><strong>' + esc(it.label) + '</strong><small>' + esc(it.desc) + '</small></span><i>' + symbol('next') + '</i></button>').join('') + '</div>'
      : '<div class="project-grid">' + rootItems.map(it => '<button type="button" class="project-tile" ' + (it.nav ? 'data-win-nav="' + it.nav + '"' : 'data-app="' + it.app + '"') + '><i class="project-icon">' + artwork(it.art) + '</i><strong>' + esc(it.label) + '</strong><small>' + esc(it.desc) + '</small></button>').join('') + '</div>');
}

function workAppView(win) {
  const [, key] = win.route.split('/');
  if (key === 'case-00') return renderCase00Html(false);
  if (key) {
    const c = CASES_LIST.find(x => x.id === key);
    if (c) return renderCaseStudyTemplate(c, false);
  }
  return renderWorkContent(false);
}

function servicesAppView(win) {
  const [, key] = win.route.split('/');
  if (key) {
    const s = SERVICES_DATA.find(x => x.id === key);
    if (s) {
      return '<button type="button" class="back-link" data-win-nav="services"><i>' + symbol('back') + '</i>All 9 Services</button>'
        + '<div class="mkt-card__kicker">' + esc(s.num + ' · ' + s.name) + '</div>'
        + '<h2>' + esc(s.headline) + '</h2>'
        + (s.body ? '<p>' + esc(s.body) + '</p>' : '')
        + '<div class="info-card"><p><strong>Includes:</strong> ' + esc(s.includes) + '</p><p><strong>Best for:</strong> ' + esc(s.bestFor) + '</p><p style="margin:0"><strong>We measure:</strong> ' + esc(s.measure) + '</p></div>'
        + (s.note ? '<p class="micro-note" style="margin-top:10px">' + esc(s.note) + '</p>' : '')
        + '<div style="margin-top:14px">' + ctaBtn('start', 'Book a Working Session') + '</div>';
    }
  }
  return renderServicesContent(false);
}

function notesAppView(win) {
  const [, key] = win.route.split('/');
  const activeKey = key || win.noteId || 'bark';
  win.noteId = activeKey;
  if (activeKey === 'case-00') return '<div style="border-top:3px solid #facc15;padding-top:12px">' + renderCase00Html(false) + '</div>';
  if (activeKey === 'how-we-work') return '<div style="border-top:3px solid #facc15;padding-top:12px">' + renderHowWeWorkContent(false) + '</div>';
  const note = STUDIO_NOTES_DATA.items.find(n => n.id === activeKey) || STUDIO_NOTES_DATA.items[0];
  return '<div style="border-top:3px solid #facc15;padding-top:12px">'
    + '<img class="note-mark" src="assets/v-mark.png" alt="VRYKS mark">'
    + '<div class="mkt-card__kicker" style="color:#facc15">' + esc(note.brand + ' · ' + note.series) + '</div>'
    + '<h2>' + esc(note.headline) + '</h2>'
    + '<p>' + esc(note.body) + '</p>'
    + '<div class="steal-box"><strong>Steal this:</strong> ' + esc(note.stealThis) + '</div>'
    + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">'
      + ctaBtn('start/audit', 'Get the free Brand Audit')
      + ctaBtn('site/notes', 'View all Studio Notes', 'ghost-button')
    + '</div>'
  + '</div>';
}

function cplAppView() {
  return headings('Cost-Per-Lead Check', 'We report rates, not vanity totals. Work out what one real enquiry costs you today.')
    + renderCplWidget(false)
    + '<div style="margin-top:18px"><h3>' + esc(HOW_WE_WORK_DATA.pricingHeadline) + '</h3><p>' + esc(HOW_WE_WORK_DATA.pricingBody) + '</p></div>'
    + '<div class="card-grid-3">' + HOW_WE_WORK_DATA.models.map(m =>
      '<div class="info-card"><div class="mkt-card__kicker">' + esc(m.name) + '</div><h4>' + esc(m.line) + '</h4><p style="margin:0">' + esc(m.bestFor) + '</p></div>'
    ).join('') + '</div>';
}

function aboutAppView(win) {
  const [, key] = win.route.split('/');
  const tab = key || 'about';
  return '<div class="pill-row">'
      + '<button type="button" class="ghost-button" data-win-nav="about" aria-pressed="' + (tab === 'about') + '">About Studio</button>'
      + '<button type="button" class="ghost-button" data-win-nav="about/how-we-work" aria-pressed="' + (tab === 'how-we-work') + '">How We Work</button>'
      + '<button type="button" class="ghost-button" data-win-nav="about/faq" aria-pressed="' + (tab === 'faq') + '">FAQ (12)</button>'
    + '</div>'
    + (tab === 'faq' ? '<h2>Questions founders ask us.</h2>' + renderFaqContent(false, false)
      : tab === 'how-we-work' ? renderHowWeWorkContent(false)
      : renderAboutContent(false));
}

function startAppView(win) {
  const [, key] = win.route.split('/');
  return renderStartContent(false, key === 'audit' ? 'audit' : key === 'session' ? 'session' : null);
}

function terminalView() {
  const user = getUser(), host = (user ? user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') : 'founder') || 'founder';
  return '<div class="terminal-shell">'
    + '<div class="terminal-chips" role="group" aria-label="Quick commands">' + termChips.map(c => '<button type="button" class="term-chip" data-term-chip="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>'
    + '<div class="terminal-output" id="term-output" aria-live="polite">' + termLogs.map(l => '<div class="term-line ' + esc(l.cls || '') + '">' + esc(l.text) + '</div>').join('') + '</div>'
    + '<form class="terminal-prompt" id="term-form"><label for="term-input" hidden>Terminal command</label><span>' + esc(host) + '@vryks ~ %</span><input id="term-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type a command (help)..." aria-label="Terminal command"></form>'
  + '</div>';
}

function labView() {
  const themeNow = document.documentElement.dataset.theme || 'dark';
  return headings('Glass Lab', 'Tune real-time acrylic blur, specular sheen, wallpaper and studio ambience.')
    + '<div class="lab-grid">'
      + '<div class="info-card lab-control"><div class="lab-head"><label for="lab-blur">Acrylic blur</label><span class="lab-readout" id="lab-blur-val">' + glassState.blur + 'px</span></div><input id="lab-blur" class="lab-slider" data-lab="blur" type="range" min="18" max="48" step="1" value="' + glassState.blur + '"><small style="color:var(--muted)">Adjusts backdrop blur across windows, Dock and menus.</small></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><label for="lab-sheen">Specular sheen</label><span class="lab-readout" id="lab-sheen-val">' + Math.round(glassState.sheen * 100) + '%</span></div><input id="lab-sheen" class="lab-slider" data-lab="sheen" type="range" min="0" max="2" step="0.05" value="' + glassState.sheen + '"><small style="color:var(--muted)">Controls diagonal specular reflection on acrylic glass.</small></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><span>Appearance & Wallpaper</span><span class="lab-readout">' + themeNow[0].toUpperCase() + themeNow.slice(1) + '</span></div><div class="lab-toggles"><button type="button" class="ghost-button" data-theme-choice="dark" aria-pressed="' + (themeNow === 'dark') + '">Dark obsidian</button><button type="button" class="ghost-button" data-theme-choice="light" aria-pressed="' + (themeNow === 'light') + '">Light studio</button><button type="button" class="ghost-button" data-action="cycle-wallpaper">Next wallpaper</button></div></div>'
      + '<div class="info-card lab-control"><div class="lab-head"><span>Studio ambience</span><span class="lab-readout" id="lab-audio-state">' + (ambient.playing ? 'Playing' : 'Paused') + '</span></div><div class="lab-toggles"><button type="button" class="action-button" id="lab-audio-btn" data-action="lab-audio">' + (ambient.playing ? 'Pause ambience' : 'Play ambience') + '</button><button type="button" class="ghost-button" data-action="lab-reset">Reset glass</button></div></div>'
    + '</div>';
}

function settingsView(win) {
  const tab = win.settingsTab || 'appearance';
  const themeNow = document.documentElement.dataset.theme || 'dark';
  if (tab === 'wifi') {
    return headings('Wi-Fi & Studio Network', 'Connected channels and VRYKS sister properties.')
      + '<div class="info-card" style="margin-bottom:12px"><div class="tp-row" style="padding:0"><div class="tp-row-left"><span class="' + (sysState.wifiOn ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol(sysState.wifiOn ? 'wifi' : 'wifi-off') + '</span><div><strong>Wi-Fi</strong><div class="tp-sub">' + (sysState.wifiOn ? 'Connected · ' + esc(sysState.wifiNetwork) : 'Wi-Fi is turned off') + '</div></div></div><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.wifiOn + '" data-sys="toggle-wifi" aria-label="Toggle Wi-Fi"></button></div></div>'
      + '<div class="info-card"><h3 style="margin-top:0">Known Networks & Links</h3>' + sysState.knownLinks.map(l => '<button type="button" class="tp-row" ' + (l.route ? 'data-app="' + esc(l.route) + '"' : 'data-open-url="' + esc(l.href) + '"') + '><span class="tp-row-left"><i>' + symbol('wifi') + '</i><span><strong>' + esc(l.label) + '</strong><small style="display:block;color:var(--muted)">' + esc(l.sub) + '</small></span></span><i>' + symbol('next') + '</i></button>').join('') + '</div>';
  }
  if (tab === 'sound') {
    return headings('Sound & Studio Ambience', 'Configure output level, audio device and background studio soundtrack.')
      + '<div class="info-card" style="display:grid;gap:12px">'
        + '<div class="lab-head"><span>Output volume</span><span class="lab-readout">' + (sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%') + '</span></div>'
        + '<input type="range" class="lab-slider" data-sys-vol="1" min="0" max="1" step="0.02" value="' + (sysState.muted ? 0 : sysState.volume) + '">'
        + '<div class="lab-toggles"><button type="button" class="action-button" data-action="lab-audio">' + (ambient.playing ? 'Pause Studio Ambience' : 'Play Studio Ambience') + '</button><button type="button" class="ghost-button" data-sys="toggle-mute">' + (sysState.muted ? 'Unmute' : 'Mute') + '</button></div>'
        + '<div style="border-top:1px solid var(--edge);padding-top:10px">' + ['VRYKS Studio Monitors', 'MacBook Pro Speakers', 'Studio Headphones'].map(d => '<button type="button" class="tp-row" data-sys-out="' + esc(d) + '"><span>' + esc(d) + '</span>' + (sysState.outputDevice === d ? '<i>' + symbol('check') + '</i>' : '') + '</button>').join('') + '</div>'
      + '</div>';
  }
  if (tab === 'battery') {
    return headings('Battery & Energy', 'Power profile and VRYKS Creative Engine efficiency.')
      + '<div class="info-card" style="display:grid;gap:10px">'
        + '<div class="lab-head"><span>Charge level</span><span class="lab-readout">' + sysState.batteryPct + '%</span></div>'
        + '<p style="margin:0;font-size:13.5px">Power Source: <strong>' + esc(sysState.powerSource) + '</strong></p>'
        + '<div class="tp-row" style="padding:4px 0"><span>Low Power Mode</span><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.lowPower + '" data-sys="toggle-lowpower" aria-label="Toggle Low Power Mode"></button></div>'
      + '</div>';
  }
  if (tab === 'about') {
    return headings('About VRYKS Marketing', 'Design · Technology · Marketing · Production. One studio.')
      + '<div class="info-card">'
        + '<p style="margin-bottom:10px"><strong>VRYKS Marketing</strong> — Est. India. Operating globally from Kolkata (' + esc(getKolkataTime()) + ' IST).</p>'
        + '<p style="margin-bottom:0">Whole studio: <a href="https://' + esc(SITE_META.studioDomain) + '" target="_blank" rel="noopener noreferrer">' + esc(SITE_META.studioDomain) + '</a> · VRYKS Copy: <a href="https://' + esc(SITE_META.copyDomain) + '" target="_blank" rel="noopener noreferrer">' + esc(SITE_META.copyDomain) + '</a> · Email: <a href="mailto:' + esc(SITE_META.email) + '">' + esc(SITE_META.email) + '</a></p>'
      + '</div>';
  }
  return headings('Appearance', 'Choose how the studio desktop looks and feels on this device.')
    + '<div class="settings-list" style="margin-bottom:16px">' + ['dark', 'light'].map(v => '<button type="button" class="settings-option" data-theme-choice="' + v + '" aria-pressed="' + (v === themeNow) + '"><div class="theme-preview ' + v + '"></div>' + v[0].toUpperCase() + v.slice(1) + '</button>').join('') + '</div>'
    + '<div class="info-card"><div class="lab-head"><span>Glass & Blur Controls</span>' + ctaBtn('lab', 'Open Glass Lab') + '</div></div>';
}

function renderSidebar(win) {
  const sb = win.el.querySelector('.sidebar');
  if (!sb) return;
  if (win.app === 'finder') {
    const items = [
      { id: 'finder/folder:desktop',  label: 'Desktop',       icon: 'desktop' },
      { id: 'finder/folder:work',     label: 'Work & Cases',  icon: 'chart' },
      { id: 'finder/folder:services', label: 'Nine Services', icon: 'grid' },
      { id: 'finder/folder:docs',     label: 'Documents',     icon: 'notes' }
    ];
    sb.innerHTML = '<small>Favourites</small>' + items.map(it =>
      '<button type="button" data-win-nav="' + it.id + '" class="' + (win.route === it.id || (win.route === 'finder' && it.id === 'finder/folder:desktop') ? 'current' : '') + '"><i>' + symbol(it.icon) + '</i>' + esc(it.label) + '</button>'
    ).join('') + '<small style="margin-top:12px">Apps</small>'
      + '<button type="button" data-app="site/home"><i>' + symbol('globe') + '</i>VRYKS.marketing</button>'
      + '<button type="button" data-app="notes"><i>' + symbol('notes') + '</i>Studio Notes</button>'
      + '<button type="button" data-app="cpl"><i>' + symbol('calculator') + '</i>CPL Check</button>'
      + '<button type="button" data-app="start"><i>' + symbol('mail') + '</i>Working Session</button>';
  } else if (win.app === 'notes') {
    sb.innerHTML = '<small>Brand Teardowns</small>' + STUDIO_NOTES_DATA.items.map(n =>
      '<button type="button" class="notes-list-btn ' + (win.noteId === n.id ? 'current' : '') + '" data-win-nav="notes/' + esc(n.id) + '"><strong>' + esc(n.brand) + '</strong><small>' + esc(n.series) + '</small></button>'
    ).join('')
    + '<small style="margin-top:12px">Studio Memos</small>'
    + '<button type="button" class="notes-list-btn ' + (win.noteId === 'case-00' ? 'current' : '') + '" data-win-nav="notes/case-00"><strong>Case 00 Audit</strong><small>1 Dec 2026 · @vryks.studio</small></button>'
    + '<button type="button" class="notes-list-btn ' + (win.noteId === 'how-we-work' ? 'current' : '') + '" data-win-nav="notes/how-we-work"><strong>How We Work</strong><small>5 steps · 3 models</small></button>';
  } else if (win.app === 'settings') {
    const tabs = [
      ['appearance', 'Appearance', 'sun'],
      ['wifi', 'Wi-Fi & Links', 'wifi'],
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
  } else if (win.app === 'site') {
    const sub = win.route.split('/')[1] || 'home';
    tools.innerHTML =
      '<span class="url-pill">vryks.marketing/' + esc(sub) + '</span>'
      + '<button type="button" class="window-tool-btn" data-action="search" title="Search studio" aria-label="Search studio"><i>' + symbol('search') + '</i></button>';
  } else {
    tools.innerHTML = '<button type="button" class="window-tool-btn" data-action="search" title="Search studio" aria-label="Search studio"><i>' + symbol('search') + '</i></button>';
  }
}

function renderWindow(win, focusInput = false) {
  const [app, key] = win.route.split('/');
  const titleEl = win.el.querySelector('.win-title');
  const bodyEl = win.el.querySelector('.win-body');

  let title = apps[app]?.label || 'VRYKS Marketing';
  if (app === 'finder') {
    if (key === 'folder:services') title = 'Finder — Nine Services';
    else if (key === 'folder:work') title = 'Finder — Work & Cases';
    else if (key === 'folder:docs') title = 'Finder — Documents';
    else title = 'Finder — Desktop';
  } else if (app === 'terminal') {
    title = 'vryks-sh — -zsh — 84×26';
  } else if (app === 'site') {
    const sub = key || 'home';
    title = 'VRYKS.marketing — ' + (sub === 'home' ? 'Home' : sub);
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
    case 'site': html = siteAppView(win); break;
    case 'finder': html = finderView(win); break;
    case 'work': html = workAppView(win); break;
    case 'services': html = servicesAppView(win); break;
    case 'notes': html = notesAppView(win); break;
    case 'cpl': html = cplAppView(); break;
    case 'about': html = aboutAppView(win); break;
    case 'start': html = startAppView(win); break;
    case 'terminal': html = terminalView(); break;
    case 'lab': html = labView(); break;
    case 'settings': html = settingsView(win); break;
    case 'help': html = headings('Desktop Guide', 'Explore VRYKS Marketing as a macOS studio desktop or open VRYKS.marketing for the full website.') + '<h3>Multi-window workspace</h3><p>Every window can be dragged, resized, minimized to the Dock, or zoomed. Press Space, click, or scroll on the lock screen to unlock.</p>'; break;
  }
  bodyEl.innerHTML = html;
  bodyEl.scrollTop = 0;

  if (app === 'terminal') {
    const out = bodyEl.querySelector('#term-output');
    if (out) out.scrollTop = out.scrollHeight;
    if (focusInput) bodyEl.querySelector('#term-input')?.focus({ preventScroll: true });
  } else if (focusInput) {
    bodyEl.focus({ preventScroll: true });
  }
}

/* Contextual Top Menu Bar */
const appMenuDefs = {
  finder: [
    { name: 'File', items: [['Open VRYKS.marketing', 'globe', 'app:site/home'], ['Book a Working Session', 'mail', 'app:start'], ['Get Free Brand Audit', 'sparkles', 'app:start/audit'], null, ['Close Window', 'desktop', 'win:close', '⌘W']] },
    { name: 'Edit', items: [['Copy Studio Email', 'copy', 'act:copy-email'], ['Spotlight Search...', 'search', 'act:search', '⌘K']] },
    { name: 'View', items: [['as Icons', 'grid', 'finder:grid'], ['as List', 'list', 'finder:list'], null, ['Toggle Dark / Light', 'sun', 'act:theme'], ['Toggle Full Screen', 'fullscreen', 'act:fullscreen']] },
    { name: 'Go', items: [['Home', 'globe', 'app:site/home'], ['Work & Cases', 'chart', 'app:work'], ['Case 00 Audit', 'notes', 'app:site/case-00'], ['Nine Services', 'grid', 'app:services'], ['Studio Notes', 'book', 'app:notes'], ['How We Work', 'briefcase', 'app:site/how-we-work'], ['About & FAQ', 'user', 'app:about']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], null, ['Close All Windows', 'desktop', 'act:close-all']] },
    { name: 'Help', items: [['Studio FAQ (12)', 'help', 'app:about/faq'], ['Open Terminal CLI', 'terminal', 'app:terminal']] }
  ],
  site: [
    { name: 'Pages', items: [['Home', 'globe', 'app:site/home'], ['Work', 'chart', 'app:site/work'], ['Case 00 Audit', 'notes', 'app:site/case-00'], ['Studio Notes', 'book', 'app:site/notes'], ['Services', 'grid', 'app:site/services'], ['How We Work', 'briefcase', 'app:site/how-we-work'], ['About', 'user', 'app:site/about'], ['FAQ', 'help', 'app:site/faq'], ['Start / Book Session', 'mail', 'app:site/start']] },
    { name: 'Tools', items: [['Cost-Per-Lead Check', 'calculator', 'app:cpl'], ['Free Brand Audit', 'sparkles', 'app:site/audit'], ['Test 404 Page', 'compass', 'app:site/404']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close Window', 'desktop', 'win:close']] }
  ],
  work: [
    { name: 'Cases', items: [['Case 00: Self Audit', 'notes', 'app:work/case-00'], ...CASES_LIST.map(c => [c.title, 'chart', 'app:work/' + c.id])] },
    { name: 'Actions', items: [['Book a Working Session', 'mail', 'app:start'], ['Read Studio Notes', 'book', 'app:notes']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close', 'desktop', 'win:close']] }
  ],
  services: [
    { name: 'Services', items: SERVICES_DATA.map(s => [s.num + ' · ' + s.name, 'grid', 'app:services/' + s.id]) },
    { name: 'Brief', items: [['Book a Working Session', 'mail', 'app:start'], ['Cost-Per-Lead Check', 'calculator', 'app:cpl']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close', 'desktop', 'win:close']] }
  ],
  notes: [
    { name: 'Teardowns', items: STUDIO_NOTES_DATA.items.map(n => [n.brand + ' — ' + n.series, 'notes', 'app:notes/' + n.id]) },
    { name: 'Memos', items: [['Case 00 Audit', 'notes', 'app:notes/case-00'], ['How We Work', 'briefcase', 'app:notes/how-we-work']] },
    { name: 'Window', items: [['Minimize', 'desktop', 'win:minimize'], ['Zoom', 'desktop', 'win:zoom'], ['Close', 'desktop', 'win:close']] }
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
  if (kind === 'term') { openApp('terminal'); runCommand(val); }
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
      ['About VRYKS Marketing', 'sparkles', 'app:about'],
      ['How We Work', 'briefcase', 'app:site/how-we-work'],
      null,
      ['System Settings...', 'controls', 'app:settings'],
      ['Glass Lab...', 'lab', 'app:lab'],
      ['Nine Services...', 'grid', 'app:services'],
      null,
      ['Case 00: Self Audit', 'notes', 'app:site/case-00'],
      ['Book a Working Session', 'mail', 'app:start'],
      ['Get Free Brand Audit', 'sparkles', 'app:start/audit'],
      null,
      ['Close All Windows', 'desktop', 'act:close-all'],
      ['Switch Appearance', 'sun', 'act:theme'],
      null,
      ['Lock Screen', 'lock', 'act:login']
    ];
  } else if (key === 'app') {
    items = [
      ['About ' + (ctx === 'finder' ? 'This Studio' : label), 'sparkles', 'app:about'],
      null,
      ['Settings...', 'controls', 'app:settings'],
      null,
      ['Hide ' + label, 'desktop', 'win:minimize'],
      ['Quit ' + label, 'desktop', 'win:close', '⌘W']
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
  pop.style.left = Math.max(6, Math.min(r.left, innerWidth - pop.offsetWidth - 6)) + 'px';
  pop.style.top = (r.bottom + 4) + 'px';
  if (!reduced.matches) pop.animate([{ opacity: 0, transform: 'translateY(-4px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 120, easing: ease });
}

function openContextMenu(x, y, target) {
  closeTray(); toggleNav(false); closeSearch(false); closeMenu();
  activeTopMenu = null;
  const winEl = target.closest('.app-window');
  const winApp = winEl?.dataset.windowApp;
  const options = [];
  if (winApp) {
    const label = apps[winApp]?.label || winApp;
    options.push({ hdr: label });
    options.push(['Open VRYKS.marketing', 'globe', 'app:site/home'], ['Book a Working Session', 'mail', 'app:start'], ['Spotlight Search...', 'search', 'act:search', '⌘K']);
    options.push(null, ['Minimize ' + label, 'desktop', 'win:minimize'], ['Zoom ' + label, 'desktop', 'win:zoom'], ['Close ' + label, 'desktop', 'win:close']);
  } else {
    options.push({ hdr: 'Desktop — VRYKS Marketing' });
    options.push(
      ['Open VRYKS.marketing', 'globe', 'app:site/home'],
      ['Work & Case Studies', 'chart', 'app:work'],
      ['Nine Services', 'grid', 'app:services'],
      ['Studio Notes', 'notes', 'app:notes'],
      ['Cost-Per-Lead Check', 'calculator', 'app:cpl'],
      ['Book a Working Session', 'mail', 'app:start'],
      null,
      ['Spotlight Search...', 'search', 'act:search', '⌘K'],
      ['Switch Dark / Light Theme', 'sun', 'act:theme'],
      ['Next Wallpaper', 'wallpaper', 'act:cycle-wallpaper'],
      ['Toggle Full Screen', 'fullscreen', 'act:fullscreen']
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
  pop.style.left = Math.max(6, Math.min(x, innerWidth - pop.offsetWidth - 6)) + 'px';
  pop.style.top = Math.max(38, Math.min(y, innerHeight - pop.offsetHeight - 6)) + 'px';
  pop.querySelector('button')?.focus({ preventScroll: true });
}

function closeMenu(restore = false) {
  if (!pop.hidden) pop.hidden = true;
  activeTopMenu = null;
  for (const el of document.querySelectorAll('.studio-button, .app-menu-btn')) el.classList.remove('open');
  if (restore && menuTrigger?.isConnected) menuTrigger.focus({ preventScroll: true });
}

/* Tray Popovers: Repurposed Wi-Fi Network Links, Control Center, Sound, Battery, Calendar */
function updateTrayIcons() {
  const wifiEl = $('#tray-wifi');
  if (wifiEl) {
    wifiEl.innerHTML = '<i>' + symbol(sysState.wifiOn ? 'wifi' : 'wifi-off') + '</i>';
    wifiEl.title = sysState.wifiOn ? 'Wi-Fi: VRYKS Marketing' : 'Wi-Fi: Off';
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
}

function renderTrayContent(kind) {
  if (kind === 'wifi') {
    return '<div class="tp-head"><div class="tp-title">Wi-Fi</div><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.wifiOn + '" data-sys="toggle-wifi" aria-label="Toggle Wi-Fi"></button></div>'
      + (sysState.wifiOn
        ? '<div class="tp-section">'
            + '<div class="tp-sub" style="margin-bottom:6px;font-weight:600">Connected</div>'
            + '<button type="button" class="tp-row" data-app="site/home" style="background:var(--selected)"><span class="tp-row-left"><span class="tp-badge-on">' + symbol('wifi') + '</span><span><strong>' + esc(sysState.wifiNetwork) + '</strong><small class="tp-sub" style="display:block">Kolkata · Studio open</small></span></span><i>' + symbol('lock') + '</i></button>'
          + '</div>'
          + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:4px;font-weight:600">Known Networks</div>'
            + sysState.knownLinks.map(l =>
              '<button type="button" class="tp-row" ' + (l.route ? 'data-app="' + esc(l.route) + '"' : 'data-open-url="' + esc(l.href) + '"') + '><span class="tp-row-left"><i>' + symbol('wifi') + '</i><span>' + esc(l.label) + '</span></span><small class="tp-sub">' + esc(l.sub) + '</small></button>'
            ).join('')
          + '</div>'
        : '<div class="tp-section"><p style="margin:0;font-size:12.5px;color:var(--muted)">Turn on Wi-Fi to browse VRYKS Marketing links.</p></div>');
  }

  if (kind === 'sound') {
    return '<div class="tp-head"><div class="tp-title">Sound</div><button type="button" class="ghost-button" style="padding:4px 10px;font-size:11.5px" data-sys="toggle-mute">' + (sysState.muted ? 'Unmute' : 'Mute') + '</button></div>'
      + '<div class="tp-section"><div class="lab-head" style="margin-bottom:8px"><span>Output Volume</span><span class="lab-readout">' + (sysState.muted ? 'Muted' : Math.round(sysState.volume * 100) + '%') + '</span></div>'
        + '<input type="range" class="lab-slider" data-sys-vol="1" min="0" max="1" step="0.02" value="' + (sysState.muted ? 0 : sysState.volume) + '">'
      + '</div>'
      + '<div class="tp-section"><div class="tp-sub" style="margin-bottom:6px;font-weight:600">Studio Ambience</div>'
        + '<button type="button" class="tp-row" data-action="lab-audio"><span class="tp-row-left"><span class="' + (ambient.playing ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('volume') + '</span><span><strong>VRYKS Studio Track</strong><div class="tp-sub">' + (ambient.playing ? 'Playing' : 'Paused') + '</div></span></span><span>' + (ambient.playing ? 'Pause' : 'Play') + '</span></button>'
      + '</div>';
  }

  if (kind === 'battery') {
    return '<div class="tp-head"><div class="tp-title">Battery</div><div class="tp-title">' + sysState.batteryPct + '%</div></div>'
      + '<div class="tp-section"><div class="tp-sub">Power Source: <strong>' + esc(sysState.powerSource) + '</strong></div></div>'
      + '<div class="tp-section"><div class="tp-row" style="padding:2px 4px"><span>Low Power Mode</span><button type="button" class="mac-switch" role="switch" aria-checked="' + sysState.lowPower + '" data-sys="toggle-lowpower" aria-label="Toggle Low Power Mode"></button></div></div>';
  }

  if (kind === 'control') {
    const themeNow = document.documentElement.dataset.theme || 'dark';
    const isFull = !!document.fullscreenElement;
    const wpName = (WALLPAPERS.find(w => w.id === sysState.wallpaperId) || WALLPAPERS[0]).name;
    return '<div class="cc-layout">'
        + '<div class="cc-card cc-stack">'
          + '<button type="button" class="cc-tile-flat" data-sys="toggle-wifi"><span class="' + (sysState.wifiOn ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('wifi') + '</span><span><strong>Wi-Fi</strong><small>' + (sysState.wifiOn ? 'Connected' : 'Off') + '</small></span></button>'
          + '<button type="button" class="cc-tile-flat" data-action="theme"><span class="' + (themeNow === 'dark' ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('moon') + '</span><span><strong>Dark Mode</strong><small>' + (themeNow === 'dark' ? 'On' : 'Off') + '</small></span></button>'
        + '</div>'
        + '<div class="cc-right-col">'
          + '<button type="button" class="cc-card cc-tile-flat" data-action="fullscreen"><span class="' + (isFull ? 'tp-badge-on' : 'tp-badge-off') + '">' + symbol('fullscreen') + '</span><span><strong>Full Screen</strong><small>' + (isFull ? 'On' : 'Off') + '</small></span></button>'
          + '<button type="button" class="cc-card cc-tile-flat" data-action="cycle-wallpaper"><span class="tp-badge-off">' + symbol('wallpaper') + '</span><span><strong>Wallpaper</strong><small>' + esc(wpName) + '</small></span></button>'
        + '</div>'
      + '</div>'
      + '<div class="tp-section" style="margin-top:8px"><div class="lab-head" style="margin-bottom:6px"><span>Display</span><span class="lab-readout">' + Math.round((1 - sysState.wallpaperDim * 1.4) * 100) + '%</span></div><input type="range" class="lab-slider" data-sys-dim="1" min="0" max="0.45" step="0.03" value="' + sysState.wallpaperDim + '"></div>';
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
    for (let d = 1; d <= daysInMonth; d++) cells.push('<div class="cal-cell ' + (isThisMonth && d === now.getDate() ? 'today' : '') + '">' + d + '</div>');
    return '<div class="tp-head"><div><div class="tp-title">' + viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + '</div><div class="tp-sub">Kolkata · ' + esc(getKolkataTime()) + ' IST · Studio open</div></div><div style="display:flex;gap:4px"><button type="button" class="window-tool-btn" data-cal-step="-1" aria-label="Previous month"><i>' + symbol('back') + '</i></button><button type="button" class="window-tool-btn" data-cal-step="1" aria-label="Next month"><i>' + symbol('next') + '</i></button></div></div>'
      + '<div class="tp-section"><div class="cal-grid">' + ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => '<div class="cal-dow">' + d + '</div>').join('') + cells.join('') + '</div></div>'
      + '<div class="tp-section">'
        + '<button type="button" class="tp-row" data-app="start"><span class="tp-row-left"><i>' + symbol('calendar') + '</i><span>Book a Working Session (45m)</span></span><small class="tp-sub">Open</small></button>'
        + '<button type="button" class="tp-row" data-app="start/audit"><span class="tp-row-left"><i>' + symbol('notes') + '</i><span>Get the free Brand Audit</span></span><i>' + symbol('next') + '</i></button>'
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

/* Desktop Icons & Widgets */
function renderDesktopSurface() {
  const iconsEl = $('#desktop-icons');
  iconsEl.innerHTML = desktopFolders.map(item =>
    '<button type="button" class="desktop-item" role="listitem" data-desk-id="' + item.id + '" data-desk-route="' + item.route + '">'
      + '<i class="desktop-item__icon">' + artwork(item.art) + '</i>'
      + '<span class="desktop-item__label">' + esc(item.label) + '</span>'
    + '</button>'
  ).join('');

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
    el.addEventListener('pointerup', () => {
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
      + '<div class="widget-cal-head"><div><div class="widget-cal-dow">' + dow + '</div><div class="widget-cal-day">' + dayNum + '</div></div><div class="widget-cal-sub">' + mon + ' · ' + esc(getKolkataTime()) + ' IST</div></div>'
      + '<div class="widget-events">'
        + '<button type="button" class="widget-event" style="--evt-color:#38bdf8" data-app="site/home"><strong>Look like a film. Sell like a funnel.</strong><small>Open VRYKS.marketing homepage</small></button>'
        + '<button type="button" class="widget-event" style="--evt-color:#a855f7" data-app="site/case-00"><strong>Case 00: We audited ourselves first.</strong><small>24 posts · 0 reels · 116 visits · 5 follows</small></button>'
        + '<button type="button" class="widget-event" style="--evt-color:#34d399" data-app="start"><strong>Book a Working Session</strong><small>45 minutes · A VRYKS director on every first call</small></button>'
      + '</div>'
    + '</div>'
    + '<div class="widget-card">'
      + '<div class="widget-pulse-top"><span class="widget-pulse-brand"><img src="assets/v-mark.png" alt="">VRYKS Marketing</span><span class="widget-badge"><span class="user-dot"></span>Studio open</span></div>'
      + '<p class="widget-pulse-copy">One studio. One plan. One number we answer for. Est. India. Operating globally.</p>'
      + '<div class="widget-pills">'
        + '<button type="button" class="widget-pill" data-app="work">Work</button>'
        + '<button type="button" class="widget-pill" data-app="services">9 Services</button>'
        + '<button type="button" class="widget-pill" data-app="notes">Studio Notes</button>'
        + '<button type="button" class="widget-pill" data-app="cpl">CPL Check</button>'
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
  ...Object.entries(apps).map(([id, a]) => [id === 'site' ? 'site/home' : id, a.label, 'Application']),
  ['site/home', 'Home — Your marketing looks busy. Your sales do not.', 'Website Page'],
  ['site/work', 'Work — Work that had to sell', 'Website Page'],
  ['site/case-00', 'Case 00 — We audited ourselves first', 'Instagram Audit'],
  ['site/notes', 'Studio Notes — BARK, Docker, Cadbury, Spotify', 'Brand Teardowns'],
  ['site/how-we-work', 'How We Work — Five steps and three engagement models', 'Process'],
  ['site/about', 'About VRYKS — Three directors. Four pillars.', 'Studio'],
  ['site/faq', 'FAQ — 12 questions founders ask us', 'FAQ'],
  ['site/start', 'Book a Working Session — 45 minutes with a director', 'Start'],
  ['site/audit', 'Get the free Brand Audit', 'Audit'],
  ...SERVICES_DATA.map(s => ['services/' + s.id, s.num + ' · ' + s.name, s.shortDesc]),
  ...CASES_LIST.map(c => ['work/' + c.id, c.title + ' — ' + c.keyNumber, c.oneLineResult]),
  ...STUDIO_NOTES_DATA.items.map(n => ['notes/' + n.id, n.brand + ': ' + n.headline, n.series])
];

function results() {
  const query = $('#search-field').value.trim().toLowerCase();
  const found = searchable.filter(([, s, t]) => (s + ' ' + t).toLowerCase().includes(query));
  $('#results').innerHTML = found.map(([r, s, t]) => '<button type="button" class="result" data-app="' + esc(r) + '">' + esc(s) + '<small>' + esc(t) + '</small></button>').join('') || '<p class="empty">No matching pages, services, or cases.</p>';
}
function openSearch() { closeMenu(); closeTray(); toggleNav(false); searchTrigger = document.activeElement; searchLayer.hidden = false; $('#search-field').value = ''; results(); $('#search-field').focus(); }
function closeSearch(focus = true) { if (searchLayer.hidden) return; searchLayer.hidden = true; if (focus && searchTrigger?.isConnected) searchTrigger.focus(); }

/* macOS Lock Screen: Click, Spacebar, Scroll, or Return unlocks into Desktop */
let sysAccount = 'studio';
let pendingDeepRoute = '';
let loginAnim = null;

function setSysAccount(kind) {
  sysAccount = kind;
  const isGuest = kind === 'guest';
  const saved = getUser();
  const avatar = $('#sys-avatar');
  if (avatar) avatar.classList.toggle('is-guest', isGuest);
  for (const btn of document.querySelectorAll('[data-sys-account]')) btn.classList.toggle('active', btn.dataset.sysAccount === kind);
  const inp = $('#login-input');
  $('#sys-login-name').textContent = isGuest ? 'Guest User' : ((saved && saved.account !== 'guest') ? saved.name : 'VRYKS Marketing');
  $('#sys-login-sub').textContent = isGuest ? 'Guest Session · VRYKS Marketing' : 'Look like a film. Sell like a funnel.';
  $('#sys-login-hint').textContent = isGuest ? 'Click anywhere, scroll, or press Space to enter as Guest' : 'Click anywhere, scroll, or press Space / Return to unlock desktop';
  if (inp) {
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
  if (animate && !reduced.matches) loginAnim = loginLayer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: ease });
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

function unlockFromLockScreen() {
  if (loginLayer.hidden || loginLayer.classList.contains('sleeping')) return;
  if (sysAccount === 'guest') {
    completeLogin({ name: 'Guest User', email: '', account: 'guest' });
    return;
  }
  const raw = ($('#login-input')?.value || '').trim();
  const name = raw ? raw.slice(0, 28) : 'VRYKS Studio';
  completeLogin({ name, email: '', account: 'studio' });
}

function updateUserUI() {
  const user = getUser(), pill = $('#user-pill');
  if (pill) {
    pill.classList.toggle('signed-in', !!user);
    if (user) {
      pill.innerHTML = '<span class="user-dot" aria-hidden="true"></span><span class="user-pill-label">' + esc(user.name) + '</span>';
    } else {
      pill.innerHTML = '<i>' + symbol('user') + '</i><span class="user-pill-label">VRYKS</span>';
    }
  }
}

function completeLogin(user) { setUser(user); updateUserUI(); closeLogin(true); }

/* Lock Screen Scroll & Click Unlock */
let wheelCooldown = false;
loginLayer.addEventListener('wheel', () => {
  if (loginLayer.hidden || wheelCooldown) return;
  wheelCooldown = true;
  setTimeout(() => { wheelCooldown = false; }, 500);
  if (loginLayer.classList.contains('sleeping')) { loginLayer.classList.remove('sleeping'); return; }
  unlockFromLockScreen();
}, { passive: true });

let touchStartY = null;
loginLayer.addEventListener('touchstart', e => { touchStartY = e.touches[0]?.clientY ?? null; }, { passive: true });
loginLayer.addEventListener('touchend', e => {
  if (touchStartY === null) return;
  const dy = touchStartY - (e.changedTouches[0]?.clientY ?? touchStartY);
  touchStartY = null;
  if (Math.abs(dy) > 36) unlockFromLockScreen();
}, { passive: true });

/* Terminal Runner */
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
  const user = getUser(), host = (user ? user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') : 'founder') || 'founder';
  appendTerm(host + '@vryks ~ % ' + cmd, 'term-cmd');
  const low = cmd.toLowerCase(), parts = low.split(/\s+/);

  if (low === 'clear') { termLogs.length = 0; const out = windows.get('terminal')?.el.querySelector('#term-output'); if (out) out.innerHTML = ''; return; }
  if (low === 'help') { appendTerm('Commands: help, home, work, case00, services, notes, how, about, faq, start, audit, cpl <spend> <enquiries>, kolkata, fullscreen, theme dark/light, music, 404, clear', 'term-dim'); return; }
  if (low === 'home') { openApp('site/home'); return; }
  if (low === 'work') { openApp('work'); return; }
  if (low === 'case00') { openApp('site/case-00'); return; }
  if (low === 'services') { SERVICES_DATA.forEach(s => appendTerm('  ' + s.num + ' · ' + s.name + ' — ' + s.shortDesc)); return; }
  if (low === 'notes') { STUDIO_NOTES_DATA.items.forEach(n => appendTerm('  [' + n.series + '] ' + n.brand + ': ' + n.stealThis)); return; }
  if (low === 'how') { openApp('site/how-we-work'); return; }
  if (low === 'about') { openApp('about'); return; }
  if (low === 'faq') { openApp('about/faq'); return; }
  if (low === 'start') { openApp('start'); return; }
  if (low === 'audit') { openApp('start/audit'); return; }
  if (low === '404') { openApp('site/404'); return; }
  if (low === 'kolkata') { appendTerm('Kolkata · ' + getKolkataTime() + ' IST · Studio open (' + SITE_META.email + ')', 'term-accent'); return; }
  if (low === 'fullscreen') { toggleFullScreen(); return; }
  if (parts[0] === 'cpl') {
    const sp = Number(parts[1]), enq = Number(parts[2]);
    if (isFinite(sp) && isFinite(enq) && sp >= 0 && enq >= 0) {
      cplState.spend = String(sp); cplState.enquiries = String(enq); cplState.calculated = true;
      cplState.zero = enq === 0; cplState.costPerLead = enq > 0 ? sp / enq : 0;
      appendTerm(enq === 0 ? HOME_COPY.cpl.zeroResult : 'Cost per enquiry: ' + Math.round(cplState.costPerLead).toLocaleString('en-IN'), 'term-accent');
      if (windows.has('cpl')) renderWindow(windows.get('cpl'), false);
    } else { openApp('cpl'); }
    return;
  }
  if (low === 'theme dark' || low === 'theme light') { setTheme(parts[1]); appendTerm('Appearance switched to ' + parts[1] + '.', 'term-accent'); return; }
  if (low === 'music') { ambient.toggle(); return; }
  if (apps[low]) { openApp(low); return; }
  appendTerm('vryks-sh: command not found: ' + cmd + '. Try "help".', 'term-dim');
}

function handleAction(id) {
  switch (id) {
    case 'theme': setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); break;
    case 'fullscreen': toggleFullScreen(); break;
    case 'cycle-wallpaper': cycleWallpaper(); if (activeTray === 'control') trayPop.innerHTML = renderTrayContent('control'); break;
    case 'search': openSearch(); break;
    case 'exit-search': closeSearch(); break;
    case 'login': openLogin(); break;
    case 'sys-sleep': loginLayer.classList.add('sleeping'); break;
    case 'sys-restart':
      try { sessionStorage.removeItem('vryks-unlocked'); } catch {}
      document.documentElement.classList.add('locked', 'starting');
      loginLayer.classList.remove('sleeping');
      openLogin('studio', false);
      boot();
      break;
    case 'close-all': closeAllWindows(); break;
    case 'copy-email': navigator.clipboard?.writeText(SITE_META.email).catch(() => {}); break;
    case 'reset-start-form': startDraft.submitted = false; startDraft.error = ''; if (windows.has('start')) renderWindow(windows.get('start'), false); if (windows.has('site')) renderWindow(windows.get('site'), false); break;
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
  const appsHtml = '<div class="notch-apps">' + Object.entries(apps).map(([id, a]) => '<button type="button" data-app="' + (id === 'site' ? 'site/home' : id) + '">' + artwork(a.art) + '<span>' + esc(a.label) + '</span></button>').join('') + '</div>';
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
      + '<div class="nudge-card"><div class="nudge-cal__head"><span>Kolkata · Studio open</span><span>' + esc(getKolkataTime()) + '</span></div><div class="nudge-cal__days">' + days + '</div></div>'
      + '<button type="button" class="nudge-row" data-app="start"><span>45-minute Working Session</span><i class="nudge-arrow">' + ICONS.arrow + '</i></button>'
    + '</div>'
    + '<button type="button" class="nudge-pod" data-app="start/audit"><span class="nudge-pod__icon">' + ICONS.arrow + '</span><div><div class="nudge-pod__title">Free Brand Audit</div><div class="nudge-pod__sub">Written review · 24h</div></div></button>'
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
  if (e.target.closest('input, textarea, select, a, .spotlight, .login-layer') || window.getSelection()?.toString()) return;
  e.preventDefault();
  openContextMenu(e.clientX, e.clientY, e.target);
});

document.addEventListener('click', e => {
  const path = e.composedPath();
  const b = e.target.closest('button');

  if (!path.includes($('.notch-area'))) toggleNav(false);
  if (!path.includes(pop) && !b?.dataset.topmenu) closeMenu();
  if (!path.includes(trayPop) && !b?.dataset.tray) closeTray();

  if (!loginLayer.hidden) {
    if (loginLayer.classList.contains('sleeping')) { loginLayer.classList.remove('sleeping'); return; }
    if (b?.dataset.action) { handleAction(b.dataset.action); return; }
    if (b?.dataset.sysAccount) {
      const kind = b.dataset.sysAccount;
      if (kind === 'guest' && sysAccount === 'guest') completeLogin({ name: 'Guest User', email: '', account: 'guest' });
      else setSysAccount(kind);
      return;
    }
    if (!e.target.closest('.sys-login-bar, .sys-login-box, .sys-login-footer')) {
      unlockFromLockScreen();
    }
    return;
  }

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

  if (b?.dataset.openUrl) { window.open(b.dataset.openUrl, '_blank', 'noopener,noreferrer'); closeTray(); return; }

  if (b?.dataset.winAct) {
    const app = b.closest('.app-window')?.dataset.windowApp;
    if (!app) return;
    if (b.dataset.winAct === 'close') closeWindow(app);
    else if (b.dataset.winAct === 'minimize') minimizeWindow(app);
    else if (b.dataset.winAct === 'zoom') toggleZoomWindow(app);
    else if (b.dataset.winAct === 'back') stepWindow(app, -1);
    else if (b.dataset.winAct === 'forward') stepWindow(app, 1);
    return;
  }

  if (b?.dataset.siteNav) {
    openApp('site/' + b.dataset.siteNav);
    return;
  }

  if (b?.dataset.winNav) {
    openApp(b.dataset.winNav);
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

  if (b?.dataset.notesSeries) {
    notesState.series = b.dataset.notesSeries;
    if (windows.has('site')) renderWindow(windows.get('site'), false);
    return;
  }

  if (b?.dataset.faqIdx !== undefined) {
    const idx = Number(b.dataset.faqIdx);
    if (faqOpen.has(idx)) faqOpen.delete(idx); else faqOpen.add(idx);
    const winEl = b.closest('.app-window');
    const win = winEl && windows.get(winEl.dataset.windowApp);
    if (win) renderWindow(win, false);
    return;
  }

  if (b?.dataset.startMode) {
    startDraft.mode = b.dataset.startMode;
    startDraft.submitted = false;
    startDraft.error = '';
    const winEl = b.closest('.app-window');
    const win = winEl && windows.get(winEl.dataset.windowApp);
    if (win) renderWindow(win, false);
    return;
  }

  if (b?.dataset.app) {
    const isDock = !!b.closest('#dock');
    if (isDock) launchMotion(b);
    const targetRoute = b.dataset.app === 'site' ? 'site/home' : b.dataset.app;
    const appId = targetRoute.split('/')[0];
    const w = windows.get(appId);
    if (isDock && w && !w.minimized && getFocusedApp() === appId) {
      minimizeWindow(appId);
      return;
    }
    openApp(targetRoute);
    return;
  }

  if (b?.dataset.action) { handleAction(b.dataset.action); return; }
  if (b?.dataset.themeChoice) { setTheme(b.dataset.themeChoice); return; }

  if (b?.dataset.star) {
    const on = toggleStar(b.dataset.star);
    b.setAttribute('aria-pressed', String(on));
    const sp = b.querySelector('span'); if (sp) sp.textContent = on ? 'Starred' : 'Star';
    return;
  }

  if (b?.dataset.termChip) { runCommand(b.dataset.termChip); windows.get('terminal')?.el.querySelector('#term-input')?.focus(); return; }

  if (b?.dataset.sys) {
    if (b.dataset.sys === 'toggle-wifi') sysState.wifiOn = !sysState.wifiOn;
    else if (b.dataset.sys === 'toggle-lowpower') sysState.lowPower = !sysState.lowPower;
    else if (b.dataset.sys === 'toggle-mute') { sysState.muted = !sysState.muted; ambient.applyVol(); }
    updateTrayIcons();
    if (activeTray) trayPop.innerHTML = renderTrayContent(activeTray);
    if (windows.has('settings')) renderWindow(windows.get('settings'), false);
    return;
  }
  if (b?.dataset.sysOut) {
    sysState.outputDevice = b.dataset.sysOut;
    if (activeTray === 'sound') trayPop.innerHTML = renderTrayContent('sound');
    if (windows.has('settings')) renderWindow(windows.get('settings'), false);
    return;
  }
  if (b?.dataset.calStep) {
    sysState.calOffset += Number(b.dataset.calStep);
    if (activeTray === 'calendar') trayPop.innerHTML = renderTrayContent('calendar');
    return;
  }

  if (e.target === searchLayer) closeSearch();
});

document.addEventListener('change', e => {
  if (e.target.dataset.workFilter) {
    workFilter[e.target.dataset.workFilter] = e.target.value;
    const winEl = e.target.closest('.app-window');
    const win = winEl && windows.get(winEl.dataset.windowApp);
    if (win) renderWindow(win, false);
  }
  if (e.target.closest('[data-start-form]')) {
    startDraft[e.target.name] = e.target.value;
  }
});

document.addEventListener('input', e => {
  if (e.target.closest('[data-start-form]')) startDraft[e.target.name] = e.target.value;
  if (e.target.closest('[data-cpl-form]')) cplState[e.target.name] = e.target.value;
  if (e.target.id === 'login-input' && sysAccount === 'studio') {
    const v = e.target.value.trim();
    $('#sys-login-name').textContent = (v ? v.slice(0, 28) : 'VRYKS Marketing');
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
  if (e.target.matches('[data-cpl-form]')) {
    e.preventDefault();
    const data = new FormData(e.target);
    const spend = Number(data.get('spend'));
    const enquiries = Number(data.get('enquiries'));
    if (!isFinite(spend) || !isFinite(enquiries) || spend < 0 || enquiries < 0) return;
    cplState.spend = String(spend);
    cplState.enquiries = String(enquiries);
    cplState.calculated = true;
    cplState.zero = enquiries === 0;
    cplState.costPerLead = enquiries > 0 ? spend / enquiries : 0;
    const winEl = e.target.closest('.app-window');
    const win = winEl && windows.get(winEl.dataset.windowApp);
    if (win) renderWindow(win, false);
    return;
  }

  if (e.target.matches('[data-start-form]')) {
    e.preventDefault();
    const data = new FormData(e.target);
    for (const [k, v] of data.entries()) startDraft[k] = String(v).trim();
    const winEl = e.target.closest('.app-window');
    const win = winEl && windows.get(winEl.dataset.windowApp);
    if (!startDraft.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(startDraft.email)) {
      startDraft.error = START_DATA.errEmail;
      if (win) renderWindow(win, false);
      return;
    }
    if (!startDraft.brand) {
      startDraft.error = START_DATA.errBrand;
      if (win) renderWindow(win, false);
      return;
    }
    startDraft.error = '';
    startDraft.submitted = true;
    if (win) renderWindow(win, false);
    return;
  }

  if (e.target.id === 'login-form') {
    e.preventDefault();
    unlockFromLockScreen();
    return;
  }

  if (e.target.id === 'term-form') {
    e.preventDefault();
    const inp = e.target.querySelector('#term-input'); if (!inp) return;
    const val = inp.value; inp.value = ''; runCommand(val); inp.focus();
  }
});

document.addEventListener('keydown', e => {
  finishBoot();
  if (!loginLayer.hidden) {
    if (loginLayer.classList.contains('sleeping')) {
      loginLayer.classList.remove('sleeping');
      return;
    }
    if (e.key === ' ' && (document.activeElement !== $('#login-input') || !$('#login-input')?.value)) {
      e.preventDefault();
      unlockFromLockScreen();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      unlockFromLockScreen();
      return;
    }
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
  if (route === 'login') openLogin('studio', false);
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
  if (sysState.wallpaperId === 'coast') applyWallpaper('coast');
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
