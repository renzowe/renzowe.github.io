# Plan de implementación: portafolio en Astro

> **Para agentes:** SUB-SKILL REQUERIDA: usar superpowers:subagent-driven-development (recomendado) o superpowers:executing-plans para implementar este plan tarea por tarea. Los pasos usan casillas (`- [ ]`) para el seguimiento.

**Objetivo:** pasar el prototipo aprobado (`prototipo/index.html`) a un sitio Astro estático, con datos y textos separados del diseño, probado con Playwright y listo para GitHub Pages.

**Arquitectura:** una sola página (`src/pages/index.astro`) compuesta por un componente `.astro` por sección. Los textos fijos viven en `src/i18n/es.ts`, y los proyectos y contactos en `src/data/`. Solo dos islas React tienen JavaScript: `MenuMovil` y `ReporteEmbebido`.

**Tecnologías:** Astro (versión estable vigente), Tailwind CSS 4 (`@tailwindcss/vite`), React, TypeScript estricto, `@fontsource/ibm-plex-sans`, `@playwright/test`, Node 24.

**Especificación:** `docs/diseno.md`. Es obligatorio leerla junto con este plan. El prototipo `prototipo/index.html` es la fuente de **todos los textos y de los valores de CSS**: se copian tal cual.

## Restricciones globales

- **Git lo hace el usuario.** Nunca ejecutar `git init`, `git add`, `git commit`, `git push` ni desplegar. Al final de cada tarea hay un **punto de control**: se avisa al usuario y se le propone un mensaje de commit.
- Todo texto visible, comentario y mensaje al usuario va en español.
- Ningún componente tiene texto escrito directamente: lo recibe de `es.ts` o de los datos.
- Ningún `<a>` puede tener `href` vacío ni `"#"`. Si falta un dato opcional, no se renderiza su botón.
- Colores: `bg #F4F6F9`, `surface #FFFFFF`, `ink #14233A`, `navy #1E3A5F`, `accent #E07A1F`, `accent-ink #B85F10`, `muted #5B6675`, `control #8C96A6`, `line #DCE2EA`. El naranja solo se usa en elementos de datos.
- Sin degradados ni sombras decorativas. Esquinas de 2 a 4 px. Ancho máximo de 1120 px. Puntos de quiebre en 480, 760 y 900 px.
- Links externos: `target="_blank" rel="noopener"`.
- Cifras del CRM: 66.7 % (12 clientes con campaña), 37.5 % (8 clientes sin campaña), +29.2 p.p., 80 % de recompra, margen de 39.2 % sobre $2,672.
- `astro.config.mjs`: `site: 'https://renzowe.github.io'`, sin `base`.
- `prototipo/` no se modifica ni se publica.

## Puntos de riesgo

Casos que la especificación implica y que un usuario notaría si fallan. Cada uno tiene una prueba en la tarea indicada.

1. **Proyecto sin captura ni links**, que es el estado actual de varios: la fila se ve completa, con "Captura pendiente" y sin botones vacíos (Tarea 7).
2. **JavaScript desactivado o la isla no carga:** el reporte del CRM sigue accesible por el link "Abrir en pantalla completa" y las secciones siguen siendo navegables con scroll (Tareas 5 y 6).
3. **Texto largo en 375 px**, como títulos de proyectos o la tabla "Más proyectos": no aparece scroll horizontal (Tarea 9).
4. **Menú móvil con teclado:** Escape lo cierra y el foco vuelve al botón (Tarea 4).
5. **Contacto casi vacío** (solo GitHub cargado): la sección se ve bien y no hay botones vacíos (Tarea 8).

---

## Mapa de archivos

