// ЛР10, крок 3. Дані (value, reason) згенеровано асистентом ОДИН раз і збережено у файл;
// поле expected і knownIssue додано вручну після перегляду (оракул - вимога «Last Name is required»).
// Тест детермінований: під час прогону модель не викликається.
import { test, expect } from './fixtures';
import { makeCustomer, PRODUCTS } from './data/factories';
import names from './data/tricky-last-names.json';

type TrickyName = { value: string; reason: string; expected: 'accepted' | 'error'; knownIssue?: string };

test.describe('Оформлення: межові значення прізвища', () => {
  test.use({ cartItems: [PRODUCTS.backpack] });

  for (const [i, { value, reason, expected, knownIssue }] of (names as TrickyName[]).entries()) {
    test(`прізвище #${i + 1}: ${reason.split('.')[0]}`, async ({ page, preparedCart, checkoutPage }) => {
      if (knownIssue) test.fail(true, knownIssue);

      await preparedCart.checkout();
      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

      if (expected === 'accepted') {
        // Форма прийняла значення: відкрито крок 2 (огляд замовлення)
        await expect(page).toHaveURL(/checkout-step-two/);
        await expect(checkoutPage.summary.total).toBeVisible();
      } else {
        // Форма показала зрозумілу помилку й лишилася на кроці 1
        await expect(checkoutPage.error).toHaveText('Error: Last Name is required');
        await expect(page).toHaveURL(/checkout-step-one/);
      }
    });
  }
});
