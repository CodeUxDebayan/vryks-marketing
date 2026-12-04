const services = {
  strategy:{name:'Marketing strategy',tag:'Positioning & campaign planning',copy:'Before buying a placement or writing a headline, we work out who needs to hear from you, what they care about and what you want them to do next.',files:['Audience and competitive research','Positioning, message hierarchy and campaign brief','A channel plan tied to a commercial objective']},
  paid:{name:'Paid media',tag:'Meta Ads & Google Ads',copy:'Reach people while they are discovering a category or actively searching for a solution. We pair audience and keyword choices with creative that makes the offer clear.',files:['Audience, keyword and offer planning','Campaign creative and landing-page direction','Test plans and reporting against agreed measures']},
  social:{name:'Social, content & creators',tag:'Editorial direction & partnerships',copy:'Give people a reason to follow your brand between launches. We shape a publishing rhythm around the questions, stories and formats your audience comes back for.',files:['Content pillars and an editorial calendar','Platform-specific copy and creative briefs','Creator selection and partnership direction']},
  seo:{name:'Search & SEO',tag:'Organic discovery',copy:'Turn the language your customers search for into pages that answer their questions. We connect search intent with site structure, useful content and a clear next step.',files:['Search intent and keyword mapping','On-page structure, titles and internal links','Editorial briefs for priority search topics']},
  email:{name:'Email marketing',tag:'Campaigns & customer journeys',copy:'A first-time subscriber and a returning customer need different messages. We plan email around those moments, from the introduction to the next purchase.',files:['Audience segments and lifecycle planning','Welcome sequences and campaign copy','An email calendar aligned with launches and offers']},
  pr:{name:'PR & personal branding',tag:'Founder voice & media outreach',copy:'Make the people behind the business easier to understand and remember. We find the stories a founder can speak to with authority and give each story a fitting outlet.',files:['Founder positioning and voice guidelines','Editorial angles, pitches and press materials','A publishing plan for founder-led content']}
};
const projects = {
  realtrip:{name:'Realtrip',image:'realtrip.webp',url:'https://realtrip.in',tag:'Travel platform',copy:'A travel product needs to turn curiosity into a plan. VRYKS worked across product strategy, user experience and web development for Realtrip.',files:['Product strategy','User experience design','Web development']},
  amata:{name:'Amata Jute Tea',image:'amata.webp',url:'https://amatajutetea.com',tag:'Consumer brand',copy:'Amata brings jute tea to the shelf and the screen. The studio’s work spans brand identity, packaging and e-commerce, giving shoppers a consistent way to recognise the product.',files:['Brand identity','Packaging design','E-commerce and web']},
  vivi:{name:'Tales by Vivi',image:'vivi.webp',url:'https://talesbyvivi.com',tag:'Creative portfolio',copy:'A portfolio gives a creative practice a home of its own. VRYKS shaped the visual identity and website for Tales by Vivi, bringing its work together in one place.',files:['Visual identity','Creative portfolio','Web design and development']},
  ishan:{name:'Ishan Mitra',url:'https://ishan.vryks.com',tag:'Personal brand',copy:'A personal brand starts with a clear point of view. VRYKS brought identity, content and web design together in Ishan Mitra’s portfolio.',files:['Personal branding','Portfolio and content','Web design']},
  misus:{name:'Misus Refactories',url:'https://misus-refactories-psi.vercel.app/',tag:'Industrial software',copy:'For Misus Refactories, the work centred on how people use an industrial software product. VRYKS worked across SaaS engineering and user experience.',files:['SaaS engineering','User experience design']}
};
const apps={
  finder:{label:'Finder',icon:'desktop',art:'finder'},services:{label:'Services',icon:'grid',art:'services'},
  projects:{label:'Projects',icon:'folder-line',art:'projects'},notes:{label:'Studio Notes',icon:'notes',art:'notes'},
  estimator:{label:'Estimator',icon:'calculator',art:'estimator'},terminal:{label:'Terminal',icon:'terminal',art:'terminal'},
  portal:{label:'Client Portal',icon:'user',art:'portal'},lab:{label:'Glass Lab',icon:'lab',art:'lab'},
  contact:{label:'Contact',icon:'mail',art:'contact-app'},settings:{label:'Appearance',icon:'controls',art:'settings'}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const deliverables=[
  {id:'brand',name:'Brand Identity',desc:'Visual system, typography & guidelines',price:4500,weeks:2},
  {id:'web',name:'Web & Motion',desc:'Interactive site, design & front-end build',price:6500,weeks:3},
  {id:'paid',name:'Paid Media',desc:'Meta & Google campaign setup and creative',price:3200,weeks:1},
  {id:'seo',name:'SEO & Content',desc:'Keyword architecture & editorial briefs',price:2800,weeks:2},
  {id:'ui',name:'Product UI',desc:'App flows, components & design system',price:5500,weeks:2}
];
const paces=[
  {id:'standard',label:'Standard 4–6w',mult:1,timeline:'4–6 weeks'},
  {id:'sprint',label:'Sprint 2w',mult:1.35,timeline:'2 weeks (accelerated)'},
  {id:'retainer',label:'Monthly Retainer',mult:.65,timeline:'Ongoing monthly'}
];
const estState={selected:new Set(['brand','web']),pace:'standard'};
const termChips=['help','services','projects','theme dark','theme light','music','login','estimator','clear'];
const termLogs=[{cls:'term-accent',text:'vryks-sh v2.4 — Studio shell ready. Type "help" or click a chip.'}];
const termHistory=[];let termHistIdx=-1;
const headings=(title,description)=>'<h2>'+title+'</h2><p>'+description+'</p>';
const cta=(id,label)=>'<button data-app="'+id+'" class="action-button">'+label+'</button>';
function entry(id,name,desc,art='folder'){
  return '<button class="entry" data-app="'+id+'"><i class="mini-art">'+artwork(art)+'</i><span><strong>'+name+'</strong><small>'+desc+'</small></span><i>'+symbol('next')+'</i></button>';
}
function detail(group,key,item){
  const isProject=group==='projects',route=group+'/'+key,starred=isStarred(route);
  return '<button class="back-link" data-app="'+group+'"><i>'+symbol('back')+'</i>'+apps[group].label+'</button>'
    +'<div class="detail-head"><h2>'+item.name+'</h2><button type="button" class="star-btn" data-star="'+route+'" aria-pressed="'+starred+'" aria-label="'+(starred?'Remove from Client Portal':'Star to Client Portal')+'"><i>'+symbol('star')+'</i><span>'+(starred?'Starred':'Star')+'</span></button></div>'
    +'<p>'+item.copy+'</p>'+(item.image?'<img class="project-img project-'+key+'" src="assets/'+item.image+'" alt="'+item.name+' project preview">':'')+'<h3>'+(isProject?'Project scope':'What we can build with you')+'</h3><ul class="detail-list">'+item.files.map(v=>'<li>'+v+'</li>').join('')+'</ul>'+cta('contact',isProject?'Discuss a project like this':'Brief the studio')+(isProject?'<a class="visit-project" href="'+item.url+'" target="_blank" rel="noopener noreferrer">Visit project website</a>':'');
}
function calcEstimate(){
  const picked=deliverables.filter(d=>estState.selected.has(d.id));
  const pace=paces.find(p=>p.id===estState.pace)||paces[0];
  const base=picked.reduce((s,d)=>s+d.price,0);
  const low=Math.round((base*pace.mult)/100)*100;
  const high=Math.round((low*1.28)/100)*100;
  const wks=picked.reduce((s,d)=>s+d.weeks,0);
  const timeline=pace.id==='standard'?(picked.length?Math.max(3,wks-1)+'–'+Math.max(4,wks+1)+' weeks':'Select deliverables'):pace.timeline;
  const fmt=n=>'$'+n.toLocaleString('en-US');
  const range=picked.length?fmt(low)+' – '+fmt(high)+(pace.id==='retainer'?' / mo':''):'$0';
  return {picked,pace,range,timeline};
}
function estimatorView(){
  const {picked,range,timeline}=calcEstimate();
  return headings('Scope Estimator','Toggle deliverables and delivery pace to estimate budget and timeline.')
    +'<div class="estimator-grid">'
      +'<div class="estimator-list">'
        +deliverables.map(d=>{
          const on=estState.selected.has(d.id);
          return '<button type="button" class="deliverable-chip" data-est-deliv="'+d.id+'" aria-pressed="'+on+'"><span><strong>'+d.name+'</strong><small>'+d.desc+' · ~$'+d.price.toLocaleString('en-US')+'</small></span><span class="deliverable-check" aria-hidden="true">'+symbol('check')+'</span></button>';
        }).join('')
      +'</div>'
      +'<div class="estimator-card">'
        +'<div class="estimator-summary">'
          +'<div><small style="color:var(--muted);font-weight:600">Delivery pace</small>'
            +'<div class="pace-group">'+paces.map(p=>'<button type="button" class="pace-btn" data-est-pace="'+p.id+'" aria-pressed="'+(estState.pace===p.id)+'">'+p.label+'</button>').join('')+'</div>'
          +'</div>'
          +'<div><small style="color:var(--muted);font-weight:600">Estimated investment</small><div class="estimator-price" id="est-price">'+range+'</div>'
            +'<div class="estimator-meta"><span class="estimator-pill" id="est-time">'+timeline+'</span><span class="estimator-pill" id="est-count">'+picked.length+' selected</span></div>'
          +'</div>'
          +'<button type="button" class="action-button" data-action="send-scope"'+(picked.length?'':' disabled')+'>Send scope to brief</button>'
        +'</div>'
      +'</div>'
    +'</div>';
}
function terminalView(){
  const user=getUser(),host=(user?user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g,''):'guest')||'guest';
  return headings('Terminal','Interactive vryks-sh studio console.')
    +'<div class="terminal-shell">'
      +'<div class="terminal-chips" role="group" aria-label="Quick commands">'+termChips.map(c=>'<button type="button" class="term-chip" data-term-chip="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</div>'
      +'<div class="terminal-output" id="term-output" aria-live="polite">'+termLogs.map(l=>'<div class="term-line '+esc(l.cls||'')+'">'+esc(l.text)+'</div>').join('')+'</div>'
      +'<form class="terminal-prompt" id="term-form"><label for="term-input" class="sr-only" hidden>Terminal command</label><span>'+esc(host)+'@vryks ~ %</span><input id="term-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type a command (help)…" aria-label="Terminal command"></form>'
    +'</div>';
}
function portalView(){
  const user=getUser(),starred=getStarred();
  const userCard=user
    ?'<div class="info-card portal-user"><div class="portal-user__info"><div class="portal-avatar" aria-hidden="true">'+esc(user.name[0]?.toUpperCase()||'V')+'</div><div><strong>'+esc(user.name)+'</strong><div style="font-size:13px;color:var(--muted)">'+esc(user.email)+'</div><div class="portal-badge"><span class="user-dot" aria-hidden="true"></span>Active · '+esc(user.provider)+'</div></div></div><div class="portal-actions"><button type="button" class="ghost-button" data-action="login">Switch account</button><button type="button" class="ghost-button" data-action="logout">Sign out</button></div></div>'
    :'<div class="info-card portal-user"><div><strong>Sign in to Client Portal</strong><p style="margin:4px 0 0;font-size:13.5px">Sync your project brief, starred studio work, and session preferences.</p></div><button type="button" class="action-button" data-action="login">Sign in</button></div>';
  const starHtml=starred.length
    ?'<div class="list" style="gap:8px">'+starred.map(r=>{
      const [g,k]=r.split('/'),item=(g==='projects'?projects:services)[k];
      return item?'<div class="portal-starred-item"><button type="button" data-app="'+r+'">'+item.name+'<small>'+item.tag+'</small></button><button type="button" class="ghost-button" data-star="'+r+'" aria-label="Remove '+item.name+'">Remove</button></div>':'';
    }).join('')+'</div>'
    :'<p style="margin:0;font-size:14px">No starred projects or services yet. Open any project or service and click <strong>Star</strong>.</p>';
  const briefHtml=(draft.brand||draft.email||draft.brief)
    ?'<p style="margin:0 0 10px;font-size:14px"><strong>Brand:</strong> '+esc(draft.brand||'—')+(draft.email?'<br><strong>Email:</strong> '+esc(draft.email):'')+'<br><strong>Brief:</strong> '+esc(draft.brief||'—')+'</p>'+cta('contact','Edit brief in Contact')
    :'<p style="margin:0 0 10px;font-size:14px">No draft brief saved yet. Use the Estimator or Contact Card to start one.</p>'+cta('estimator','Open Scope Estimator');
  return headings('Client Portal','Your workspace session, starred items, and project brief.')
    +'<div class="portal-grid">'+userCard
      +'<div class="info-card"><h3 style="margin-top:0">Starred projects & services</h3>'+starHtml+'</div>'
      +'<div class="info-card"><h3 style="margin-top:0">Saved draft brief</h3>'+briefHtml+'</div>'
    +'</div>';
}
function labView(){
  const themeNow=document.documentElement.dataset.theme||'dark';
  return headings('Glass Lab','Tune real-time acrylic blur, specular sheen, wallpaper, and studio ambience.')
    +'<div class="lab-grid">'
      +'<div class="info-card lab-control"><div class="lab-head"><label for="lab-blur">Acrylic blur</label><span class="lab-readout" id="lab-blur-val">'+glassState.blur+'px</span></div><input id="lab-blur" class="lab-slider" data-lab="blur" type="range" min="18" max="48" step="1" value="'+glassState.blur+'"><small style="color:var(--muted)">Controls backdrop blur across Finder, Dock, Notch, Spotlight, and Menus.</small></div>'
      +'<div class="info-card lab-control"><div class="lab-head"><label for="lab-sheen">Specular sheen</label><span class="lab-readout" id="lab-sheen-val">'+Math.round(glassState.sheen*100)+'%</span></div><input id="lab-sheen" class="lab-slider" data-lab="sheen" type="range" min="0" max="2" step="0.05" value="'+glassState.sheen+'"><small style="color:var(--muted)">Adjusts diagonal acrylic highlight intensity on cards and windows.</small></div>'
      +'<div class="info-card lab-control"><div class="lab-head"><span>Wallpaper & theme</span><span class="lab-readout">'+themeNow[0].toUpperCase()+themeNow.slice(1)+'</span></div><div class="lab-toggles"><button type="button" class="ghost-button" data-theme-choice="dark" aria-pressed="'+(themeNow==='dark')+'">Dark obsidian</button><button type="button" class="ghost-button" data-theme-choice="light" aria-pressed="'+(themeNow==='light')+'">Light studio</button></div></div>'
      +'<div class="info-card lab-control"><div class="lab-head"><span>Studio ambience</span><span class="lab-readout" id="lab-audio-state">'+(ambient.playing?'Playing':'Paused')+'</span></div><div class="lab-toggles"><button type="button" class="action-button" id="lab-audio-btn" data-action="lab-audio">'+(ambient.playing?'Pause ambience':'Play ambience')+'</button><button type="button" class="ghost-button" data-action="lab-reset">Reset glass</button></div></div>'
    +'</div>';
}
function view(route){
  const [app,key]=route.split('/');
  if(key)return detail(app,key,(app==='projects'?projects:services)[key]);
  switch(app){
    case 'finder':return headings('Studio desktop','Open a folder or app to explore VRYKS and its work.')+'<div class="list">'+entry('services','Marketing services','Channel plans, creative and campaigns')+entry('projects','Projects','Five selected studio projects')+entry('estimator','Scope Estimator','Interactive budget & timeline calculator','estimator')+entry('terminal','Terminal','vryks-sh interactive studio CLI','terminal')+entry('portal','Client Portal','Account, starred work & saved brief','portal')+entry('lab','Glass Lab','Live acrylic blur, sheen & atmosphere','lab')+entry('notes','Studio Notes','How we approach an engagement','document')+entry('contact','Contact Card','Send a project brief','contact')+'</div>';
    case 'services':return folderGrid('services',services,'Marketing services');
    case 'projects':return folderGrid('projects',projects,'Selected projects');
    case 'estimator':return estimatorView();
    case 'terminal':return terminalView();
    case 'portal':return portalView();
    case 'lab':return labView();
    case 'notes':return '<img class="note-mark" src="assets/v-mark.png" alt="VRYKS studio mark">'+headings('Studio Notes','VRYKS is an independent creative and media studio based in India, working with brands across time zones.')+'<h3>Start with the decision</h3><p>What should someone do after they see the work? Visit a store, try a product, book a call? That answer guides the audience, the message and where we put it.</p><h3>Make the whole journey feel connected</h3><p>We bring strategy, design, technology and production together. The promise in an ad should carry through to the landing page, the product and the follow-up email.</p><h3>Give us the starting point</h3><p>A goal, an audience and a launch date are enough to begin a conversation. If you already have campaign assets or customer research, bring those too.</p>'+cta('contact','Start a project brief');
    case 'contact':return headings('Contact Card','Tell us what you’re launching, who it’s for and what success would look like. We’ll use that to shape the first conversation.')+'<a class="contact-email" href="mailto:contact@vryks.com">contact@vryks.com</a><form class="brief-form"><label>Brand or company<input name="brand" required autocomplete="organization" maxlength="120"></label><label>Your email<input name="email" type="email" autocomplete="email" maxlength="120" placeholder="you@company.com"></label><label>Project brief<textarea name="brief" required maxlength="2000" placeholder="Your audience, goal and timeline"></textarea></label><button type="submit" class="action-button">Open email draft</button></form>';
    case 'settings':return headings('Appearance','Choose how the studio desktop looks on this device.')+'<div class="settings-list">'+['dark','light'].map(v=>'<button class="settings-option" data-theme-choice="'+v+'" aria-pressed="'+(v===document.documentElement.dataset.theme)+'"><div class="theme-preview '+v+'"></div>'+v[0].toUpperCase()+v.slice(1)+'</button>').join('')+'</div>';
    case 'help':return headings('Desktop guide','Open the top notch to browse the studio, or reveal the dock at the bottom of the desktop.')+'<h3>Find your way around</h3><p>Finder shows the studio folders. Search by project or service from the magnifying glass in the top bar, or press ⌘K or Ctrl+K.</p><h3>Arrange your window</h3><p>Drag the title bar to move a window. The red control closes it, yellow minimizes it to the dock, and green changes its size. Press Escape to return to the desktop.</p>';
  }
}
function valid(route){
  const [app,key,...rest]=route.split('/');
  if(rest.length)return false;
  if(!key)return Object.hasOwn(apps,app)||app==='help';
  return (app==='projects'&&Object.hasOwn(projects,key))||(app==='services'&&Object.hasOwn(services,key));
}

const $ = selector => document.querySelector(selector);
const panel = $('#app-window'), content = $('#window-content'), pop = $('#menu-pop');
const searchLayer = $('#search-layer'), loginLayer = $('#login-layer'), dock = $('#dock'), edge = $('#dock-edge');
const notch = $('#notch'), nav = $('#studio-nav'), hero = $('.hero');
const draft = {brand:'', email:'', brief:''};
const storage = {get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}},remove(k){try{localStorage.removeItem(k)}catch{}}};
const glassState = {
  blur: Math.min(48, Math.max(18, Number(storage.get('vryks-glass-blur')) || 36)),
  sheen: Math.min(2, Math.max(0, Number(storage.get('vryks-acrylic-sheen') ?? 1)))
};
function applyGlass(){
  document.documentElement.style.setProperty('--glass-blur', glassState.blur + 'px');
  document.documentElement.style.setProperty('--acrylic-sheen', String(glassState.sheen));
}
function getUser(){try{const raw=storage.get('vryks-user');return raw?JSON.parse(raw):null}catch{return null}}
function setUser(u){if(u)storage.set('vryks-user',JSON.stringify(u));else storage.remove('vryks-user')}
function getStarred(){try{const raw=storage.get('vryks-starred');const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr:[]}catch{return []}}
function isStarred(route){return getStarred().includes(route)}
function toggleStar(route){
  const list=getStarred(),i=list.indexOf(route);
  if(i>=0)list.splice(i,1);else list.push(route);
  storage.set('vryks-starred',JSON.stringify(list));
  return i<0;
}
function updateUserUI(){
  const user=getUser(),pill=$('#user-pill');
  if(pill){
    pill.classList.toggle('signed-in',!!user);
    if(user){
      pill.innerHTML='<span class="user-dot" aria-hidden="true"></span><span>'+esc(user.name)+'</span>';
      pill.title='Signed in as '+user.email;
      pill.setAttribute('aria-label','Account: '+user.name);
    }else{
      pill.innerHTML='<i>'+symbol('lock')+'</i><span>Sign in</span>';
      pill.title='Sign in';
      pill.setAttribute('aria-label','Sign in to VRYKS Studio');
    }
  }
  if(user){
    if(!draft.email&&user.email)draft.email=user.email;
    if(!draft.brand&&user.name)draft.brand=user.name;
  }
  if(current==='portal'||current==='contact')render(current,false);
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointerFine = matchMedia('(hover:hover) and (pointer:fine)');
const ease = 'cubic-bezier(.23,1,.32,1)';
const trail = [];
let cursor=-1, current='', minimized='', menuTrigger=null, searchTrigger=null, loginTrigger=null, lastTrigger=null, loginMode='signin';
let panelMotion=null, dockTimer=0, clockTimer=0;

function folderGrid(group,items,label) {
  return '<div class="folder-group">'+label+'</div><div class="project-grid">'+Object.entries(items).map(([id,item])=>
    '<button class="project-tile" data-app="'+group+'/'+id+'"><i class="project-icon">'+artwork('folder')+'</i><strong>'+item.name+'</strong><small>'+item.tag+'</small></button>'
  ).join('')+'</div>';
}
function clock() {
  const date=new Date(), digits=v=>String(v).padStart(2,'0');
  const time=digits(date.getHours())+':'+digits(date.getMinutes());
  $('#clock').textContent=time;
  $('#clock').dateTime=time;
  const mb=$('#menubar-clock');
  if(mb)mb.textContent=date.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+'  '+time;
  clearTimeout(clockTimer);
  clockTimer=setTimeout(clock,60000-date.getSeconds()*1000-date.getMilliseconds()+30);
}
function finishBoot() {
  if(!document.documentElement.classList.contains('starting'))return;
  document.documentElement.classList.remove('starting');
  try{sessionStorage.setItem('vryks-started','1')}catch{}
}
function boot() {
  if(!document.documentElement.classList.contains('starting'))return;
  const ready=Promise.all([...document.querySelectorAll('.wallpaper')].map(img=>img.decode?.().catch(()=>{})));
  Promise.race([Promise.all([ready,new Promise(resolve=>setTimeout(resolve,720))]),new Promise(resolve=>setTimeout(resolve,1400))]).then(finishBoot);
  $('.boot').addEventListener('pointerdown',finishBoot,{once:true});
}
function theme(value) {
  document.documentElement.dataset.theme=value;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',value==='dark'?'#0b0d14':'#edf1f8');
  const control=$('.appearance'),other=value==='dark'?'light':'dark';
  control.innerHTML='<i>'+symbol(value==='dark'?'moon':'sun')+'</i>';
  control.title='Switch to '+other+' appearance';
  control.setAttribute('aria-label',control.title);
  if(current==='settings'||current==='lab')render(current,false);
}
function setTheme(value) {storage.set('vryks-appearance',value);theme(value)}
function toggleNav(open) {
  $('.notch-area').classList.toggle('open',open); nav.inert=!open;
  notch.setAttribute('aria-expanded',String(open));
  notch.setAttribute('aria-label',(open?'Close':'Open')+' studio navigation');
  if(open){closeMenu();showDock(false)}
}
function resetMagnification(){
  for(const b of dock.children)if(b.tagName==='BUTTON')b.removeAttribute('style');
}
function showDock(open){
  clearTimeout(dockTimer);
  edge.classList.toggle('visible',open); dock.inert=!open;
  $('.dock-handle').setAttribute('aria-expanded',String(open));
  $('.dock-handle').setAttribute('aria-label',open?'Hide dock':'Show dock');
  if(!open)resetMagnification();
}
function retractDock(){
  clearTimeout(dockTimer);
  dockTimer=setTimeout(()=>{if(!edge.matches(':hover')&&!edge.contains(document.activeElement))showDock(false)},420);
}
function launchMotion(button) {
  if(!button||reduced.matches)return;
  const art=button.querySelector('svg');
  if(art)art.animate([{transform:'translateY(0)'},{transform:'translateY(-8px)',offset:.38},{transform:'translateY(0)'}],{duration:280,easing:ease});
}
let frame=0,pointerX=0;
dock.addEventListener('pointermove',event=>{
  if(!pointerFine.matches||reduced.matches)return;
  pointerX=event.clientX;
  if(frame)return;
  frame=requestAnimationFrame(()=>{
    frame=0;if(dock.inert||!dock.matches(':hover'))return;
    const buttons=[...dock.querySelectorAll('button')];
    const centers=buttons.map(b=>{const r=b.getBoundingClientRect();return r.x+r.width/2});
    buttons.forEach((b,i)=>{
      const distance=Math.min(1,Math.abs(pointerX-centers[i])/92);
      const weight=(1+Math.cos(distance*Math.PI))/2;
      b.style.setProperty('--magnify',(1+weight*.34).toFixed(3));
      b.style.setProperty('--lift',(-weight*7).toFixed(2)+'px');
      b.style.setProperty('--spread',((centers[i]<pointerX?-1:1)*Math.sin(distance*Math.PI)*7).toFixed(2)+'px');
    });
  });
});
dock.addEventListener('pointerleave',resetMagnification);
edge.addEventListener('pointerenter',()=>{if(pointerFine.matches)showDock(true)});
edge.addEventListener('pointerleave',retractDock);
edge.addEventListener('focusout',retractDock);
$('.dock-handle').addEventListener('click',()=>{showDock(!edge.classList.contains('visible')||pointerFine.matches);if(!dock.inert)dock.querySelector('button').focus()});
notch.addEventListener('click',()=>toggleNav(nav.inert));

function render(route,focus=true) {
  const wasHidden=panel.hidden, [app,key]=route.split('/');
  panelMotion?.cancel();panelMotion=null;
  current=route;panel.hidden=false;hero.inert=true;
  $('#window-title').textContent=key?(app==='services'?services:projects)[key].name:apps[app]?.label||'Desktop guide';
  content.innerHTML=view(route);content.scrollTop=0;
  if(route==='contact')for(const field of content.querySelectorAll('[name]'))field.value=draft[field.name];
  if(route==='terminal'){const out=$('#term-output');if(out)out.scrollTop=out.scrollHeight}
  for(const b of document.querySelectorAll('.sidebar button,.dock button,.notch-nav button')){
    const active=b.dataset.app===app;b.classList.toggle('current',active);b.classList.toggle('running',active);
    if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
  $('[data-action="back"]').disabled=cursor<=0&&!key;
  $('[data-action="forward"]').disabled=cursor>=trail.length-1;
  if(wasHidden&&!reduced.matches){
    panelMotion=panel.animate([{opacity:0,scale:'.955',translate:'0 10px'},{opacity:1,scale:'1',translate:'0 0'}],{duration:260,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  if(focus){if(route==='terminal')$('#term-input')?.focus({preventScroll:true});else content.focus({preventScroll:true})}
}
function record(route) {
  if(trail[cursor]===route)return;
  trail.splice(cursor+1);trail.push(route);cursor=trail.length-1;
}
function navigate(route,{restore=false,recordVisit=true}={}) {
  if(route==='login'){openLogin();return}
  if(restore&&route===minimized.split('/')[0])route=minimized;
  if(!valid(route))return;
  if(!current)lastTrigger=document.activeElement;
  minimized='';toggleNav(false);closeMenu();closeSearch(false);
  if(recordVisit)record(route);
  if(location.hash.slice(1)!==route)history.pushState(null,'','#'+route);
  render(route);
}
function syncRoute() {
  const route=location.hash.slice(1);
  if(route==='login'){openLogin('signin',false);return}
  if(route&&valid(route)){record(route);render(route);return}
  panelMotion?.cancel();panel.hidden=true;current='';hero.inert=false;
}
function step(direction) {
  const next=cursor+direction;
  if(next<0&&direction<0&&current.includes('/')){navigate(current.split('/')[0]);return}
  if(next<0||next>=trail.length)return;
  cursor=next;navigate(trail[cursor],{recordVisit:false});
}
function home(minimize=false) {
  if(!current)return;
  minimized=minimize?current:'';
  if(!minimize)for(const b of document.querySelectorAll('.dock .running,.notch-nav .running'))b.classList.remove('running');
  current='';hero.inert=false;
  history.replaceState(null,'',location.pathname+location.search);
  if(minimize)showDock(true);
  const finish=()=>{
    if(current)return;
    panel.hidden=true;
    if(!minimize){panel.classList.remove('max');panel.removeAttribute('style')}
    if(lastTrigger?.isConnected&&!lastTrigger.closest('[inert],[hidden]'))lastTrigger.focus({preventScroll:true});
    else $('.explore').focus({preventScroll:true});
    if(minimize)retractDock();
  };
  panelMotion?.cancel();
  if(reduced.matches){finish();return}
  panelMotion=panel.animate([{opacity:1,scale:'1',translate:'0 0'},{opacity:0,scale:minimize?'.86':'.97',translate:minimize?'0 56px':'0 6px'}],{duration:minimize?230:160,easing:'cubic-bezier(.22,1,.36,1)'});
  panelMotion.onfinish=finish;
}
function closeMenu(restore=false) {
  if(pop.hidden)return;
  pop.hidden=true;
  if(restore&&menuTrigger?.isConnected&&!menuTrigger.closest('[inert]'))menuTrigger.focus({preventScroll:true});
}
function contextMenu(x,y,target,focus=true) {
  closeSearch(false);closeMenu();
  const item=target.closest('[data-app]')?.dataset.app;
  const name=item?.includes('/')?(item.startsWith('projects/')?projects:services)[item.split('/')[1]]?.name:apps[item]?.label;
  const options=[];
  if(item&&name)options.push(['Open '+name,'folder-line',item],null);
  if(minimized)options.push(['Restore window','desktop',minimized],null);
  options.push(['Explore services','grid','services'],['Open projects','folder-line','projects'],['Scope Estimator','calculator','estimator'],['New project brief','mail','contact'],null,['Search studio…','search','!search','⌘ K'],['Switch appearance','sun','!theme'],['Lock / Sign in','lock','!login']);
  if(current)options.push(null,['Show desktop','desktop','!close']);
  menuTrigger=target.closest('button')||$('.explore');
  pop.innerHTML=options.map(o=>o?'<button role="menuitem" '+(o[2][0]==='!'?'data-action="'+o[2].slice(1):'data-app="'+o[2])+'"><i>'+symbol(o[1])+'</i>'+o[0]+(o[3]?'<kbd>'+o[3]+'</kbd>':'')+'</button>':'<div role="separator"></div>').join('');
  toggleNav(false);pop.hidden=false;
  const left=Math.max(6,Math.min(x,innerWidth-pop.offsetWidth-6)),top=Math.max(6,Math.min(y,innerHeight-pop.offsetHeight-6));
  pop.style.left=left+'px';pop.style.top=top+'px';
  pop.style.setProperty('--origin-x',Math.max(0,x-left)+'px');pop.style.setProperty('--origin-y',Math.max(0,y-top)+'px');
  if(focus)pop.querySelector('button').focus({preventScroll:true});
  if(!reduced.matches)pop.animate([{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'scale(1)'}],{duration:125,easing:ease});
}
document.addEventListener('contextmenu',e=>{
  if(e.target.closest('input,textarea,a,.spotlight,.login-layer')||window.getSelection()?.toString())return;
  e.preventDefault();contextMenu(e.clientX,e.clientY,e.target);
});
const searchable=[...Object.entries(apps).map(([id,a])=>[id,a.label,'App']),...Object.entries(services).map(([id,s])=>['services/'+id,s.name,s.tag]),...Object.entries(projects).map(([id,p])=>['projects/'+id,p.name,p.tag])];
function results(){
  const query=$('#search-field').value.trim().toLowerCase();
  const found=searchable.filter(([,s,t])=>(s+' '+t).toLowerCase().includes(query));
  $('#results').innerHTML=found.map(([r,s,t])=>'<button class="result" data-app="'+r+'">'+s+'<small>'+t+'</small></button>').join('')||'<p class="empty">No matching services or projects.</p>';
}
function openSearch(){closeMenu();toggleNav(false);searchTrigger=document.activeElement;searchLayer.hidden=false;$('#search-field').value='';results();$('#search-field').focus()}
function closeSearch(focus=true){if(searchLayer.hidden)return;searchLayer.hidden=true;if(focus&&searchTrigger?.isConnected)searchTrigger.focus()}
function setLoginMode(mode){
  loginMode=mode;
  const isUp=mode==='signup';
  $('#login-heading').textContent=isUp?'Create account':'Welcome back';
  $('#login-sub').textContent=isUp?'Join VRYKS Studio':'Sign in to your account';
  $('#login-footer-q').textContent=isUp?'Already have an account?':'Don\'t have an account?';
  $('#login-toggle').textContent=isUp?'Sign in':'Sign up';
}
function openLogin(mode='signin',pushHash=true){
  closeMenu();toggleNav(false);closeSearch(false);
  loginTrigger=document.activeElement;
  setLoginMode(mode);
  const err=$('#login-error');if(err){err.hidden=true;err.textContent=''}
  loginLayer.hidden=false;
  if(pushHash&&location.hash.slice(1)!=='login')history.pushState(null,'','#login');
  if(!reduced.matches){
    loginLayer.animate([{opacity:0},{opacity:1}],{duration:180,easing:ease});
    loginLayer.querySelector('.login-card').animate([{opacity:0,transform:'translateY(10px) scale(.96)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  $('#login-email').focus();
}
function closeLogin(focus=true){
  if(loginLayer.hidden)return;
  const finish=()=>{
    loginLayer.hidden=true;
    if(location.hash.slice(1)==='login')history.replaceState(null,'',current?'#'+current:location.pathname+location.search);
    if(focus&&loginTrigger?.isConnected&&!loginTrigger.closest('[inert],[hidden]'))loginTrigger.focus({preventScroll:true});
  };
  if(reduced.matches){finish();return}
  const anim=loginLayer.animate([{opacity:1},{opacity:0}],{duration:170,easing:ease});
  anim.onfinish=finish;
}
function completeLogin(user){setUser(user);updateUserUI();closeLogin(true)}
function logoutUser(){setUser(null);updateUserUI()}
function updateEstDOM(){
  const {picked,range,timeline}=calcEstimate();
  const p=$('#est-price'),t=$('#est-time'),c=$('#est-count'),btn=$('[data-action="send-scope"]');
  if(p)p.textContent=range;
  if(t)t.textContent=timeline;
  if(c)c.textContent=picked.length+' selected';
  if(btn)btn.disabled=!picked.length;
}
function appendTerm(text,cls=''){
  termLogs.push({text,cls});
  if(termLogs.length>80)termLogs.shift();
  const out=$('#term-output');
  if(out){
    const line=document.createElement('div');
    line.className='term-line '+cls;line.textContent=text;
    out.appendChild(line);out.scrollTop=out.scrollHeight;
  }
}
function runCommand(raw){
  const cmd=raw.trim();
  if(!cmd)return;
  if(termHistory[termHistory.length-1]!==cmd)termHistory.push(cmd);
  termHistIdx=termHistory.length;
  const user=getUser(),host=(user?user.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9_-]/g,''):'guest')||'guest';
  appendTerm(host+'@vryks ~ % '+cmd,'term-cmd');
  const low=cmd.toLowerCase(),parts=low.split(/\s+/);
  if(low==='clear'){termLogs.length=0;const out=$('#term-output');if(out)out.innerHTML='';return}
  if(low==='help'){
    appendTerm('Commands: help, services, projects, theme dark, theme light, music, login, logout, estimator, portal, lab, contact, whoami, clear','term-dim');return;
  }
  if(low==='services'){
    Object.entries(services).forEach(([k,s])=>appendTerm('  services/'+k+' — '+s.name+' ('+s.tag+')'));return;
  }
  if(low==='projects'){
    Object.entries(projects).forEach(([k,p])=>appendTerm('  projects/'+k+' — '+p.name+' ('+p.tag+')'));return;
  }
  if(low==='theme dark'||low==='theme light'){
    const mode=parts[1];setTheme(mode);appendTerm('Appearance switched to '+mode+'.','term-accent');return;
  }
  if(low==='music'){
    const willPlay=!ambient.playing;ambient.toggle();
    appendTerm('Studio ambience: '+(willPlay?'playing':'paused')+'.','term-accent');return;
  }
  if(low==='login'){appendTerm('Opening VRYKS sign-in overlay…','term-accent');openLogin();return}
  if(low==='logout'){logoutUser();appendTerm('Signed out. Session cleared.','term-accent');return}
  if(low==='whoami'){appendTerm(user?user.name+' <'+user.email+'> ('+user.provider+')':'guest (not signed in)','term-dim');return}
  if(low==='estimator'||low==='portal'||low==='lab'||low==='contact'||low==='notes'||low==='finder'||low==='settings'){
    appendTerm('Launching '+apps[low].label+'…','term-accent');navigate(low);return;
  }
  if(parts[0]==='open'&&parts[1]){
    if(parts[1]==='login'){openLogin();return}
    if(valid(parts[1])){appendTerm('Opening '+parts[1]+'…','term-accent');navigate(parts[1]);return}
  }
  appendTerm('vryks-sh: command not found: '+cmd+'. Try "help".','term-dim');
}
function handleAction(id,button) {
  if(id==='menu'){const r=button.getBoundingClientRect();contextMenu(r.right-230,r.bottom+4,button);return}
  closeMenu();
  switch(id){
    case 'theme':setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;
    case 'search':openSearch();break;
    case 'exit-search':closeSearch();break;
    case 'login':openLogin();break;
    case 'exit-login':closeLogin();break;
    case 'logout':logoutUser();break;
    case 'send-scope':{
      const {picked,pace,range,timeline}=calcEstimate();
      if(!picked.length)return;
      draft.brief='Scope deliverables: '+picked.map(d=>d.name).join(', ')+'\nPace: '+pace.label+' ('+timeline+')\nEstimated budget: '+range+'\n\nProject goals & launch notes:\n';
      navigate('contact');break;
    }
    case 'lab-audio':ambient.toggle();break;
    case 'lab-reset':
      glassState.blur=36;glassState.sheen=1;
      storage.set('vryks-glass-blur','36');storage.set('vryks-acrylic-sheen','1');
      applyGlass();if(current==='lab')render('lab',false);break;
    case 'close':home();break;
    case 'minimize':home(true);break;
    case 'zoom':panel.classList.toggle('max');break;
    case 'back':step(-1);break;
    case 'forward':step(1);break;
  }
}
document.addEventListener('click',e=>{
  const path=e.composedPath();
  const b=e.target.closest('button');
  if(!path.includes($('.notch-area')))toggleNav(false);
  if(!path.includes(edge)&&!dock.inert)showDock(false);
  if(!path.includes(pop)&&b?.dataset.action!=='menu')closeMenu();
  if(b?.dataset.app){
    const isDock=!!b.closest('#dock');
    if(isDock)launchMotion(b);
    navigate(b.dataset.app,{restore:isDock||!!b.closest('#studio-nav')});
    if(isDock)retractDock();
  }
  if(b?.dataset.action)handleAction(b.dataset.action,b);
  if(b?.dataset.themeChoice)setTheme(b.dataset.themeChoice);
  if(b?.dataset.star){
    const on=toggleStar(b.dataset.star);
    if(current==='portal')render('portal',false);
    else{
      b.setAttribute('aria-pressed',String(on));
      const sp=b.querySelector('span');if(sp)sp.textContent=on?'Starred':'Star';
      b.setAttribute('aria-label',on?'Remove from Client Portal':'Star to Client Portal');
    }
  }
  if(b?.dataset.estDeliv){
    const id=b.dataset.estDeliv;
    if(estState.selected.has(id))estState.selected.delete(id);else estState.selected.add(id);
    b.setAttribute('aria-pressed',String(estState.selected.has(id)));
    updateEstDOM();
  }
  if(b?.dataset.estPace){
    estState.pace=b.dataset.estPace;
    for(const p of content.querySelectorAll('[data-est-pace]'))p.setAttribute('aria-pressed',String(p.dataset.estPace===estState.pace));
    updateEstDOM();
  }
  if(b?.dataset.termChip){runCommand(b.dataset.termChip);$('#term-input')?.focus()}
  if(b?.dataset.oauth){
    const p=b.dataset.oauth;
    completeLogin(p==='google'?{name:'Alex Rivera',email:'alex.rivera@gmail.com',provider:'Google'}:{name:'VRYKS Member',email:'member@x.com',provider:'X'});
  }
  if(b?.id==='login-toggle')setLoginMode(loginMode==='signin'?'signup':'signin');
  if(e.target===searchLayer)closeSearch();
  if(e.target===loginLayer)closeLogin();
});
document.addEventListener('input',e=>{
  if(e.target.closest('.brief-form'))draft[e.target.name]=e.target.value;
  if(e.target.id==='login-email'){const err=$('#login-error');if(err&&!err.hidden){err.hidden=true;err.textContent=''}}
  if(e.target.dataset.lab==='blur'){
    glassState.blur=Number(e.target.value);storage.set('vryks-glass-blur',String(glassState.blur));applyGlass();
    const el=$('#lab-blur-val');if(el)el.textContent=glassState.blur+'px';
  }
  if(e.target.dataset.lab==='sheen'){
    glassState.sheen=Number(e.target.value);storage.set('vryks-acrylic-sheen',String(glassState.sheen));applyGlass();
    const el=$('#lab-sheen-val');if(el)el.textContent=Math.round(glassState.sheen*100)+'%';
  }
});
document.addEventListener('submit',e=>{
  if(e.target.matches('.brief-form')){
    e.preventDefault();
    const data=new FormData(e.target),brand=data.get('brand').trim(),email=(data.get('email')||'').trim(),brief=data.get('brief').trim();
    if(!brand||!brief)return;
    const footer=brand+(email?' ('+email+')':'');
    location.href='mailto:contact@vryks.com?subject='+encodeURIComponent('Marketing project brief — '+brand)+'&body='+encodeURIComponent('Hello VRYKS,\n\n'+brief+'\n\n'+footer);
  }else if(e.target.id==='login-form'){
    e.preventDefault();
    const email=$('#login-email').value.trim(),err=$('#login-error');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      err.textContent='Please enter a valid email address.';err.hidden=false;$('#login-email').focus();return;
    }
    const rawName=email.split('@')[0].split(/[._-]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join(' ').slice(0,24)||'Studio Member';
    completeLogin({name:rawName,email,provider:'Email'});
  }else if(e.target.id==='term-form'){
    e.preventDefault();
    const inp=$('#term-input');if(!inp)return;
    const val=inp.value;inp.value='';runCommand(val);inp.focus();
  }
});
document.addEventListener('keydown',e=>{
  finishBoot();
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(searchLayer.hidden)openSearch();else closeSearch();return}
  if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){
    if(e.target.closest('input,textarea,a'))return;
    e.preventDefault();const r=e.target.getBoundingClientRect();contextMenu(Math.min(r.left+12,innerWidth-20),Math.min(r.top+18,innerHeight-20),e.target);return;
  }
  if(e.key==='Escape'){
    if(!loginLayer.hidden)closeLogin();else if(!searchLayer.hidden)closeSearch();else if(!pop.hidden)closeMenu(true);else if(!nav.inert){toggleNav(false);notch.focus()}else if(!dock.inert){showDock(false);$('.explore').focus()}else home();
    return;
  }
  if(!loginLayer.hidden&&e.key==='Tab'){
    const nodes=[...loginLayer.querySelectorAll('button,input')],first=nodes[0],last=nodes.at(-1);
    if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
    return;
  }
  if(e.target?.id==='term-input'&&(e.key==='ArrowUp'||e.key==='ArrowDown')){
    if(!termHistory.length)return;
    e.preventDefault();
    termHistIdx=e.key==='ArrowUp'?Math.max(0,termHistIdx-1):Math.min(termHistory.length,termHistIdx+1);
    e.target.value=termHistory[termHistIdx]||'';return;
  }
  if(!pop.hidden&&['ArrowDown','ArrowUp','Home','End','Tab'].includes(e.key)){
    if(e.key==='Tab'){closeMenu(true);return}
    e.preventDefault();const nodes=[...pop.querySelectorAll('button')],i=nodes.indexOf(document.activeElement);
    const next=e.key==='Home'?0:e.key==='End'?nodes.length-1:(i+(e.key==='ArrowDown'?1:-1)+nodes.length)%nodes.length;
    nodes[next].focus();return;
  }
  if(!searchLayer.hidden){
    if(e.key==='Enter'&&e.target===$('#search-field')){const b=$('.result');if(b)navigate(b.dataset.app)}
    if(e.key==='Tab'){
      const nodes=[...searchLayer.querySelectorAll('input,button')],first=nodes[0],last=nodes.at(-1);
      if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
    }
  }
});
$('#search-field').addEventListener('input',results);
const handle=$('#window-handle');
let drag=null;
handle.addEventListener('pointerdown',e=>{
  if(drag||e.target.closest('button')||panel.classList.contains('max')||innerWidth<=650||e.button!==0)return;
  const r=panel.getBoundingClientRect();
  drag={x:e.clientX-r.left,y:e.clientY-r.top,width:r.width,height:r.height};
  panel.style.left='0';panel.style.top='0';panel.style.transform='translate3d('+r.left+'px,'+r.top+'px,0)';
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove',e=>{
  if(!drag)return;
  const x=Math.min(Math.max(0,e.clientX-drag.x),Math.max(0,innerWidth-drag.width));
  const y=Math.min(Math.max(42,e.clientY-drag.y),Math.max(42,innerHeight-drag.height));
  panel.style.transform='translate3d('+x+'px,'+y+'px,0)';
});
handle.addEventListener('lostpointercapture',()=>drag=null);
handle.addEventListener('dblclick',e=>{if(!e.target.closest('button'))handleAction('zoom')});
window.addEventListener('hashchange',syncRoute);
window.addEventListener('resize',()=>{panel.removeAttribute('style');closeMenu()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock()});
const ambient={
  el:null,playing:false,current:0,duration:0,
  fmt:s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},
  audio(){
    if(this.el)return this.el;
    const a=new Audio('assets/bg.mp3');
    a.loop=true;a.volume=.55;a.preload='metadata';
    a.addEventListener('loadedmetadata',()=>{if(isFinite(a.duration)){this.duration=a.duration;updateNotchAudio()}});
    a.addEventListener('timeupdate',()=>{if(Math.floor(a.currentTime)!==Math.floor(this.current)){this.current=a.currentTime;updateNotchAudio()}});
    a.addEventListener('play',()=>{this.playing=true;notch.classList.add('playing');updateNotchAudio()});
    a.addEventListener('pause',()=>{this.playing=false;notch.classList.remove('playing');updateNotchAudio()});
    return this.el=a;
  },
  toggle(){const a=this.audio();if(a.paused)a.play().catch(()=>{this.playing=false;updateNotchAudio()});else a.pause()},
  restart(){const a=this.audio();a.currentTime=0;this.current=0;updateNotchAudio()},
  seek(r){const a=this.audio();if(!isFinite(a.duration))return;a.currentTime=Math.min(1,Math.max(0,r))*a.duration;this.current=a.currentTime;updateNotchAudio()}
};
const ICONS={
  play:'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 3.2a.7.7 0 0 1 1.06-.6l7.5 4.8a.7.7 0 0 1 0 1.2l-7.5 4.8a.7.7 0 0 1-1.06-.6V3.2Z"/></svg>',
  pause:'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="2.8" height="10" rx="1"/><rect x="9.2" y="3" width="2.8" height="10" rx="1"/></svg>',
  restart:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 7.5A4.8 4.8 0 1 1 4.6 11.4"/><path d="M3.2 4.2v3.3h3.3"/></svg>',
  arrow:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5"/><path d="M6 4.5h5.5V10"/></svg>'
};
let notchTab='nudge',notchDay=0;
function updateNotchAudio(){
  const fill=$('#nudge-fill'),cur=$('#nudge-cur'),dur=$('#nudge-dur'),play=$('#nudge-play'),eq=$('#nudge-eq'),pill=$('#nudge-pill-time'),scrub=$('#nudge-scrub'),art=$('.nudge-track__art');
  const pct=ambient.duration?Math.min(100,(ambient.current/ambient.duration)*100):0;
  if(fill)fill.style.transform='scaleX('+(pct/100)+')';
  if(scrub)scrub.setAttribute('aria-valuenow',String(Math.round(pct)));
  if(art)art.classList.toggle('playing',ambient.playing);
  if(cur)cur.textContent=ambient.fmt(ambient.current);
  if(dur)dur.textContent=ambient.fmt(ambient.duration);
  if(play){play.innerHTML=ambient.playing?ICONS.pause:ICONS.play;play.setAttribute('aria-label',ambient.playing?'Pause':'Play')}
  if(eq)eq.style.display=ambient.playing?'inline-flex':'none';
  if(pill)pill.textContent=ambient.playing?ambient.fmt(ambient.current):new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'});
  const labState=$('#lab-audio-state'),labBtn=$('#lab-audio-btn');
  if(labState)labState.textContent=ambient.playing?'Playing':'Paused';
  if(labBtn)labBtn.textContent=ambient.playing?'Pause ambience':'Play ambience';
}
function renderNotch(){
  const now=new Date();
  const days=[0,1,2,3,4].map(o=>{
    const d=new Date(now.getTime()+o*86400000);
    return '<button type="button" class="nudge-day" data-nudge-day="'+o+'" aria-pressed="'+(notchDay===o)+'"><span class="nudge-day__dow">'+d.toLocaleDateString('en-US',{weekday:'short'}).slice(0,2)+'</span><span>'+d.getDate()+'</span></button>';
  }).join('');
  const appsHtml='<div class="notch-apps">'+Object.entries(apps).map(([id,a])=>'<button data-app="'+id+'">'+artwork(a.art)+'<span>'+a.label+'</span></button>').join('')+'</div>';
  const nudgeHtml='<div class="nudge-drawer">'
    +'<div class="nudge-card">'
      +'<div class="nudge-track">'
        +'<div class="nudge-track__art"><img src="assets/notch-cover.webp" alt=""></div>'
        +'<div class="nudge-track__meta">'
          +'<div class="nudge-track__title">Studio ambience <span class="nudge-eq" id="nudge-eq" style="display:'+(ambient.playing?'inline-flex':'none')+'"><span></span><span></span><span></span></span></div>'
          +'<div class="nudge-track__sub">Recorded for this site</div>'
          +'<div class="nudge-track__controls">'
            +'<button type="button" class="nudge-bare" data-nudge="restart" aria-label="Restart track">'+ICONS.restart+'</button>'
            +'<button type="button" class="nudge-bare nudge-bare--play" id="nudge-play" data-nudge="toggle" aria-label="'+(ambient.playing?'Pause':'Play')+'">'+(ambient.playing?ICONS.pause:ICONS.play)+'</button>'
          +'</div>'
        +'</div>'
      +'</div>'
      +'<div class="nudge-scrub">'
        +'<span id="nudge-cur">'+ambient.fmt(ambient.current)+'</span>'
        +'<div class="nudge-scrub__bar" id="nudge-scrub" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><div class="nudge-scrub__fill" id="nudge-fill"></div></div>'
        +'<span id="nudge-dur">'+ambient.fmt(ambient.duration)+'</span>'
      +'</div>'
    +'</div>'
    +'<div class="nudge-col">'
      +'<div class="nudge-card">'
        +'<div class="nudge-cal__head"><span>'+now.toLocaleDateString('en-US',{month:'short',year:'numeric'})+'</span><span>'+now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false})+'</span></div>'
        +'<div class="nudge-cal__days">'+days+'</div>'
      +'</div>'
      +'<button type="button" class="nudge-row" data-app="contact"><span>30-minute working session</span><i class="nudge-arrow">'+ICONS.arrow+'</i></button>'
    +'</div>'
    +'<button type="button" class="nudge-pod" data-app="contact">'
      +'<span class="nudge-pod__icon">'+ICONS.arrow+'</span>'
      +'<div><div class="nudge-pod__title">Book a call</div><div class="nudge-pod__sub">Reply within 24h</div></div>'
    +'</button>'
  +'</div>';
  nav.innerHTML='<div class="notch-bar">'
    +'<div class="notch-tabs" data-tab="'+notchTab+'">'
      +'<span class="notch-tabs__pill" aria-hidden="true"></span>'
      +'<button type="button" class="notch-tab" data-notch-tab="nudge" aria-pressed="'+(notchTab==='nudge')+'">Nudge</button>'
      +'<button type="button" class="notch-tab" data-notch-tab="apps" aria-pressed="'+(notchTab==='apps')+'">Apps</button>'
    +'</div>'
    +'<button type="button" class="notch-pill-btn" data-nudge="toggle" aria-label="Toggle studio ambience"><img src="assets/notch-cover.webp" alt=""><span id="nudge-pill-time">'+(ambient.playing?ambient.fmt(ambient.current):now.toLocaleDateString('en-US',{month:'short',day:'numeric'}))+'</span></button>'
  +'</div>'+(notchTab==='nudge'?nudgeHtml:appsHtml);
  updateNotchAudio();
}
let scrubbing=false;
nav.addEventListener('pointerdown',e=>{
  const scrub=e.target.closest('#nudge-scrub');
  if(!scrub)return;
  e.stopPropagation();scrubbing=true;scrub.setPointerCapture?.(e.pointerId);
  const r=scrub.getBoundingClientRect();ambient.seek((e.clientX-r.left)/r.width);
});
nav.addEventListener('pointermove',e=>{
  if(!scrubbing)return;
  const scrub=$('#nudge-scrub');if(!scrub)return;
  const r=scrub.getBoundingClientRect();ambient.seek((e.clientX-r.left)/r.width);
});
nav.addEventListener('pointerup',()=>{scrubbing=false});
nav.addEventListener('pointercancel',()=>{scrubbing=false});
nav.addEventListener('click',e=>{
  const tab=e.target.closest('[data-notch-tab]');
  if(tab){e.stopPropagation();notchTab=tab.dataset.notchTab;renderNotch();return}
  const day=e.target.closest('[data-nudge-day]');
  if(day){e.stopPropagation();notchDay=+day.dataset.nudgeDay;for(const d of nav.querySelectorAll('[data-nudge-day]'))d.setAttribute('aria-pressed',String(+d.dataset.nudgeDay===notchDay));return}
  const act=e.target.closest('[data-nudge]');
  if(act){e.stopPropagation();if(act.dataset.nudge==='toggle')ambient.toggle();else if(act.dataset.nudge==='restart')ambient.restart();return}
  const scrub=e.target.closest('#nudge-scrub');
  if(scrub){e.stopPropagation();const r=scrub.getBoundingClientRect();ambient.seek((e.clientX-r.left)/r.width)}
});
function init(){
  applyGlass();
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=symbol(el.dataset.icon));
  renderNotch();
  dock.innerHTML=Object.entries(apps).map(([id,a])=>'<button data-app="'+id+'" aria-label="'+a.label+'"><i class="dock-art">'+artwork(a.art)+'</i><span class="dock-tip">'+a.label+'</span></button>').join('');
  $('.sidebar').innerHTML='<small>Favourites</small>'+Object.entries(apps).filter(([id])=>id!=='settings').map(([id,a])=>'<button data-app="'+id+'"><i>'+symbol(a.icon)+'</i>'+a.label+'</button>').join('');
  updateUserUI();theme(storage.get('vryks-appearance')==='light'?'light':'dark');clock();syncRoute();boot();
}
init();
