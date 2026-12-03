# Portafolio de Renzo Wong

Contexto heredado de una sesión anterior (carpeta `Power_BI_CRM`, 2026-12-02). Léelo completo antes de actuar.

## Cómo trabajar con el usuario

- Escribe siempre en español.
- Antes de hacer cambios, explica qué entendiste y qué vas a hacer; el usuario prefiere razonar primero y luego aprobar.
- **Git y publicación los hace el usuario.** No ejecutes `git init`, commits, push ni despliegues. Prepara archivos (`.gitignore`, README) y dale los comandos o el mensaje de commit cuando lo pida.
- Esta carpeta será el repositorio `renzowe.github.io`. Mantén el portafolio separado del repositorio del CRM.

## Qué se está construyendo

Una página web de portafolio para dos públicos a la vez:
- **Reclutadores** que buscan un analista de datos: van de proyectos a "Sobre mí" y CV.
- **Clientes**: pequeños negocios y empresas medianas; van de proyectos a servicios y contacto.

Servicios que ofrece: dashboards y reportes en Power BI, y sistemas a medida. Idea central: presentarlos como un solo servicio que se conecta (registrar datos con un sistema → ordenarlos → decidir con un dashboard).

## Decisiones tomadas

- **Tecnología:** Astro con componentes React y Tailwind CSS, publicado gratis en GitHub Pages (`renzowe.github.io`). Elegido por el usuario frente a React con Vite y Next.js; acepta aprender Astro.
- **Idioma:** solo español al publicar, pero con estructura lista para agregar inglés después sin rehacer componentes (textos separados del diseño, en archivos por idioma).
- **Proyectos:** se guardan en un archivo de datos, para que agregar uno sea editar una lista.
- **Reportes de Power BI:** se muestran con el link de "Publicar en la web" de Power BI Service (el usuario ya comprobó que su cuenta institucional lo permite). Usar el link en cada proyecto y el `<iframe>` solo en el proyecto destacado (CRM), para no cargar varios reportes en la misma página.
- **React solo donde haga falta:** componentes `.astro` para todo lo estático; React solo en el menú móvil y en el reporte embebido.
- **Iframe del CRM con carga al hacer clic:** se muestra la captura con un botón y el `<iframe>` se crea al pulsarlo.
- **Links de Power BI:** el usuario tiene casi todos; pedírselos al construir `src/data/proyectos.ts`.
- **Pruebas:** Playwright como dependencia de desarrollo del proyecto Astro (`@playwright/test`), para probar la carga, los links y el diseño en celular de 375 px. Los navegadores de Playwright ya están descargados en `%LOCALAPPDATA%\ms-playwright`; Node 24 está instalado.

## Prototipo aprobado

`prototipo/index.html` (HTML estático, con imágenes en `prototipo/img/`). El usuario aprobó la estructura, los textos y el estilo corporativo final:

- **Orden de secciones:** portada → proyectos de datos → desarrollo de sistemas → más proyectos → servicios → sobre mí → contacto.
- **Portada:** "Datos que responden preguntas de negocio." con un gráfico del resultado real de la prueba A/B del CRM (66.7 % con campaña vs. 37.5 % sin campaña, +29.2 p.p.).
- **Estilo:** corporativo y sobrio, sin degradados. IBM Plex Sans; azul oscuro `#1E3A5F` como color principal; naranja `#E07A1F` solo en elementos de datos (gráfico y uplift), igual que en el reporte CRM; grises `#5B6675`, `#8C96A6`, `#DCE2EA`; fondo `#F4F6F9`; esquinas de 2 a 4 px.

## Proyectos

