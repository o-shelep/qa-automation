import { test, expect } from './fixtures';
import { makePhrase } from '../data/factories';

test.describe('Діалоги JavaScript', () => {
  test('просте повідомлення', async ({ page, alertsPage }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });
    await alertsPage.triggerAlert();
    await expect(alertsPage.result).toHaveText('You successfully clicked an alert');
  });

  test('скасування підтвердження', async ({ page, alertsPage }) => {
    page.once('dialog', (dialog) => dialog.dismiss());
    await alertsPage.triggerConfirm();
    await expect(alertsPage.result).toHaveText('You clicked: Cancel');
  });

  test('введення значення у запиті', async ({ page, alertsPage }) => {
    const answer = makePhrase();
    page.once('dialog', (dialog) => dialog.accept(answer));
    await alertsPage.triggerPrompt();
    await expect(alertsPage.result).toHaveText(`You entered: ${answer}`);
  });
});
