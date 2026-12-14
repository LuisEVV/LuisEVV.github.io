import { copy, profile, steamInteractions, blockchainCourse, projectDetails, projects, jobs, tools, degrees, stages } from './data.js';
import { drawIcon, grid, readPalette, startMascot, startWorld } from './pixels.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
};
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 820px)');
const translated = $$('[data-i]').map(node => [node, node.textContent]);
let lang = storage.get('lv-language') === 'es' ? 'es' : 'en';
let timers = [];
let step = -1;
let running = false;

const ui = {
  en: {
    profile: 'More about me', navigation: 'Main navigation', menu: 'Menu', theme: 'Dark mode',
    diagram: 'Data pipeline', interactions: 'original Steam interactions', repository: 'repository',
    projectDetails: 'Technical details', responsibilities: 'Responsibilities & contributions',
    votingProject: 'View voting project', itemCount: 'tools', academic: 'View academic project',
    certifications: 'Certifications', languages: 'Languages', spanish: 'Spanish · Native',
    english: 'English · B2 (British Council)',
    resume: 'Resume animation', ready: 'Ready', done: 'Data ready',
    world: 'Pixel art robot, database and computer exchanging data'
  },
  es: {
    profile: 'Más sobre mí', navigation: 'Navegación principal', menu: 'Menú', theme: 'Modo oscuro',
    diagram: 'Pipeline de datos', interactions: 'interacciones originales de Steam', repository: 'repositorio',
    projectDetails: 'Detalles técnicos', responsibilities: 'Responsabilidades y contribuciones',
    votingProject: 'Ver proyecto de votación', itemCount: 'herramientas', academic: 'Ver proyecto académico',
    certifications: 'Certificaciones', languages: 'Idiomas', spanish: 'Español · Nativo',
    english: 'Inglés · B2 (British Council)',
    resume: 'Reanudar animación', ready: 'Listo', done: 'Datos listos',
    world: 'Robot, base de datos y ordenador en pixel art intercambiando datos'
  }
};

const paths = {
  external: 'M5 19 19 5M7 5h12v12',
  sun: 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
  moon: 'M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z'
};
const svg = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const icon = (name, size = 50) => `<canvas width="${size}" height="${size}" data-icon="${name}" aria-hidden="true"></canvas>`;
const chevron = '<span class="chevron" aria-hidden="true"></span>';
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const tags = values => `<ul class="tags">${values.map(value => `<li class="tag">${escape(value)}</li>`).join('')}</ul>`;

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
const stackGroups=[{"id":"data",
  "icon":"pipeline","description":["Ingestion, transformation, data integration and quality.","Ingesta, transformación, integración y calidad de datos."]},
  {"id":"ml",
  "icon":"network","description":["Predictive models, recommendation systems and numerical computing.","Modelos predictivos, sistemas de recomendación y cálculo numérico."]},
  {"id":"db",
  "icon":"database","description":["Relational and document databases, analytical storage and querying.","Bases relacionales y documentales, almacenamiento analítico y consultas."]},
  {"id":"cloud",
  "icon":"cloud","description":["Cloud platforms and infrastructure fundamentals.","Plataformas cloud y fundamentos de infraestructura."]},
  {"id":"bi",
  "icon":"chart","description":["Dashboards, visual analytics and business intelligence.","Cuadros de mando, analítica visual e inteligencia de negocio."]},
  {"id":"dev",
  "icon":"terminal","description":["APIs, web development, version control and development environments.","APIs, desarrollo web, control de versiones y entornos de desarrollo."]}];
