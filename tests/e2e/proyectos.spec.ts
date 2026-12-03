import { test, expect } from '@playwright/test';
import { proyectosPor, masProyectos } from '../../src/data/proyectos';
import { es } from '../../src/i18n/es';

test('filas de datos destacados', async ({ page }) => {
  await page.goto('/');
  const filas = page.locator('#proyectos .fila-proyecto');
  await expect(filas).toHaveCount(proyectosPor('datos', 'destacado').length);
  await expect(filas.locator('h3')).toHaveText(proyectosPor('datos', 'destacado').map((p) => p.titulo.es));
});

test('una fila sin captura no muestra un recuadro vacío', async ({ page }) => {
  await page.goto('/');
  const destacados = proyectosPor('datos', 'destacado');
  const filas = page.locator('#proyectos .fila-proyecto');
  for (const [i, p] of destacados.entries()) {
    const fila = filas.nth(i);
    await expect(fila).not.toContainText(es.comunes.capturaPendiente);
    const links = fila.locator('.links a');
    await expect(links).toHaveCount([p.links.reporte, p.links.github].filter(Boolean).length);
  }
});

test('dos sistemas con stack', async ({ page }) => {
  await page.goto('/');
  const sistemas = page.locator('#sistemas article');
  await expect(sistemas).toHaveCount(2);
  for (const s of await sistemas.all()) {
    expect(await s.locator('dl dt').count()).toBeGreaterThan(0);
  }
});

test('tabla de más proyectos', async ({ page }) => {
  await page.goto('/');
  const filas = page.locator('#mas-proyectos tbody tr');
  await expect(filas).toHaveCount(masProyectos().length);
  for (const [i, p] of masProyectos().entries()) {
    const celdaVer = filas.nth(i).locator('td').last();
    const destino = p.links.reporte ?? p.links.github;
    if (destino) await expect(celdaVer.locator('a')).toHaveAttribute('href', destino);
    else await expect(celdaVer.locator('a')).toHaveCount(0);
  }
});
