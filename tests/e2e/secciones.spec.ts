import { test, expect } from '@playwright/test';
import { contacto } from '../../src/data/contacto';
import { es } from '../../src/i18n/es';

test('orden de secciones', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > [id]').evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(['proyectos', 'sistemas', 'mas-proyectos', 'servicios', 'sobre-mi', 'contacto']);
  // La portada va antes que todas las secciones
  await expect(page.locator('main > :first-child h1')).toHaveText(es.portada.titulo);
});

test('servicios', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#servicios .paso h3')).toHaveText(['Registra', 'Ordena', 'Decide']);
  await expect(page.locator('#servicios .oferta')).toHaveCount(2);
});

test('contacto sin datos vacíos', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('#contacto a');
  const { cv, correo, ...resto } = contacto;
  await expect(links).toHaveCount(Object.values(resto).filter(Boolean).length);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))) {
    expect(href).toMatch(/^https:\/\//);
  }
});

test('CV', async ({ page }) => {
  await page.goto('/');
  const boton = page.locator('#sobre-mi').getByRole('link', { name: es.sobreMi.descargarCv });
  if (contacto.cv) await expect(boton).toHaveAttribute('href', contacto.cv);
  else await expect(boton).toHaveCount(0);
});

test('sobre mí sin presentación vacía', async ({ page }) => {
  await page.goto('/');
  const parrafos = page.locator('#sobre-mi .texto p');
  for (const texto of await parrafos.allTextContents()) expect(texto.trim()).not.toBe('');
});

test('el foco se ve sobre la banda azul de contacto', async ({ page }) => {
  const { cv, ...resto } = contacto;
  test.skip(!Object.values(resto).some(Boolean), 'no hay botones de contacto');
  await page.goto('/');
  const boton = page.locator('#contacto a').first();
  await boton.focus();
  const contorno = await boton.evaluate((el) => getComputedStyle(el).outlineColor);
  expect(contorno).toBe('rgb(255, 255, 255)');
});

test('sin datos de contacto no queda un bloque vacío', async ({ page }) => {
  await page.goto('/');
  const botones = page.locator('#contacto .botones');
  if (Object.entries(contacto).some(([k, v]) => k !== 'cv' && v)) await expect(botones).toHaveCount(1);
  else await expect(botones).toHaveCount(0);
});

test.describe('correo', () => {
  test.skip(!contacto.correo, 'no hay correo');

  test('se ve escrito y no depende de un programa de correo', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#contacto .correo')).toContainText(contacto.correo!);
    await expect(page.locator('#contacto a[href^="mailto:"]')).toHaveCount(0);
  });

  test('el botón copia el correo y avisa', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    const boton = page.locator('#contacto').getByRole('button', { name: es.contacto.copiarCorreo });
    await boton.click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(contacto.correo);
    await expect(page.locator('#contacto [role="status"]')).toHaveText(es.contacto.copiado);
  });

  test.describe('sin JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('se ve el correo y no queda un botón que no hace nada', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('#contacto .correo')).toContainText(contacto.correo!);
      await expect(page.locator('#contacto').getByRole('button')).toHaveCount(0);
    });
  });
});
