import { test, expect } from './fixtures';
import { makeCustomer, PRODUCTS } from './data/factories';

test.describe('Оформлення замовлення', () => {
  test('оформлення замовлення завершується подякою', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.product(PRODUCTS.bikeLight).addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('порожнє прізвище блокує оформлення', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.product(PRODUCTS.onesie).addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));
    await expect(checkoutPage.error).toContainText(/Last Name is required/);
  });
});
