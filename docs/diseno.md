# Documento de diseño: portafolio en Astro

Estado: **borrador para aprobación** · 2026-12-02

Base: el prototipo aprobado en `prototipo/index.html` y las decisiones de `CLAUDE.md`. Este documento describe cómo pasar ese prototipo a un proyecto Astro mantenible. No cambia los textos, el orden de secciones ni el estilo ya aprobados.

---

## 1. Objetivo y públicos

Un sitio de una sola página en `https://renzowe.github.io` que sirve a dos públicos:

| Público | Qué busca | Recorrido |
|---|---|---|
| Reclutador (analista de datos) | Evidencia de habilidades | Portada → proyectos de datos → sistemas → sobre mí → CV |
| Cliente (pequeño negocio o empresa mediana) | Saber si puedo resolver su problema | Portada → proyectos → servicios → contacto (WhatsApp) |

Mensaje central: un solo servicio que se conecta. Primero un sistema para **registrar** los datos, después se **ordenan** y al final un dashboard sirve para **decidir**.

## 2. Tecnología

- **Astro**, en la versión estable vigente al instalar, como sitio estático.
- **Tailwind CSS**, integrado con su plugin oficial para Vite.
- **React, solo donde haga falta:** únicamente en los dos elementos interactivos (sección 6). El resto son componentes `.astro`, que no envían JavaScript al navegador.
- **TypeScript** en los archivos de datos y textos, para que un campo mal escrito falle al compilar y no en la página publicada.
- **Playwright** (`@playwright/test`) como dependencia de desarrollo.
- **Node 24**, ya instalado.

## 3. Estructura del proyecto

```
Portafolio/
├─ docs/diseno.md             este documento
├─ prototipo/                 se conserva como referencia (no se publica)
├─ public/
│  ├─ cv.pdf                  cuando el usuario lo entregue
│  └─ favicon.svg
├─ src/
│  ├─ assets/proyectos/       capturas (Astro las optimiza a WebP)
│  ├─ components/             un componente por sección
│  ├─ data/
│  │  ├─ proyectos.ts         la lista de proyectos
│  │  └─ contacto.ts          WhatsApp, correo, LinkedIn, GitHub, CV
│  ├─ i18n/
│  │  ├─ es.ts                todos los textos fijos de la interfaz
│  │  └─ utils.ts             función para obtener los textos según idioma
│  ├─ layouts/Base.astro      <head>, fuente, metadatos
│  ├─ pages/index.astro       arma la página con los componentes
│  └─ styles/global.css       Tailwind + tema
├─ tests/                     pruebas de Playwright
├─ .github/workflows/deploy.yml
├─ astro.config.mjs
├─ playwright.config.ts
├─ .gitignore
└─ README.md
```

## 4. Textos e idiomas

- Al publicar el sitio estará **solo en español**, servido en `/`.
- **Textos de la interfaz:** títulos de sección, botones, servicios, "Sobre mí" y contacto. Viven en `src/i18n/es.ts`, como un objeto. Los componentes no tienen texto escrito directamente: lo reciben de ese archivo.
- **Textos de los proyectos:** van en `proyectos.ts`, con la forma `{ es: '...' }`. Cuando se agregue inglés, se suma `en: '...'` en el mismo lugar, sin tocar componentes.
- Se activa la configuración de idiomas de Astro (`i18n` con `defaultLocale: 'es'` y sin prefijo para el español). Para agregar inglés después bastará con:
  1. crear `src/i18n/en.ts` con la misma forma que `es.ts` (TypeScript avisa si falta un texto);
  2. agregar los campos `en` en los proyectos;
  3. crear `src/pages/en/index.astro`, que reutiliza los mismos componentes;
  4. agregar un selector de idioma en el encabezado.

## 5. Datos de proyectos

Un solo archivo, `src/data/proyectos.ts`, con un tipo fijo:

```ts
type Texto = { es: string; en?: string };

type Proyecto = {
  id: string;                          // 'crm', 'etl', ...
  categoria: 'datos' | 'sistemas';
  nivel: 'principal' | 'destacado' | 'mas';
  titulo: Texto;
  descripcion: Texto;
  herramientas: string[];
  imagen?: { src: ImageMetadata; alt: Texto };  // sin imagen → recuadro "Captura pendiente"
  links: { reporte?: string; github?: string };
  embed?: string;                       // URL del iframe, solo el proyecto principal
  resultados?: { cifra: string; texto: Texto }[];       // CRM
  stack?: { etiqueta: Texto; valor: string }[];         // sistemas
};
```

Dónde aparece cada proyecto:

- `nivel: 'principal'`: bloque grande de proyecto destacado. Hoy es solo el CRM.
- `categoria: 'datos'` y `nivel: 'destacado'`: filas con captura (ETL, Finanzas, H&M).
- `categoria: 'sistemas'` y `nivel: 'destacado'`: las dos columnas de Desarrollo de sistemas.
- `nivel: 'mas'`: la tabla "Más proyectos".

Agregar un proyecto es agregar un elemento a la lista. Cambiar su ubicación es cambiar `nivel`.

`src/data/contacto.ts` guarda los datos de contacto, todos opcionales: `whatsapp`, `correo`, `linkedin`, `github` y `cv`.

### Links que faltan

Si un link no está cargado, **su botón no se muestra**. Así nunca se publica un link roto ni un `href="#"`. Basta con llenar el dato para que el botón aparezca. Una prueba de Playwright revisa que no haya links vacíos (sección 9).

## 6. Componentes

