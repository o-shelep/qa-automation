// ЛР10, крок 5. Візуальне регресійне тестування сторінки каталогу.
// Еталон генерується ЛИШЕ в контейнері ЛР9 (той самий образ, що й у конвеєрі):
//   docker run --rm --env-file .env -v "$(pwd)/tests:/app/tests" shop-tests \
//     npx playwright test --grep @visual --project=chromium --update-snapshots
import fs from 'node:fs';
import { test, expect } from '../fixtures';
import { USERS } from '../data/credentials';

test.skip(({ browserName }) => browserName !== 'chromium', 'еталони ведемо лише для Chromium');

test('сторінка каталогу', { tag: '@visual' }, async ({ inventoryPage, page }) => {
  await expect(inventoryPage.cards).toHaveCount(6);
  await expect(page).toHaveScreenshot('inventory.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
});

// Вправа з problem_user: той самий еталон, інший користувач.
// Тег навмисно не містить "@visual", щоб --update-snapshots не перезаписав еталон зображеннями problem_user.
test.describe('problem_user проти еталона стандартного користувача', { tag: '@problem-visual' }, () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('сторінка каталогу', async ({ page, loginPage, inventoryPage }, testInfo) => {
    test.skip(!fs.existsSync(testInfo.snapshotPath('inventory.png', { kind: 'screenshot' })), 'немає еталона');
    // Очікуване падіння: у problem_user неправильні зображення товарів
    test.fail(true, 'problem_user показує однакове зображення для всіх товарів');

    await loginPage.open();
    await loginPage.loginAs(USERS.problem.username, USERS.problem.password);
    await expect(inventoryPage.cards).toHaveCount(6);
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  });
});
