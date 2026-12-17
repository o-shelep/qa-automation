import { test, expect } from './fixtures';
import { makePhrase } from '../data/factories';

test('елемент з\'являється після динамічного завантаження', async ({ dynamicLoadingPage }) => {
  await dynamicLoadingPage.start();
  await expect(dynamicLoadingPage.finish).toBeVisible({ timeout: 15_000 });
  await expect(dynamicLoadingPage.finish).toHaveText('Hello World!');
  await expect(dynamicLoadingPage.loading).toBeHidden();
});

// Варіант 9 ЛР7 після рефакторингу: блок Enable/disable як компонент
test.describe('Динамічні елементи керування: поле введення', () => {
  test.beforeEach(async ({ dynamicControlsPage }) => {
    const block = dynamicControlsPage.inputExample;
    await expect(block.textbox).toBeDisabled();
    await expect(block.toggleButton).toHaveText('Enable');
    await expect(block.message).toHaveCount(0);
  });

  test('після натискання Enable поле стає доступним для введення', async ({ dynamicControlsPage }) => {
    const block = dynamicControlsPage.inputExample;
    await block.toggle();
    await expect(block.toggleButton).toBeDisabled();
    await expect(block.loading).toBeVisible();
    await expect(block.message).toHaveText("It's enabled!");
    await expect(block.toggleButton).toHaveText('Disable');
    await expect(block.textbox).toBeEditable();

    const text = makePhrase();
    await block.type(text);
    await expect(block.textbox).toHaveValue(text);
  });

  test('після натискання Disable поле знову недоступне', async ({ dynamicControlsPage }) => {
    const block = dynamicControlsPage.inputExample;
    await block.toggle();
    await expect(block.message).toHaveText("It's enabled!");
    const text = makePhrase();
    await block.type(text);

    await block.toggle();
    await expect(block.message).toHaveText("It's disabled!");
    await expect(block.toggleButton).toHaveText('Enable');
    await expect(block.textbox).toBeDisabled();
    await expect(block.message).toHaveCount(1);
    await expect(block.textbox).toHaveValue(text);
  });
});
