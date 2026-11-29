import { defineConfig, devices } from '@playwright/test';

// Swag Labs (ЛР6 + варіант ЛР8) і The Internet (ЛР7) - два стенди в одному наборі
const SWAG_URL = process.env.SWAG_URL ?? 'https://www.saucedemo.com';
const INTERNET_URL = process.env.INTERNET_URL ?? 'https://the-internet.herokuapp.com';
const authFile = '.auth/standard.json';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    testIdAttribute: 'data-test',
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/, use: { baseURL: SWAG_URL } },
    {
      name: 'chromium',
      testIgnore: ['**/internet/**', '**/auth.setup.ts'],
      use: { ...devices['Desktop Chrome'], baseURL: SWAG_URL, storageState: authFile },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      testIgnore: ['**/internet/**', '**/auth.setup.ts'],
      use: { ...devices['Desktop Safari'], baseURL: SWAG_URL, storageState: authFile },
      dependencies: ['setup'],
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
