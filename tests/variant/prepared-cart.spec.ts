import { test, expect } from '../fixtures';
import { makeCustomer, PRODUCTS } from '../data/factories';

// Варіант 9 ЛР8: фікстура preparedCart створює кошик до початку тесту,
// тести описують лише сценарій оформлення
test.describe('Оформлення з підготовленим кошиком', () => {
  test.describe('два товари', () => {
    test.use({ cartItems: [PRODUCTS.backpack, PRODUCTS.bikeLight] });

    test('успішне оформлення очищає кошик', { tag: '@smoke' }, async ({ preparedCart, checkoutPage }) => {
      await preparedCart.checkout();
      await checkoutPage.fillCustomer(makeCustomer());
      await expect(checkoutPage.items).toHaveCount(2);
      await checkoutPage.finish();

      await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
      await expect(preparedCart.header.cartBadge).toHaveCount(0);
    });

    test('скасування на огляді зберігає товари в кошику', async ({ page, preparedCart, checkoutPage }) => {
      await preparedCart.checkout();
      await checkoutPage.fillCustomer(makeCustomer());
      await checkoutPage.cancel();

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(preparedCart.header.cartBadge).toHaveText('2');
    });
  });

  test.describe('три товари', () => {
    test.use({ cartItems: [PRODUCTS.backpack, PRODUCTS.fleeceJacket, PRODUCTS.onesie] });

    test('позиція, видалена з кошика, не потрапляє до замовлення', async ({ preparedCart, checkoutPage }) => {
      await preparedCart.item(PRODUCTS.fleeceJacket).remove();
      await expect(preparedCart.header.cartBadge).toHaveText('2');
      await preparedCart.checkout();
      await checkoutPage.fillCustomer(makeCustomer());

      await expect(checkoutPage.items).toHaveCount(2);
      await expect(checkoutPage.item(PRODUCTS.fleeceJacket).root).toHaveCount(0);
      await expect(checkoutPage.summary.subtotal).toHaveText('Item total: $37.98');
    });
  });
});
