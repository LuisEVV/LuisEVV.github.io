<<<<<<< HEAD
# LuisEVV / Interactive Data Playground

Portfolio estático bilingüe inspirado en YOYU DESIGN, con identidad original centrada en ingeniería de datos.

## Ejecutar

Requiere Node.js 20+ (probado con 22). No requiere instalar dependencias.

```sh
npm run dev
```

Abre http://localhost:4321. Para generar la salida publicable:

```sh
npm run check
npm run build
npm run preview
```

El resultado está en `dist/`. No abras `index.html` con `file://`: usa el servidor local para que funcionen los módulos ES.

## Publicar en GitHub Pages

1. Crea un repositorio público `LuisEVV.github.io`.
2. Sube el contenido de esta carpeta, incluida `.github`.
3. En Settings → Pages → Build and deployment → Source, selecciona GitHub Actions.
4. Haz push a `main` o ejecuta manualmente el workflow Deploy portfolio.
5. Comprueba el despliegue en Actions y accede a https://luisevv.github.io.

## Arquitectura

- `public/index.html`: HTML semántico, contenido inicial, SEO y estructura.
- `public/assets/style.css`: tokens, paleta, cuadrícula CSS, responsive y estados.
- `public/assets/data.js`: contenido profesional y traducciones.
- `public/assets/pixels.js`: sprites originales en matrices, escena Canvas 2D y estela interactiva.
- `public/assets/main.js`: composición de secciones, controles de tema/idioma, simulación ETL y scroll reveal.
- `public/cv/cv-es.pdf`: CV aportado.
- `scripts/`: servidor local y compilación estática sin dependencias.

Se utiliza HTML, CSS y JavaScript modular en lugar de Astro/TypeScript/Tailwind/GSAP porque la instalación de npm no estaba disponible en el entorno de creación. La interfaz funciona sin CDN, dependencias o backend. Las fuentes usan fallbacks locales; se pueden incorporar versiones web licenciadas de Space Grotesk, JetBrains Mono y Pixelify Sans posteriormente. Las animaciones usan Canvas y CSS, respetan preferencias de movimiento reducido y pueden pausarse en el escenario.

## Personalización y publicación

Edita `data.js` para proyectos, experiencia y formación. Las cadenas estáticas en inglés están en `index.html`, y su traducción en `data.js`. Verifica los enlaces de repositorios y el contenido antes de publicar. No se incluye LinkedIn porque no se facilitó la URL. Solo se incluye el CV español; el botón en inglés lo indica. Revisa si quieres publicar el email y CV antes de subirlos a un repositorio público. No se ha certificado una puntuación Lighthouse ni una auditoría WCAG completa.

Referencias: https://www.awwwards.com/sites/yoyu-design y https://carlosvazquez.dev/ (inspiración, no código ni sprites copiados).

## Pruebas realizadas

- `npm run check` y `npm run build`: correctos.
- Pruebas de DOM aislado en Chromium (1440×900 y 390×844): renderizado de tres proyectos y tres experiencias, alternancia de idioma/tema, pausa del escenario y finalización de las cinco etapas del ETL, sin excepciones JavaScript. No hubo desbordamiento horizontal en el ancho móvil probado.
- El servidor local respondió por HTTP, pero Chromium tenía bloqueada la navegación directa tanto a localhost como a file://. Por ello, las pruebas se hicieron con HTML, CSS y JS incorporados al DOM; no se ha verificado el despliegue real en GitHub ni la persistencia tras recargar en un origen HTTP.
=======

# Luis Emilio Vásquez Vera

**Data Engineer · ETL · Cloud · Machine Learning**

Based in Málaga, Spain.