**Destacados de datos**
| Proyecto | Material | Notas |
|---|---|---|
| CRM: ventas, clientes y campañas A/B | https://github.com/renzowe/Power_BI_CRM, capturas en `prototipo/img/` | Proyecto principal. Power BI (PBIP), DAX, Power Query, SQL Server. Cifras: uplift +29.2 p.p., 80 % de compradores recurrentes, margen 39.2 % sobre $2,672 de ventas entregadas, importe incremental $573.90 |
| ETL y data warehouse | https://github.com/renzowe/ETL_PROYECTO_BI | SSIS, SQL Server, SSAS Tabular, Power BI. Su imagen está en GitHub y no se puede enlazar desde otra web: hay que descargarla |
| Finanzas | `.pbix` local | Power BI: ingresos, gastos, utilidad y saldo frente a metas y presupuesto |
| Ventas retail con enfoque lakehouse | https://github.com/renzowe/proyect_hym | Python, Pandas, Parquet, Power BI, datos de H&M. No es de churn |

**Destacados de sistemas**
| Proyecto | Material |
|---|---|
| Control de asistencia académica | https://github.com/renzowe/sistema-academico-asistencia (FastAPI, SQLAlchemy, PostgreSQL, React, TypeScript, Tailwind, JWT, QR, multiinstitución) |
| Evaluación de proveedores con IA | https://github.com/renzowe/sistema-proveedores-ia (Python, PostgreSQL, Docker Compose, pruebas) |

**Más proyectos:** Videojuegos, Recursos humanos, Merx, Indicadores mundiales (Power BI, archivos `.pbix` en la carpeta `Power_BI_CRM`, se publicarán en Power BI Service); Northwind BI, predicción de diabetes, abandono universitario (repositorios en https://github.com/renzowe).

## Pendiente del usuario

- Texto de presentación para "Sobre mí".
- Links: reportes en Power BI Service, WhatsApp, correo, LinkedIn y CV.
- Capturas de ETL, Finanzas y H&M.
- Revisar las descripciones de Merx, Northwind, diabetes y abandono universitario (se escribieron con poca información).

## Riesgo a recordar

La cuenta de Power BI es institucional: si la universidad la elimina, se rompen los links. El usuario debe conservar los `.pbix` y las capturas para republicar con otra cuenta.

## Siguiente paso

1. Documento de diseño `docs/diseno.md`: aprobado.
2. Plan `docs/superpowers/plans/2026-12-02-portafolio-astro.md`: aprobado y ejecutado (10 tareas).
3. Sitio Astro construido (2026-12-02): `npm test` → 39 pasan, 3 omitidas hasta tener links. Revisión final hecha y sus hallazgos importantes corregidos.

Próximo:
- Cargar los links del usuario en `src/data/proyectos.ts` (`links.reporte`; en el CRM también `embed`) y `src/data/contacto.ts`; volver a correr `npm test` (las pruebas omitidas se activan solas).
- Sitio publicado en https://renzowe.github.io (2026-12-02); el workflow (test → build → deploy) pasó completo.
- **Power BI "Publicar en la web" está desactivado por el administrador de la universidad** (2026-12-02). Los links `reportEmbed?...autoAuth=true` piden iniciar sesión: no sirven para el público. Aprobada la opción A (2026-12-03): galerías de capturas con pestañas (`Galeria.astro`, script sin React) en lugar de reportes en vivo. Filas destacadas de datos: Finanzas (4 capturas), Recursos Humanos (3, nombres ficticios), Indicadores Mundiales (2), Videojuegos (1) y ETL (sin captura: el usuario no quiere subirla; la fila muestra solo texto). H&M pasó a "Más proyectos" por no tener capturas. Si algún día hay link `view?r=`, `embed` vuelve a mostrar el botón del reporte interactivo debajo de la galería.
- Decidido por el usuario: los números blancos dentro de las barras del gráfico A/B se quedan como en el prototipo, aunque su contraste (~3:1) no llega a AA.
- En `src/assets/proyectos/` va solo lo que la página muestra (Vite publica todo lo que haya ahí). Las capturas que no se usan van en `capturas/` (raíz, no se publica).
- El workflow de publicación corre `npm test` antes de compilar: si una prueba falla, no se publica.
