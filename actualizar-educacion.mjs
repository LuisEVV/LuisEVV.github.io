import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Run from the portfolio root. Only education-related code is changed.
const paths = ['public/assets/data.js', 'public/assets/main.js', 'public/assets/style.css'].map(p => resolve(p));
if (!paths.every(existsSync)) throw new Error('Ejecuta este script desde la carpeta raíz del portfolio.');
const [data, main, css] = paths.map(p => readFileSync(p, 'utf8'));
const marker = '/* Education timeline v2 */';
if (css.includes(marker)) { console.log('La actualización de educación ya está instalada.'); process.exit(0); }
const oldRender = /\$\('#degrees'\)\.innerHTML=degrees\.map\(d=>`<div class="degree">[\s\S]*?`\)\.join\(''\);/;
const oldData = /export const degrees=\[[^\n]*\];/;
if (!oldRender.test(main) || !oldData.test(data)) throw new Error('La sección de educación ya no coincide con la versión original. No se ha modificado ningún archivo.');
const newData = `export const degrees = [
  {
    name: ['MSc in Big Data Analytics and Visualization', 'Máster en Análisis y Visualización de Datos Masivos'],
    sub: ['Universidad Internacional de La Rioja (UNIR)', 'Universidad Internacional de La Rioja (UNIR)'],
    date: ['Nov 2025 – Jul 2026', 'Nov 2025 – Jul 2026'],
    type: ['MASTER’S DEGREE', 'MÁSTER UNIVERSITARIO'],
    detail: ['Specialization in big data analytics and visualization. Master’s thesis: hybrid video game recommendation system based on Steam interaction data.', 'Especialización en análisis y visualización de datos masivos. TFM: sistema híbrido de recomendación de videojuegos basado en datos de interacción de Steam.'],
    tags: ['Big Data', 'Machine Learning', 'Python', 'Data Visualization'],
    link: 'https://github.com/LuisEVV/Steam_Recomender_System_TFM'
  },
  {
    name: ['BSc in Computer Engineering — Computing', 'Grado en Ingeniería Informática — Computación'],
    sub: ['University of Málaga (UMA)', 'Universidad de Málaga (UMA)'],
    date: ['Sep 2021 – Jul 2025', 'Sep 2021 – Jul 2025'],
    type: ['BACHELOR’S DEGREE', 'GRADO UNIVERSITARIO'],
    detail: ['Computer engineering degree with a specialization in Computing. Bachelor’s thesis: EventCred, a project exploring verifiable credentials and digital identity for event management.', 'Grado en Ingeniería Informática con mención en Computación. TFG: EventCred, proyecto sobre credenciales verificables e identidad digital para la gestión de eventos.'],
    tags: ['Software Engineering', 'Databases', 'Digital Identity'],
    link: 'https://github.com/LuisEVV/EventCred-TFG'
  }
];`;
const newRender = `$('#degrees').innerHTML = \`<ol class="edu-timeline">\${degrees.map((d,j)=>\`<li class="edu-item"><details class="edu-card"><summary><span class="edu-icon" aria-hidden="true"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" width="28" height="28"><path fill="currentColor" d="M6 2h4v1h3v1h3v2h-3v1h-3v1H6V7H3V6H0V4h3V3h3zM3 9h2v1h6V9h2v4h-3v1H6v-1H3zM14 7h2v5h-2z"/></svg></span><span class="edu-info"><span class="edu-type">0\${j+1} / \${d.type[i]}</span><span class="edu-title">\${d.name[i]}</span><span class="edu-school">\${d.sub[i]}</span></span><time class="edu-date">\${d.date[i]}</time><span class="edu-toggle" aria-hidden="true"></span></summary><div class="edu-detail"><p>\${d.detail[i]}</p><div class="tags">\${d.tags.map(a=>\`<span class="tag">\${a}</span>\`).join('')}</div><a class="repo" href="\${d.link}" target="_blank" rel="noopener">\${i?'Ver proyecto académico':'View academic project'} ↗</a></div></details></li>\`).join('')}</ol><div class="edu-extra"><article><span class="edu-type">\${i?'CERTIFICACIONES':'CERTIFICATIONS'}</span><strong>Microsoft Certified: Azure Fundamentals</strong><small>AZ-900</small></article><article><span class="edu-type">\${i?'IDIOMAS':'LANGUAGES'}</span><strong>\${i?'Español · Nativo':'Spanish · Native'}</strong><strong>\${i?'Inglés · B2 (British Council)':'English · B2 (British Council)'}</strong></article></div>\`;`;
const extraCSS = `
/* Education timeline v2 */
.education { display: block; margin-top: 72px; padding-top: 32px; }
.education h3 { font-size: clamp(32px, 4vw, 48px); margin: 12px 0 32px; }
.edu-timeline { list-style: none; padding: 0 0 0 30px; margin: 0; position: relative; display: grid; gap: 20px; }
.edu-timeline::before { content: ''; position: absolute; left: 7px; top: 0; bottom: 0; width: 1px; background: var(--accent); opacity: .6; }
.edu-item { position: relative; min-width: 0; }
.edu-item::before { content: ''; position: absolute; top: 34px; left: -28px; width: 11px; height: 11px; background: var(--accent); box-shadow: 0 0 0 4px var(--bg); }
.edu-card { border: 1px solid var(--grid); background: var(--panel); transition: border-color .2s; }
.edu-card:hover, .edu-card[open] { border-color: var(--accent); }
.edu-card summary { list-style: none; display: grid; grid-template-columns: 52px minmax(0, 1fr) auto 28px; align-items: center; gap: 18px; padding: 23px 24px; cursor: pointer; }
.edu-card summary::-webkit-details-marker { display: none; }
.edu-card summary::marker { content: ''; }
.edu-card summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.edu-icon { width: 52px; height: 52px; display: grid; place-items: center; border: 1px solid var(--grid); color: var(--accent); background: var(--bg); }
.edu-info { display: grid; gap: 5px; }
.edu-type { font: 700 12px/1.5 var(--mono); color: var(--accent); letter-spacing: .04em; }
.edu-title { font-size: clamp(19px, 2.3vw, 25px); line-height: 1.25; font-weight: 700; color: var(--accent); }
.edu-school { color: var(--ink); font-size: 17px; font-weight: 600; }
.edu-date { color: var(--accent); border: 1px solid var(--grid); background: var(--bg); padding: 7px 10px; white-space: nowrap; font: 700 12px var(--mono); }
.edu-toggle { width: 28px; height: 28px; display: grid; place-items: center; border: 1px solid var(--grid); color: var(--accent); }
.edu-toggle::before { content: '+'; font: 700 19px var(--mono); }
.edu-card[open] .edu-toggle::before { content: '−'; }
.edu-detail { padding: 0 24px 24px 94px; }
.edu-detail p { color: var(--muted); font-size: 17px; line-height: 1.65; margin: 0; max-width: 850px; }
.edu-extra { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 30px 0 0 30px; }
.edu-extra article { display: grid; gap: 8px; padding: 20px 24px; border: 1px solid var(--grid); background: var(--panel); }
.edu-extra strong { font-size: 17px; line-height: 1.4; }
.edu-extra small { font: 14px var(--mono); color: var(--muted); }
@media (max-width: 760px) {
  .edu-card summary { grid-template-columns: 42px minmax(0,1fr) 28px; gap: 10px 12px; padding: 16px; }
  .edu-icon { width: 42px; height: 42px; grid-column: 1; grid-row: 1; }
  .edu-info { grid-column: 2; grid-row: 1; }
  .edu-toggle { grid-column: 3; grid-row: 1; }
  .edu-date { grid-column: 2 / -1; grid-row: 2; justify-self: start; white-space: normal; }
  .edu-detail { padding: 0 16px 20px; }
  .edu-school { font-size: 15px; }
  .edu-extra { grid-template-columns: 1fr; }
}
@media (max-width: 400px) {
  .edu-timeline { padding-left: 22px; }
  .edu-item::before { left: -20px; }
  .edu-extra { margin-left: 22px; }
  .edu-card summary { grid-template-columns: minmax(0, 1fr) 28px; }
  .edu-icon { display: none; }
  .edu-info { grid-column: 1; }
  .edu-toggle { grid-column: 2; }
  .edu-date { grid-column: 1 / -1; }
}
`;
const results = [data.replace(oldData, () => newData), main.replace(oldRender, () => newRender), css.trimEnd() + '\n' + extraCSS];
paths.forEach((p,i) => writeFileSync(p, results[i], 'utf8'));
console.log('Educación actualizada: data.js, main.js y style.css. El resto del código se ha conservado.');
