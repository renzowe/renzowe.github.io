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
    for (const url of [p.links.reporte, p.links.github, p.embed]) {
      if (url === undefined) continue;
      expect(new URL(url).protocol, `${p.id}: ${url}`).toBe('https:');
    }
  }
});

test('toda imagen tiene alt y existe', () => {
  for (const p of proyectos) {
    if (!p.imagen) continue;
    expect(p.imagen.alt.es.length, p.id).toBeGreaterThan(0);
    expect(existsSync(`src/assets/proyectos/${p.imagen.archivo}`), p.imagen.archivo).toBe(true);
  }
});

test('reparto por sección', () => {
  expect(proyectosPor('datos', 'destacado').map((p) => p.id)).toEqual(['etl', 'finanzas', 'hym']);
  expect(proyectosPor('sistemas', 'destacado').map((p) => p.id)).toEqual(['asistencia', 'proveedores']);
  expect(masProyectos()).toHaveLength(7);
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