const stackItems = {
  "Data Integration": ["pipeline", "Combining data from multiple sources", "Integración de datos de múltiples fuentes"],
  "Process Automation": ["automate", "Automating recurring tasks", "Automatización de tareas recurrentes"],
  "SciPy": ["numpy", "Scientific computing", "Computación científica"],
  "Feature Engineering": ["network", "Preparing model inputs", "Preparación de variables para modelos"],
  "Model Evaluation": ["check", "Measuring model performance", "Medición del rendimiento de modelos"],
  "Python":["python","Programming language","Lenguaje de programación"],
  "SQL":["database","Query language","Lenguaje de consulta"],
  "Alteryx":["alteryx","ETL & automation","ETL y automatización"],
  "Pandas":["pandas","Data manipulation","Manipulación de datos"],
  "ETL":["pipeline","Data integration","Integración de datos"],
  "Data Modeling":["network","Data structures","Estructuras de datos"],
  "Data Quality":["check","Data validation","Validación de datos"],
  "Power Automate":["automate","Workflow automation","Automatización de flujos"],
  "Scikit-learn":["sklearn","Machine learning library","Librería de machine learning"],
  "NumPy":["numpy","Numerical computing","Cálculo numérico"],
  "Predictive Modeling":["chart","Predictive analytics","Analítica predictiva"],
  "Recommendation Systems":["network","Personalized ranking","Ranking personalizado"],
  "MySQL":["mysql","Relational database","Base de datos relacional"],
  "SQL Server":["sqlserver","Relational database","Base de datos relacional"],
  "MongoDB":["mongo","Document database","Base de datos documental"],
  "SAP HANA":["sap","In-memory data platform","Plataforma de datos en memoria"],
  "Microsoft Azure":["azure","Cloud platform","Plataforma cloud"],
  "AWS":["aws","Cloud platform","Plataforma cloud"],
  "Power BI":["powerbi","Business intelligence","Inteligencia de negocio"],
  "Tableau":["tableau","Visual analytics","Analítica visual"],
  "FastAPI":["fastapi","Python API framework","Framework de APIs en Python"],
  "Node.js":["node","JavaScript runtime","Entorno de ejecución JavaScript"],
  "React":["react","User interfaces","Interfaces de usuario"],
  "Git":["git","Version control","Control de versiones"],
  "Linux":["linux","Operating system","Sistema operativo"],
  "R":["r","Statistical computing","Cálculo estadístico"],
  "Java":["java","Programming language","Lenguaje de programación"]};