| Componente | Tipo | Contenido |
|---|---|---|
| `Encabezado` | Astro + isla React `MenuMovil` | Nombre y navegación. En pantallas de menos de 760 px, un botón abre el menú |
| `Portada` | Astro | Título, texto y botones |
| `GraficoAB` | Astro (solo CSS) | Barras de la prueba A/B: 66.7 % frente a 37.5 % y +29.2 p.p. Las cifras salen de `es.ts` |
| `ProyectoPrincipal` | Astro + isla React `ReporteEmbebido` | CRM: reporte, resultados, herramientas y links |
| `FilaProyecto` | Astro | Fila con captura de los proyectos de datos destacados |
| `Sistemas` | Astro | Dos columnas con stack |
| `MasProyectos` | Astro | Tabla que pasa a lista en celular |
| `Servicios` | Astro | Registra → Ordena → Decide, y las dos ofertas |
| `SobreMi` | Astro | Presentación, habilidades y botón del CV |
| `Contacto` | Astro | Bloque azul con botones |
| `Etiquetas` | Astro | Lista de herramientas (reutilizada) |

### Islas React (las únicas con JavaScript)

1. **`MenuMovil`** (`client:idle`): botón con `aria-expanded`. Se cierra al elegir una sección o al presionar Escape.
2. **`ReporteEmbebido`** (`client:visible`): primero muestra la captura del CRM con el botón "Abrir reporte interactivo". El `<iframe>` de Power BI se crea recién al hacer clic. Así la página carga rápido y Power BI no se descarga si el visitante no lo pide. Debajo va el link "Abrir en pantalla completa", que lleva al mismo reporte en una pestaña nueva.

## 7. Estilo

Los valores del prototipo pasan al tema de Tailwind (`@theme` en `global.css`):

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#F4F6F9` | Fondo de página |
| `surface` | `#FFFFFF` | Bandas y tarjetas |
| `ink` | `#14233A` | Texto principal |
| `navy` | `#1E3A5F` | Color principal, botones, contacto |
| `accent` / `accent-ink` | `#E07A1F` / `#B85F10` | **Solo datos**: barra del gráfico y uplift |
| `muted` | `#5B6675` | Texto secundario |
| `control` | `#8C96A6` | Barra del grupo de control |
| `line` | `#DCE2EA` | Bordes y separadores |

- Fuente: IBM Plex Sans (400, 500, 600 y 700). Se instala con `@fontsource/ibm-plex-sans` y se sirve desde el propio sitio, sin depender de Google Fonts.
- Esquinas de 2 a 4 px, sin degradados ni sombras decorativas.
- Ancho máximo de 1120 px y puntos de quiebre en 480, 760 y 900 px, como en el prototipo.
- Accesibilidad: foco visible, `prefers-reduced-motion` desactiva la animación de las barras, texto alternativo en todas las imágenes y contraste AA.

## 8. Power BI

- **Proyecto principal (CRM):** iframe con carga al hacer clic (sección 6), más el link al reporte.
- **Resto de proyectos:** solo el link "Abrir reporte en vivo", que abre una pestaña nueva con `rel="noopener"`.
- Los links de "Publicar en la web" se guardan en `proyectos.ts`. El usuario los entrega en la etapa de construcción.
- **Riesgo:** la cuenta es institucional. Si la eliminan, los links dejan de funcionar. Para mitigarlo, cada proyecto tiene su captura, el sitio sigue viéndose bien sin el reporte en vivo y el usuario conserva los `.pbix` para volver a publicarlos con otra cuenta. Cambiar un link es editar una línea.

## 9. Pruebas (Playwright)

Se ejecutan contra el sitio compilado (`astro build` + `astro preview`), en Chromium:

1. **Carga:** la página responde, tiene título y descripción, y no muestra errores en la consola.
2. **Orden de secciones:** portada → proyectos → sistemas → más proyectos → servicios → sobre mí → contacto.
3. **Links:** ningún `<a>` tiene `href` vacío ni `#`. Los internos apuntan a una sección que existe y los externos tienen `target="_blank"` y `rel="noopener"`. No se visitan sitios externos, para que las pruebas no dependan de internet.
4. **Celular (375 px):** no hay scroll horizontal, el menú móvil abre, navega y se cierra, y el gráfico A/B se ve completo.
5. **Reporte embebido:** antes del clic no hay `<iframe>` y después del clic sí, con la URL esperada.
6. **Imágenes:** todas tienen `alt`.

Comando: `npm test`.

## 10. Publicación

- `astro.config.mjs` con `site: 'https://renzowe.github.io'`, sin `base`, porque es un sitio de usuario.
- `.github/workflows/deploy.yml` con la acción oficial de Astro para GitHub Pages: compila y publica en cada push a `main`.
- **El usuario** crea el repositorio `renzowe.github.io`, hace el push y en *Settings → Pages* elige "GitHub Actions" como origen. Yo preparo los archivos y los comandos.
- `.gitignore` ignora `node_modules/`, `dist/`, `.astro/`, `test-results/` y `playwright-report/`.
- Metadatos: `title`, `description`, Open Graph con la captura del CRM, y favicon.

## 11. Pendientes del usuario

El sitio puede construirse y probarse sin estos datos. Lo que falte se oculta o muestra "Captura pendiente".

- Texto de presentación para "Sobre mí".
- Links: reportes en Power BI Service (el usuario ya tiene casi todos), WhatsApp, correo, LinkedIn y CV.
- Capturas de ETL, Finanzas y H&M. La del ETL está en GitHub y hay que descargarla.
- Revisar las descripciones de Merx, Northwind, diabetes y abandono universitario.

## 12. Fuera de alcance (por ahora)

- La versión en inglés: queda preparada, pero no se publica.
- Blog, formulario de contacto con servidor y analítica de visitas.
- Páginas individuales por proyecto. Se pueden agregar después con el mismo `proyectos.ts`.