| Archivo | Responsabilidad |
|---|---|
| `package.json`, `tsconfig.json`, `astro.config.mjs` | Proyecto y configuración (Tarea 1) |
| `playwright.config.ts` | Pruebas: servidor de vista previa y proyectos `unit` y `e2e` (Tarea 1) |
| `src/styles/global.css` | Tailwind, `@theme` con tokens y estilos base (Tarea 2) |
| `src/layouts/Base.astro` | `<head>`, metadatos, fuente y `<body>` (Tarea 2) |
| `src/i18n/es.ts`, `src/i18n/utils.ts` | Textos e idioma (Tarea 3) |
| `src/data/tipos.ts`, `proyectos.ts`, `contacto.ts` | Datos (Tarea 3) |
| `src/assets/proyectos/*.png` | Capturas copiadas de `prototipo/img/` (Tarea 3) |
| `src/components/*.astro`, `*.tsx` | Una sección por archivo (Tareas 4 a 8) |
| `src/pages/index.astro` | Arma la página (crece de tarea en tarea) |
| `tests/unit/*.spec.ts`, `tests/e2e/*.spec.ts` | Pruebas |
| `.github/workflows/deploy.yml`, `README.md`, `.gitignore`, `public/favicon.svg` | Publicación (Tareas 1 y 10) |

---

### Tarea 1: Proyecto Astro base con pruebas funcionando

**Archivos:**
- Crear: `package.json`, `tsconfig.json`, `astro.config.mjs`, `playwright.config.ts`, `.gitignore`, `src/pages/index.astro`, `src/env.d.ts` si Astro no lo genera
- Prueba: `tests/e2e/carga.spec.ts`

**Interfaces:**
- Produce: los scripts `npm run dev`, `npm run build`, `npm run preview` y `npm test`. El proyecto `unit` de Playwright toma `tests/unit/` y el proyecto `e2e` toma `tests/e2e/` (Chromium, 1280×800).

- [ ] **Paso 1: Crear el proyecto a mano.** La carpeta no está vacía, así que no se usa `npm create astro`:
  `npm init -y`, `npm i astro`, `npx astro add react tailwind --yes` y `npm i -D @playwright/test`. En `package.json` se pone `"type": "module"` y estos scripts: `dev: astro dev`, `build: astro build`, `preview: astro preview --port 4321`, `test: playwright test`. `tsconfig.json` extiende `astro/tsconfigs/strict`, con `jsx: react-jsx` y `jsxImportSource: react`.
- [ ] **Paso 2: `astro.config.mjs`.** Contiene `site: 'https://renzowe.github.io'`, las integraciones de React y Tailwind (las agrega `astro add`) y `i18n: { defaultLocale: 'es', locales: ['es'], routing: { prefixDefaultLocale: false } }`.
- [ ] **Paso 3: `playwright.config.ts`.** El `webServer` ejecuta `npm run build && npm run preview`, con `url: 'http://localhost:4321'`, `reuseExistingServer: !process.env.CI` y `timeout: 120_000`. `use.baseURL` es igual a esa URL. Tiene dos `projects`, `unit` (`testDir: 'tests/unit'`) y `e2e` (`testDir: 'tests/e2e'`, `devices['Desktop Chrome']`).
- [ ] **Paso 4: `.gitignore`.** Incluye `node_modules/`, `dist/`, `.astro/`, `test-results/`, `playwright-report/`, `.env` y `.vscode/` excepto `extensions.json`.
- [ ] **Paso 5: Escribir la prueba que falla.** En `tests/e2e/carga.spec.ts`, la prueba `la página carga sin errores de consola` registra los eventos `page.on('console')` de tipo error y `pageerror`, ejecuta `page.goto('/')` y comprueba que `response.status()` sea 200, que el título sea `'Renzo Wong · Datos y sistemas'` y que la lista de errores sea `[]`.
- [ ] **Paso 6: Ejecutar `npx playwright test tests/e2e/carga.spec.ts`.** Se espera que falle porque el título no coincide.
- [ ] **Paso 7: Crear `src/pages/index.astro`.** Es un `<html lang="es">` mínimo con ese `<title>`. (En la Tarea 2 pasa a usar `Base.astro`.)
- [ ] **Paso 8: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control:** avisar al usuario. Commit sugerido: `chore: proyecto Astro base con Tailwind, React y Playwright`.

---

### Tarea 2: Tema, fuente y layout base

**Archivos:**
- Modificar: `src/styles/global.css`, `src/pages/index.astro`
- Crear: `src/layouts/Base.astro`
- Prueba: `tests/e2e/carga.spec.ts` (se le agregan pruebas)