const stackGlyphs={"pipeline":"<path fill=\"currentColor\" d=\"M2 3h6v6H2zM16 15h6v6h-6zM10 5h10v2h-8v4h6v2h-8zM7 10h2v8h5v2H7z\"/><path fill=\"currentColor\" d=\"M18 10h2v2h2v2h-4z\"/>",
  "network":"<path stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" d=\"M5 5l7 7 7-7M5 19l7-7 7 7\"/><path fill=\"currentColor\" d=\"M2 2h6v6H2zM16 2h6v6h-6zM9 9h6v6H9zM2 16h6v6H2zM16 16h6v6h-6z\"/>",
  "database":"<path fill=\"currentColor\" d=\"M6 2h12v2h3v16h-3v2H6v-2H3V4h3zm-1 5v3h14V7h-3v2H8V7zm0 7v3h14v-3h-3v2H8v-2z\"/>",
  "cloud":"<path fill=\"currentColor\" d=\"M8 3h8v3h4v4h3v8h-3v3H4v-3H1v-8h4V6h3z\"/><path fill=\"var(--panel)\" d=\"M8 13h8v2H8zM11 10h2v8h-2z\"/>",
  "chart":"<path fill=\"currentColor\" d=\"M2 2h2v18h18v2H2zM6 14h4v5H6zM12 9h4v10h-4zM18 4h4v15h-4z\"/>",
  "terminal":"<path fill=\"currentColor\" d=\"M1 3h22v18H1zm2 3v13h18V6zM5 8h2v2h2v4H7v2H5v-2h2v-4H5zm7 6h6v2h-6z\"/>",
  "check":"<path fill=\"currentColor\" d=\"M4 3h16v18H4z\"/><path stroke=\"var(--panel)\" stroke-width=\"2.5\" fill=\"none\" d=\"m7 12 3 3 7-7\"/>",
  "python":"<path fill=\"#3776AB\" d=\"M12 2c-5 0-5 2-5 5v2h6v1H5c-3 0-3 3-3 6s2 5 5 5h2v-4c0-3 2-4 5-4h3c3 0 4-2 4-5s-1-6-4-6z\"/><circle cx=\"10\" cy=\"5\" r=\"1\" fill=\"white\"/><path fill=\"#FFD343\" d=\"M12 22c5 0 5-2 5-5v-2h-6v-1h8c3 0 3-3 3-6s-2-5-5-5h-2v4c0 3-2 4-5 4H7c-3 0-4 2-4 5s1 6 4 6z\" transform=\"translate(0 1) scale(1 .94)\"/><circle cx=\"14\" cy=\"19\" r=\"1\" fill=\"#604e1b\"/>",
  "alteryx":"<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1574BA\"/><g fill=\"white\"><circle cx=\"6\" cy=\"12\" r=\"2\"/><circle cx=\"14\" cy=\"6\" r=\"2\"/><circle cx=\"17\" cy=\"16\" r=\"2\"/></g><path stroke=\"white\" stroke-width=\"1.7\" d=\"m6 12 8-6 3 10-11-4\" fill=\"none\"/>",
  "pandas":"<path fill=\"#6959B9\" d=\"M3 2h3v13H3zM8 7h3v15H8zM13 2h3v15h-3zM18 8h3v14h-3z\"/><path fill=\"#E84D8A\" d=\"M8 3h3v3H8zM13 18h3v3h-3z\"/><path fill=\"#F0BD42\" d=\"M3 17h3v3H3zM18 3h3v3h-3z\"/>",
  "automate":"<path fill=\"#3778E5\" d=\"M2 4h12l8 8-8 8H2l8-8z\"/><path fill=\"#75B9FC\" d=\"M2 4h8l8 8-8 8H2l8-8z\"/>",
  "sklearn":"<circle cx=\"8\" cy=\"8\" r=\"6\" fill=\"#3999C5\"/><ellipse cx=\"14\" cy=\"15\" rx=\"9\" ry=\"7\" fill=\"#F59C3C\"/><path fill=\"white\" d=\"M7 13h3v2H7zM11 10h3v2h-3zM15 15h4v2h-4z\"/>",
  "numpy":"<path fill=\"#4C86B6\" d=\"m12 1 11 6v11l-11 6-11-6V7z\"/><path fill=\"#8BC9E7\" d=\"m12 1 11 6-11 6L1 7z\"/><path fill=\"#244C79\" d=\"M12 13v11l11-6V7z\"/><path stroke=\"white\" stroke-width=\"1.5\" fill=\"none\" d=\"M4 16v-5l5 8v-5\"/>",
  "mysql":"<path fill=\"none\" stroke=\"#448BB0\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2 5c8-1 14 2 17 10l3 4-5-2-2 3-2-6C8 13 5 9 2 5z\"/><circle fill=\"#E4A046\" cx=\"9\" cy=\"8\" r=\"1.3\"/>",
  "sqlserver":"<path stroke=\"#E05C55\" fill=\"none\" stroke-width=\"1.5\" d=\"M4 20 20 3 3 7 19 20 4 20 20 3M5 9l13 7M8 6l8 13M4 20l15-9\"/>",
  "mongo":"<path fill=\"#52A854\" d=\"M12 1c-1 5-7 8-7 14a7 7 0 0 0 14 0c0-6-6-9-7-14z\"/><path stroke=\"#D1E8C5\" stroke-width=\"1.3\" d=\"M12 8v15\"/>",
  "sap":"<path fill=\"#0788CF\" d=\"M1 4h22l-5 16H1z\"/><text x=\"3\" y=\"15\" font-family=\"Arial,sans-serif\" font-size=\"8\" font-weight=\"bold\" fill=\"white\">SAP</text>",
  "azure":"<path fill=\"#247DCA\" d=\"M9 2h6L7 22H1z\"/><path fill=\"#38A9ED\" d=\"M15 2 23 22H9l-3-5h11L11 7z\"/>",
  "aws":"<text x=\"1\" y=\"13\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"currentColor\">aws</text><path d=\"M3 16q9 7 17 0m-4 0 5-1-1 4\" fill=\"none\" stroke=\"#F5A623\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
  "powerbi":"<rect x=\"15\" y=\"2\" width=\"7\" height=\"20\" rx=\"1.5\" fill=\"#D99D13\"/><rect x=\"8\" y=\"8\" width=\"7\" height=\"14\" rx=\"1.5\" fill=\"#E9B62C\"/><rect x=\"1\" y=\"14\" width=\"7\" height=\"8\" rx=\"1.5\" fill=\"#F6D85B\"/>",
  "tableau":"<g stroke-width=\"1.8\"><path stroke=\"#E47D42\" d=\"M12 7v10M7 12h10\"/><path stroke=\"#468CC5\" d=\"M12 1v5M9.5 3.5h5M3 8v6M0 11h6M21 8v6M18 11h6\"/><path stroke=\"#C55C52\" d=\"M12 18v6M9 21h6M5 2v5M2.5 4.5h5M19 17v5M16.5 19.5h5\"/><path stroke=\"#E9B84E\" d=\"M19 2v5M16.5 4.5h5M5 17v5M2.5 19.5h5\"/></g>",
  "fastapi":"<circle fill=\"#009688\" cx=\"12\" cy=\"12\" r=\"11\"/><path fill=\"white\" d=\"m13 3-7 10h5l-1 8 8-11h-6z\"/>",
  "node":"<path fill=\"#529B42\" d=\"m12 1 10 6v11l-10 5-10-5V7z\"/><text x=\"4.7\" y=\"16\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"white\">JS</text>",
  "react":"<g fill=\"none\" stroke=\"#38B6D7\" stroke-width=\"1.4\"><ellipse cx=\"12\" cy=\"12\" rx=\"11\" ry=\"4.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"11\" ry=\"4.5\" transform=\"rotate(60 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"11\" ry=\"4.5\" transform=\"rotate(120 12 12)\"/></g><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#38B6D7\"/>",
  "git":"<path fill=\"#E95740\" d=\"m12 0 12 12-12 12L0 12z\"/><path stroke=\"white\" stroke-width=\"1.7\" fill=\"none\" d=\"m7 6 5 5v7m0-7 5 4\"/><g fill=\"white\"><circle cx=\"7\" cy=\"6\" r=\"2\"/><circle cx=\"12\" cy=\"11\" r=\"2\"/><circle cx=\"12\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"15\" r=\"2\"/></g>",
  "linux":"<ellipse cx=\"12\" cy=\"13\" rx=\"8\" ry=\"10\" fill=\"#343A38\" stroke=\"#8A9387\" stroke-width=\".6\"/><ellipse cx=\"12\" cy=\"15\" rx=\"5\" ry=\"6\" fill=\"#F4F4EF\"/><g fill=\"white\"><ellipse cx=\"9.8\" cy=\"7\" rx=\"2\" ry=\"3\"/><ellipse cx=\"14.2\" cy=\"7\" rx=\"2\" ry=\"3\"/></g><g fill=\"#343A38\"><circle cx=\"10\" cy=\"7\" r=\".8\"/><circle cx=\"14\" cy=\"7\" r=\".8\"/></g><path fill=\"#E9BA42\" d=\"m8 10 4-2 4 2-4 3zM3 22v-3l7 1v3H3zm11 1v-3l7-1v3z\"/>",
  "r":"<ellipse cx=\"11\" cy=\"10\" rx=\"10\" ry=\"7\" fill=\"#9DA9B3\"/><ellipse cx=\"11\" cy=\"10\" rx=\"7\" ry=\"4\" fill=\"var(--bg)\"/><text x=\"8\" y=\"22\" font-family=\"Arial,sans-serif\" font-size=\"19\" font-weight=\"bold\" fill=\"#3284CC\">R</text>",
  "java":"<path d=\"M9 1q-5 5 1 8M14 1q4 4-1 7\" fill=\"none\" stroke=\"#E45C39\" stroke-width=\"1.6\"/><path d=\"M4 11h13v6q-6 7-13 0zm13 1h3q4 4-3 5M2 22h20\" fill=\"none\" stroke=\"#418AB0\" stroke-width=\"1.7\"/>"};


