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
    imagenes: [
      {
        archivo: 'CRMcampanas.png',
        etiqueta: { es: 'Campañas' },
        alt: { es: 'Hoja Campañas del reporte CRM: embudo, conversión por grupo y ranking de campañas' },
      },
      {
        archivo: 'CRMclientes.png',
        etiqueta: { es: 'Clientes' },
        alt: { es: 'Hoja Clientes del reporte CRM: 80 % de clientes recurrentes, ventas por ciudad, compradores por mes y por canal preferido' },
      },
      {
        archivo: 'CRMventas.png',
        etiqueta: { es: 'Ventas' },
        alt: { es: 'Hoja Ventas del reporte CRM: ventas totales, margen de 39.24 %, productos más vendidos y ventas por categoría y canal' },
      },
    ],
    links: { github: 'https://github.com/renzowe/Power_BI_CRM' },
    resultados: [
      { cifra: '+29.2 p.p.', texto: { es: 'de conversión del grupo que recibió la campaña frente al grupo de control.' } },
      { cifra: '80 %', texto: { es: 'de los compradores volvió a comprar en un mes posterior.' } },
      { cifra: '39.2 %', texto: { es: 'de margen bruto sobre $2,672 en ventas entregadas.' } },
    ],
  },

  // ── Proyectos de datos destacados ───────────────────────────────────

  {
    id: 'finanzas',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Finanzas: ingresos, gastos y utilidad frente a metas' },
    descripcion: {
      es: 'Reporte de seguimiento financiero que compara ingresos, gastos, utilidad y saldo contra las metas y el presupuesto de cada mes, con detalle por categoría.',
    },
    herramientas: ['Power BI', 'DAX', 'Excel'],
    imagenes: [
      {
        archivo: 'Finanzas_principal.png',
        etiqueta: { es: 'Resumen' },
        alt: { es: 'Resumen financiero de junio 2025: cuota de ingresos 105 %, de gastos 104 %, de utilidad 108 % y de saldo 95 %' },
      },
      {
        archivo: 'finanzas_cuotaIngresos.png',
        etiqueta: { es: 'Ingresos' },
        alt: { es: 'Cuota de ingresos por mes y por categoría, online frente a otros' },
      },
      {
        archivo: 'finanzas_detalleGastos.png',
        etiqueta: { es: 'Gastos' },
        alt: { es: 'Gastos frente a presupuesto por categoría, con mapa de calor del cumplimiento mensual' },
      },
      {
        archivo: 'Finanzas_medidas.png',
        etiqueta: { es: 'Por mes' },
        alt: { es: 'Tabla comparativa por mes de ingresos, gastos, utilidad y saldo frente a sus metas' },
      },
    ],
    links: {},
  },
  {
    id: 'rrhh',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Recursos humanos: colaboradores, sueldos y desempeño' },
    descripcion: {
      es: 'Reporte para el área de personas de una empresa ficticia con 194 colaboradores: distribución por edad, departamento y ubicación, análisis de sueldos y resultados de la evaluación de desempeño.',
    },
    herramientas: ['Power BI', 'DAX'],
    imagenes: [
      {
        archivo: 'rh_totalcolaboradores.png',
        etiqueta: { es: 'Colaboradores' },
        alt: { es: 'Total de colaboradores por edad, evaluación, sueldo y departamento, con mapa por estado' },
      },
      {
        archivo: 'rh_analisisSueldos.png',
        etiqueta: { es: 'Sueldos' },
        alt: { es: 'Análisis de sueldos por edad y sueldo total por departamento' },
      },
      {
        archivo: 'rh_evaluacionDesempeno.png',
        etiqueta: { es: 'Desempeño' },
        alt: { es: 'Evaluación de desempeño promedio por jefe, género y departamento' },
      },
    ],
    links: {},
  },
  {
    id: 'indicadores',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Indicadores mundiales: población y salud' },
    descripcion: {
      es: 'Compara la mortalidad infantil, la esperanza de vida y la población de cada país, con filtros por continente y rangos para encontrar rápido las regiones con peores indicadores.',
    },
    herramientas: ['Power BI', 'Mapas'],
    imagenes: [
      {
        archivo: 'Indicadores_Mundiales.png',
        etiqueta: { es: 'Salud' },
        alt: { es: 'Mapa mundial de mortalidad infantil y esperanza de vida por país, con tabla por continente' },
      },
      {
        archivo: 'Indicadores_Mundiales2.png',
        etiqueta: { es: 'Población' },
        alt: { es: 'Población por país en mapa de árbol y mapa mundial coloreado por continente' },
      },
    ],
    links: {},
  },
  {
    id: 'videojuegos',
    categoria: 'datos',
    nivel: 'destacado',
    titulo: { es: 'Videojuegos: ventas históricas de la industria' },
    descripcion: {
      es: 'Cuatro décadas de ventas de videojuegos, 8,815 millones de copias, analizadas por año, región, plataforma, género y editora.',
    },
    herramientas: ['Power BI'],
    imagenes: [
      {
        archivo: 'Videojuegos_AnalisisVentas.png',
        etiqueta: { es: 'Ventas' },
        alt: { es: 'Ventas de videojuegos por año y región, participación por región y ventas por plataforma y género' },
      },
    ],
    links: {},
  },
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
    id: 'hym',
    categoria: 'datos',
    nivel: 'mas',
    titulo: { es: 'H&M: ventas retail' },
    descripcion: { es: 'Gran volumen de ventas procesado en Python y Parquet, modelado en Power BI' },
    herramientas: ['Python', 'Parquet', 'Power BI'],
    links: { github: 'https://github.com/renzowe/proyect_hym' },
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
