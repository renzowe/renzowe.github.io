import type { Categoria, Nivel, Proyecto } from './tipos';

// Para agregar un proyecto, agrega un elemento a esta lista.
// El orden de la lista es el orden en que aparecen en la página.
export const proyectos: Proyecto[] = [
  // ── Proyecto principal ──────────────────────────────────────────────
  {
    id: 'crm',
    categoria: 'datos',
    nivel: 'principal',
    titulo: { es: 'CRM: ventas, clientes y campañas A/B' },
    descripcion: {
      es: 'Un negocio retail quería saber qué vende, si sus clientes vuelven y si sus campañas generan compras adicionales o solo se llevan el crédito de compras que igual iban a ocurrir.',
    },
    herramientas: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'PBIP'],
    imagen: {
      archivo: 'campanas.png',
      alt: { es: 'Hoja Campañas del reporte CRM: embudo, conversión por grupo y ranking de campañas' },
    },
    links: { github: 'https://github.com/renzowe/Power_BI_CRM' },
    resultados: [
      { cifra: '+29.2 p.p.', texto: { es: 'de conversión del grupo que recibió la campaña frente al grupo de control.' } },
      { cifra: '80 %', texto: { es: 'de los compradores volvió a comprar en un mes posterior.' } },
      { cifra: '39.2 %', texto: { es: 'de margen bruto sobre $2,672 en ventas entregadas.' } },
    ],
  },

  // ── Proyectos de datos destacados ───────────────────────────────────
  {
    id: 'etl',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'ETL y data warehouse en SQL Server' },
    descripcion: {
      es: 'Automaticé la carga de datos desde archivos CSV y Excel hacia un data warehouse con tablas de hechos y dimensiones, con control de errores y registro de ejecución. Sobre él construí un modelo tabular y un dashboard de ventas.',
    },
    herramientas: ['SSIS', 'SQL Server', 'SSAS Tabular', 'Power BI'],
    links: { github: 'https://github.com/renzowe/ETL_PROYECTO_BI' },
  },
  {
    id: 'finanzas',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Finanzas: ingresos, gastos y utilidad frente a metas' },
    descripcion: {
      es: 'Reporte de seguimiento financiero que compara ingresos, gastos, utilidad y saldo contra las metas y el presupuesto de cada mes, con detalle por categoría.',
    },
    herramientas: ['Power BI', 'DAX', 'Excel'],
    links: {},
  },
  {
    id: 'hym',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Ventas retail con enfoque lakehouse' },
    descripcion: {
      es: 'Procesé un gran volumen de datos de ventas de H&M en Python y formato Parquet, y lo modelé en Power BI para analizar indicadores de negocio y comportamiento de clientes.',
    },
    herramientas: ['Python', 'Pandas', 'Parquet', 'Power BI'],
    links: { github: 'https://github.com/renzowe/proyect_hym' },
  },

  // ── Sistemas destacados ─────────────────────────────────────────────
  {
    id: 'asistencia',
    categoria: 'sistemas',
    nivel: 'destacado',
    titulo: { es: 'Control de asistencia académica' },
    descripcion: {
      es: 'Sistema web para que varias instituciones educativas registren la asistencia de sus alumnos con códigos QR, cada una con sus propios usuarios y datos.',
    },
    herramientas: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'JWT'],
    links: { github: 'https://github.com/renzowe/sistema-academico-asistencia' },
    stack: [
      { etiqueta: { es: 'Backend' }, valor: 'FastAPI, SQLAlchemy, PostgreSQL' },
      { etiqueta: { es: 'Frontend' }, valor: 'React, TypeScript, Tailwind CSS' },
      { etiqueta: { es: 'Seguridad' }, valor: 'JWT con refresh token' },
    ],
  },
  {
    id: 'proveedores',
    categoria: 'sistemas',
    nivel: 'destacado',
    titulo: { es: 'Evaluación de proveedores con IA' },
    descripcion: {
      es: 'Sistema de apoyo a la decisión que evalúa proveedores según varios criterios y recomienda el más conveniente, con asistencia de inteligencia artificial.',
    },
    herramientas: ['Python', 'PostgreSQL', 'Docker Compose'],
    links: { github: 'https://github.com/renzowe/sistema-proveedores-ia' },
    stack: [
      { etiqueta: { es: 'Backend' }, valor: 'Python, PostgreSQL' },
      { etiqueta: { es: 'Despliegue' }, valor: 'Docker Compose' },
      { etiqueta: { es: 'Calidad' }, valor: 'Pruebas automatizadas' },
    ],
  },

  // ── Más proyectos ───────────────────────────────────────────────────
  {
    id: 'videojuegos',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Videojuegos' },
    descripcion: { es: 'Ventas históricas de la industria por región, plataforma y género' },
    herramientas: ['Power BI'],
    imagen: { archivo: 'videojuegos.png', alt: { es: 'Reporte de ventas de videojuegos por región, plataforma y género' } },
    links: {},
  },
  {
    id: 'rrhh',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Recursos humanos' },
    descripcion: { es: 'Colaboradores, sueldos y evaluación de desempeño' },
    herramientas: ['Power BI'],
    imagen: { archivo: 'rrhh.png', alt: { es: 'Reporte de recursos humanos: colaboradores, sueldos y desempeño' } },
    links: {},
  },
  {
    id: 'merx',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Merx' },
    descripcion: { es: 'Reporte de ventas' },
    herramientas: ['Power BI'],
    links: {},
  },
  {
    id: 'indicadores',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Indicadores mundiales' },
    descripcion: { es: 'Población, esperanza de vida y mortalidad infantil por país' },
    herramientas: ['Power BI'],
    links: {},
  },
  {
    id: 'northwind',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Northwind BI' },
    descripcion: { es: 'Análisis de la base de datos Northwind' },
    herramientas: ['Python'],
    links: { github: 'https://github.com/renzowe/Proyecto_Northwind_BI' },
  },
  {
    id: 'diabetes',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Predicción de diabetes' },
    descripcion: { es: 'Modelo de clasificación de riesgo' },
    herramientas: ['Python'],
    links: { github: 'https://github.com/renzowe/diabetes-prediction-system' },
  },
  {
    id: 'abandono',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'Abandono universitario' },
    descripcion: { es: 'Predicción de estudiantes en riesgo de abandono' },
    herramientas: ['Python'],
    links: { github: 'https://github.com/renzowe/prediccion_abandono_universitario' },
  },
];

export function proyectoPrincipal(): Proyecto {
  const principal = proyectos.find((p) => p.nivel === 'principal');
  if (!principal) throw new Error('Falta un proyecto con nivel "principal" en proyectos.ts');
  return principal;
}

export function proyectosPor(categoria: Categoria, nivel: Nivel): Proyecto[] {
  return proyectos.filter((p) => p.categoria === categoria && p.nivel === nivel);
}

export function masProyectos(): Proyecto[] {
  return proyectos.filter((p) => p.nivel === 'mas');
}
