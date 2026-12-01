import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

// Run in the portfolio root. Only the stack renderer and its CSS are touched.
const paths = ['public/assets/main.js','public/assets/style.css'].map(p=>resolve(p));
if (!paths.every(existsSync)) throw new Error('Ejecuta el script desde la raíz del portfolio.');
const [main,css]=paths.map(p=>readFileSync(p,'utf8'));
const marker='/* Technical stack timeline v3 */';
const oldRender=/\$\('#tools'\)\.innerHTML\s*=\s*tools\.map\(g\s*=>\s*`<div class="toolgroup">[\s\S]*?`\)\.join\(''\);/;
if(css.includes(marker)&&main.includes('renderTechnicalStack(i);')) {console.log('El stack ya está actualizado.');process.exit(0);}
if(css.includes(marker)||main.includes('function renderTechnicalStack(')||!oldRender.test(main)||!main.includes('function render(){')) throw new Error('El renderizado del stack ha cambiado. No se ha modificado ningún archivo.');

// Original, self-contained vector pictograms. Brand-inspired colors and motifs,
// not official brand logo assets. No CDN, external images or fonts required.
const stackGroups=[
 {id:'data', icon:'pipeline', description:['Ingestion, transformation, data integration and quality.','Ingesta, transformación, integración y calidad de datos.']},
 {id:'ml', icon:'network', description:['Predictive models, recommendation systems and numerical computing.','Modelos predictivos, sistemas de recomendación y cálculo numérico.']},
 {id:'db', icon:'database', description:['Relational and document databases, analytical storage and querying.','Bases relacionales y documentales, almacenamiento analítico y consultas.']},
 {id:'cloud', icon:'cloud', description:['Cloud platforms and infrastructure fundamentals.','Plataformas cloud y fundamentos de infraestructura.']},
 {id:'bi', icon:'chart', description:['Dashboards, visual analytics and business intelligence.','Cuadros de mando, analítica visual e inteligencia de negocio.']},
 {id:'dev', icon:'terminal', description:['APIs, web development, version control and development environments.','APIs, desarrollo web, control de versiones y entornos de desarrollo.']}
];
const stackItems={
 'Python':['python','Programming language','Lenguaje de programación'],
 'SQL':['database','Query language','Lenguaje de consulta'],
 'Alteryx':['alteryx','ETL & automation','ETL y automatización'],
 'Pandas':['pandas','Data manipulation','Manipulación de datos'],
 'ETL':['pipeline','Data integration','Integración de datos'],
 'Data Modeling':['network','Data structures','Estructuras de datos'],
 'Data Quality':['check','Data validation','Validación de datos'],
 'Power Automate':['automate','Workflow automation','Automatización de flujos'],
 'Scikit-learn':['sklearn','Machine learning library','Librería de machine learning'],
 'NumPy':['numpy','Numerical computing','Cálculo numérico'],
 'Predictive Modeling':['chart','Predictive analytics','Analítica predictiva'],
 'Recommendation Systems':['network','Personalized ranking','Ranking personalizado'],
 'MySQL':['mysql','Relational database','Base de datos relacional'],
 'SQL Server':['sqlserver','Relational database','Base de datos relacional'],
 'MongoDB':['mongo','Document database','Base de datos documental'],
 'SAP HANA':['sap','In-memory data platform','Plataforma de datos en memoria'],
 'Microsoft Azure':['azure','Cloud platform','Plataforma cloud'],
 'AWS':['aws','Cloud platform','Plataforma cloud'],
 'Power BI':['powerbi','Business intelligence','Inteligencia de negocio'],
 'Tableau':['tableau','Visual analytics','Analítica visual'],
 'FastAPI':['fastapi','Python API framework','Framework de APIs en Python'],
 'Node.js':['node','JavaScript runtime','Entorno de ejecución JavaScript'],
 'React':['react','User interfaces','Interfaces de usuario'],
 'Git':['git','Version control','Control de versiones'],
 'Linux':['linux','Operating system','Sistema operativo'],
 'R':['r','Statistical computing','Cálculo estadístico'],
 'Java':['java','Programming language','Lenguaje de programación']
};
// 24x24 vector glyphs, crisp 24-cell grid for the category symbols.
const stackGlyphs={
 pipeline:'<path fill="currentColor" d="M2 3h6v6H2zM16 15h6v6h-6zM10 5h10v2h-8v4h6v2h-8zM7 10h2v8h5v2H7z"/><path fill="currentColor" d="M18 10h2v2h2v2h-4z"/>',
 network:'<path stroke="currentColor" stroke-width="2" fill="none" d="M5 5l7 7 7-7M5 19l7-7 7 7"/><path fill="currentColor" d="M2 2h6v6H2zM16 2h6v6h-6zM9 9h6v6H9zM2 16h6v6H2zM16 16h6v6h-6z"/>',
 database:'<path fill="currentColor" d="M6 2h12v2h3v16h-3v2H6v-2H3V4h3zm-1 5v3h14V7h-3v2H8V7zm0 7v3h14v-3h-3v2H8v-2z"/>',
 cloud:'<path fill="currentColor" d="M8 3h8v3h4v4h3v8h-3v3H4v-3H1v-8h4V6h3z"/><path fill="var(--panel)" d="M8 13h8v2H8zM11 10h2v8h-2z"/>',
 chart:'<path fill="currentColor" d="M2 2h2v18h18v2H2zM6 14h4v5H6zM12 9h4v10h-4zM18 4h4v15h-4z"/>',
 terminal:'<path fill="currentColor" d="M1 3h22v18H1zm2 3v13h18V6zM5 8h2v2h2v4H7v2H5v-2h2v-4H5zm7 6h6v2h-6z"/>',
 check:'<path fill="currentColor" d="M4 3h16v18H4z"/><path stroke="var(--panel)" stroke-width="2.5" fill="none" d="m7 12 3 3 7-7"/>',
 python:'<path fill="#3776AB" d="M12 2c-5 0-5 2-5 5v2h6v1H5c-3 0-3 3-3 6s2 5 5 5h2v-4c0-3 2-4 5-4h3c3 0 4-2 4-5s-1-6-4-6z"/><circle cx="10" cy="5" r="1" fill="white"/><path fill="#FFD343" d="M12 22c5 0 5-2 5-5v-2h-6v-1h8c3 0 3-3 3-6s-2-5-5-5h-2v4c0 3-2 4-5 4H7c-3 0-4 2-4 5s1 6 4 6z" transform="translate(0 1) scale(1 .94)"/><circle cx="14" cy="19" r="1" fill="#604e1b"/>',
 alteryx:'<circle cx="12" cy="12" r="10" fill="#1574BA"/><g fill="white"><circle cx="6" cy="12" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="17" cy="16" r="2"/></g><path stroke="white" stroke-width="1.7" d="m6 12 8-6 3 10-11-4" fill="none"/>',
 pandas:'<path fill="#6959B9" d="M3 2h3v13H3zM8 7h3v15H8zM13 2h3v15h-3zM18 8h3v14h-3z"/><path fill="#E84D8A" d="M8 3h3v3H8zM13 18h3v3h-3z"/><path fill="#F0BD42" d="M3 17h3v3H3zM18 3h3v3h-3z"/>',
 automate:'<path fill="#3778E5" d="M2 4h12l8 8-8 8H2l8-8z"/><path fill="#75B9FC" d="M2 4h8l8 8-8 8H2l8-8z"/>',
 sklearn:'<circle cx="8" cy="8" r="6" fill="#3999C5"/><ellipse cx="14" cy="15" rx="9" ry="7" fill="#F59C3C"/><path fill="white" d="M7 13h3v2H7zM11 10h3v2h-3zM15 15h4v2h-4z"/>',
 numpy:'<path fill="#4C86B6" d="m12 1 11 6v11l-11 6-11-6V7z"/><path fill="#8BC9E7" d="m12 1 11 6-11 6L1 7z"/><path fill="#244C79" d="M12 13v11l11-6V7z"/><path stroke="white" stroke-width="1.5" fill="none" d="M4 16v-5l5 8v-5"/>',
 mysql:'<path fill="none" stroke="#448BB0" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M2 5c8-1 14 2 17 10l3 4-5-2-2 3-2-6C8 13 5 9 2 5z"/><circle fill="#E4A046" cx="9" cy="8" r="1.3"/>',
 sqlserver:'<path stroke="#E05C55" fill="none" stroke-width="1.5" d="M4 20 20 3 3 7 19 20 4 20 20 3M5 9l13 7M8 6l8 13M4 20l15-9"/>',
 mongo:'<path fill="#52A854" d="M12 1c-1 5-7 8-7 14a7 7 0 0 0 14 0c0-6-6-9-7-14z"/><path stroke="#D1E8C5" stroke-width="1.3" d="M12 8v15"/>',
 sap:'<path fill="#0788CF" d="M1 4h22l-5 16H1z"/><text x="3" y="15" font-family="Arial,sans-serif" font-size="8" font-weight="bold" fill="white">SAP</text>',
 azure:'<path fill="#247DCA" d="M9 2h6L7 22H1z"/><path fill="#38A9ED" d="M15 2 23 22H9l-3-5h11L11 7z"/>',
 aws:'<text x="1" y="13" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="currentColor">aws</text><path d="M3 16q9 7 17 0m-4 0 5-1-1 4" fill="none" stroke="#F5A623" stroke-width="2" stroke-linecap="round"/>',
 powerbi:'<rect x="15" y="2" width="7" height="20" rx="1.5" fill="#D99D13"/><rect x="8" y="8" width="7" height="14" rx="1.5" fill="#E9B62C"/><rect x="1" y="14" width="7" height="8" rx="1.5" fill="#F6D85B"/>',
 tableau:'<g stroke-width="1.8"><path stroke="#E47D42" d="M12 7v10M7 12h10"/><path stroke="#468CC5" d="M12 1v5M9.5 3.5h5M3 8v6M0 11h6M21 8v6M18 11h6"/><path stroke="#C55C52" d="M12 18v6M9 21h6M5 2v5M2.5 4.5h5M19 17v5M16.5 19.5h5"/><path stroke="#E9B84E" d="M19 2v5M16.5 4.5h5M5 17v5M2.5 19.5h5"/></g>',
 fastapi:'<circle fill="#009688" cx="12" cy="12" r="11"/><path fill="white" d="m13 3-7 10h5l-1 8 8-11h-6z"/>',
 node:'<path fill="#529B42" d="m12 1 10 6v11l-10 5-10-5V7z"/><text x="4.7" y="16" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="white">JS</text>',
 react:'<g fill="none" stroke="#38B6D7" stroke-width="1.4"><ellipse cx="12" cy="12" rx="11" ry="4.5"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="2" fill="#38B6D7"/>',
 git:'<path fill="#E95740" d="m12 0 12 12-12 12L0 12z"/><path stroke="white" stroke-width="1.7" fill="none" d="m7 6 5 5v7m0-7 5 4"/><g fill="white"><circle cx="7" cy="6" r="2"/><circle cx="12" cy="11" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="17" cy="15" r="2"/></g>',
 linux:'<ellipse cx="12" cy="13" rx="8" ry="10" fill="#343A38" stroke="#8A9387" stroke-width=".6"/><ellipse cx="12" cy="15" rx="5" ry="6" fill="#F4F4EF"/><g fill="white"><ellipse cx="9.8" cy="7" rx="2" ry="3"/><ellipse cx="14.2" cy="7" rx="2" ry="3"/></g><g fill="#343A38"><circle cx="10" cy="7" r=".8"/><circle cx="14" cy="7" r=".8"/></g><path fill="#E9BA42" d="m8 10 4-2 4 2-4 3zM3 22v-3l7 1v3H3zm11 1v-3l7-1v3z"/>',
 r:'<ellipse cx="11" cy="10" rx="10" ry="7" fill="#9DA9B3"/><ellipse cx="11" cy="10" rx="7" ry="4" fill="var(--bg)"/><text x="8" y="22" font-family="Arial,sans-serif" font-size="19" font-weight="bold" fill="#3284CC">R</text>',
 java:'<path d="M9 1q-5 5 1 8M14 1q4 4-1 7" fill="none" stroke="#E45C39" stroke-width="1.6"/><path d="M4 11h13v6q-6 7-13 0zm13 1h3q4 4-3 5M2 22h20" fill="none" stroke="#418AB0" stroke-width="1.7"/>'
};
function stackIcon(name,category=false){return `<svg viewBox="0 0 24 24" ${category?'shape-rendering="crispEdges"':''} aria-hidden="true" focusable="false">${stackGlyphs[name]||stackGlyphs.terminal}</svg>`;}
function stackEscape(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderTechnicalStack(i){
 const host=document.querySelector('#tools');
 const previous=new Map([...host.querySelectorAll('details.stack-card')].map(n=>[n.dataset.stackId,n.open]));
 host.innerHTML=tools.map((g,j)=>{
  const meta=stackGroups[j]||{id:'extra-'+j,icon:'terminal',description:['Technical tools','Herramientas técnicas']};
  const items=g.items.map(a=>({name:a,info:stackItems[a]||['terminal','Technical skill','Habilidad técnica']}));
  const open=previous.has(meta.id)?previous.get(meta.id):j===0;
  return `<div class="stack-item"><details class="stack-card" data-stack-id="${meta.id}" ${open?'open':''}><summary><span class="stack-category-icon">${stackIcon(meta.icon,true)}</span><span class="stack-heading"><span class="stack-index">0${j+1} / ${i?'ESPECIALIDAD':'SPECIALTY'}</span><span class="stack-title">${stackEscape(g.name[i])}</span><span class="stack-description">${stackEscape(meta.description[i])}</span></span><span class="stack-preview" aria-hidden="true">${items.slice(0,4).map(a=>`<span>${stackIcon(a.info[0])}</span>`).join('')}</span><span class="stack-count">${String(items.length).padStart(2,'0')} ${i?'ELEMENTOS':'ITEMS'}</span><span class="stack-toggle" aria-hidden="true"></span></summary><div class="stack-detail"><ul class="stack-inventory">${items.map(a=>`<li class="stack-tech"><span class="stack-tech-icon">${stackIcon(a.info[0])}</span><span class="stack-tech-copy"><strong>${stackEscape(a.name)}</strong><small>${stackEscape(a.info[i?2:1])}</small></span></li>`).join('')}</ul></div></details></div>`;
 }).join('');
}
const helper='// Technical stack: offline vector icons and accessible native accordions.\n'+
 'const stackGroups='+JSON.stringify(stackGroups)+';\nconst stackItems='+JSON.stringify(stackItems)+';\nconst stackGlyphs='+JSON.stringify(stackGlyphs)+';\n'+[stackIcon,stackEscape,renderTechnicalStack].map(fn=>fn.toString()).join('\n');
const extraCSS=`
${marker}
#tools.tools{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;position:relative;padding-left:28px;border:0}
#tools.tools::before{content:'';position:absolute;left:5px;top:0;bottom:0;width:1px;background:var(--grid)}
.stack-item{position:relative;min-width:0}
.stack-item::before{content:'';position:absolute;left:-27px;top:36px;width:9px;height:9px;background:var(--accent);box-shadow:0 0 0 5px var(--bg)}
.stack-card{border:1px solid var(--grid);background:var(--bg);transition:border-color .18s,background .18s;min-width:0}
.stack-card[open],.stack-card:hover{border-color:var(--accent)}
.stack-card summary{display:grid;grid-template-columns:58px minmax(0,1fr) auto auto 30px;align-items:center;gap:18px;padding:22px;cursor:pointer;list-style:none}
.stack-card summary::-webkit-details-marker{display:none}
.stack-card summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.stack-category-icon{width:58px;height:58px;display:grid;place-items:center;background:var(--panel);border:1px solid var(--grid);color:var(--accent)}
.stack-category-icon svg{width:33px;height:33px;transition:transform .18s steps(3)}
.stack-card summary:hover .stack-category-icon svg{transform:translateY(-3px)}
.stack-heading{display:grid;gap:4px;min-width:0}
.stack-index{font:700 11px var(--mono);letter-spacing:.04em;color:var(--accent)}
.stack-title{font-size:clamp(20px,2.4vw,27px);font-weight:750;line-height:1.15;letter-spacing:-.035em;color:var(--accent)}
.stack-description{font-size:15px;line-height:1.4;color:var(--muted)}
.stack-preview{display:flex;align-items:center;gap:5px}
.stack-preview>span{display:grid;place-items:center;width:30px;height:30px;background:var(--panel);border:1px solid var(--grid);color:var(--accent)}
.stack-preview svg{width:20px;height:20px}
.stack-count{font:12px var(--mono);color:var(--muted);white-space:nowrap}
.stack-toggle{display:grid;place-items:center;width:30px;height:30px;border:1px solid var(--grid);color:var(--accent)}
.stack-toggle::before{content:'+';font:700 20px var(--mono);line-height:1}
.stack-card[open] .stack-toggle::before{content:'−'}
.stack-detail{padding:0 22px 22px}
.stack-inventory{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;border-top:1px solid var(--grid);padding:20px 0 0;margin:0;list-style:none}
.stack-tech{min-width:0;display:flex;align-items:center;gap:12px;background:var(--panel);border:1px solid var(--grid);padding:13px 12px;transition:border-color .18s,transform .18s}
.stack-tech:hover{border-color:var(--accent);transform:translateY(-2px)}
.stack-tech-icon{flex:0 0 34px;width:34px;height:34px;display:grid;place-items:center;color:var(--accent)}
.stack-tech-icon svg{display:block;width:30px;height:30px}
.stack-tech-copy{min-width:0;display:grid;gap:4px}
.stack-tech strong{font:700 14px/1.3 var(--mono);overflow-wrap:anywhere;color:var(--ink)}
.stack-tech small{font-size:13px;line-height:1.3;color:var(--muted);overflow-wrap:anywhere}
@media(max-width:1000px){.stack-preview{display:none}.stack-card summary{grid-template-columns:52px minmax(0,1fr) auto 30px;gap:12px}.stack-category-icon{width:52px;height:52px}.stack-inventory{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:650px){#tools.tools{padding-left:20px;gap:12px}#tools.tools::before{left:3px}.stack-item::before{left:-20px;top:28px;width:7px;height:7px}.stack-card summary{grid-template-columns:42px minmax(0,1fr) 26px;gap:10px;padding:14px}.stack-category-icon{width:42px;height:42px}.stack-category-icon svg{width:26px;height:26px}.stack-count{grid-column:2;grid-row:2;font-size:10px}.stack-toggle{grid-column:3;grid-row:1;width:26px;height:26px}.stack-index{font-size:10px}.stack-description{font-size:14px}.stack-detail{padding:0 14px 14px}.stack-inventory{grid-template-columns:minmax(0,1fr);gap:7px;padding-top:12px}.stack-tech{padding:10px}.stack-tech strong{font-size:14px}}
@media(prefers-reduced-motion:reduce){.stack-tech:hover,.stack-card summary:hover .stack-category-icon svg{transform:none}}
`;
const nextMain=main.replace(oldRender,()=> 'renderTechnicalStack(i);').replace('function render(){',()=>helper+'\nfunction render(){');
if(!nextMain.includes('renderTechnicalStack(i);')||oldRender.test(nextMain)) throw new Error('No se pudo sustituir la sección. No se han modificado archivos.');
const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:nextMain,encoding:'utf8'});
if(check.status!==0) throw new Error('La comprobación de sintaxis ha fallado. No se ha modificado ningún archivo.\n'+check.stderr);
writeFileSync(paths[0],nextMain,'utf8');writeFileSync(paths[1],css.trimEnd()+'\n'+extraCSS,'utf8');
console.log('Stack actualizado: 6 categorías desplegables, iconos locales y fichas de tecnologías. Educación y experiencia intactas.');