**Interfaces:**
- Produce: `Base.astro` con las props `{ titulo: string; descripcion: string; imagenOg?: string }`. Renderiza `<slot />` dentro de `<body>`. Las clases de Tailwind de los tokens son `bg-bg`, `bg-surface`, `text-ink`, `text-navy`, `bg-navy`, `text-accent-ink`, `bg-accent`, `text-muted`, `bg-control` y `border-line`, más la utilidad `.wrap` (máximo 1120 px y relleno horizontal de 24 px).

- [ ] **Paso 1: Escribir pruebas que fallan** en `carga.spec.ts`:
  - `tiene metadatos`: `meta[name="description"]` tiene el `content` del prototipo (línea 7), `html` tiene `lang="es"` y existe `meta[property="og:title"]`.
  - `aplica el tema`: el `background-color` calculado de `body` es `rgb(244, 246, 249)` y su `font-family` contiene `IBM Plex Sans`.
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/carga.spec.ts`.** Se espera que fallen.
- [ ] **Paso 3: Implementar.** Ejecutar `npm i @fontsource/ibm-plex-sans`. En `Base.astro` se importan los pesos 400, 500, 600 y 700 y `global.css`, y se agregan `description`, `og:title`, `og:description`, `og:type=website` y `og:image` (si se recibe), `viewport` y `link rel=icon`. En `global.css` van `@import "tailwindcss"`, un `@theme` con los colores de las restricciones globales y `--font-sans: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif`, y los estilos base del prototipo (líneas 25 a 43: `body`, `a`, `:focus-visible`, `h1` a `h3`, `scroll-behavior` con `prefers-reduced-motion`).
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: tema corporativo, fuente IBM Plex Sans y layout base`.

---

### Tarea 3: Textos, tipos y datos

**Archivos:**
- Crear: `src/i18n/es.ts`, `src/i18n/utils.ts`, `src/data/tipos.ts`, `src/data/proyectos.ts`, `src/data/contacto.ts`, `src/assets/proyectos/` (copias de `prototipo/img/*.png`)
- Prueba: `tests/unit/datos.spec.ts`, `tests/unit/i18n.spec.ts`

**Interfaces:**
- Produce, en `src/data/tipos.ts`:
  ```ts
  export type Texto = { es: string; en?: string };
  export type Categoria = 'datos' | 'sistemas';
  export type Nivel = 'principal' | 'destacado' | 'mas';
  export type Proyecto = {
    id: string; categoria: Categoria; nivel: Nivel;
    titulo: Texto; descripcion: Texto; herramientas: string[];
    imagen?: { src: ImageMetadata; alt: Texto };
    links: { reporte?: string; github?: string };
    embed?: string;
    resultados?: { cifra: string; texto: Texto }[];
    stack?: { etiqueta: Texto; valor: string }[];
  };
  export type Contacto = { whatsapp?: string; correo?: string; linkedin?: string; github?: string; cv?: string };
  ```
- Produce, en `src/i18n/utils.ts`: `export const idiomas = ['es'] as const; export type Idioma = typeof idiomas[number];`, `textos(idioma: Idioma): UI` y `tr(texto: Texto, idioma: Idioma): string`. `tr` devuelve `texto.es` si falta el idioma pedido.
- Produce, en `src/i18n/es.ts`: `export const es = { ... }` y `export type UI = typeof es`, **sin** `as const`, para que un futuro `en.ts` pueda tipar `const en: UI`. Claves de primer nivel: `meta`, `nav`, `portada`, `graficoAB`, `proyectos`, `sistemas`, `mas`, `servicios`, `sobreMi`, `contacto`, `comunes` (con `verGithub`, `abrirReporte`, `capturaPendiente`, `abrirReporteInteractivo`, `pantallaCompleta`, `menu`, `cerrarMenu`). Todos los valores se copian del prototipo. `sobreMi.presentacion` queda como cadena vacía mientras el usuario no entregue su texto, y el componente omite ese párrafo si está vacía.
- Produce, en `src/data/proyectos.ts`: `proyectos: Proyecto[]` (los 13 proyectos de `CLAUDE.md`, con sus textos del prototipo), `proyectoPrincipal(): Proyecto`, `proyectosPor(categoria: Categoria, nivel: Nivel): Proyecto[]` (conserva el orden de la lista) y `masProyectos(): Proyecto[]`.
- Produce, en `src/data/contacto.ts`: `contacto: Contacto` (por ahora solo `github: 'https://github.com/renzowe'`), `enlaceWhatsapp(numero: string): string` (devuelve `https://wa.me/` seguido solo de los dígitos) y `enlaceCorreo(correo: string): string` (devuelve `mailto:` seguido del correo).

