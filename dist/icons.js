const lineArt = {
  apple:'<path fill="currentColor" stroke="none" d="M17.8 12.7c0-2.4 1.9-3.6 2-3.7-1.1-1.6-2.7-1.8-3.3-1.8-1.4-.2-2.8.8-3.5.8-.8 0-1.9-.8-3.2-.8-1.6 0-3.2.9-4 2.3-1.7 2.9-.4 7.4 1.2 9.7.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3.1.7s2.1-1.1 2.9-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.4-1-2.4-3.9ZM15.6 5.6c.7-.8 1.2-2 1.1-3.1-1 .1-2.3.6-3 1.4-.7.7-1.3 1.9-1.1 3 1.1.1 2.3-.5 3-1.3Z"/>',
  moon:'<path d="M20.4 14.1A8.6 8.6 0 0 1 9.9 3.6a8.6 8.6 0 1 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',
  wifi:'<path d="M2.5 8.8a14.5 14.5 0 0 1 19 0M5.8 12.3a9.8 9.8 0 0 1 12.4 0M9.1 15.8a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19.2" r="1.15" fill="currentColor" stroke="none"/>',
  'wifi-off':'<path d="M2 2l20 20M8.5 5.4a14.5 14.5 0 0 1 13 3.4M2.5 8.8a14.5 14.5 0 0 1 3-2.2m.3 5.7a9.8 9.8 0 0 1 7.4-2.8m3.4 1.3c.6.4 1.1.9 1.6 1.5M9.1 15.8a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19.2" r="1.15" fill="currentColor" stroke="none"/>',
  volume:'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="M15.4 8.4a5.2 5.2 0 0 1 0 7.2M18.3 5.7a9.1 9.1 0 0 1 0 12.6"/>',
  'volume-low':'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="M15.4 8.4a5.2 5.2 0 0 1 0 7.2"/>',
  'volume-mute':'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="m16 9.5 5 5m0-5-5 5"/>',
  battery:'<rect x="1" y="6.5" width="18.5" height="11" rx="2.7"/><path d="M22 10v4" stroke-width="2"/><rect x="3.2" y="8.7" width="14" height="6.6" rx="1.2" fill="#34d399" stroke="none"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  controls:'<rect x="2" y="3.5" width="20" height="7" rx="3.5"/><rect x="2" y="13.5" width="20" height="7" rx="3.5"/><circle cx="7" cy="7" r="2" fill="currentColor" stroke="none"/><circle cx="17" cy="17" r="2" fill="currentColor" stroke="none"/>',
  calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4m8-4v4"/>',
  'folder-line':'<path d="M3 7V5.5A1.5 1.5 0 0 1 4.5 4h5L12 7h7.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V7Z"/><path d="M3.5 9h17"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.5M3.5 12h.5M3.5 18h.5"/>',
  notes:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7m-7 4h7m-7 4h4"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 7 9 7 9-7"/>',
  desktop:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  back:'<path d="m14.5 5-7 7 7 7"/>',
  next:'<path d="m9.5 5 7 7-7 7"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  star:'<path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2-4.5-4.4 6.3-.9Z"/>',
  calculator:'<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M8 6.5h8M8 10.5h1.5m2.5 0h1.5m2.5 0H16M8 14h1.5m2.5 0h1.5m2.5 0H16M8 17.5h1.5m2.5 0H16"/>',
  terminal:'<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m6.5 9.5 3.5 2.5-3.5 2.5m5.5.5h5"/>',
  lab:'<path d="M9.5 3.5h5M10.5 3.5v4.8L5.6 16.8A2.2 2.2 0 0 0 7.5 20h9a2.2 2.2 0 0 0 1.9-3.2l-4.9-8.5V3.5"/><path d="M7.5 14.5h9"/>',
  chart:'<path d="M4 19V5m0 14h16"/><path d="m8 15 3.5-4 3 2.5L19 8"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  compass:'<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5" fill="currentColor" stroke="none"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  external:'<path d="M14 4h6v6M10 14 20 4"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  bluetooth:'<path d="m6.5 7 11 10-5.5 4.5V2.5L17.5 7l-11 10"/>',
  airdrop:'<path d="M6.8 17.8a7.5 7.5 0 1 1 10.4 0M9.4 15.3a4 4 0 1 1 5.2 0"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  sparkles:'<path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
  sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
  fullscreen:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
  wallpaper:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15.5-5-4.5-6.5 6.5-2.5-2.2L3 19"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.1-2.5 3.7"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2M3 12h18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  refresh:'<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
  sidebar:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M5.5 8h1.5M5.5 11.5h1.5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".8" fill="currentColor" stroke="none"/>',
  send:'<path d="m21 3-9.5 18-2.5-7L2 11.5 21 3Z"/><path d="M21 3 9 14"/>'
};

