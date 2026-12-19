// Початковий тест (seed) для агентів Playwright (ЛР10, крок 4).
// Основа - тест входу з ЛР8: агент отримує сторінку, де користувач уже в каталозі.
import { test, expect } from './fixtures';
import { USERS } from './data/credentials';

test.use({ trace: 'off', storageState: { cookies: [], origins: [] } });

test.describe('Seed', () => {
  test('seed', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
