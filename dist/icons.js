const lineArt = {
  apple:'<path fill="currentColor" stroke="none" d="M17.8 12.7c0-2.4 1.9-3.6 2-3.7-1.1-1.6-2.7-1.8-3.3-1.8-1.4-.2-2.8.8-3.5.8-.8 0-1.9-.8-3.2-.8-1.6 0-3.2.9-4 2.3-1.7 2.9-.4 7.4 1.2 9.7.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3.1.7s2.1-1.1 2.9-2.2c.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.4-1-2.4-3.9ZM15.6 5.6c.7-.8 1.2-2 1.1-3.1-1 .1-2.3.6-3 1.4-.7.7-1.3 1.9-1.1 3 1.1.1 2.3-.5 3-1.3Z"/>',
  moon:'<path d="M20.4 14.1A8.6 8.6 0 0 1 9.9 3.6a8.6 8.6 0 1 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',
  wifi:'<path d="M2 8.5a15 15 0 0 1 20 0M5.4 12.1a10 10 0 0 1 13.2 0M9 15.7a4.6 4.6 0 0 1 6 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
  battery:'<rect x="1" y="6.5" width="19" height="11" rx="2.5"/><path d="M22.5 10v4"/><rect x="3.5" y="9" width="14" height="6" rx="1" fill="currentColor" stroke="none"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.9"/><path d="m16 16 5 5"/>',
  controls:'<rect x="2" y="3.5" width="20" height="7" rx="3.5"/><rect x="2" y="14" width="20" height="7" rx="3.5"/><circle cx="7" cy="7" r="2" fill="currentColor"/><circle cx="17" cy="17.5" r="2" fill="currentColor"/>',
  'folder-line':'<path d="M3 7V5.5A1.5 1.5 0 0 1 4.5 4h5L12 7h7.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V7Z"/><path d="M3.5 9h17"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  notes:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7m-7 4h7m-7 4h4"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 7 9 7 9-7"/>',
  desktop:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  back:'<path d="m14.5 5-7 7 7 7"/>',next:'<path d="m9.5 5 7 7-7 7"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  star:'<path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2-4.5-4.4 6.3-.9Z"/>',
  calculator:'<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M8 6.5h8M8 10.5h1.5m2.5 0h1.5m2.5 0H16M8 14h1.5m2.5 0h1.5m2.5 0H16M8 17.5h1.5m2.5 0H16"/>',
  terminal:'<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m6.5 9.5 3.5 2.5-3.5 2.5m5.5.5h5"/>',
  lab:'<path d="M9.5 3.5h5M10.5 3.5v4.8L5.6 16.8A2.2 2.2 0 0 0 7.5 20h9a2.2 2.2 0 0 0 1.9-3.2l-4.9-8.5V3.5"/><path d="M7.5 14.5h9"/>'
};
function symbol(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(lineArt[name]||'')+'</svg>';
}
let artCounter=0;
function artwork(name) {
  const id='art'+(++artCounter);
  const grad=(key,...colors)=>'<linearGradient id="'+id+key+'" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const fill=k=>'url(#'+id+k+')';
  const tile=(g)=>'<rect x="4" y="4" width="56" height="56" rx="13.2" fill="'+fill(g)+'" stroke="white" stroke-opacity=".46" stroke-width="1"/>';
  let defs='',shape='';
  if(name==='folder') {
    defs=grad('back','#647ee9','#465dbf')+grad('front','#a9bdff','#879ffb','#6f8ded')+grad('rim','#c1cfff','#7994ee');
    shape='<path d="M3 17q0-7 7-7h10c3 0 4 1 6 3s3 2 6 2h19q8 0 8 8v24q0 7-7 7H10q-7 0-7-7Z" fill="'+fill('back')+'"/><rect x="8" y="19" width="43" height="26" rx="4" fill="#e5e9fb"/><path d="M4 27q0-5 5-5h43q6 0 7 6l2 19q1 7-6 7H12q-7 0-7-7Z" fill="'+fill('front')+'" stroke="'+fill('rim')+'" stroke-width=".7"/>';
  } else if(name==='document') {
    defs=grad('doc','#fff','#ecece9','#c8c8c6');shape='<path d="M12 3.5h28l12 12v44q0 2-2 2H14q-2 0-2-2Z" fill="'+fill('doc')+'" stroke="#bebfbd"/><path d="M40 4v12h12" fill="#adadad"/><g stroke="#90908e" stroke-width="1.3"><path d="M19 24h25m-25 5h21m-21 5h25m-25 5h21"/></g><text x="31.7" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" font-weight="bold" fill="#717171">TXT</text>';
  } else if(name==='contact') {
    defs=grad('card','#efe5d5','#d5c1a7','#b5a28e');shape='<rect x="6" y="8" width="49" height="49" rx="7" fill="#968a7d"/><rect x="7" y="6" width="48" height="48" rx="7" fill="'+fill('card')+'" stroke="#f0e4d4"/><path d="M47 7v46" stroke="#9f8d78"/><path d="M48 12h7v11h-7m0 2h7v10h-7m0 2h7v10h-7" fill="#f6eddf" opacity=".76"/><circle cx="28" cy="23" r="6" fill="#8a7664"/><path d="M15 42c.7-13 25-13 26 0Z" fill="#8a7664"/>';
  } else if(name==='finder') {
    defs=grad('base','#63d8ff','#0785f9')+grad('face','#fcffff','#c9e7ff');shape=tile('base')+'<path d="M33 4h14q13 0 13 13v30q0 13-13 13H30c0-8 .8-13 2-18h-6c.2-14 3.8-28 7-38Z" fill="'+fill('face')+'"/><g fill="none" stroke="#173b55" stroke-width="2.5" stroke-linecap="round"><path d="M18.5 23v4m24-4v4M17 40q15 13 31-2"/></g>';
  } else if(name==='services') {
    defs=grad('base','#353746','#171722');shape=tile('base');const colors=['#fc685b','#ffbb43','#7bc857','#68c4fb','#5385f1','#ac82e8','#ee92bc','#5bc6a4','#f6eee7'];shape+=colors.map((c,i)=>'<rect x="'+(12+(i%3)*14)+'" y="'+(12+Math.floor(i/3)*14)+'" width="11.2" height="11.2" rx="3.5" fill="'+c+'" stroke="#fff" stroke-opacity=".28"/>').join('');
  } else if(name==='projects') {
    defs=grad('base','#fff','#eae9e8');shape=tile('base');const colors=['#ffb000','#ffd108','#8fc736','#26b89d','#319ae9','#8061ce','#f15b95','#ff7846'];shape+=colors.map((c,i)=>'<ellipse cx="32" cy="20.5" rx="7.4" ry="11.8" transform="rotate('+i*45+' 32 32)" fill="'+c+'" opacity=".87"/>').join('');
  } else if(name==='notes') {
    defs=grad('base','#fff','#e6e3d9')+grad('yellow','#ffdf61','#ffc322');shape=tile('base')+'<path d="M4 17q0-13 13-13h30q13 0 13 13v4H4Z" fill="'+fill('yellow')+'"/><path d="M6 23h52" stroke="#ac976b" opacity=".56" stroke-dasharray="1.3 1.6"/><path d="M9 31h46M9 40h46M9 49h46" stroke="#c8c6c2"/>';
  } else if(name==='contact-app') {
    defs=grad('base','#1675f8','#23bff7');shape=tile('base')+'<rect x="10.5" y="18.5" width="43" height="30" rx="4" fill="#fff"/><path d="m11.5 20 17.8 14.1q2.7 2.2 5.4 0L52.5 20m-41 26 13-13m15 0 13 13" stroke="#319ff4" stroke-width="1.5" fill="none"/>';
  } else if(name==='settings') {
    defs=grad('base','#eeeef1','#9d9fa6');shape=tile('base')+'<circle cx="32" cy="32" r="22" fill="#45474e" stroke="#f1f1f3"/><circle cx="32" cy="32" r="17" fill="none" stroke="#b7b8bd" stroke-width="7" stroke-dasharray="2.5 2.2"/><circle cx="32" cy="32" r="11" fill="#6e7077" stroke="#d9d9dd" stroke-width="4"/><circle cx="32" cy="32" r="6.5" fill="#3e4148"/>';
  } else if(name==='estimator') {
    defs=grad('base','#282d3d','#12151f')+grad('screen','#111827','#0b101b')+grad('eq','#22d3ee','#34d399');
    shape=tile('base')
      +'<rect x="12" y="11" width="40" height="12" rx="4" fill="'+fill('screen')+'" stroke="#fff" stroke-opacity=".16"/>'
      +'<path d="M36 17h11" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>'
      +'<circle cx="17" cy="31" r="4" fill="#52586a"/><circle cx="27" cy="31" r="4" fill="#52586a"/><circle cx="37" cy="31" r="4" fill="#52586a"/>'
      +'<circle cx="17" cy="41" r="4" fill="#52586a"/><circle cx="27" cy="41" r="4" fill="#52586a"/><circle cx="37" cy="41" r="4" fill="#52586a"/>'
      +'<rect x="13" y="47" width="18" height="7" rx="3.5" fill="#52586a"/><circle cx="37" cy="50.5" r="3.5" fill="#52586a"/>'
      +'<rect x="44" y="27" width="8" height="27" rx="4" fill="'+fill('eq')+'" stroke="#fff" stroke-opacity=".4"/>';
  } else if(name==='terminal') {
    defs=grad('base','#2d313d','#111319')+grad('inner','#151821','#080a0f')+grad('prompt','#22d3ee','#34d399');
    shape=tile('base')+'<rect x="8.5" y="9" width="47" height="46" rx="9" fill="'+fill('inner')+'" stroke="#fff" stroke-opacity=".16"/>'
      +'<path d="m17 24 8 6.5-8 6.5" fill="none" stroke="'+fill('prompt')+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
      +'<rect x="29" y="34" width="14" height="3.2" rx="1.6" fill="#e2e8f0" opacity=".9"/>'
      +'<circle cx="15" cy="14.5" r="1.6" fill="#ff5f57"/><circle cx="20.5" cy="14.5" r="1.6" fill="#febc2e"/><circle cx="26" cy="14.5" r="1.6" fill="#28c840"/>';
  } else if(name==='portal') {
    defs=grad('base','#154863','#0c192b')+grad('glow','#22d3ee','#34d399')+grad('glass','#ffffff','#b7f7eb')+'<clipPath id="'+id+'clip"><rect x="4" y="4" width="56" height="56" rx="13.2"/></clipPath>';
    shape=tile('base')
      +'<g clip-path="url(#'+id+'clip)"><circle cx="22" cy="16" r="18" fill="'+fill('glow')+'" opacity=".22"/></g>'
      +'<rect x="11" y="14" width="42" height="36" rx="9" fill="'+fill('glass')+'" fill-opacity=".14" stroke="#7dd3fc" stroke-opacity=".55" stroke-width="1.2"/>'
      +'<circle cx="32" cy="27" r="6.2" fill="'+fill('glow')+'"/>'
      +'<path d="M20 43.5c1.4-6.8 22.6-6.8 24 0Z" fill="'+fill('glow')+'" opacity=".92"/>';
  } else if(name==='lab') {
    defs=grad('base','#1f1d38','#0b101d')+grad('pane1','#22d3ee','#60a5fa')+grad('pane2','#34d399','#22d3ee')+grad('pane3','#c084fc','#60a5fa');
    shape=tile('base')
      +'<rect x="13" y="13" width="24" height="24" rx="7" fill="'+fill('pane3')+'" fill-opacity=".62" stroke="#fff" stroke-opacity=".45"/>'
      +'<rect x="20" y="20" width="24" height="24" rx="7" fill="'+fill('pane1')+'" fill-opacity=".68" stroke="#fff" stroke-opacity=".6"/>'
      +'<rect x="27" y="27" width="24" height="24" rx="7" fill="'+fill('pane2')+'" fill-opacity=".78" stroke="#fff" stroke-opacity=".75"/>';
  }
  return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs>'+defs+'</defs>'+shape+'</svg>';
}