- [ ] **Paso 1: Pedir los links al usuario** de Power BI Service (todos los que tenga), WhatsApp, correo, LinkedIn y CV. Lo que no entregue queda sin definir.
- [ ] **Paso 2: Escribir las pruebas que fallan.**
  - `tests/unit/datos.spec.ts`:
    - `ids únicos`: `new Set(ids).size === proyectos.length`.
    - `un solo principal y con embed`: `filter(nivel==='principal').length === 1` y `proyectoPrincipal().id === 'crm'`. Su `embed` está definido o es `undefined`, pero nunca es una cadena vacía.
    - `los links son https válidos`: cada `reporte`, `github` y `embed` definido cumple `new URL(x).protocol === 'https:'`.
    - `toda imagen tiene alt`: `imagen.alt.es.length > 0`.
    - `reparto`: `proyectosPor('datos','destacado').map(p=>p.id)` es `['etl','finanzas','hym']`, `proyectosPor('sistemas','destacado').map(p=>p.id)` es `['asistencia','proveedores']` y `masProyectos().length === 7`.
    - `enlaceWhatsapp('+51 987 654 321')` es `'https://wa.me/51987654321'`.
  - `tests/unit/i18n.spec.ts`:
    - `tr({ es: 'Hola' }, 'es')` es `'Hola'`.
    - `textos('es').portada.titulo` es `'Datos que responden preguntas de negocio.'`.
- [ ] **Paso 3: Ejecutar `npx playwright test --project=unit`.** Se espera que falle porque los módulos no existen.
- [ ] **Paso 4: Implementar los archivos de la lista de Interfaces.** Los ids son `crm`, `etl`, `finanzas`, `hym`, `asistencia`, `proveedores`, `videojuegos`, `rrhh`, `merx`, `indicadores`, `northwind`, `diabetes` y `abandono`, más cualquier otro que agregue el usuario. Para mantener exactamente 7 en `masProyectos()`, la lista debe coincidir con la tabla del prototipo (líneas 372 a 378). `crm` usa `campanas.png`. Las capturas de videojuegos y RR. HH. se asocian a sus proyectos aunque la tabla no las muestre.
- [ ] **Paso 5: Ejecutar `npx playwright test --project=unit`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: textos en español y datos de proyectos y contacto`.

---

### Tarea 4: Encabezado y menú móvil (isla React)

**Archivos:**
- Crear: `src/components/Encabezado.astro`, `src/components/MenuMovil.tsx`
- Modificar: `src/pages/index.astro` (usar `Base`, `Encabezado` y un `<main id="inicio">` vacío con secciones de relleno que tengan los ids `proyectos`, `sistemas`, `mas-proyectos`, `servicios`, `sobre-mi` y `contacto`; las tareas siguientes reemplazan cada relleno)
- Prueba: `tests/e2e/menu.spec.ts`

**Interfaces:**
- Consume: `textos('es').nav` (`{ marca, items: { href: string; label: string }[] }`) y `comunes.menu` / `comunes.cerrarMenu`.
- Produce: `MenuMovil({ items, etiquetaAbrir, etiquetaCerrar }: { items: {href:string;label:string}[]; etiquetaAbrir: string; etiquetaCerrar: string })`, cargado con `client:idle`. El botón tiene `aria-controls="menu-movil"` y `aria-expanded`.

- [ ] **Paso 1: Escribir las pruebas que fallan** en `menu.spec.ts`.
  - Escritorio:
    - `navegación visible en escritorio`: los 5 links de `nav[aria-label="Secciones"]` son visibles y el botón del menú está oculto.
  - Con `test.use({ viewport: { width: 375, height: 812 } })`:
    - `el menú abre y navega`: el clic en el botón pone `aria-expanded="true"`. El clic en "Servicios" deja la URL terminada en `#servicios` y `aria-expanded="false"`.
    - `Escape cierra y devuelve el foco`: tras abrir el menú y presionar `Escape`, `aria-expanded` es `"false"` y el botón tiene el foco.
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/menu.spec.ts`.** Se espera que falle.
- [ ] **Paso 3: Implementar** con el estilo `.top` del prototipo (líneas 46 a 56). En escritorio el `<nav>` es HTML estático. `MenuMovil` solo se muestra por debajo de 760 px y despliega un panel debajo del encabezado fijo. Sin JavaScript, el botón no aparece (se renderiza al hidratar) y la página se recorre con scroll.
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: encabezado con menú móvil accesible`.

