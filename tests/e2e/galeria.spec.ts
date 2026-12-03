import { test, expect, type Page } from '@playwright/test';
import { proyectoPrincipal, proyectosPor } from '../../src/data/proyectos';

const crm = proyectoPrincipal();
const capturasCrm = crm.imagenes ?? [];
const galeriaCrm = (page: Page) => page.locator('#proyectos article.principal [data-galeria]');

test('la galería del CRM tiene una pestaña por captura', async ({ page }) => {
  await page.goto('/');
  const pestanas = galeriaCrm(page).getByRole('tab');
  await expect(pestanas).toHaveText(capturasCrm.map((c) => c.etiqueta.es));
  await expect(pestanas.first()).toHaveAttribute('aria-selected', 'true');
  await expect(galeriaCrm(page).getByRole('tabpanel')).toHaveCount(1); // solo el panel visible
  await expect(galeriaCrm(page).getByRole('tabpanel').locator('img')).toHaveAttribute('alt', capturasCrm[0].alt.es);
});

test('al hacer clic en una pestaña cambia la captura', async ({ page }) => {
  await page.goto('/');
  const segunda = galeriaCrm(page).getByRole('tab', { name: capturasCrm[1].etiqueta.es });
  await segunda.click();
  await expect(segunda).toHaveAttribute('aria-selected', 'true');
  await expect(galeriaCrm(page).getByRole('tab').first()).toHaveAttribute('aria-selected', 'false');
  const panel = galeriaCrm(page).getByRole('tabpanel');
  await expect(panel.locator('img')).toHaveAttribute('alt', capturasCrm[1].alt.es);
  await expect(panel.locator('img')).toBeVisible();
});

test('las flechas del teclado recorren las pestañas', async ({ page }) => {
  await page.goto('/');
  const pestanas = galeriaCrm(page).getByRole('tab');
  await pestanas.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(pestanas.nth(1)).toBeFocused();
  await expect(pestanas.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft'); // da la vuelta al final
  await expect(pestanas.last()).toBeFocused();
  await page.keyboard.press('Home');
  await expect(pestanas.first()).toHaveAttribute('aria-selected', 'true');
  // solo la pestaña activa entra en el orden de tabulación
  await expect(pestanas.first()).toHaveAttribute('tabindex', '0');
  await expect(pestanas.nth(1)).toHaveAttribute('tabindex', '-1');
});

test('la captura abre la imagen completa en otra pestaña', async ({ page }) => {
  await page.goto('/');
  const enlace = galeriaCrm(page).getByRole('tabpanel').locator('a');
  await expect(enlace).toHaveAttribute('href', /\/_astro\/CRMcampanas\..+\.png$/);
  await expect(enlace).toHaveAttribute('target', '_blank');
});

test('cada fila de datos muestra sus capturas o ninguna', async ({ page }) => {
  await page.goto('/');
  const filas = page.locator('#proyectos .fila-proyecto');
  for (const [i, p] of proyectosPor('datos', 'destacado').entries()) {
    const galeria = filas.nth(i).locator('[data-galeria]');
    const n = p.imagenes?.length ?? 0;
    if (n === 0) {
      await expect(galeria, p.id).toHaveCount(0);
      continue;
    }
    await expect(galeria.locator('img').first(), p.id).toBeVisible();
    // con una sola captura no hace falta pestañas
    await expect(galeria.getByRole('tab'), p.id).toHaveCount(n > 1 ? n : 0);
  }
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se ve la primera captura y las pestañas son links a cada imagen', async ({ page }) => {
    await page.goto('/');
    await expect(galeriaCrm(page).locator('img:visible')).toHaveCount(1);
    await expect(galeriaCrm(page).locator('img:visible')).toHaveAttribute('alt', capturasCrm[0].alt.es);
    const pestanas = galeriaCrm(page).locator('.pestanas a');
    await expect(pestanas).toHaveCount(capturasCrm.length);
    await expect(pestanas.nth(1)).toHaveAttribute('href', /\/_astro\/CRMclientes\..+\.png$/);
  });
});