function experienceIcon(name) {
  const tones = { o: 'var(--ink)', y: 'var(--pixel-shade)', h: 'var(--bg)', g: 'var(--pixel-fill)', v: 'var(--pixel-shade)' };
  const rects = experienceIcons[name].flatMap((row, y) => [...row].map((cell, x) =>
    tones[cell] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${tones[cell]}"/>` : ''
  ));
  return `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges" aria-hidden="true">${rects.join('')}</svg>`;
}

function stackIcon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${stackGlyphs[name] || stackGlyphs.terminal}</svg>`;
}

function renderRows(selector, markup) {
  const host = $(selector);
  const expanded = new Set([...host.querySelectorAll('details[open]')].map(row => row.dataset.key));
  host.innerHTML = markup;
  host.querySelectorAll('details').forEach(row => { row.open = expanded.has(row.dataset.key); });
}

function renderExperience(i, labels) {
  renderRows('#jobs', `<ol class="list">${jobs.map(job => {
    const meta = experienceMeta[job.company] || { icon: 'vote', type: ['Experience', 'Experiencia'], tags: [] };
    return `
      <li class="row">
        <details data-key="${escape(job.company)}">
          <summary>
            <span class="icon-rail">${experienceIcon(meta.icon)}</span>
            <span class="row-text">
              <strong class="row-title">${escape(job.company)} — ${escape(job.role)}</strong>
              <span class="row-desc">${escape(job.points[i][0])}</span>
            </span>
            <span class="row-date">${escape(job.date[i])}</span>
            ${chevron}
          </summary>
          <div class="detail">
            <span class="meta">${escape(meta.type[i])} · ${labels.responsibilities}</span>
            <ul>${job.points[i].map(point => `<li>${escape(point)}</li>`).join('')}</ul>
            ${tags(meta.tags)}
            ${meta.link ? `<a class="repo" href="${meta.link}" target="_blank" rel="noopener">${labels.votingProject}</a>` : ''}
          </div>
        </details>
      </li>`;
  }).join('')}</ol>`);
}

function renderProjects(i, labels, stat) {
  renderRows('#projects', projects.map(project => {
    const meta = projectDetails[project.art] || { tags: [] };
    const featured = project.art === 'game';
    const extraTags = [...project.tags, ...meta.tags].filter(tag => !meta.previewTags?.includes(tag));
    return `
      <article class="project${featured ? ' featured' : ''}">
        <div class="icon-rail">${icon(project.art, featured ? 90 : 52)}</div>
        <div class="project-head">
          <h3><a href="${project.url}" target="_blank" rel="noopener" aria-label="${escape(project.name)} · ${labels.repository}">${escape(project.name)} ${svg('external')}</a></h3>
          <div class="meta">${escape(project.kind[i])}</div>
        </div>
        <div class="project-copy">
          <p>${escape(project.desc[i])}</p>
          ${featured ? `
            <span class="project-stat">${stat}</span>
            <div class="project-architecture">
              <h4>${i ? 'Arquitectura del sistema' : 'System architecture'}</h4>
              <p>${escape(meta.architecture[i])}</p>
            </div>
            ${tags(meta.previewTags)}` : ''}
          ${meta.previewLink ? `<a class="repo" href="${escape(meta.previewLink.url)}" target="_blank" rel="noopener">${escape(meta.previewLink.label[i])}</a>` : ''}
        </div>
        <details class="project-details" data-key="${project.art}">
          <summary aria-label="${labels.projectDetails} · ${escape(project.name)}">${labels.projectDetails}${chevron}</summary>
          <div class="detail">
            ${meta.detail ? `<p>${escape(meta.detail[i])}</p>` : ''}
            ${tags(extraTags)}
          </div>
        </details>
      </article>`;
  }).join(''));
}

function renderStack(i, labels) {
  renderRows('#tools', `<ul class="list">${tools.map((group, index) => {
    const meta = stackGroups[index] || { id: `stack-${index}`, icon: 'terminal', description: ['Technical tools', 'Herramientas técnicas'] };
    const items = group.items.map(name => ({ name, info: stackItems[name] || ['terminal', 'Technical skill', 'Competencia técnica'] }));
    return `
      <li class="row">
        <details class="stack-card" data-key="${meta.id}">
          <summary>
            <span class="icon-rail stack-category">${stackIcon(meta.icon)}</span>
            <span class="row-text">
              <strong class="row-title">${escape(group.name[i])}</strong>
              <span class="row-desc">${escape(meta.description[i])}</span>
            </span>
            <span class="stack-preview" aria-hidden="true">${items.slice(0, 4).map(({ info }) => stackIcon(info[0])).join('')}</span>
            <span class="stack-count">${items.length} ${labels.itemCount}</span>
            ${chevron}
          </summary>
          <div class="detail">
            <ul class="stack-inventory">
              ${items.map(({ name, info }) => `
                <li class="stack-tech">${stackIcon(info[0])}<div>
                  <strong>${escape(name)}</strong><small>${escape(info[i + 1])}</small>
                </div></li>`).join('')}
            </ul>
          </div>
        </details>
      </li>`;
  }).join('')}</ul>`);
}

function renderEducation(i, labels) {
  renderRows('#degrees', `
    <ol class="edu-timeline list">${degrees.map(degree => `
      <li class="row">
        <details data-key="${degree.link}">
          <summary>
            <span class="icon-rail">${icon('cap', 40)}</span>
            <span class="row-text">
              <span class="meta">${escape(degree.type[i])}</span>
              <strong class="row-title">${escape(degree.name[i])}</strong>
              <span class="row-desc">${escape(degree.sub[i])}</span>
            </span>
            <span class="row-date">${escape(degree.date[i])}</span>
            ${chevron}
          </summary>
          <div class="detail">
            <p>${escape(degree.detail[i])}</p>
            ${tags(degree.tags)}
            <a class="repo" href="${degree.link}" target="_blank" rel="noopener">${labels.academic}</a>
          </div>
        </details>
      </li>`).join('')}</ol>
    <div id="credentials" class="edu-extra">
      <div>
        <h3 class="meta">${labels.certifications}</h3>
        <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" target="_blank" rel="noopener">Microsoft Certified: Azure Fundamentals · AZ-900</a>
      </div>
      <div>
        <h3 class="meta">${labels.languages}</h3>
        <p>${labels.spanish}</p>
        <p>${labels.english}</p>
      </div>
      <div class="edu-course">
        <h3>${escape(blockchainCourse.name[i])}</h3>
        <p>${escape(blockchainCourse.institution[i])} · <time datetime="${blockchainCourse.year}">${blockchainCourse.year}</time></p>
        <p>${escape(blockchainCourse.summary[i])}</p>
        <a class="repo" href="${escape(blockchainCourse.presentation.url)}" target="_blank" rel="noopener">${escape(blockchainCourse.presentation.label[i])}</a>
      </div>
    </div>`);
}

const playground = $('#playground');
const world = startWorld($('#world'), $('#signal'), motionPreference);
const mascot = startMascot($('#mascot'), motionPreference);
const figure = $('.hero-figure');
const backdrop = document.createElement('canvas');
backdrop.className = 'hero-grid';
backdrop.setAttribute('aria-hidden', 'true');
figure.prepend(backdrop);

function drawBackdrop() {
  backdrop.width = Math.max(1, Math.round(figure.clientWidth));
  backdrop.height = Math.max(1, Math.round(figure.clientHeight));
  grid(backdrop.getContext('2d'), backdrop.width, backdrop.height, 22, true);
}

function redraw() {
  $$('canvas[data-icon]').forEach(drawIcon);
  drawBackdrop();
  mascot.redraw();
  world.redraw();
}

function applyTheme() {
  readPalette();
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#theme').innerHTML = svg(dark ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-pressed', String(dark));
  $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  redraw();
}

function updateMotionButton() {
  const paused = world.isPaused();
  $('#motion').textContent = paused ? ui[lang].resume : copy[lang]?.pause || 'Pause animation';
  $('#motion').setAttribute('aria-pressed', String(paused));
  $('#ping').disabled = paused;
}

function updatePipeline() {
  const index = Number(lang === 'es');
  const end = stages.length;
  $$('.stage').forEach((node, id) => {
    node.classList.toggle('active', id === step);
    node.classList.toggle('done', id < step);
  });
  const status = step < 0 ? ui[lang].ready
    : step === end ? `✓ ${ui[lang].done} · ${end}/${end}`
    : `${stages[step].name[index]} · ${step + 1}/${end}`;
  $('#pipeline-status').textContent = status;
  $('#run').disabled = running;
}

function showProfile(i) {
  $('#profile-summary').textContent = ui[lang].profile;
  $('#profile-copy').innerHTML = profile[i].map(line => `<p>${escape(line)}</p>`).join('');
}

function render() {
  const index = Number(lang === 'es');
  const labels = ui[lang];
  document.documentElement.lang = lang;
  for (const [node, original] of translated) node.textContent = copy[lang]?.[node.dataset.i] || original;
  $$('a[download]').forEach(link => { link.href = `cv/cv-${lang}.pdf`; });
  $('#language').setAttribute('aria-label', index ? 'Switch to English' : 'Cambiar a español');
  $$('#language [lang]').forEach(node => node.classList.toggle('selected', node.lang === lang));
  $('#theme').setAttribute('aria-label', labels.theme);
  $('#navigation').setAttribute('aria-label', labels.navigation);
  $('#menu').setAttribute('aria-label', labels.menu);
  $('#world').setAttribute('aria-label', labels.world);
  figure.setAttribute('aria-label', labels.diagram);
  world.setLabels(index ? ['ENTRADA', 'PROCESO', 'SALIDA'] : ['INPUT', 'PROCESS', 'OUTPUT']);
  const stat = `${new Intl.NumberFormat(index ? 'es-ES' : 'en').format(steamInteractions)} ${labels.interactions}`;
  $('#steam-stat').textContent = stat;
  showProfile(index);
  renderExperience(index, labels);
  renderProjects(index, labels, stat);
  renderStack(index, labels);
  renderEducation(index, labels);
  $('#stages').innerHTML = stages.map(stage =>
    `<li class="stage">${icon(stage.art, 40)}<span>${escape(stage.name[index])}</span></li>`
  ).join('');
  updateMotionButton();
  updatePipeline();
  applyTheme();
}

$('#theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  storage.set('lv-theme', root.dataset.theme);
  applyTheme();
});
$('#language').addEventListener('click', () => {
  lang = lang === 'en' ? 'es' : 'en';
  storage.set('lv-language', lang);
  render();
});
$('#motion').addEventListener('click', () => {
  world.toggle();
  if (world.isPaused() && document.activeElement === $('#ping')) $('#motion').focus();
  updateMotionButton();
});
$('#ping').addEventListener('click', () => world.ping());
motionPreference.addEventListener('change', updateMotionButton);

$('#run').addEventListener('click', () => {
  if (running) return;
  const delay = motionPreference.matches ? 60 : 620;
  running = true;
  step = 0;
  updatePipeline();
  timers = stages.map((_, index) => setTimeout(() => {
    step = index + 1;
    if (step === stages.length) {
      running = false;
      timers = [];
    }
    updatePipeline();
  }, (index + 1) * delay));
});
playground.addEventListener('toggle', () => {
  world.setVisible(playground.open);
  if (!playground.open && running) {
    timers.forEach(clearTimeout);
    timers = [];
    running = false;
    step = -1;
    updatePipeline();
  }
});

const menu = $('#menu');
const navigation = $('#navigation');
const navLinks = $$('#navigation a');
const sections = navLinks.map(link => $(link.hash));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}

function syncMenu() {
  if (mobile.matches && navigation.contains(document.activeElement)) {
    menu.hidden = false;
    setMenu(true);
    return;
  }
  if (!mobile.matches && document.activeElement === menu) navLinks[0].focus();
  menu.hidden = !mobile.matches;
  setMenu(false);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
$('.nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
navLinks.forEach(link => link.addEventListener('click', () => {
  if (mobile.matches) {
    setMenu(false);
    const target = $(link.hash);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}));
mobile.addEventListener('change', syncMenu);
$('.nav').classList.add('menu-ready');
syncMenu();

let navFrame = 0;
function markSection() {
  navFrame = 0;
  const margin = $('.header').getBoundingClientRect().height + 32;
  const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  const current = atBottom ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= margin);
  navLinks.forEach((link, index) => {
    if (sections[index] === current || (!current && index === 0)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleNav() {
  if (!navFrame) navFrame = requestAnimationFrame(markSection);
}
addEventListener('scroll', scheduleNav, { passive: true });
const layout = new ResizeObserver(() => {
  drawBackdrop();
  scheduleNav();
});
layout.observe(figure);
layout.observe($('#main'));
$('#year').textContent = new Date().getFullYear();
render();
mascot.start();
scheduleNav();
