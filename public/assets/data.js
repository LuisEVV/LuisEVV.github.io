export const copy = {
  es: {
    skip: 'Saltar al contenido',
    navAbout: 'Sobre mí',
    navExp: 'Experiencia',
    navWork: 'Proyectos',
    navSkills: 'Stack',
    navEducation: 'Formación',
    navContact: 'Contacto',
    heroMeta: 'Málaga, España · Máster en Big Data',
    heroEy: 'EY · 1 año en Data Intelligence & Delivery',
    heroEyDetail: 'Automaticé flujos ETL de datos financieros de SAP con Alteryx y Python e incorporé controles de calidad.',
    heroVorticoDetail: 'Integré un modelo de previsión del mercado eléctrico en una API en Python con Flama.',
    heroExperience: 'Ver experiencia',
    cv: 'Descargar CV',
    source: 'Origen',
    transform: 'Transformar',
    database: 'Base de datos',
    certFact: 'Microsoft Azure Fundamentals · AZ-900',
    workTitle: 'Proyectos destacados',
    skillsTitle: 'Stack técnico',
    education: 'Formación y certificaciones',
    play: 'Abrir la demo de ETL',
    pipelineCopy: 'Ejecuta el pipeline para ver cómo los datos pasan por la extracción, transformación, validación, carga y visualización.',
    run: 'Ejecutar pipeline',
    pause: 'Pausar animación',
    interact: 'Mueve el cursor o pulsa para interactuar',
    ping: 'Activar sprites',
    contactTitle: 'Construyamos algo con datos.',
    contactCopy: 'Hablemos sobre ingeniería de datos, proyectos interesantes y nuevas oportunidades.',
    contactMe: 'Contactar',
    back: 'Volver arriba'
  }
};

export const profile = [
  [
    'I work at the intersection of data engineering, analytics and software development. My experience includes enterprise ETL, financial data integration, automation and applied machine learning.',
    'I enjoy turning heterogeneous data into structured, usable information, and building tools that make that information accessible.'
  ],
  [
    'Trabajo en la intersección de la ingeniería de datos, la analítica y el desarrollo de software. Mi experiencia incluye ETL corporativo, integración de datos financieros, automatización y machine learning aplicado.',
    'Me gusta transformar datos heterogéneos en información estructurada y útil, y construir herramientas que permitan aprovecharla.'
  ]
];

// Original interaction count documented in the Steam project's README, under Datos.
export const steamInteractions = 414809;

export const blockchainCourse = {
  name: ['University Extension Course in Blockchain Technologies', 'Curso de Extensión Universitaria en Tecnologías Blockchain'],
  institution: ['University of Málaga', 'Universidad de Málaga'],
  year: 2025,
  summary: [
    'Co-developed an Ethereum-based parliamentary voting system with my team in collaboration with Fortris and presented a live demo at the course closing event.',
    'Desarrollé en equipo un sistema de votación parlamentaria sobre Ethereum en colaboración con Fortris y presentamos una demo en directo en la clausura del curso.'
  ],
  presentation: {
    url: 'https://decentralizedsecurity.es/clausura-curso-tecnologias-blockchain-universidad-de-malaga-2025#:~:text=Fortris%20%E2%80%93%20Sistema%20de%20votaci%C3%B3n%20parlamentaria%20sobre%20Ethereum',
    label: ['Read about the live presentation', 'Ver la crónica de la presentación']
  }
};

