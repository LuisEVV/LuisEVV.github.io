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
