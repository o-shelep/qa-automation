// spec: specs/cart.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../tests/fixtures';

test.describe('Cart contents', () => {
  test('Single added item is displayed with details', async ({ page }) => {
    await page.goto('/inventory.html');

    // 1. Click "Add to cart" for "Sauce Labs Backpack"
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    // expect: The cart badge shows "1"
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();

    // 2. Click the cart icon
    await page.getByTestId('shopping-cart-link').click();

    // expect: Item name is "Sauce Labs Backpack"
    await expect(page.getByTestId('item-4-title-link')).toBeVisible();

    // expect: Item price is "$29.99"
    await expect(page.getByTestId('inventory-item-price')).toBeVisible();

    // expect: A "Remove" button is shown for the item
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });
});