[![Email](https://img.shields.io/badge/Email-Contact-76C7A0?style=flat-square&logo=gmail&logoColor=white)](mailto:emiliovasver.dev@gmail.com)
[![Azure](https://img.shields.io/badge/Microsoft-AZ--900-0078D4?style=flat-square)](https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/)

## 01 / About

Computer Engineer with an MSc in Big Data Analytics
and Visualization and over one year of experience
in data engineering and analytics.

My professional experience includes enterprise ETL
pipelines, financial data integration, process automation,
data modeling and machine learning solutions.

- Data Intelligence & Delivery experience at EY.
- Applied Machine Learning experience at Vortico Tech.
- MSc in Big Data Analytics and Visualization — UNIR.
- BSc in Computer Engineering — University of Málaga.
- Microsoft Certified: Azure Fundamentals (AZ-900).

## 02 / Selected Projects

### Steam Recommender System

**Data Engineering · Machine Learning | Master's Thesis**

End-to-end hybrid recommendation system built using
real user interaction data from the Steam platform.

- Data ingestion through Steam Web API and Store API.
- Processing of 400,000+ original user-game interactions.
- Data cleaning, normalization and feature engineering.
- Collaborative filtering using truncated SVD.
- Content-based recommendation using TF-IDF.
- Hybrid ranking strategies and cold-start handling.
- Offline evaluation using Precision@K, Recall@K,
  NDCG@K, coverage, diversity and novelty.
- REST API with FastAPI and Streamlit interface.

**Stack:** Python, Pandas, NumPy, SciPy, Scikit-learn,
FastAPI, Streamlit.

[View repository →](https://github.com/LuisEVV/Steam_Recomender_System_TFM)

### Decentralized Voting System

**Blockchain · Full-Stack Development | Fortris**

Collaborative university-industry project focused
on decentralized digital voting bases on Spain's Congress of Deputies.

- Integration with the Ethereum Sepolia network.
- Wallet authentication through WalletConnect.
- Management of elections, votes and results.
- Mobile application, backend and database integration.

**Stack:** JavaScript, React, Node.js, Ethereum,
WalletConnect, MySQL.

[View repository →](https://github.com/piedadpg33/vote-system)

### EventCred

**Digital Identity · Software Engineering | Bachelor's Thesis**

Proof of concept for event management using
W3C Verifiable Credentials and Self-Sovereign Identity.

- Digital credential issuance and verification.
- Selective disclosure of personal attributes.
- Local credential wallet.
- Exploration of privacy-preserving identity standards.

**Stack:** JavaScript, Node.js, JSON-LD,
Verifiable Credentials, SD-JWT.

[View repository →](https://github.com/LuisEVV/EventCred-TFG)

## 03 / Professional Experience

### Ernst & Young (EY)

**Data Intelligence & Delivery Intern**
  
Aug 2025 — Aug 2026 | Málaga, Spain

- Developed automated ETL workflows using Alteryx
  and Python for enterprise financial data.
- Integrated and standardized data from SAP
  and heterogeneous sources.
- Prepared analytical cubes and data models
  for data and audit teams.
- Developed interactive Power BI dashboards.
- Automated recurring processes and implemented
  data quality controls.

### Vortico Tech

**Data / Machine Learning Engineering Intern**

Jan 2025 — Jun 2025 | Málaga, Spain

- Worked on Elektrogauge, a predictive solution
  for the electricity market.
- Integrated machine learning models into
  Python-based backend services.
- Developed model-serving capabilities using
  the Flama framework.

### Fortris

**Blockchain Development Project**

May 2025 — Jul 2025 | Málaga, Spain

- Collaborated on the development of a decentralized
  voting application using blockchain technologies.

## 04 / Technical Stack

### Data Engineering & Analytics

![Python](https://img.shields.io/badge/Python-202830?style=flat-square&logo=python)
![SQL](https://img.shields.io/badge/SQL-202830?style=flat-square)
![Alteryx](https://img.shields.io/badge/Alteryx-202830?style=flat-square)
![Pandas](https://img.shields.io/badge/Pandas-202830?style=flat-square&logo=pandas)
![Power BI](https://img.shields.io/badge/Power_BI-202830?style=flat-square&logo=powerbi)
![Tableau](https://img.shields.io/badge/Tableau-202830?style=flat-square&logo=tableau)

ETL · Data Integration · Data Modeling · Data Quality
· Process Automation · Business Intelligence

### Machine Learning

![NumPy](https://img.shields.io/badge/NumPy-202830?style=flat-square&logo=numpy)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-202830?style=flat-square&logo=scikitlearn)
![SciPy](https://img.shields.io/badge/SciPy-202830?style=flat-square&logo=scipy)

Predictive Modeling · Recommendation Systems
· Feature Engineering · Model Evaluation

### Databases & Storage

![MySQL](https://img.shields.io/badge/MySQL-202830?style=flat-square&logo=mysql)
![SQL Server](https://img.shields.io/badge/SQL_Server-202830?style=flat-square)
![MongoDB](https://img.shields.io/badge/MongoDB-202830?style=flat-square&logo=mongodb)
![SAP HANA](https://img.shields.io/badge/SAP_HANA-202830?style=flat-square&logo=sap)

### Cloud & Development

![Azure](https://img.shields.io/badge/Microsoft_Azure-202830?style=flat-square)
![AWS](https://img.shields.io/badge/AWS-202830?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-202830?style=flat-square&logo=fastapi)
![Node.js](https://img.shields.io/badge/Node.js-202830?style=flat-square&logo=nodedotjs)
![React](https://img.shields.io/badge/React-202830?style=flat-square&logo=react)
![Linux](https://img.shields.io/badge/Linux-202830?style=flat-square&logo=linux)
![Git](https://img.shields.io/badge/Git-202830?style=flat-square&logo=git)

## 05 / Education

**MSc in Big Data Analytics and Visualization**  
Universidad Internacional de La Rioja (UNIR)  
Nov 2025 — Nov 2026

**BSc in Computer Engineering — Computing**  
University of Málaga (UMA)  
2021 — 2025

## 06 / Certifications

- Microsoft Certified: Azure Fundamentals (AZ-900).
- University extension course in Blockchain Technologies
  — University of Málaga.

## 07 / Contact

Interested in Data Engineering, Machine Learning
and data-driven software development opportunities.

**Email:** emiliovasver.dev@gmail.com
**Linkedin**: https://www.linkedin.com/in/luis-emilio-vasquez-vera/

**Languages:** Spanish (Native) · English (B2)

---

`DATA IN → TRANSFORM → VALIDATE → VALUE OUT`
>>>>>>> f3640be1d667b32d97aecf75765b6374e73951ba
