import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 } });

const anchoDocumento = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.documentElement.scrollWidth);

test('sin scroll horizontal', async ({ page }) => {
  await page.goto('/');
  expect(await anchoDocumento(page)).toBeLessThanOrEqual(375);
  await page.locator('#contacto').scrollIntoViewIfNeeded();
  expect(await anchoDocumento(page)).toBeLessThanOrEqual(375);
});

test('gráfico A/B completo', async ({ page }) => {
  await page.goto('/');
  const caja = await page.locator('figure.prueba-ab').boundingBox();
  expect(caja!.x).toBeGreaterThanOrEqual(0);
  expect(caja!.x + caja!.width).toBeLessThanOrEqual(375);
});

test('cada sección cabe en el ancho', async ({ page }) => {
  await page.goto('/');
  for (const id of ['proyectos', 'sistemas', 'mas-proyectos', 'servicios', 'sobre-mi', 'contacto']) {
    const desborde = await page.locator(`#${id}`).evaluate((s) => s.scrollWidth - s.clientWidth);
    expect(desborde, `#${id}`).toBeLessThanOrEqual(0);
  }
});

test('palabras largas no desbordan', async ({ page }) => {
  await page.goto('/');
  const palabra = 'proyecto_con_un_nombre_muy_largo_sin_espacios_para_probar_el_desborde_1234';
  await page.evaluate((w) => {
    const selectores = ['h3', 'main p', 'dt', 'dd', '.btn', 'td', 'li'];
    for (const el of document.querySelectorAll<HTMLElement>(selectores.join(','))) {
      if (el.children.length === 0) el.textContent = `${el.textContent} ${w}`;
    }
  }, palabra);
  expect(await anchoDocumento(page)).toBeLessThanOrEqual(375);
});