---

### Tarea 5: Portada y gráfico A/B

**Archivos:**
- Crear: `src/components/Portada.astro`, `src/components/GraficoAB.astro`
- Modificar: `src/pages/index.astro`
- Prueba: `tests/e2e/portada.spec.ts`

**Interfaces:**
- Consume: `textos('es').portada` y `textos('es').graficoAB` (`pregunta`, `subtitulo`, `grupos: { nombre, detalle, porcentaje: number, etiqueta: string }[]`, `uplift`, `upliftTexto`, `pie`).

- [ ] **Paso 1: Escribir las pruebas que fallan.**
  - `muestra el título y los botones`: el `h1` tiene el texto del prototipo. "Ver proyectos" apunta a `#proyectos` y "Trabajemos juntos" a `#contacto`.
  - `gráfico con cifras reales`: `figure` contiene `66.7 %`, `37.5 %` y `+29.2 p.p.`. El ancho de la barra de campaña es mayor que el de la barra de control (con `boundingBox`).
  - `respeta movimiento reducido`: con `page.emulateMedia({ reducedMotion: 'reduce' })`, el `animation-name` calculado de la barra es `none`.
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/portada.spec.ts`.** Se espera que falle.
- [ ] **Paso 3: Implementar** con el HTML y CSS del prototipo (líneas 59 a 106 y 234 a 265). El ancho de cada barra se pasa como `style="--w: {porcentaje}%"` y la animación `grow` va en `global.css` o en un `<style>` del componente.
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: portada con gráfico de la prueba A/B`.

---

### Tarea 6: Proyecto principal y reporte embebido (isla React)

**Archivos:**
- Crear: `src/components/ProyectoPrincipal.astro`, `src/components/ReporteEmbebido.tsx`, `src/components/Etiquetas.astro`
- Modificar: `src/pages/index.astro` (sección `#proyectos` con su encabezado)
- Prueba: `tests/e2e/reporte.spec.ts`

**Interfaces:**
- Consume: `proyectoPrincipal()`, `tr` y `textos('es').proyectos` / `comunes`.
- Produce:
  - `Etiquetas.astro` con las props `{ items: string[]; etiqueta: string }`. Renderiza `<ul class="tools" aria-label={etiqueta}>`.
  - `ReporteEmbebido({ embed, imagen, alt, titulo, textoBoton }: { embed?: string; imagen: string; alt: string; titulo: string; textoBoton: string })`, con `client:visible`. `imagen` es la URL ya optimizada, que `ProyectoPrincipal.astro` obtiene con `getImage()`.

