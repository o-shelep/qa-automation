import { test, expect } from './fixtures';
import { makePhrase } from '../data/factories';

test.describe('Вкладки та фрейми', () => {
  test('відкриття посилання в новій вкладці', async ({ windowsPage }) => {
    const newWindow = await windowsPage.openNewWindow();
    await expect(newWindow.heading).toHaveText('New Window');
    await expect(windowsPage.heading).toHaveText('Opening a new window');
    await newWindow.close();
  });

  test('введення тексту у вбудованому редакторі', async ({ editorPage }) => {
    const text = makePhrase(4);
    await editorPage.replaceText(text);
    await expect(editorPage.editor).toContainText(text);
  });
});
