# Portafolio — Sebastian Ramos

Portafolio personal construido con **Angular 22**, prerenderizado como sitio estático.

## Tecnologías

- Angular 22: componentes standalone, signals, `OnPush`, control flow (`@if`, `@for`)
- Prerenderizado (SSG) con hidratación: el HTML llega completo, bueno para SEO
- Angular Material 3 con tema propio (violeta/cian) y modo claro/oscuro vía `color-scheme`
- Reactive Forms + `mat-form-field` + `HttpClient` + `MatSnackBar` para el contacto (Formspree)
- Directiva propia `appReveal` (IntersectionObserver) para las animaciones de entrada
- Tests con Vitest

## Scripts

```bash
npm install
npm start          # servidor de desarrollo en http://localhost:4200
npm run build      # genera el sitio estático en dist/my-page/browser
npm test           # ejecuta los tests
```

## Estructura

```
src/
├── index.html                 # meta tags SEO/OG y script anti-parpadeo del tema
├── material-theme.scss        # tema Material 3 (colores, tipografía, modo oscuro)
├── styles.css                 # estilos globales (contenedor, títulos, animaciones)
└── app/
    ├── app.ts                 # componente raíz: compone las secciones
    ├── core/
    │   ├── icons.ts           # Material Symbols + logos SVG de GitHub/LinkedIn
    │   ├── i18n.service.ts    # idioma ES/EN con signals (persistido en localStorage)
    │   └── theme.service.ts   # modo claro/oscuro
    ├── data/
    │   └── portfolio.data.ts  # TODO el contenido: proyectos, stack, habilidades, enlaces
    ├── layout/                # header (mat-toolbar) y footer
    ├── sections/              # hero, about, stack, projects, contact
    └── shared/                # directiva appReveal
public/                        # favicon y CV (se copian tal cual al build)
```

Para agregar un proyecto o una tecnología, edita solo `src/app/data/portfolio.data.ts`.

## Despliegue

El sitio se publica solo en **GitHub Pages** (https://dazzliboy.github.io/My-Page/) con el workflow
`.github/workflows/deploy.yml`: en cada push a `main` instala dependencias, ejecuta los tests,
compila con `npm run build:pages` (base-href `/My-Page/`) y despliega `dist/my-page/browser`.

También se puede lanzar a mano desde la pestaña **Actions → Deploy a GitHub Pages → Run workflow**.
