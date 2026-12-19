import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Локально облікові дані беруться з .env; у конвеєрі - з GitHub Secrets
dotenv.config({ quiet: true });

// Swag Labs (ЛР6 + варіант ЛР8) і The Internet (ЛР7) - два стенди в одному наборі
const SWAG_URL = process.env.SWAG_URL ?? 'https://www.saucedemo.com';
const INTERNET_URL = process.env.INTERNET_URL ?? 'https://the-internet.herokuapp.com';
const authFile = '.auth/standard.json';
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  // ЛР10: еталонні знімки без суфікса ОС - щоб локальний запуск порівнювався саме з
  // еталоном із контейнера (Linux) і різницю середовищ було видно у відсотках
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // Режим конвеєра: повторні спроби і заборона test.only
  retries: isCI ? 2 : 0,
  forbidOnly: isCI,
  // Номер шарду як тег кожного тесту: в об'єднаному звіті видно, де саме впав тест
  tag: process.env.SHARD ? `@shard-${process.env.SHARD}` : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    testIdAttribute: 'data-test',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      // Трасування входу вимкнено: у ньому були б облікові дані
      use: { baseURL: SWAG_URL, trace: 'off' },
    },
    {
      name: 'chromium',
      testIgnore: ['**/internet/**', '**/api/**', '**/auth.setup.ts'],
      use: { ...devices['Desktop Chrome'], baseURL: SWAG_URL, storageState: authFile },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      testIgnore: ['**/internet/**', '**/api/**', '**/auth.setup.ts'],
      use: { ...devices['Desktop Safari'], baseURL: SWAG_URL, storageState: authFile },
      dependencies: ['setup'],
    },
    {
      // ЛР10: рівень API - HTTP-запити без браузера (фікстура request)
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: INTERNET_URL },
    },
    {
      name: 'internet-chromium',
      testDir: './tests/internet',
      use: { ...devices['Desktop Chrome'], baseURL: INTERNET_URL },
    },
    {
      name: 'internet-webkit',
      testDir: './tests/internet',
      use: { ...devices['Desktop Safari'], baseURL: INTERNET_URL },
    },
  ],
});
