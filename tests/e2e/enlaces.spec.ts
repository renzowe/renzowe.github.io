import { test, expect } from '@playwright/test';

const hrefs = (page: import('@playwright/test').Page, selector: string) =>
  page.locator(selector).evaluateAll((as) => as.map((a) => a.getAttribute('href')));

test('ningún link vacío', async ({ page }) => {
  await page.goto('/');
  for (const href of await hrefs(page, 'a')) {
    expect(href).not.toBeNull();
    expect(href!.trim()).not.toBe('');
    expect(href).not.toBe('#');
  }
});

test('links internos válidos', async ({ page }) => {
  await page.goto('/');
  for (const href of await hrefs(page, 'a[href^="#"]')) {
    await expect(page.locator(href!), `destino ${href}`).toHaveCount(1);
  }
});

test('links externos seguros', async ({ page }) => {
  await page.goto('/');
  const externos = await page
    .locator('a[href^="http"]')
    .evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') ?? '' })));
  expect(externos.length).toBeGreaterThan(0);
  for (const a of externos) {
    expect(a.target, a.href!).toBe('_blank');
    expect(a.rel, a.href!).toContain('noopener');
  }
});

test('imágenes con alt', async ({ page }) => {
  await page.goto('/');
  for (const alt of await page.locator('img').evaluateAll((imgs) => imgs.map((i) => i.getAttribute('alt')))) {
    expect(alt?.trim()).toBeTruthy();
  }
});
