import {copy,projects,jobs,tools,degrees,stages} from './data.js';
import {sprite,art,startWorld,startGrid} from './pixels.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return localStorage.getItem(k)||d}catch{return d}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const en=Object.fromEntries($$('[data-i]').map(n=>[n.dataset.i,n.innerHTML]));en.resume='Resume';
let lang=store.get('lv-language','en')==='es'?'es':'en', running=false, timers=[];
const world=startWorld($('#world'),$('#signal'),reduced);startGrid($('#grid'),reduced);
function t(key){return lang==='es'?copy.es[key]||en[key]:en[key]}
function redraw(){for(const c of $$('canvas[data-art]'))art(c,c.dataset.art);for(const c of $$('canvas[data-icon]')){const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);sprite(ctx,c.dataset.icon,7,7,5)}const c=$('#bye');c.getContext('2d').clearRect(0,0,c.width,c.height);sprite(c.getContext('2d'),'robot',16,16,11,{happy:true});world.redraw()}
// Experience timeline: metadata and original pixel-art icons.
const experienceMeta = {
  'EY': {
    icon: 'coin', type: ['FINANCIAL DATA / AUDIT','DATOS FINANCIEROS / AUDITORÍA'],
    tags: ['Alteryx','Python','SAP','ETL','Power BI','Data Quality']
  },
  'Vortico Tech': {
    icon: 'bolt', type: ['ENERGY / MACHINE LEARNING','ENERGÍA / MACHINE LEARNING'],
    tags: ['Python','Flama','Machine Learning','Predictive Modeling']
  },
  'Fortris': {
    icon: 'vote', type: ['BLOCKCHAIN / UNIVERSITY–INDUSTRY PROJECT','BLOCKCHAIN / COLABORACIÓN UNIVERSIDAD–EMPRESA'],
    tags: ['JavaScript','React','Node.js','Ethereum Sepolia','WalletConnect','MySQL'],
    link: 'https://github.com/piedadpg33/vote-system'
  }
};
const experienceIcons = {
  coin: [
    '................', '.....oooooo.....', '...ooyyyyyyoo...', '..oyhhhhhhhgyo..',
    '..oyhgggggggyo..', '.oyhggghgggggyo.', '.oyhggghhhgggyo.', '.oyhggghgggggyo.',
    '.oyhggghhhgggyo.', '.oyhggggghgggyo.', '.oyhggghhhgggyo.', '..oyggghggggyo..',
    '..oyggggggggyo..', '...ooyyyyyyoo...', '.....oooooo.....', '................'
  ],
  bolt: [
    '................', '.........oo.....', '........oyo.....', '.......oyyo.....',
    '......oyyho.....', '.....oyyho......', '....oyyho.......', '...oyyyyyyyo....',
    '...oooooyyo.....', '.......oyho.....', '......oyho......', '.....oyho.......',
    '....oyho........', '....oyo.........', '....oo..........', '................'
  ],
  vote: [
    '................', '......oooo......', '....oovvvvoo....', '..oovvvvvvvvoo..',
    '.ovvvvhhvvvvoo..', '.oooooooooooooo.', '..ohhhoohhhoo...', '..ohvhoohvhoo...',
    '..ohvhoohvhoo...', '..ohvhoohvhoo...', '..ohvhoohvhoo...', '..ohhhoohhhoo...',
    '.oooooooooooooo.', '.ovvvvvvvvvvvvo.', 'oooooooooooooooo', '................'
  ]
};
function experienceIcon(name){
  const palette={o:'var(--xp-outline)',y:'var(--xp-gold)',h:'var(--xp-light)',g:'var(--xp-gold-dark)',v:'var(--xp-green)'};
  const rows=experienceIcons[name]||experienceIcons.vote;
  return '<svg viewBox="0 0 16 16" width="40" height="40" shape-rendering="crispEdges" aria-hidden="true" focusable="false">'+rows.map((row,y)=>[...row].map((c,x)=>palette[c]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+palette[c]+'"/>':'').join('')).join('')+'</svg>';
}
function renderExperience(i){
  const root=$('#jobs');
  const existing=[...root.querySelectorAll('details[data-xp-company]')];
  const open=new Set(existing.filter(n=>n.open).map(n=>n.dataset.xpCompany));
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  root.innerHTML=`<ol class="xp-timeline">${jobs.map((j,k)=>{
    const m=experienceMeta[j.company]||{icon:'vote',type:['EXPERIENCE','EXPERIENCIA'],tags:[]};
    const opened=existing.length?open.has(j.company):k===0;
    return `<li class="xp-item"><details class="xp-card" data-xp-company="${esc(j.company)}" ${opened?'open':''}><summary><span class="xp-icon">${experienceIcon(m.icon)}</span><span class="xp-info"><span class="xp-type">${String(k+1).padStart(2,'0')} / ${esc(m.type[i])}</span><span class="xp-company">${esc(j.company)}</span><span class="xp-role">${esc(j.role)}</span></span><span class="xp-date">${esc(j.date[i])}</span><span class="xp-toggle" aria-hidden="true"></span></summary><div class="xp-detail"><span class="xp-type">${i?'RESPONSABILIDADES Y CONTRIBUCIONES':'RESPONSIBILITIES & CONTRIBUTIONS'}</span><ul>${j.points[i].map(p=>`<li>${esc(p)}</li>`).join('')}</ul><div class="tags xp-tags">${m.tags.map(tag=>`<span class="tag">${esc(tag)}</span>`).join('')}</div>${m.link?`<a class="repo" href="${m.link}" target="_blank" rel="noopener noreferrer">${i?'Ver proyecto de votación':'View voting project'} ↗</a>`:''}</div></details></li>`;
  }).join('')}</ol>`;
}

