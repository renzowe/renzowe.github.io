import { test, expect } from '@playwright/test';
import { es } from '../../src/i18n/es';

const navEscritorio = (page: import('@playwright/test').Page) => page.locator('header nav:not(#menu-movil)');
const esperarHidratacion = (page: import('@playwright/test').Page) => page.waitForSelector('astro-island:not([ssr])', { state: 'attached' });

const botonMenu = (page: import('@playwright/test').Page) => page.locator('button[aria-controls="menu-movil"]');

test('navegación visible en escritorio', async ({ page }) => {
  await page.goto('/');
  await esperarHidratacion(page);
  const links = navEscritorio(page).locator('a');
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) await expect(link).toBeVisible();
  await expect(botonMenu(page)).toBeHidden();
});

test('a 760 px solo se ve el menú móvil', async ({ page }) => {
  await page.setViewportSize({ width: 760, height: 800 });
  await page.goto('/');
  await esperarHidratacion(page);
  await expect(botonMenu(page)).toBeVisible();
  await expect(navEscritorio(page)).toBeHidden();
});

test.describe('celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('el menú abre y navega', async ({ page }) => {
    await page.goto('/');
    const boton = botonMenu(page);
    await expect(navEscritorio(page)).toBeHidden();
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

  test('el menú móvil se anuncia como navegación de secciones', async ({ page }) => {
    await page.goto('/');
    await botonMenu(page).click();
    await expect(page.locator('#menu-movil')).toHaveAttribute('aria-label', es.nav.etiqueta);
  });

  test('salir del menú con Tab lo cierra', async ({ page }) => {
    await page.goto('/');
    const boton = botonMenu(page);
    await boton.click();
    for (let i = 0; i < es.nav.items.length + 1; i++) await page.keyboard.press('Tab');
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
  });

  test('un clic fuera cierra el menú', async ({ page }) => {
    await page.goto('/');
    const boton = botonMenu(page);
    await boton.click();
    await page.locator('figure.prueba-ab').click(); // queda por debajo del panel abierto
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
  });
});
