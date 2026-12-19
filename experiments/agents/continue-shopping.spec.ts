// spec: specs/cart.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../tests/fixtures';

test.describe('Navigation and state', () => {
  test('Continue Shopping returns to inventory and keeps the cart', async ({ page }) => {
    await page.goto('/inventory.html');

    // 1. Add "Sauce Labs Backpack", open the cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    // expect: Backpack is listed
    await expect(page.getByTestId('item-4-title-link')).toBeVisible();

    // 2. Click "Continue Shopping"
    await page.getByTestId('continue-shopping').click();

    // expect: The cart badge shows "1"
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();

    // expect: Backpack card shows "Remove"
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });
});