function render(){const i=lang==='es'?1:0;document.documentElement.lang=lang;for(const n of $$('[data-i]'))n.innerHTML=t(n.dataset.i);$('#language').textContent=i?'EN':'ES';$('#language').setAttribute('aria-label',i?'Switch to English':'Cambiar a español');$('#motion').textContent=world.isPaused()?t('resume'):t('pause');$('#motion').setAttribute('aria-pressed',String(world.isPaused()));$('#theme').setAttribute('aria-label',i?'Cambiar tema':'Switch theme');$('#projects').innerHTML=projects.map((p,j)=>`<article class="project"><div class="project-art"><canvas width="432" height="240" data-art="${p.art}" aria-hidden="true"></canvas><span class="art-tag">FIG. 0${j+1} / PIXEL STUDY</span></div><div><span class="meta">0${j+1} / ${p.kind[i]}</span><h3>${p.name}</h3><p>${p.desc[i]}</p><div class="tags">${p.tags.map(a=>`<span class="tag">${a}</span>`).join('')}</div><a class="repo" href="${p.url}" target="_blank" rel="noopener">${i?'Ver repositorio':'View repository'} ↗</a></div></article>`).join('');renderExperience(i);$('#tools').innerHTML=tools.map(g=>`<div class="toolgroup"><h3>${g.name[i]}</h3><div class="tags">${g.items.map(a=>`<span class="tag" tabindex="0">${a}</span>`).join('')}</div></div>`).join('');$('#degrees').innerHTML = `<ol class="edu-timeline">${degrees.map((d,j)=>`<li class="edu-item"><details class="edu-card"><summary><span class="edu-icon" aria-hidden="true"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" width="28" height="28"><path fill="currentColor" d="M6 2h4v1h3v1h3v2h-3v1h-3v1H6V7H3V6H0V4h3V3h3zM3 9h2v1h6V9h2v4h-3v1H6v-1H3zM14 7h2v5h-2z"/></svg></span><span class="edu-info"><span class="edu-type">0${j+1} / ${d.type[i]}</span><span class="edu-title">${d.name[i]}</span><span class="edu-school">${d.sub[i]}</span></span><time class="edu-date">${d.date[i]}</time><span class="edu-toggle" aria-hidden="true"></span></summary><div class="edu-detail"><p>${d.detail[i]}</p><div class="tags">${d.tags.map(a=>`<span class="tag">${a}</span>`).join('')}</div><a class="repo" href="${d.link}" target="_blank" rel="noopener">${i?'Ver proyecto académico':'View academic project'} ↗</a></div></details></li>`).join('')}</ol><div class="edu-extra"><article><span class="edu-type">${i?'CERTIFICACIONES':'CERTIFICATIONS'}</span><strong>Microsoft Certified: Azure Fundamentals</strong><small>AZ-900</small></article><article><span class="edu-type">${i?'IDIOMAS':'LANGUAGES'}</span><strong>${i?'Español · Nativo':'Spanish · Native'}</strong><strong>${i?'Inglés · B2 (British Council)':'English · B2 (British Council)'}</strong></article></div>`;$('#stages').innerHTML=stages.map(s=>`<div class="stage"><canvas width="64" height="64" data-icon="${s.art}" aria-hidden="true"></canvas><span>${s.name[i]}</span></div>`).join('');stopPipeline();redraw()}
function setTheme(){const dark=document.documentElement.dataset.theme==='dark';$('#theme').textContent=dark?'☀':'◐';$('#theme').setAttribute('aria-pressed',String(dark));document.querySelector('meta[name=theme-color]').content=dark?'#141914':'#F7F6EF';redraw()}
$('#theme').addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';store.set('lv-theme',document.documentElement.dataset.theme);setTheme()});$('#language').addEventListener('click',()=>{lang=lang==='en'?'es':'en';store.set('lv-language',lang);render()});$('#motion').addEventListener('click',()=>{const p=world.toggle();$('#motion').textContent=p?t('resume'):t('pause');$('#motion').setAttribute('aria-pressed',String(p))});
function stopPipeline(){timers.forEach(clearTimeout);timers=[];running=false;$('#run').disabled=false;$('#pipeline-status').textContent=lang==='es'?'LISTO / 0':'READY / 0';$$('.stage').forEach(n=>n.classList.remove('active','done'))}
$('#run').addEventListener('click',()=>{if(running)return;stopPipeline();running=true;$('#run').disabled=true;const nodes=$$('.stage'),delay=reduced?60:620;nodes.forEach((n,j)=>timers.push(setTimeout(()=>{if(j>0){nodes[j-1].classList.remove('active');nodes[j-1].classList.add('done')}n.classList.add('active');$('#pipeline-status').textContent=`${String(j+1).padStart(2,'0')} / ${stages[j].name[lang==='es'?1:0].toUpperCase()}`},j*delay)));timers.push(setTimeout(()=>{nodes.at(-1).classList.remove('active');nodes.at(-1).classList.add('done');$('#pipeline-status').textContent=lang==='es'?'✓ DATOS LISTOS / 5':'✓ DATA READY / 5';running=false;$('#run').disabled=false},nodes.length*delay))});
$('#year').textContent=new Date().getFullYear();render();setTheme();if(!reduced&&'IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');obs.unobserve(e.target)}}),{threshold:.12});$$('.section').forEach(n=>obs.observe(n))}
