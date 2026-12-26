import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'testes',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  expect: { timeout: 3000 },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4180',
    locale: 'pt-BR',
    // NAVEGADOR=msedge ou chrome usa o navegador já instalado.
    channel: process.env.NAVEGADOR,
    screenshot: 'only-on-failure',
  },
  webServer: { command: 'node testes/servidor.js', url: 'http://localhost:4180/loja/', reuseExistingServer: !process.env.CI },
});
