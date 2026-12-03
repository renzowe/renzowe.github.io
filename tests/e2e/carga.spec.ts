import { test, expect } from '@playwright/test';

test('la página carga sin errores de consola', async ({ page }) => {
  const errores: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));

  const respuesta = await page.goto('/');
  expect(respuesta?.status()).toBe(200);
  await expect(page).toHaveTitle('Renzo Wong · Datos y sistemas');
  // Recorre la página para que se hidraten todas las islas (client:idle y client:visible)
  await page.locator('#proyectos article.principal').scrollIntoViewIfNeeded();
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  expect(errores).toEqual([]);
});

test('tiene metadatos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Dashboards en Power BI y sistemas a medida para pequeños negocios y empresas medianas.',
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
});

test('aplica el tema', async ({ page }) => {
  await page.goto('/');
  const estilo = await page.locator('body').evaluate((b) => {
    const s = getComputedStyle(b);
    return { fondo: s.backgroundColor, fuente: s.fontFamily };
  });
  expect(estilo.fondo).toBe('rgb(244, 246, 249)');
  expect(estilo.fuente).toContain('IBM Plex Sans');
});

test('vista previa al compartir y favicon', async ({ page, request }) => {
  await page.goto('/');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(og).toMatch(/^https:\/\/renzowe\.github\.io\/_astro\/.+\.png$/);
  expect((await request.get(new URL(og!).pathname)).status()).toBe(200);
  expect((await request.get('/favicon.svg')).status()).toBe(200);
});
