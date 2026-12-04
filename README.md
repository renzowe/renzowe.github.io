# Portafolio de Renzo Wong

Sitio personal publicado en **https://renzowe.github.io**: proyectos de datos (Power BI, SQL Server, Python), sistemas a medida y servicios para pequeños negocios y empresas medianas.

Hecho con [Astro](https://astro.build), React (solo en el menú móvil y en el botón del reporte de Power BI) y Tailwind CSS. Las pruebas usan Playwright.

## Comandos

Requiere Node 24.

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre el sitio en `http://localhost:4321` y lo recarga con cada cambio |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm test` | Compila el sitio y ejecuta todas las pruebas |

Si es la primera vez que usas Playwright en esta computadora: `npx playwright install chromium`.

## Cómo editar el contenido

| Quiero… | Edito… |
|---|---|
| Agregar o quitar un proyecto | `src/data/proyectos.ts`: agrega un elemento a la lista. `nivel` decide dónde aparece (`principal`, `destacado` o `mas`) |
| Poner el link de un reporte de Power BI | `links.reporte` del proyecto en `src/data/proyectos.ts`. En el CRM, `embed` es el link del iframe |
| Poner el link de una demo (app publicada en Render u otro servidor) | `links.demo` del sistema en `src/data/proyectos.ts`. Aparece el botón "Ver demo" con el aviso de que la primera visita puede tardar |
| Agregar una captura | Copia la imagen a `src/assets/proyectos/` y agrégala a `imagenes` del proyecto, con su `archivo`, `etiqueta` (el nombre de la pestaña) y `alt`. Con dos o más capturas aparecen pestañas. Deja en esa carpeta solo las capturas que la página muestra: todo lo que esté ahí se copia al sitio publicado, y una prueba avisa si sobra alguna. Las que no se usan van en `capturas/` |
| Cambiar WhatsApp, correo, LinkedIn o CV | `src/data/contacto.ts`. El CV va en `public/cv.pdf` con `cv: '/cv.pdf'` |
| Cambiar un texto fijo (títulos, servicios, sobre mí) | `src/i18n/es.ts` |

Lo que no esté definido (un link, una captura, el CV) simplemente no se muestra: la página nunca publica un botón vacío.

## Publicación

Cada push a `main` publica el sitio con GitHub Actions (`.github/workflows/deploy.yml`). Solo hay que activarlo una vez: en el repositorio, **Settings → Pages → Source: GitHub Actions**.

## Aviso sobre los reportes de Power BI

Los reportes se publican con una cuenta institucional. Si esa cuenta se elimina, los links dejan de funcionar. Conserva los archivos `.pbix` y las capturas para volver a publicarlos con otra cuenta; después solo hay que cambiar los links en `src/data/proyectos.ts`.

## Estructura

```
src/
├─ components/   una sección de la página por archivo
├─ data/         proyectos y contacto
├─ i18n/         textos por idioma (hoy solo español)
├─ layouts/      <head> y estructura base
├─ lib/          utilidades (imágenes)
├─ pages/        index.astro arma la página
└─ styles/       tema y estilos compartidos
tests/
├─ unit/         datos y textos
└─ e2e/          la página en el navegador (escritorio y celular de 375 px)
docs/            documento de diseño y plan de implementación
```