- [ ] **Paso 1: Escribir las pruebas que fallan** en `reporte.spec.ts`. Las dos primeras usan el `embed` real de `proyectoPrincipal()`. Si no está definido, `test.skip` con el motivo "falta el link de Power BI".
  - `el iframe carga solo al hacer clic`: antes del clic, `#proyectos iframe` tiene `count 0` y la captura es visible. Después de hacer clic en `textoBoton`, hay un `iframe` con `src === embed` y `title === titulo`.
  - `sin JavaScript el reporte sigue accesible` (en un contexto con `javaScriptEnabled: false`): hay un link con el texto `comunes.pantallaCompleta` y `href === links.reporte`, siempre que `links.reporte` esté definido.
  - `resultados del CRM`: los textos `+29.2 p.p.`, `80 %` y `39.2 %` están dentro del `article` del CRM.
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/reporte.spec.ts`.** Se espera que falle.
- [ ] **Paso 3: Implementar** con el estilo `.feature` y `.embed` del prototipo (líneas 115 a 133 y 275 a 297). Sin `embed`, `ReporteEmbebido` muestra solo la captura, sin botón. El `<iframe>` lleva `allowfullscreen`, `loading="lazy"` y `title`. Los links "Abrir reporte en vivo" y "Ver código en GitHub" solo se renderizan si su dato existe.
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: proyecto CRM con reporte de Power BI que carga al hacer clic`.

---

### Tarea 7: Proyectos destacados, sistemas y más proyectos

**Archivos:**
- Crear: `src/components/FilaProyecto.astro`, `src/components/Sistemas.astro`, `src/components/MasProyectos.astro`
- Modificar: `src/pages/index.astro`
- Prueba: `tests/e2e/proyectos.spec.ts`

**Interfaces:**
- Consume: `proyectosPor`, `masProyectos`, `tr`, `Etiquetas.astro` y `textos('es').sistemas` / `mas` / `comunes`.
- Produce: `FilaProyecto.astro` con las props `{ proyecto: Proyecto }`.

- [ ] **Paso 1: Escribir las pruebas que fallan.**
  - `tres filas de datos destacados`: `#proyectos .row` tiene `count 3` y sus `h3` coinciden con los títulos de `proyectosPor('datos','destacado')`.
  - `proyecto sin captura`: toda fila cuyo proyecto no tiene `imagen` muestra `comunes.capturaPendiente`, y ninguna fila tiene un `<a>` sin `href`.
  - `dos sistemas con stack`: `#sistemas article` tiene `count 2` y cada uno tiene un `dl` con al menos una entrada.
  - `tabla de más proyectos`: `#mas-proyectos tbody tr` tiene `count 7`. Una fila cuyo proyecto no tiene ningún link muestra la celda "Ver" vacía, sin `<a>`.
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/proyectos.spec.ts`.** Se espera que falle.
- [ ] **Paso 3: Implementar** con el estilo del prototipo: `.rows` y `.row` (líneas 136 a 145), `.systems` (148 a 159) y `.more` (162 a 171). En la tabla, el link es el reporte si existe y GitHub si no, con el texto `Reporte` o `GitHub`. La sección "Más proyectos" recibe `id="mas-proyectos"`.
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: proyectos destacados, sistemas y tabla de más proyectos`.

---

### Tarea 8: Servicios, sobre mí y contacto

**Archivos:**
- Crear: `src/components/Servicios.astro`, `src/components/SobreMi.astro`, `src/components/Contacto.astro`, `src/components/PiePagina.astro`
- Modificar: `src/pages/index.astro` (página completa, sin secciones de relleno)
- Prueba: `tests/e2e/secciones.spec.ts`

**Interfaces:**
- Consume: `textos('es').servicios` / `sobreMi` / `contacto`, `contacto`, `enlaceWhatsapp` y `enlaceCorreo`.

- [ ] **Paso 1: Escribir las pruebas que fallan.**
  - `orden de secciones`: los `id` de los hijos de `main` con `id` siguen exactamente el orden `['proyectos','sistemas','mas-proyectos','servicios','sobre-mi','contacto']`, después de la portada.
  - `servicios`: hay 3 pasos (`Registra`, `Ordena`, `Decide`) y 2 ofertas.
  - `contacto sin datos vacíos`: cada `<a>` de `#contacto` tiene un `href` que empieza con `https://` o `mailto:`. El número de botones es igual al número de campos definidos en `contacto` sin contar `cv`.
  - `CV`: si `contacto.cv` no está definido, `#sobre-mi` no tiene un link "Descargar CV".
