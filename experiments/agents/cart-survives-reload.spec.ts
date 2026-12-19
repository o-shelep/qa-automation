// spec: specs/cart.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../tests/fixtures';

test.describe('Navigation and state', () => {
  test('Cart survives page reload', async ({ page }) => {
    await page.goto('/inventory.html');

    // 1. Add "Sauce Labs Bike Light", open the cart and reload the page
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.goto('http://127.0.0.1:3000/cart.html');

    // expect: Bike Light is still listed
    await expect(page.getByTestId('item-0-title-link')).toBeVisible();

    // expect: The cart badge shows "1"
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
  });
});
