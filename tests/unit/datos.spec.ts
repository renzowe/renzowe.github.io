import { test, expect } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { proyectos, proyectoPrincipal, proyectosPor, masProyectos } from '../../src/data/proyectos';
import { enlaceWhatsapp, enlaceCorreo } from '../../src/data/contacto';

test('ids únicos', () => {
  const ids = proyectos.map((p) => p.id);
  expect(new Set(ids).size).toBe(proyectos.length);
});

test('un solo principal y es el CRM', () => {
  expect(proyectos.filter((p) => p.nivel === 'principal')).toHaveLength(1);
  expect(proyectoPrincipal().id).toBe('crm');
});

test('el embed es un link de "Publicar en la web" de Power BI', () => {
  for (const p of proyectos) {
    if (p.embed === undefined) continue;
    expect(p.embed, p.id).toMatch(/^https:\/\/app\.powerbi\.com\/view\?r=.+/);
  }
});

test('los links son https válidos', () => {
  for (const p of proyectos) {
    for (const url of [p.links.reporte, p.links.github, p.links.demo, p.embed]) {
      if (url === undefined) continue;
      expect(new URL(url).protocol, `${p.id}: ${url}`).toBe('https:');
    }
  }
});

test('toda captura tiene alt, nombre de pestaña y existe', () => {
  for (const p of proyectos) {
    for (const c of p.imagenes ?? []) {
      expect(c.alt.es.length, `${p.id}: ${c.archivo}`).toBeGreaterThan(0);
      expect(c.etiqueta.es.length, `${p.id}: ${c.archivo}`).toBeGreaterThan(0);
      expect(existsSync(`src/assets/proyectos/${c.archivo}`), c.archivo).toBe(true);
    }
  }
});

test('todo archivo de src/assets/proyectos se usa en algún proyecto', () => {
  // Vite publica todo lo que haya en esa carpeta: lo que sobra va a capturas/
  const usados = new Set(proyectos.flatMap((p) => (p.imagenes ?? []).map((c) => c.archivo)));
  const sobran = readdirSync('src/assets/proyectos').filter((f) => !usados.has(f));
  expect(sobran).toEqual([]);
});

test('capturas de cada proyecto', () => {
  const cuantas = Object.fromEntries(proyectos.map((p) => [p.id, p.imagenes?.length ?? 0]));
  expect(cuantas).toMatchObject({
    crm: 3, northwind: 3, finanzas: 4, rrhh: 3, indicadores: 2, videojuegos: 1, etl: 0, hym: 0,
    asistencia: 3, proveedores: 4,
  });
});

test('reparto por sección', () => {
  expect(proyectosPor('datos', 'destacado').map((p) => p.id)).toEqual(['northwind', 'finanzas', 'rrhh', 'indicadores', 'videojuegos', 'etl']);
  expect(proyectosPor('sistemas', 'destacado').map((p) => p.id)).toEqual(['asistencia', 'proveedores']);
  expect(masProyectos().map((p) => p.id)).toEqual(['hym', 'merx', 'diabetes', 'abandono']);
});

test('solo proveedores tiene demo pública', () => {
  const conDemo = proyectos.filter((p) => p.links.demo).map((p) => p.id);
  expect(conDemo).toEqual(['proveedores']);
});

test('enlaces de contacto', () => {
  expect(enlaceWhatsapp('+51 987 654 321')).toBe('https://wa.me/51987654321');
  expect(enlaceCorreo('hola@ejemplo.com')).toBe('mailto:hola@ejemplo.com');
});

test('la compilación solo incluye imágenes que la página usa', () => {
  // dist/ lo genera el webServer de Playwright antes de las pruebas
  const html = readFileSync('dist/index.html', 'utf-8');
  const imagenes = readdirSync('dist/_astro').filter((f) => /\.(png|jpe?g|webp)$/.test(f));
  const sinUso = imagenes.filter((f) => !html.includes(f));
  expect(sinUso).toEqual([]);
});
