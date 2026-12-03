import { test, expect } from '@playwright/test';

test('muestra el título y los botones', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Datos que responden preguntas de negocio.');
  await expect(page.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
  await expect(page.getByRole('link', { name: 'Trabajemos juntos' })).toHaveAttribute('href', '#contacto');
});

test('gráfico con cifras reales', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // barras en su ancho final, sin esperar la animación
  await page.goto('/');
  const figura = page.locator('figure.prueba-ab');
  for (const cifra of ['66.7 %', '37.5 %', '+29.2 p.p.']) await expect(figura).toContainText(cifra);
  const campana = await figura.locator('[data-grupo="campana"]').boundingBox();
  const control = await figura.locator('[data-grupo="control"]').boundingBox();
  expect(campana!.width).toBeGreaterThan(control!.width);
});

test('respeta movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const animacion = await page
    .locator('figure.prueba-ab [data-grupo="campana"]')
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(animacion).toBe('none');
});
