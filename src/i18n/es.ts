// Textos fijos de la página en español.
// Para agregar inglés: crear en.ts con `export const en: UI = { ... }` (TypeScript avisa si falta un texto).

export const es = {
  meta: {
    titulo: 'Renzo Wong · Datos y sistemas',
    descripcion: 'Dashboards en Power BI y sistemas a medida para pequeños negocios y empresas medianas.',
  },

  nav: {
    marca: 'Renzo Wong',
    etiqueta: 'Secciones',
    items: [
      { href: '#proyectos', label: 'Proyectos' },
      { href: '#sistemas', label: 'Sistemas' },
      { href: '#servicios', label: 'Servicios' },
      { href: '#sobre-mi', label: 'Sobre mí' },
      { href: '#contacto', label: 'Contacto' },
    ],
  },

  portada: {
    titulo: 'Datos que responden preguntas de negocio.',
    lead: 'Soy analista de datos y desarrollador. Construyo los sistemas donde tu negocio registra su información y los reportes en Power BI donde la entiendes.',
    botonPrincipal: { href: '#proyectos', label: 'Ver proyectos' },
    botonSecundario: { href: '#contacto', label: 'Trabajemos juntos' },
  },

  graficoAB: {
    pregunta: '¿La campaña de marketing funcionó?',
    subtitulo: 'Clientes que compraron después del contacto',
    grupos: [
      { nombre: 'Con campaña', detalle: '12 clientes', etiqueta: '66.7 %' },
      { nombre: 'Sin campaña', detalle: '8 clientes', etiqueta: '37.5 %' },
    ],
    uplift: '+29.2 p.p.',
    upliftTexto: 'de compras que no habrían ocurrido sin la campaña.',
    pie: 'Resultado de mi proyecto CRM: prueba A/B con grupo de control, en Power BI.',
  },

  proyectos: {
    titulo: 'Proyectos de datos',
    intro: 'Reportes, modelos y procesos de datos construidos de principio a fin: desde la base de datos hasta la decisión.',
  },

  sistemas: {
    titulo: 'Desarrollo de sistemas',
    intro: 'Aplicaciones web completas, con base de datos, autenticación y pruebas automatizadas.',
  },

  mas: {
    titulo: 'Más proyectos',
    columnas: { proyecto: 'Proyecto', queHace: 'Qué hace', herramientas: 'Herramientas', ver: 'Ver' },
    reporte: 'Reporte',
    github: 'GitHub',
  },

  servicios: {
    titulo: 'Servicios para tu negocio',
    intro: 'Para pequeños negocios y empresas medianas que hoy llevan su información en papel, en Excel o en sistemas que no les dan reportes.',
    pasos: [
      { titulo: 'Registra', texto: 'Un sistema a medida donde tu equipo anota ventas, inventario o clientes, en lugar de hojas sueltas.' },
      { titulo: 'Ordena', texto: 'Limpio y conecto tus datos, también los que ya tienes en Excel o en otro sistema.' },
      { titulo: 'Decide', texto: 'Un dashboard en Power BI con tus ventas, márgenes y clientes al día, en un solo lugar.' },
    ],
    ofertas: [
      {
        titulo: 'Dashboards y reportes en Power BI',
        puntos: [
          'Indicadores de ventas, márgenes, clientes y finanzas',
          'Conectados a tu Excel, base de datos o sistema actual',
          'Se actualizan solos, sin armar reportes a mano',
        ],
        paraQuien: 'Ideal si ya tienes datos pero no tiempo para analizarlos.',
      },
      {
        titulo: 'Sistemas a medida',
        puntos: [
          'Registro de ventas, inventario, clientes o asistencia',
          'Acceso desde el navegador, con usuarios y permisos',
          'Listos para conectarse a un dashboard',
        ],
        paraQuien: 'Ideal si tu operación todavía vive en papel u hojas sueltas.',
      },
    ],
  },

  sobreMi: {
    titulo: 'Sobre mí',
    /** Si está vacío, el párrafo no se muestra. */
    presentacion: 'Soy analista de datos y desarrollador. Me gusta partir de una pregunta concreta de negocio, como qué se vende, si los clientes vuelven o si una campaña de verdad funcionó, y llevarla desde la base de datos hasta un reporte que cualquiera en la empresa pueda leer y usar para decidir.',
    complemento: 'Trabajo tanto del lado de los datos como del desarrollo, así que puedo acompañar un proyecto desde que se registra la información hasta que se convierte en un reporte.',
    descargarCv: 'Descargar CV',
    habilidades: [
      { area: 'Análisis y BI', detalle: 'Power BI, DAX, Power Query, SSAS Tabular' },
      { area: 'Datos', detalle: 'SQL Server, PostgreSQL, SSIS, Python, Pandas' },
      { area: 'Desarrollo', detalle: 'FastAPI, React, TypeScript, Docker' },
    ],
  },

  contacto: {
    titulo: '¿Tienes datos que no te están diciendo nada?',
    texto: 'Cuéntame qué necesitas ver de tu negocio. Te respondo con una propuesta concreta.',
    whatsapp: 'Escribir por WhatsApp',
    correo: 'Correo',
    copiarCorreo: 'Copiar correo',
    copiado: 'Correo copiado',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },

  pie: 'Renzo Wong, 2026',

  comunes: {
    tecnologias: 'Tecnologías',
    verGithub: 'Ver en GitHub',
    verCodigo: 'Ver código en GitHub',
    abrirReporte: 'Abrir reporte en vivo',
    capturaPendiente: 'Captura pendiente',
    abrirReporteInteractivo: 'Abrir reporte interactivo',
    pantallaCompleta: 'Abrir en pantalla completa',
    paginasReporte: 'Páginas del reporte',
    verDemo: 'Ver demo',
    avisoDemo: 'Está en un servidor gratuito: la primera visita puede tardar hasta un minuto en abrir.',
    imagenCompleta: '(abre la imagen completa en otra pestaña)',
    menu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
  },
};

export type UI = typeof es;
