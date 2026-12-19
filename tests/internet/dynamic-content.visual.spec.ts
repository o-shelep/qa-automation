// ЛР10, частина 2.1, п. 5: візуальний тест із маскуванням динамічних елементів.
// Текст і аватари змінюються при кожному завантаженні, тому їх замасковано:
// порівнюється макет сторінки (заголовок, опис, сітка рядків, розміри блоків).
import { test, expect } from './fixtures';

test.skip(({ browserName }) => browserName !== 'chromium', 'еталони ведемо лише для Chromium');

test('макет сторінки з динамічним вмістом', { tag: '@visual' }, async ({ dynamicContentPage, page }) => {
  await expect(dynamicContentPage.rows).toHaveCount(3);
  // Дочекатися завантаження всіх аватарів: інакше розмір рядків може відрізнятися
  for (const img of await dynamicContentPage.avatars.all()) {
    await expect(img).toHaveJSProperty('complete', true);
  }
  // Випадковий текст різної довжини займає 2 або 3 рядки і зсуває макет та межі маски.
  // Фіксуємо висоту текстових блоків до знімка. Варіант з опцією style у toHaveScreenshot
  // не допоміг: межі маски лишалися різними, тест падав приблизно в 1 з 20 прогонів.
  await page.addStyleTag({ content: '#content .large-10 { height: 6em; overflow: hidden; }' });
  await expect(page).toHaveScreenshot('dynamic-content.png', {
    fullPage: true,
    animations: 'disabled',
    mask: [dynamicContentPage.avatars, dynamicContentPage.texts],
    maxDiffPixelRatio: 0.01,
  });
});
