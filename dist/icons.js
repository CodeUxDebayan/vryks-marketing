const lineArt = {
  apple:'<path fill="currentColor" stroke="none" d="M17.8 12.7c0-2.4 1.9-3.6 2-3.7-1.1-1.6-2.7-1.8-3.3-1.8-1.4-.2-2.8.8-3.5.8-.8 0-1.9-.8-3.2-.8-1.6 0-3.2.9-4 2.3-1.7 2.9-.4 7.4 1.2 9.7.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3.1.7s2.1-1.1 2.9-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.4-1-2.4-3.9ZM15.6 5.6c.7-.8 1.2-2 1.1-3.1-1 .1-2.3.6-3 1.4-.7.7-1.3 1.9-1.1 3 1.1.1 2.3-.5 3-1.3Z"/>',
  moon:'<path d="M20.4 14.1A8.6 8.6 0 0 1 9.9 3.6a8.6 8.6 0 1 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',
  wifi:'<path d="M2.5 8.8a14.5 14.5 0 0 1 19 0M5.8 12.3a9.8 9.8 0 0 1 12.4 0M9.1 15.8a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19.2" r="1.15" fill="currentColor" stroke="none"/>',
  'wifi-off':'<path d="M2 2l20 20M8.5 5.4a14.5 14.5 0 0 1 13 3.4M2.5 8.8a14.5 14.5 0 0 1 3-2.2m.3 5.7a9.8 9.8 0 0 1 7.4-2.8m3.4 1.3c.6.4 1.1.9 1.6 1.5M9.1 15.8a4.6 4.6 0 0 1 5.8 0"/><circle cx="12" cy="19.2" r="1.15" fill="currentColor" stroke="none"/>',
  volume:'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="M15.4 8.4a5.2 5.2 0 0 1 0 7.2M18.3 5.7a9.1 9.1 0 0 1 0 12.6"/>',
  'volume-low':'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="M15.4 8.4a5.2 5.2 0 0 1 0 7.2"/>',
  'volume-mute':'<path d="M11 5L6 9H2.8a.8.8 0 0 0-.8.8v4.4c0 .44.36.8.8.8H6l5 4V5Z" fill="currentColor" stroke="none"/><path d="m16 9.5 5 5m0-5-5 5"/>',
  battery:'<rect x="1" y="6.5" width="18.5" height="11" rx="2.7"/><path d="M22 10v4" stroke-width="2"/><rect x="3.2" y="8.7" width="14" height="6.6" rx="1.2" fill="currentColor" stroke="none"/>',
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
  share:'<path d="M12 15V3.5M8 7l4-4 4 4"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/>',
  tabs:'<rect x="8.5" y="8.5" width="12" height="12" rx="3"/><path d="M15.5 5.600A2 2 0 0 0 13.500 3.500h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2.100 2"/>',
  'chevron-down':'<path d="m5 8.5 7 7 7-7"/>',
  'page-menu':'<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
  reload:'<path d="M19.5 12.500a7.500 7.500 0 1 1-7.500-7.500h4"/><path d="m13 1.500 3.500 3.500L13 8.500"/>',
  close:'<path d="M7 7l10 10M17 7 7 17"/>',
  send:'<path d="m21 3-9.5 18-2.5-7L2 11.5 21 3Z"/><path d="M21 3 9 14"/>'
};

function symbol(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (lineArt[name] || '') + '</svg>';
}

// App icons: original artwork drawn for this site
const appIcons = {
  site: 'browser', portal: 'browser', finder: 'files', cases: 'work', services: 'services', notes: 'notes', editor: 'editor',
  preview: 'preview', estimator: 'calculator', about: 'contacts', contact: 'contacts', terminal: 'terminal', lab: 'lab',
  'contact-app': 'mail', settings: 'settings'
};

let artCounter = 0;
function artwork(name) {
  if (Object.hasOwn(appIcons, name)) return '<img class="app-icon" src="assets/icons/' + appIcons[name] + '.svg" alt="" draggable="false" decoding="async">';
  const id = 'art' + (++artCounter);
  const grad = (key, ...colors) => '<linearGradient id="' + id + key + '" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">' + colors.map((c, i) => '<stop offset="' + (i / Math.max(1, colors.length - 1)) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
  const rgrad = (key, ...colors) => '<radialGradient id="' + id + key + '" cx="50%" cy="45%" r="55%">' + colors.map((c, i) => '<stop offset="' + (i / Math.max(1, colors.length - 1)) + '" stop-color="' + c + '"/>').join('') + '</radialGradient>';
  const fill = k => 'url(#' + id + k + ')';
  let defs = '', shape = '';

  if (name === 'folder' || name.startsWith('folder-')) {
    defs = grad('back', '#79c3ea', '#55a6d6') + grad('front', '#a4dcfa', '#82cbf2', '#68b6e4') + grad('rim', '#d3f0ff', '#7cc4ec');
    let emblem = '';
    if (name === 'folder-services') {
      emblem = '<g fill="#3b86b8" opacity=".46"><rect x="22" y="29" width="8.5" height="8.5" rx="2"/><rect x="33.5" y="29" width="8.5" height="8.5" rx="2"/><rect x="22" y="40" width="8.5" height="8.5" rx="2"/><rect x="33.5" y="40" width="8.5" height="8.5" rx="2"/></g>';
    } else if (name === 'folder-projects') {
      emblem = '<g fill="none" stroke="#3b86b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><path d="M22 46l5.5-5.5 4.2 3.8 6.8-7.8L43 41"/><rect x="20" y="29" width="24" height="18" rx="3"/></g>';
    } else if (name === 'folder-cases') {
      emblem = '<g fill="#3b86b8" opacity=".48"><rect x="21" y="39" width="5" height="8" rx="1.5"/><rect x="29.5" y="34" width="5" height="13" rx="1.5"/><rect x="38" y="29" width="5" height="18" rx="1.5"/></g>';
    } else if (name === 'folder-playbooks') {
      emblem = '<g fill="none" stroke="#3b86b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><path d="M32 31v16"/><path d="M21 30c3.5 0 7.5 1.2 11 3.2 3.5-2 7.5-3.2 11-3.2v15c-3.5 0-7.5 1-11 3-3.5-2-7.5-3-11-3V30Z"/></g>';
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
  }

  return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>' + defs + '</defs>' + shape + '</svg>';
}
