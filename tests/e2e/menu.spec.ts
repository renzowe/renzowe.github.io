import { test, expect } from '@playwright/test';

const botonMenu = (page: import('@playwright/test').Page) => page.locator('button[aria-controls="menu-movil"]');

test('navegación visible en escritorio', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('nav[aria-label="Secciones"] a');
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) await expect(link).toBeVisible();
  await expect(botonMenu(page)).toBeHidden();
});

test('a 760 px solo se ve el menú móvil', async ({ page }) => {
  await page.setViewportSize({ width: 760, height: 800 });
  await page.goto('/');
  await page.waitForSelector('astro-island:not([ssr])');
  await expect(botonMenu(page)).toBeVisible();
  await expect(page.locator('nav[aria-label="Secciones"]')).toBeHidden();
});

test.describe('celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('el menú abre y navega', async ({ page }) => {
    await page.goto('/');
    const boton = botonMenu(page);
    await expect(page.locator('nav[aria-label="Secciones"]')).toBeHidden();
    await boton.click();
    await expect(boton).toHaveAttribute('aria-expanded', 'true');
    await page.locator('#menu-movil').getByRole('link', { name: 'Servicios' }).click();
    await expect(page).toHaveURL(/#servicios$/);
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#menu-movil')).toBeHidden();
  });

  test('Escape cierra y devuelve el foco', async ({ page }) => {
    await page.goto('/');
    const boton = botonMenu(page);
    await boton.click();
    await expect(boton).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.locator('#menu-movil a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
    await expect(boton).toBeFocused();
  });
});