export const projectDetails = {
  game: {
    previewLink: {
      url: 'https://youtu.be/NCfpuJb_X3c',
      label: ['Watch the SteamRec demo', 'Ver demostración de SteamRec']
    },
    previewTags: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI'],
    architecture: [
      'An ETL pipeline turns data from the Steam Web and Store APIs into CSV datasets. The hybrid SVD + TF-IDF model is trained offline and saved with Joblib. A FastAPI REST service loads the saved model to serve recommendations to the Streamlit interface.',
      'Un pipeline ETL prepara los datos de las API Steam Web y Store en conjuntos de datos CSV. El modelo híbrido SVD + TF-IDF se entrena offline y se guarda con Joblib. Una API REST con FastAPI carga el modelo guardado y sirve recomendaciones a la interfaz Streamlit.'
    ],
    tags: ['NumPy', 'SciPy', 'Streamlit'],
    detail: [
      'Data ingestion from the Steam Web and Store APIs, followed by cleaning, normalization and feature engineering. The model combines truncated SVD and TF-IDF with hybrid ranking and cold-start handling. Offline evaluation covers Precision@K, Recall@K, NDCG@K, coverage, diversity and novelty. Results are available through a FastAPI REST API and a Streamlit interface.',
      'Ingesta desde las API Steam Web y Store, con limpieza, normalización e ingeniería de características. El modelo combina SVD truncada y TF-IDF con ranking híbrido y tratamiento del arranque en frío. La evaluación offline mide Precision@K, Recall@K, NDCG@K, cobertura, diversidad y novedad. Los resultados se consultan mediante una API REST con FastAPI y una interfaz Streamlit.'
    ]
  },
  card: {
    tags: ['JavaScript', 'Node.js', 'JSON-LD', 'SD-JWT'],
    detail: [
      'Proof of concept for issuing and verifying W3C Verifiable Credentials. It explores self-sovereign identity, selective disclosure and privacy-preserving standards, with a local credential wallet.',
      'Prueba de concepto para emitir y verificar credenciales verificables del W3C. Explora la identidad autosoberana, la divulgación selectiva y los estándares de privacidad, con un monedero local de credenciales.'
    ]
  },
  vote: {
    previewLink: blockchainCourse.presentation,
    tags: [],
    detail: [
      'A parliamentary voting prototype inspired by Spain’s Congress of Deputies. It manages elections, votes and results and connects the mobile interface to a backend, a relational database and the Ethereum Sepolia network with WalletConnect.',
      'Prototipo de votación parlamentaria inspirado en el Congreso de los Diputados de España. Gestiona elecciones, votos y resultados, y conecta la interfaz móvil con un backend, una base de datos relacional y la red Ethereum Sepolia mediante WalletConnect.'
    ]
  }
};

