import { defineConfig, devices } from '@playwright/test';

// Puerto propio: las pruebas nunca usan un servidor de desarrollo abierto en 4321.
const URL = 'http://localhost:4322';

export default defineConfig({
  reporter: 'list',
  use: { baseURL: URL },
  webServer: {
    command: "npm run build && npx astro preview --port 4322",
    url: URL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'unit', testDir: 'tests/unit' },
    { name: 'e2e', testDir: 'tests/e2e', use: { ...devices['Desktop Chrome'] } },
  ],
});
