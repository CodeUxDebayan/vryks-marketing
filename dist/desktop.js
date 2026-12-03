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
  contact:{label:'Contact',icon:'mail',art:'contact-app'},settings:{label:'Appearance',icon:'controls',art:'settings'}
};
const $=s=>document.querySelector(s);
const panel=$('#app-window'),content=$('#window-content'),pop=$('#menu-pop'),searchLayer=$('#search-layer');
let current='',minimized='',lastTrigger=null,searchTrigger=null;
const draft={brand:'',brief:''};
const storage={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
function theme(value){
  document.documentElement.dataset.theme=value;
  const other=value==='dark'?'light':'dark';
  const control=$('.appearance');
  control.innerHTML='<i>'+symbol(value==='dark'?'moon':'sun')+'</i><span>'+value[0].toUpperCase()+value.slice(1)+'</span>';
  control.setAttribute('aria-label','Switch to '+other+' appearance');
  if(current==='settings') render(current,false);
}
function setTheme(value){storage.set('vryks-appearance',value);theme(value)}
function clock(){
  const d=new Date(),fmt=(options)=>d.toLocaleString('en-US',options);
  $('#menu-time').textContent=fmt({weekday:'short'})+' '+fmt({month:'short',day:'numeric'})+'  '+fmt({hour:'numeric',minute:'2-digit'});
  $('#menu-time').dateTime=d.toISOString();
  if($('#day-number').dataset.date===d.toDateString())return;
  $('#day-number').dataset.date=d.toDateString();
  $('#day-number').textContent=d.getDate();$('#day-name').textContent=fmt({weekday:'long'});$('#month-name').textContent=fmt({month:'long'});
  const offset=(new Date(d.getFullYear(),d.getMonth(),1).getDay()+6)%7;
  const days=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  $('#month-grid').innerHTML=[...'MTWTFSS'].map(v=>'<span class="week-day">'+v+'</span>').join('')+'<span></span>'.repeat(offset)+Array.from({length:days},(_,i)=>'<span class="'+(i+1===d.getDate()?'today':'')+'">'+(i+1)+'</span>').join('');
}
function init(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=symbol(el.dataset.icon));
  document.querySelectorAll('[data-art]').forEach(el=>el.innerHTML=artwork(el.dataset.art));
  $('#dock').innerHTML=Object.entries(apps).map(([id,a])=>(id==='settings'?'<span class="dock-divider" aria-hidden="true"></span>':'')+'<button data-app="'+id+'" aria-label="'+a.label+'">'+artwork(a.art)+'</button>').join('');
  $('.sidebar').innerHTML='<small>Studio</small>'+Object.entries(apps).filter(([id])=>id!=='settings').map(([id,a])=>'<button data-app="'+id+'"><i>'+symbol(a.icon)+'</i>'+a.label+'</button>').join('');
  theme(storage.get('vryks-appearance')==='light'?'light':'dark');clock();setInterval(clock,15000);syncRoute();
}
const headings=(title,description)=>'<h2>'+title+'</h2><p>'+description+'</p>';
const cta=(id,label)=>'<button data-app="'+id+'" class="action-button">'+label+'</button>';
function entry(id,name,desc,art='folder'){
  return '<button class="entry" data-app="'+id+'"><i class="mini-art">'+artwork(art)+'</i><span><strong>'+name+'</strong><small>'+desc+'</small></span><i>'+symbol('next')+'</i></button>';
}
function detail(group,key,item){
  const isProject=group==='projects';
  return '<button class="back-link" data-app="'+group+'"><i>'+symbol('back')+'</i>'+apps[group].label+'</button><h2>'+item.name+'</h2><p>'+item.copy+'</p>'+(item.image?'<img class="project-img project-'+key+'" src="assets/'+item.image+'" alt="'+item.name+' project preview">':'')+'<h3>'+(isProject?'Project scope':'What we can build with you')+'</h3><ul class="detail-list">'+item.files.map(v=>'<li>'+v+'</li>').join('')+'</ul>'+cta('contact',isProject?'Discuss a project like this':'Brief the studio')+(isProject?'<a class="visit-project" href="'+item.url+'" target="_blank" rel="noopener noreferrer">Visit project website</a>':'');
}
function view(route){
  const [app,key]=route.split('/');
  if(key)return detail(app,key,(app==='projects'?projects:services)[key]);
  switch(app){
    case 'finder':return headings('Studio desktop','Open a folder to explore VRYKS and its work.')+'<div class="list">'+entry('services','Marketing services','Channel plans, creative and campaigns')+entry('projects','Projects','Five selected studio projects')+entry('notes','Studio Notes','How we approach an engagement','document')+entry('contact','Contact Card','Send a project brief','contact')+'</div>';
    case 'services':return headings('Marketing services','We help brands reach the right people, earn their attention and give them a clear reason to act. Open a service to see how we approach it.')+'<div class="list">'+Object.entries(services).map(([id,s])=>entry('services/'+id,s.name,s.tag)).join('')+'</div>';
    case 'projects':return headings('Projects','Selected work from the VRYKS studio. Open a project folder to see the brief and disciplines involved.')+'<div class="project-grid">'+Object.entries(projects).map(([id,p])=>'<button class="project-tile" data-app="projects/'+id+'"><i class="project-icon">'+artwork('folder')+'</i><strong>'+p.name+'</strong><small>'+p.tag+'</small></button>').join('')+'</div>';
    case 'notes':return '<img class="note-mark" src="assets/studio-mark.png" alt="VRYKS studio mark">'+headings('Studio Notes','VRYKS is an independent creative and media studio based in India, working with brands across time zones.')+'<h3>Start with the decision</h3><p>What should someone do after they see the work? Visit a store, try a product, book a call? That answer guides the audience, the message and where we put it.</p><h3>Make the whole journey feel connected</h3><p>We bring strategy, design, technology and production together. The promise in an ad should carry through to the landing page, the product and the follow-up email.</p><h3>Give us the starting point</h3><p>A goal, an audience and a launch date are enough to begin a conversation. If you already have campaign assets or customer research, bring those too.</p>'+cta('contact','Start a project brief');
    case 'contact':return headings('Contact Card','Tell us what you’re launching, who it’s for and what success would look like. We’ll use that to shape the first conversation.')+'<a class="contact-email" href="mailto:contact@vryks.com">contact@vryks.com</a><form class="brief-form"><label>Brand or company<input name="brand" required autocomplete="organization" maxlength="120"></label><label>Project brief<textarea name="brief" required maxlength="2000" placeholder="Your audience, goal and timeline"></textarea></label><button type="submit" class="action-button">Open email draft</button></form>';
    case 'settings':return headings('Appearance','Choose how the studio desktop looks on this device.')+'<div class="settings-list">'+['dark','light'].map(v=>'<button class="settings-option" data-theme-choice="'+v+'" aria-pressed="'+(v===document.documentElement.dataset.theme)+'"><div class="theme-preview '+v+'"></div>'+v[0].toUpperCase()+v.slice(1)+'</button>').join('')+'</div>';
    case 'help':return headings('Desktop guide','Click or tap a folder or dock icon to open it.')+'<h3>Find your way around</h3><p>Finder shows the studio folders. Search by project or service from the magnifying glass in the menu bar, or press ⌘K or Ctrl+K.</p><h3>Arrange your window</h3><p>Drag the title bar to move a window. The red control closes it, yellow minimizes it to the dock, and green changes its size. Press Escape to return to the desktop.</p>';
  }
}
function valid(route){
  const [app,key,...rest]=route.split('/');
  if(rest.length)return false;
  if(!key)return Object.hasOwn(apps,app)||app==='help';
  return (app==='projects'&&Object.hasOwn(projects,key))||(app==='services'&&Object.hasOwn(services,key));
}
function render(route,focus=true){
  current=route;const app=route.split('/')[0];panel.hidden=false;
  $('#window-title').textContent=apps[app]?.label||'Desktop guide';$('.app-name').textContent=apps[app]?.label||'Finder';
  content.innerHTML=view(route);content.scrollTop=0;
  if(route==='contact')for(const field of content.querySelectorAll('[name]'))field.value=draft[field.name];
  document.querySelectorAll('.sidebar button').forEach(b=>b.classList.toggle('current',b.dataset.app===app));
  document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('running',b.dataset.app===app));
  if(focus)content.focus({preventScroll:true});
}
function syncRoute(){
  const route=location.hash.slice(1);
  if(route&&valid(route)){render(route);return}
  panel.hidden=true;current='';$('.app-name').textContent='Finder';
  document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('running',b.dataset.app===(minimized.split('/')[0]||'finder')));
}
function navigate(route){
  if(!valid(route))return;
  if(panel.hidden&&document.activeElement instanceof HTMLElement)lastTrigger=document.activeElement;
  if(minimized.split('/')[0]===route)route=minimized;
  minimized='';closeMenu();closeSearch(false);
  if(location.hash.slice(1)===route)render(route);else location.hash=route;
}
function home(minimize=false){
  minimized=minimize?current:'';
  history.replaceState(null,'',location.pathname+location.search);
  syncRoute();if(!minimize){panel.classList.remove('max');panel.removeAttribute('style')}
  if(lastTrigger?.isConnected&&!lastTrigger.closest('[hidden]'))lastTrigger.focus({preventScroll:true});else $('.explore').focus({preventScroll:true});
}
function closeMenu(){pop.hidden=true;document.querySelectorAll('[data-menu][aria-expanded]').forEach(b=>b.setAttribute('aria-expanded','false'))}
const menus={
  Studio:[['About VRYKS','notes'],['Appearance…','settings'],['Contact the studio','contact']],
  Finder:[['Open Finder','finder'],['Show desktop','!close']],
  File:[['Open projects','projects'],['Open services','services'],['New project brief','contact']],
  View:[['Appearance…','settings'],['Switch appearance','!theme'],['Find in studio…','!search']],
  Go:[['Studio desktop','finder'],['Projects','projects'],['Services','services'],['Studio Notes','notes'],['Contact Card','contact']],
  Window:[['Open Finder','finder'],['Zoom window','!zoom'],['Minimize window','!minimize'],['Show desktop','!close']],
  Help:[['Desktop guide','help'],['Contact the studio','contact']]
};
function openMenu(b){
  const was=b.getAttribute('aria-expanded')==='true'&&!pop.hidden;
  closeMenu();if(was)return;
  const items=menus[b.dataset.menu].filter(([,r])=>current||!['!minimize','!zoom'].includes(r));
  pop.innerHTML=items.map(([label,r])=>'<button '+(r.startsWith('!')?'data-action="'+r.slice(1):'data-app="'+r)+'">'+label+'</button>').join('');
  pop.hidden=false;pop.style.left=Math.max(5,Math.min(b.getBoundingClientRect().left,innerWidth-pop.offsetWidth-5))+'px';b.setAttribute('aria-expanded','true');
}
const searchable=[...Object.entries(apps).map(([id,a])=>[id,a.label,'App']),...Object.entries(services).map(([id,s])=>['services/'+id,s.name,s.tag]),...Object.entries(projects).map(([id,p])=>['projects/'+id,p.name,p.tag])];
function results(){
  const query=$('#search-field').value.trim().toLowerCase();
  const found=searchable.filter(([,s,t])=>(s+' '+t).toLowerCase().includes(query));
  $('#results').innerHTML=found.map(([r,s,t])=>'<button class="result" data-app="'+r+'">'+s+'<small>'+t+'</small></button>').join('')||'<p class="empty">No matching services or projects.</p>';
}
function openSearch(){closeMenu();searchTrigger=document.activeElement;searchLayer.hidden=false;$('#search-field').value='';results();$('#search-field').focus()}
function closeSearch(focus=true){if(searchLayer.hidden)return;searchLayer.hidden=true;if(focus&&searchTrigger?.isConnected)searchTrigger.focus()}
function handleAction(id){
  closeMenu();
  if(id==='theme')setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
  if(id==='search')openSearch();
  if(id==='exit-search')closeSearch();
  if(id==='close'||id==='minimize')home(id==='minimize');
  if(id==='zoom'&&current)panel.classList.toggle('max');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(b?.dataset.menu){openMenu(b);return}
  closeMenu();
  if(b?.dataset.app)navigate(b.dataset.app);
  if(b?.dataset.action)handleAction(b.dataset.action);
  if(b?.dataset.themeChoice)setTheme(b.dataset.themeChoice);
  if(e.target===searchLayer)closeSearch();
});
document.addEventListener('input',e=>{
  if(e.target.closest('.brief-form'))draft[e.target.name]=e.target.value;
});
document.addEventListener('submit',e=>{
  if(!e.target.matches('.brief-form'))return;
  e.preventDefault();const data=new FormData(e.target),brand=data.get('brand').trim(),brief=data.get('brief').trim();
  if(!brand||!brief)return;
  location.href='mailto:contact@vryks.com?subject='+encodeURIComponent('Marketing project brief — '+brand)+'&body='+encodeURIComponent('Hello VRYKS,\n\n'+brief+'\n\n'+brand);
});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(searchLayer.hidden)openSearch();else closeSearch();return}
  if(e.key==='Escape'){if(!searchLayer.hidden)closeSearch();else if(!pop.hidden)closeMenu();else if(current)home();return}
  if(!searchLayer.hidden){
    if(e.key==='Enter'&&e.target===$('#search-field')){const b=$('.result');if(b)navigate(b.dataset.app)}
    if(e.key==='Tab'){const nodes=[...searchLayer.querySelectorAll('input,button')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}}
  }
});
$('#search-field').addEventListener('input',results);
const handle=$('#window-handle');
let drag=null;
handle.addEventListener('pointerdown',e=>{
  if(e.target.closest('button')||panel.classList.contains('max')||innerWidth<=600||e.button!==0)return;
  const rect=panel.getBoundingClientRect(),area=$('.desktop').getBoundingClientRect();
  drag={x:e.clientX-rect.left,y:e.clientY-rect.top,area};handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove',e=>{
  if(!drag)return;
  panel.style.transform='none';panel.style.left=Math.min(Math.max(0,e.clientX-drag.x),Math.max(0,innerWidth-panel.offsetWidth))+'px';
  panel.style.top=Math.min(Math.max(0,e.clientY-drag.y-drag.area.top),Math.max(0,drag.area.height-panel.offsetHeight))+'px';
});
handle.addEventListener('lostpointercapture',()=>drag=null);
handle.addEventListener('dblclick',e=>{if(!e.target.closest('button'))handleAction('zoom')});
window.addEventListener('hashchange',syncRoute);
window.addEventListener('resize',()=>{panel.removeAttribute('style');closeMenu()});
init();