export const projects = [
  {
    name: "Steam Recommender System",
    kind: ["DATA ENGINEERING / MACHINE LEARNING", "INGENIERÍA DE DATOS / MACHINE LEARNING"],
    desc: ["A hybrid video game recommendation system based on Steam user interactions. Combines collaborative and content-based filtering and exposes recommendations through an API.", "Sistema híbrido de recomendación de videojuegos a partir de interacciones de Steam. Combina filtrado colaborativo y basado en contenido, y expone recomendaciones mediante una API."],
    tags: ["Python", "Pandas", "FastAPI", "SVD", "TF-IDF", "Scikit-learn"],
    url: "https://github.com/LuisEVV/Steam_Recomender_System_TFM",
    art: "game"
  },
  {
    name: "EventCred",
    kind: ["DIGITAL IDENTITY / SOFTWARE ENGINEERING", "IDENTIDAD DIGITAL / INGENIERÍA DE SOFTWARE"],
    desc: ["Bachelor’s thesis exploring verifiable credentials and digital identity for event management.", "Trabajo de Fin de Grado sobre credenciales verificables e identidad digital para la gestión de eventos."],
    tags: ["Verifiable Credentials", "Digital identity"],
    url: "https://github.com/LuisEVV/EventCred-TFG",
    art: "card"
  },
  {
    name: "Decentralized Voting System",
    kind: ["BLOCKCHAIN / FULL STACK", "BLOCKCHAIN / FULL STACK"],
    desc: ["University–industry collaboration with Fortris. A mobile voting application integrating Ethereum Sepolia, wallet connectivity and a relational database.", "Colaboración universidad–empresa con Fortris. Aplicación móvil de votación que integra Ethereum Sepolia, conexión de wallets y una base de datos relacional."],
    tags: ["JavaScript", "React", "Node.js", "Ethereum", "WalletConnect", "MySQL"],
    url: "https://github.com/piedadpg33/vote-system",
    art: "vote"
  }
];
export const jobs = [
  {
    company: "EY",
    role: "Data Intelligence & Delivery Intern",
    date: ["AUG 2025 — AUG 2026", "AGO 2025 — AGO 2026"],
    points: [
      [
        "Built automated ETL workflows with Alteryx and Python for financial data from SAP and heterogeneous sources.",
        "Prepared analytical cubes, data models and Power BI dashboards for data and audit teams.",
        "Automated recurring processes and implemented data quality controls, including automation for the 571 audit document used to record changes, data extracts and the tools used."
      ],
      [
        "Desarrollo de flujos ETL automatizados con Alteryx y Python para datos financieros de SAP y fuentes heterogéneas.",
        "Preparación de cubos analíticos, modelos de datos y cuadros de mando Power BI para equipos de datos y auditoría.",
        "Automatización de procesos recurrentes y controles de calidad de datos, incluida la cumplimentación del documento 571 de auditoría, que registra los cambios, las extracciones de datos y las herramientas utilizadas."
      ]
    ]
  },
  {
    company: "Vortico Tech",
    role: "Data / Machine Learning Engineering Intern",
    date: ["JAN 2025 — JUN 2025", "ENE 2025 — JUN 2025"],
    points: [
      [
        "Worked on Elektrogauge, a predictive solution for electricity market volumes and prices.",
        "Integrated a predictive model into a Python backend using the Flama framework."
      ],
      [
        "Participación en Elektrogauge, solución predictiva para volúmenes y precios del mercado eléctrico.",
        "Integración de un modelo predictivo en un backend Python utilizando Flama."
      ]
    ]
  },
  {
    company: "Fortris",
    role: "Blockchain Development Project",
    date: ["MAY 2025 — JUL 2025", "MAY 2025 — JUL 2025"],
    points: [
      [
        "Collaborative development of a decentralized mobile voting application with Ethereum Sepolia, WalletConnect and MySQL."
      ],
      [
        "Desarrollo colaborativo de una aplicación móvil de votación descentralizada con Ethereum Sepolia, WalletConnect y MySQL."
      ]
    ]
  }
];
export const tools = [
  {
    name: ["Data Engineering", "Ingeniería de datos"],
    items: ["Python", "SQL", "Alteryx", "Pandas", "ETL", "Data Modeling", "Data Quality", "Power Automate", "Data Integration", "Process Automation"]
  },
  {
    name: ["Machine Learning", "Machine Learning"],
    items: ["Scikit-learn", "NumPy", "Predictive Modeling", "Recommendation Systems", "SciPy", "Feature Engineering", "Model Evaluation"]
  },
  {
    name: ["Databases", "Bases de datos"],
    items: ["MySQL", "SQL Server", "MongoDB", "SAP HANA"]
  },
  {
    name: ["Cloud", "Cloud"],
    items: ["Microsoft Azure", "AWS"]
  },
  {
    name: ["Business Intelligence", "Business Intelligence"],
    items: ["Power BI", "Tableau"]
  },
  {
    name: ["Development", "Desarrollo"],
    items: ["FastAPI", "Node.js", "React", "Git", "Linux", "R", "Java"]
  }
];
export const degrees = [
  {
    name: ['MSc in Big Data Analytics and Visualization', 'Máster en Análisis y Visualización de Datos Masivos'],
    sub: ['Universidad Internacional de La Rioja (UNIR)', 'Universidad Internacional de La Rioja (UNIR)'],
    date: ['Nov 2025 – Nov 2026', 'Nov 2025 – Nov 2026'],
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
];
export const stages = [
  {
    name: ["Extract", "Extraer"],
    art: "folder"
  },
  {
    name: ["Transform", "Transformar"],
    art: "robot"
  },
  {
    name: ["Validate", "Validar"],
    art: "check"
  },
  {
    name: ["Load", "Cargar"],
    art: "database"
  },
  {
    name: ["Visualize", "Visualizar"],
    art: "chart"
  }
];