- [ ] **Paso 2: Ejecutar `npx playwright test tests/e2e/secciones.spec.ts`.** Se espera que falle.
- [ ] **Paso 3: Implementar** con el estilo `.flow`, `.offers` (líneas 174 a 192), `.about` (195 a 202) y `.contact` (205 a 213). El primer botón de contacto definido, en el orden WhatsApp, correo, LinkedIn, GitHub, usa el estilo `btn-main`. El CV abre `contacto.cv` (por ejemplo `/cv.pdf`, en `public/`).
- [ ] **Paso 4: Ejecutar `npm test`.** Se espera que pase.
- [ ] **Punto de control.** Commit sugerido: `feat: servicios, sobre mí y contacto`.

---

### Tarea 9: Pruebas globales de links, imágenes y celular

**Archivos:**
- Prueba: `tests/e2e/enlaces.spec.ts`, `tests/e2e/movil.spec.ts`
- Modificar: solo lo que estas pruebas revelen como defecto

- [ ] **Paso 1: Escribir las pruebas.**
  - `enlaces.spec.ts`:
    - `ningún link vacío`: ningún `a` tiene `href` vacío, `"#"` ni ausente.
    - `links internos válidos`: para cada `a[href^="#"]` existe un elemento con ese id.
    - `links externos seguros`: cada `a[href^="http"]` tiene `target="_blank"` y su `rel` contiene `noopener`.
    - `imágenes con alt`: cada `img` tiene un `alt` no vacío.
  - `movil.spec.ts`, con un viewport de 375×812:
    - `sin scroll horizontal`: `document.documentElement.scrollWidth <= 375`, comprobado arriba y después de hacer scroll hasta `#contacto`.
    - `gráfico A/B completo`: el `boundingBox` del `figure` cumple `x >= 0` y `x + width <= 375`.
- [ ] **Paso 2: Ejecutar `npm test`.** Si algo falla, corregir el componente responsable y volver a ejecutar hasta que todo pase.
- [ ] **Punto de control.** Commit sugerido: `test: links, imágenes y diseño en celular`.

---

### Tarea 10: Publicación, README y verificación final

**Archivos:**
- Crear: `.github/workflows/deploy.yml`, `README.md`, `public/favicon.svg`
- Modificar: `src/pages/index.astro` (pasar `imagenOg` con la captura del CRM obtenida con `getImage`)

- [ ] **Paso 1: `deploy.yml`.** Se ejecuta con `push` a `main` y con `workflow_dispatch`. Tiene `permissions: { contents: read, pages: write, id-token: write }`. El job `build` usa `actions/checkout@v4` y `withastro/action@v3` (con `node-version: 24`), y el job `deploy` usa `actions/deploy-pages@v4` con `environment: github-pages`. Antes de escribirlo, comprobar que esas versiones son las vigentes en la documentación de Astro.
- [ ] **Paso 2: `favicon.svg`.** Las iniciales "RW" en `#1E3A5F` sobre blanco, con esquinas de 4 px.
- [ ] **Paso 3: `README.md`** en español. Explica qué es el sitio, los comandos (`npm install`, `npm run dev`, `npm test`), cómo agregar un proyecto (editar `src/data/proyectos.ts`), cómo cambiar un link y cómo se publica (Settings → Pages → GitHub Actions). También incluye el aviso sobre la cuenta institucional de Power BI.
- [ ] **Paso 4: Verificación final.** Ejecutar `npm run build`, que debe terminar sin errores ni advertencias de tipos. Luego ejecutar `npm test`, en el que todas las pruebas pasan o quedan omitidas con su motivo. Revisar en `dist/index.html` que no haya `href="#"`.
- [ ] **Paso 5: Entregar al usuario.** Incluye la lista de pruebas omitidas por falta de datos y los comandos de Git para el primer push: `git init`, `git add .`, `git commit -m "..."`, `git branch -M main`, `git remote add origin https://github.com/renzowe/renzowe.github.io.git` y `git push -u origin main`. También el paso de activar Pages. Actualizar `CLAUDE.md`: siguiente paso y pendientes.
