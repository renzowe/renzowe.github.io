import { test, expect } from '@playwright/test';
import { proyectoPrincipal } from '../../src/data/proyectos';
import { es } from '../../src/i18n/es';

const crm = proyectoPrincipal();
const articulo = (page: import('@playwright/test').Page) => page.locator('#proyectos article.principal');

test('el iframe carga solo al hacer clic', async ({ page }) => {
  test.skip(!crm.embed, 'falta el link de Power BI');
  await page.goto('/');
  await expect(articulo(page).locator('iframe')).toHaveCount(0);
  await articulo(page).scrollIntoViewIfNeeded(); // la isla se hidrata al ser visible
  if (crm.imagen) await expect(articulo(page).locator('img')).toBeVisible();
  await articulo(page).getByRole('button', { name: es.comunes.abrirReporteInteractivo }).click();
  const iframe = articulo(page).locator('iframe');
  await expect(iframe).toHaveAttribute('src', crm.embed!);
  await expect(iframe).toHaveAttribute('title', crm.titulo.es);
  await expect(iframe).toBeFocused();
});

test('la captura del CRM carga en diferido', async ({ page }) => {
  test.skip(!crm.imagen, 'el CRM no tiene captura');
  await page.goto('/');
  await expect(articulo(page).locator('img')).toHaveAttribute('loading', 'lazy');
});

test('sin embed solo se ve la captura', async ({ page }) => {
  test.skip(!!crm.embed, 'el CRM ya tiene embed');
  await page.goto('/');
  await expect(articulo(page).locator('img')).toBeVisible();
  await expect(articulo(page).getByRole('button')).toHaveCount(0);
  await expect(articulo(page).locator('iframe')).toHaveCount(0);
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('el reporte sigue accesible', async ({ page }) => {
    const destino = crm.links.reporte ?? crm.embed;
    test.skip(!destino, 'falta el link del reporte');
    await page.goto('/');
    await expect(articulo(page).getByRole('link', { name: es.comunes.pantallaCompleta })).toHaveAttribute(
      'href',
      destino!,
    );
  });
});

test('resultados del CRM', async ({ page }) => {
  await page.goto('/');
  for (const cifra of ['+29.2 p.p.', '80 %', '39.2 %']) await expect(articulo(page)).toContainText(cifra);
  await expect(articulo(page).locator('h3')).toHaveText(crm.titulo.es);
  await expect(articulo(page).getByRole('link', { name: es.comunes.verCodigo })).toHaveAttribute('href', crm.links.github!);
});

test('principal sin captura muestra el recuadro pendiente', async ({ page }) => {
  test.skip(!!crm.imagen, 'el CRM tiene captura');
  await page.goto('/');
  await expect(articulo(page)).toContainText(es.comunes.capturaPendiente);
});