function symbol(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (lineArt[name] || '') + '</svg>';
}

let artCounter = 0;
function artwork(name) {
  const id = 'art' + (++artCounter);
  const grad = (key, ...colors) => '<linearGradient id="' + id + key + '" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">' + colors.map((c, i) => '<stop offset="' + (i / Math.max(1, colors.length - 1)) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
  const rgrad = (key, ...colors) => '<radialGradient id="' + id + key + '" cx="50%" cy="45%" r="55%">' + colors.map((c, i) => '<stop offset="' + (i / Math.max(1, colors.length - 1)) + '" stop-color="' + c + '"/>').join('') + '</radialGradient>';
  const fill = k => 'url(#' + id + k + ')';
  const tile = (g, stroke = 'rgba(255,255,255,.42)') => '<rect x="4" y="4" width="56" height="56" rx="13.5" fill="' + fill(g) + '" stroke="' + stroke + '" stroke-width="1"/>';
  let defs = '', shape = '';

  if (name === 'folder' || name.startsWith('folder-')) {
    defs = grad('back', '#63c5ff', '#2c8ae6') + grad('front', '#96dcff', '#5bb8fb', '#3697ef') + grad('rim', '#c7ecff', '#5cb6f8');
    let emblem = '';
    if (name === 'folder-services') {
      emblem = '<g fill="#1c68b8" opacity=".46"><rect x="22" y="29" width="8.5" height="8.5" rx="2"/><rect x="33.5" y="29" width="8.5" height="8.5" rx="2"/><rect x="22" y="40" width="8.5" height="8.5" rx="2"/><rect x="33.5" y="40" width="8.5" height="8.5" rx="2"/></g>';
    } else if (name === 'folder-projects') {
      emblem = '<g fill="none" stroke="#1c68b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><path d="M22 46l5.5-5.5 4.2 3.8 6.8-7.8L43 41"/><rect x="20" y="29" width="24" height="18" rx="3"/></g>';
    } else if (name === 'folder-cases') {
      emblem = '<g fill="#1c68b8" opacity=".48"><rect x="21" y="39" width="5" height="8" rx="1.5"/><rect x="29.5" y="34" width="5" height="13" rx="1.5"/><rect x="38" y="29" width="5" height="18" rx="1.5"/></g>';
    } else if (name === 'folder-playbooks') {
      emblem = '<g fill="none" stroke="#1c68b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><path d="M32 31v16"/><path d="M21 30c3.5 0 7.5 1.2 11 3.2 3.5-2 7.5-3.2 11-3.2v15c-3.5 0-7.5 1-11 3-3.5-2-7.5-3-11-3V30Z"/></g>';
    }
    shape =
      '<path d="M4 16.5Q4 10 10.5 10h11.2c2.5 0 3.8.9 5.5 2.5s2.8 2 5.3 2H53.5Q60 14.5 60 21v26.5Q60 54 53.5 54h-43Q4 54 4 47.5Z" fill="' + fill('back') + '"/>'
      + '<rect x="7.5" y="18" width="49" height="12" rx="3.5" fill="#f2f7ff" opacity=".92"/>'
      + '<path d="M4 24.5q0-5 5.5-5h45q5.5 0 5.5 5v23Q60 54 53.5 54h-43Q4 54 4 47.5Z" fill="' + fill('front') + '" stroke="' + fill('rim') + '" stroke-width=".9"/>'
      + '<path d="M5 23.5h54" stroke="#ffffff" stroke-opacity=".45" stroke-width="1"/>'
      + emblem;
  } else if (name === 'document' || name === 'pdf' || name === 'sheet') {
    const isPdf = name === 'pdf', isSheet = name === 'sheet';
    const badgeColor = isPdf ? '#e53935' : isSheet ? '#10b981' : '#2563eb';
    const badgeText = isPdf ? 'PDF' : isSheet ? 'CSV' : 'TXT';
    defs = grad('doc', '#ffffff', '#f3f4f6', '#e2e5ea') + grad('fold', '#e5e7eb', '#cbd5e1');
    shape =
      '<path d="M12 4h27l13 13v41a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3Z" fill="' + fill('doc') + '" stroke="#c7ccd4" stroke-width="1"/>'
      + '<path d="M39 4v10a3 3 0 0 0 3 3h10Z" fill="' + fill('fold') + '"/>'
      + '<g stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"><path d="M19 23h16m-16 6h26m-26 5.5h22m-22 5.5h26"/></g>'
      + '<rect x="17" y="45" width="30" height="10.5" rx="3" fill="' + badgeColor + '"/>'
      + '<text x="32" y="53" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="7.5" font-weight="800" letter-spacing=".5" fill="#ffffff">' + badgeText + '</text>';
  } else if (name === 'contact') {
    defs = grad('card', '#f5ede0', '#dfd0bb', '#bfa98f');
    shape =
      '<rect x="7" y="6" width="49" height="52" rx="7" fill="' + fill('card') + '" stroke="#e8dccb" stroke-width="1"/>'
      + '<path d="M47 7v50" stroke="#a6937d" stroke-width="1.2"/>'
      + '<path d="M48.5 12h6v10h-6m0 3h6v10h-6m0 3h6v10h-6" fill="#fcf7ee" opacity=".82"/>'
      + '<circle cx="28" cy="24" r="6.2" fill="#826f5d"/><path d="M15.5 44c1-13 24-13 25 0Z" fill="#826f5d"/>';
  } else if (name === 'finder') {
    defs = grad('base', '#59d2ff', '#0b7af6') + grad('face', '#ffffff', '#cde8ff');
    shape =
      tile('base')
      + '<path d="M33.5 4H46.5Q60 4 60 17.5v29Q60 60 46.5 60H30.5c0-9 .9-14 2.2-19.5h-6.2c.4-14 3.8-27.5 7-36.5Z" fill="' + fill('face') + '"/>'
      + '<g fill="none" stroke="#14324c" stroke-width="2.7" stroke-linecap="round">'
      + '<path d="M19.5 22.5v4.8m24.5-4.8v4.8M17.5 39.5q14.5 12.5 29.5-1.5"/>'
      + '</g>';
  } else if (name === 'services') {
    defs = grad('base', '#f8fafc', '#dce2ee');
    shape = tile('base', 'rgba(255,255,255,.75)');
    const colors = ['#ff5f56', '#ffbd2e', '#27c93f', '#38bdf8', '#2563eb', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
    shape += colors.map((c, i) => '<rect x="' + (12 + (i % 3) * 14.2) + '" y="' + (12 + Math.floor(i / 3) * 14.2) + '" width="11.6" height="11.6" rx="3.4" fill="' + c + '" stroke="#ffffff" stroke-opacity=".45" stroke-width=".7"/>').join('');
  } else if (name === 'projects') {
    defs = grad('base', '#ffffff', '#ededf0');
    shape = tile('base', 'rgba(255,255,255,.85)');
    const colors = ['#ff9f0a', '#ffd60a', '#64d23c', '#30d158', '#32ade6', '#5e5ce6', '#bf5af2', '#ff375f'];
    shape += colors.map((c, i) => '<ellipse cx="32" cy="19.5" rx="7" ry="12.2" transform="rotate(' + (i * 45) + ' 32 32)" fill="' + c + '" opacity=".88"/>').join('');
  } else if (name === 'cases') {
    defs = grad('base', '#1b2236', '#0e1320') + grad('line', '#34d399', '#22d3ee');
    shape =
      tile('base', 'rgba(255,255,255,.25)')
      + '<g fill="#ffffff" opacity=".12"><path d="M12 22h40M12 34h40M12 46h40"/></g>'
      + '<rect x="14" y="38" width="7" height="12" rx="2.2" fill="#38bdf8" opacity=".88"/>'
      + '<rect x="24" y="30" width="7" height="20" rx="2.2" fill="#60a5fa" opacity=".92"/>'
      + '<rect x="34" y="24" width="7" height="26" rx="2.2" fill="#34d399"/>'
      + '<rect x="44" y="16" width="7" height="34" rx="2.2" fill="#fbbf24"/>'
      + '<path d="M14 33 27 25l10 3 13-13" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  } else if (name === 'playbooks') {
    defs = grad('base', '#ff941f', '#ff5714');
    shape =
      tile('base', 'rgba(255,255,255,.45)')
      + '<path d="M14 19.5c5.5 0 12 1.8 18 5.2 6-3.4 12.5-5.2 18-5.2v24.5c-5.5 0-12 1.5-18 4.8-6-3.3-12.5-4.8-18-4.8V19.5Z" fill="#ffffff" opacity=".96"/>'
      + '<path d="M32 24.7v24.1" stroke="#f97316" stroke-width="1.8" stroke-linecap="round"/>'
      + '<g stroke="#fed7aa" stroke-width="1.6" stroke-linecap="round"><path d="M18.5 27h9m-9 5.5h8.5m-8.5 5.5h7M36.5 27h9m-9 5.5h8.5m-8.5 5.5h7"/></g>';
  } else if (name === 'notes') {
    defs = grad('base', '#ffffff', '#efeee9') + grad('yellow', '#ffe14d', '#f5b800');
    shape =
      tile('base', 'rgba(255,255,255,.7)')
      + '<path d="M4 17.5Q4 4 17.5 4h29Q60 4 60 17.5V21H4Z" fill="' + fill('yellow') + '"/>'
      + '<path d="M6 24.5h52" stroke="#b39b66" opacity=".6" stroke-width="1.2" stroke-dasharray="1.5 2"/>'
      + '<path d="M9 33h46M9 42h46M9 51h36" stroke="#d1d5db" stroke-width="1.4"/>';
  } else if (name === 'contact-app') {
    defs = grad('base', '#36adff', '#0b66f5');
    shape =
      tile('base')
      + '<rect x="10.5" y="18.5" width="43" height="29" rx="4.5" fill="#ffffff"/>'
      + '<path d="m11.5 20.5 17.8 14q2.7 2 5.4 0l17.8-14M12 45.5l12.5-12.5m15 0L52 45.5" stroke="#2c92f2" stroke-width="1.7" fill="none" stroke-linecap="round"/>';
  } else if (name === 'settings') {
    defs = grad('base', '#ebedf2', '#a8acb6') + grad('ring', '#585c66', '#2e3138');
    shape =
      tile('base', 'rgba(255,255,255,.65)')
      + '<circle cx="32" cy="32" r="21" fill="' + fill('ring') + '" stroke="#f4f5f7" stroke-width="1.2"/>'
      + '<circle cx="32" cy="32" r="16.2" fill="none" stroke="#c3c6ce" stroke-width="6.5" stroke-dasharray="2.6 2.4"/>'
      + '<circle cx="32" cy="32" r="10.2" fill="#70747e" stroke="#e4e6eb" stroke-width="3.2"/>'
      + '<circle cx="32" cy="32" r="5.5" fill="#2f3239"/>';
  } else if (name === 'estimator') {
    defs = grad('base', '#47484e', '#26272b') + grad('screen', '#1e2024', '#121316') + grad('orange', '#ffac2b', '#ff8e00');
    shape =
      tile('base', 'rgba(255,255,255,.32)')
      + '<rect x="11" y="10.5" width="42" height="12.5" rx="4" fill="' + fill('screen') + '" stroke="rgba(255,255,255,.15)"/>'
      + '<text x="48" y="19.5" text-anchor="end" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="9" font-weight="600" fill="#f8fafc">$4.5k</text>'
      + '<circle cx="16.5" cy="30" r="3.9" fill="#6b6e76"/><circle cx="26.5" cy="30" r="3.9" fill="#6b6e76"/><circle cx="36.5" cy="30" r="3.9" fill="#6b6e76"/>'
      + '<circle cx="16.5" cy="40" r="3.9" fill="#6b6e76"/><circle cx="26.5" cy="40" r="3.9" fill="#6b6e76"/><circle cx="36.5" cy="40" r="3.9" fill="#6b6e76"/>'
      + '<rect x="12.6" y="46.2" width="17.8" height="7.6" rx="3.8" fill="#6b6e76"/><circle cx="36.5" cy="50" r="3.9" fill="#6b6e76"/>'
      + '<rect x="43" y="26" width="8.5" height="28" rx="4.25" fill="' + fill('orange') + '" stroke="rgba(255,255,255,.35)" stroke-width=".7"/>'
      + '<path d="M45.5 39h3.5M45.5 42h3.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>';
  } else if (name === 'terminal') {
    /* Authentic macOS Terminal icon: silver-gray metallic bezel + pure black terminal interior + white >_ prompt */
    defs = grad('bezel', '#e7e9ee', '#9ea3ad') + grad('inner', '#222429', '#090a0d');
    shape =
      tile('bezel', 'rgba(255,255,255,.65)')
      + '<rect x="8.5" y="8.5" width="47" height="47" rx="9" fill="' + fill('inner') + '" stroke="#525661" stroke-width="1.2"/>'
      + '<path d="M10 10.5Q32 14 54 10.5" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1.5"/>'
      + '<path d="m16.5 20.5 7 5.2-7 5.2" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<rect x="26.5" y="29" width="11" height="2.8" rx="1.4" fill="#f8fafc"/>';
  } else if (name === 'portal' || name === 'site') {
    /* Authentic macOS Safari-inspired compass icon */
    defs = grad('base', '#ffffff', '#e9edf5') + rgrad('dial', '#54c8ff', '#1b85fa', '#0c5ce6');
    shape =
      tile('base', 'rgba(255,255,255,.8)')
      + '<circle cx="32" cy="32" r="22" fill="' + fill('dial') + '"/>'
      + '<circle cx="32" cy="32" r="19" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1" stroke-dasharray="1.2 3.2"/>'
      + '<polygon points="44,20 35,35 20,44 29,29" fill="#ffffff"/>'
      + '<polygon points="44,20 35,35 29,29" fill="#ff3b30"/>'
      + '<circle cx="32" cy="32" r="2.2" fill="#e2e8f0"/>';
  } else if (name === 'webloc') {
    defs = grad('doc', '#ffffff', '#f3f4f6', '#e2e5ea') + grad('fold', '#e5e7eb', '#cbd5e1') + rgrad('dial', '#54c8ff', '#1b85fa', '#0c5ce6');
    shape =
      '<path d="M12 4h27l13 13v41a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3Z" fill="' + fill('doc') + '" stroke="#c7ccd4" stroke-width="1"/>'
      + '<path d="M39 4v10a3 3 0 0 0 3 3h10Z" fill="' + fill('fold') + '"/>'
      + '<circle cx="32" cy="36" r="11" fill="' + fill('dial') + '"/>'
      + '<polygon points="38,30 33.5,37.5 26,42 30.5,34.5" fill="#ffffff"/>'
      + '<polygon points="38,30 33.5,37.5 30.5,34.5" fill="#ff3b30"/>';
  } else if (name === 'imgfile') {
    defs = grad('doc', '#ffffff', '#eef2f6') + grad('sky', '#38bdf8', '#2563eb');
    shape =
      '<rect x="10" y="6" width="44" height="52" rx="4" fill="' + fill('doc') + '" stroke="#cbd5e1" stroke-width="1.2"/>'
      + '<rect x="14" y="10" width="36" height="32" rx="2" fill="' + fill('sky') + '"/>'
      + '<circle cx="24" cy="20" r="3.5" fill="#fde047"/>'
      + '<path d="M14 38l10-9 7 6 6-5 13 10v2H14Z" fill="#0f172a" opacity=".55"/>'
      + '<text x="32" y="52" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="7" font-weight="700" fill="#475569">WEBP</text>';
  } else if (name === 'editor') {
    defs = grad('base', '#2b2d30', '#1b1d20');
    shape =
      tile('base', 'rgba(255,255,255,.22)')
      + '<g stroke-linecap="round" stroke-width="2.4">'
      + '<path d="M15 20h14" stroke="#f472b6"/><path d="M33 20h12" stroke="#94a3b8"/>'
      + '<path d="M18 28h18" stroke="#a3e635"/><path d="M39 28h10" stroke="#38bdf8"/>'
      + '<path d="M15 36h10" stroke="#38bdf8"/><path d="M29 36h17" stroke="#e2e8f0"/>'
      + '<path d="M18 44h22" stroke="#fbbf24"/>'
      + '</g>';
  } else if (name === 'about') {
    defs = grad('base', '#4f46e5', '#1d4ed8');
    shape =
      tile('base', 'rgba(255,255,255,.5)')
      + '<circle cx="32" cy="24" r="7.5" fill="#ffffff" opacity=".95"/>'
      + '<path d="M17 48c1.5-12 28.5-12 30 0Z" fill="#ffffff" opacity=".95"/>';
  } else if (name === 'lab') {
    defs = grad('base', '#262344', '#0e1324') + grad('pane1', '#38bdf8', '#60a5fa') + grad('pane2', '#34d399', '#22d3ee') + grad('pane3', '#c084fc', '#818cf8');
    shape =
      tile('base')
      + '<rect x="13" y="13" width="23" height="23" rx="7" fill="' + fill('pane3') + '" fill-opacity=".66" stroke="#fff" stroke-opacity=".48"/>'
      + '<rect x="20.5" y="20.5" width="23" height="23" rx="7" fill="' + fill('pane1') + '" fill-opacity=".72" stroke="#fff" stroke-opacity=".62"/>'
      + '<rect x="28" y="28" width="23" height="23" rx="7" fill="' + fill('pane2') + '" fill-opacity=".82" stroke="#fff" stroke-opacity=".78"/>';
  }

  return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>' + defs + '</defs>' + shape + '</svg>';
}
