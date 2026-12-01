import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Ejecutar desde la raíz del portfolio. No modifica educación, proyectos ni sprites existentes.
const paths = ['public/assets/main.js', 'public/assets/style.css'].map(p => resolve(p));
if (!paths.every(existsSync)) throw new Error('Ejecuta este script desde la carpeta raíz del portfolio.');
const [main, css] = paths.map(p => readFileSync(p, 'utf8'));
const marker = '/* Experience timeline v2 */';
const oldRender = /\$\('#jobs'\)\.innerHTML\s*=\s*jobs\.map\(j\s*=>\s*`<article class="job">[\s\S]*?`\)\.join\(''\);/;
if (css.includes(marker) && main.includes('renderExperience(i);')) { console.log('La actualización de experiencia ya está instalada.'); process.exit(0); }
if (css.includes(marker) || main.includes('function renderExperience(') || !oldRender.test(main) || !main.includes('function render(){')) throw new Error('El renderizado de experiencia no coincide con la versión original. No se ha modificado ningún archivo.');

const helper = `// Experience timeline: metadata and original pixel-art icons.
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
  root.innerHTML=\`<ol class="xp-timeline">\${jobs.map((j,k)=>{
    const m=experienceMeta[j.company]||{icon:'vote',type:['EXPERIENCE','EXPERIENCIA'],tags:[]};
    const opened=existing.length?open.has(j.company):k===0;
    return \`<li class="xp-item"><details class="xp-card" data-xp-company="\${esc(j.company)}" \${opened?'open':''}><summary><span class="xp-icon">\${experienceIcon(m.icon)}</span><span class="xp-info"><span class="xp-type">\${String(k+1).padStart(2,'0')} / \${esc(m.type[i])}</span><span class="xp-company">\${esc(j.company)}</span><span class="xp-role">\${esc(j.role)}</span></span><span class="xp-date">\${esc(j.date[i])}</span><span class="xp-toggle" aria-hidden="true"></span></summary><div class="xp-detail"><span class="xp-type">\${i?'RESPONSABILIDADES Y CONTRIBUCIONES':'RESPONSIBILITIES & CONTRIBUTIONS'}</span><ul>\${j.points[i].map(p=>\`<li>\${esc(p)}</li>\`).join('')}</ul><div class="tags xp-tags">\${m.tags.map(tag=>\`<span class="tag">\${esc(tag)}</span>\`).join('')}</div>\${m.link?\`<a class="repo" href="\${m.link}" target="_blank" rel="noopener noreferrer">\${i?'Ver proyecto de votación':'View voting project'} ↗</a>\`:''}</div></details></li>\`;
  }).join('')}</ol>\`;
}
`;
const extraCSS = `
/* Experience timeline v2 */
#jobs { --xp-outline:#334d29; --xp-gold:#e8b84e; --xp-gold-dark:#a96d22; --xp-light:#fff0b5; --xp-green:#8db66d; }
html[data-theme=dark] #jobs { --xp-outline:#c2d3b8; --xp-gold:#f0bb58; --xp-gold-dark:#916028; --xp-light:#fff0b5; --xp-green:#53783c; }
.xp-timeline { list-style:none; margin:0; padding:0 0 0 30px; position:relative; display:grid; gap:20px; }
.xp-timeline::before { content:''; position:absolute; left:7px; top:0; bottom:0; width:1px; background:var(--accent); opacity:.6; }
.xp-item { position:relative; min-width:0; }
.xp-item::before { content:''; position:absolute; top:34px; left:-28px; width:11px; height:11px; background:var(--accent); box-shadow:0 0 0 4px var(--bg); }
.xp-card { border:1px solid var(--grid); background:var(--panel); transition:border-color .2s; }
.xp-card:hover,.xp-card[open] { border-color:var(--accent); }
.xp-card summary { list-style:none; display:grid; grid-template-columns:64px minmax(0,1fr) auto 28px; align-items:center; gap:18px; padding:23px 24px; cursor:pointer; }
.xp-card summary::-webkit-details-marker { display:none; }
.xp-card summary::marker { content:''; }
.xp-card summary:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
.xp-icon { width:64px; height:64px; display:grid; place-items:center; border:1px solid var(--grid); background:var(--bg); }
.xp-icon svg { width:48px; height:48px; image-rendering:pixelated; transition:transform .15s steps(2,end); }
.xp-card summary:hover .xp-icon svg { transform:translateY(-3px); }
.xp-info { display:grid; gap:5px; min-width:0; }
.xp-type { font:700 12px/1.5 var(--mono); color:var(--accent); letter-spacing:.04em; overflow-wrap:anywhere; }
.xp-company { font-size:clamp(22px,2.7vw,32px); line-height:1.15; font-weight:750; color:var(--accent); letter-spacing:-.03em; }
.xp-role { color:var(--ink); font-size:18px; font-weight:600; line-height:1.4; }
.xp-date { color:var(--accent); border:1px solid var(--grid); background:var(--bg); padding:7px 10px; white-space:nowrap; font:700 13px var(--mono); }
.xp-toggle { width:28px; height:28px; display:grid; place-items:center; border:1px solid var(--grid); color:var(--accent); }
.xp-toggle::before { content:'+'; font:700 19px var(--mono); }
.xp-card[open] .xp-toggle::before { content:'−'; }
.xp-detail { padding:0 24px 24px 106px; }
.xp-detail > .xp-type { display:block; border-top:1px solid var(--grid); padding-top:18px; }
.xp-detail ul { margin:12px 0 18px; padding-left:20px; max-width:860px; color:var(--muted); font-size:17px; line-height:1.65; }
.xp-detail li { margin:7px 0; }
.xp-detail li::marker { color:var(--accent); }
.xp-tags .tag { font-size:13px; padding:6px 10px; }
.xp-detail .repo { font-size:14px; }
@media (max-width:760px) {
  .xp-card summary { grid-template-columns:48px minmax(0,1fr) 28px; gap:10px 12px; padding:16px; }
  .xp-icon { width:48px; height:48px; grid-column:1; grid-row:1; }
  .xp-icon svg { width:32px; height:32px; }
  .xp-info { grid-column:2; grid-row:1; }
  .xp-toggle { grid-column:3; grid-row:1; }
  .xp-date { grid-column:2 / -1; grid-row:2; justify-self:start; white-space:normal; font-size:12px; }
  .xp-role { font-size:16px; }
  .xp-detail { padding:0 16px 20px; }
  .xp-detail ul { font-size:16px; }
}
@media (max-width:400px) {
  .xp-timeline { padding-left:22px; }
  .xp-item::before { left:-20px; }
  .xp-card summary { grid-template-columns:32px minmax(0,1fr) 24px; gap:8px; padding:12px; }
  .xp-icon { width:32px; height:32px; }
  .xp-icon svg { width:24px; height:24px; }
  .xp-toggle { width:24px; height:24px; }
  .xp-type { font-size:10px; }
}
@media (prefers-reduced-motion:reduce) { .xp-icon svg { transition:none; } .xp-card summary:hover .xp-icon svg { transform:none; } }
`;
const nextMain=main.replace(oldRender,()=> 'renderExperience(i);').replace('function render(){',()=>helper+'\nfunction render(){');
const nextCSS=css.trimEnd()+'\n'+extraCSS;
// Preserve all other code; validate the expected replacement before writing.
if (!nextMain.includes('renderExperience(i);') || oldRender.test(nextMain)) throw new Error('No se pudo completar la sustitución. No se ha modificado ningún archivo.');
paths.forEach((p,i)=>writeFileSync(p,[nextMain,nextCSS][i],'utf8'));
console.log('Experiencia actualizada: main.js y style.css. La educación y el resto del código se han conservado.');
