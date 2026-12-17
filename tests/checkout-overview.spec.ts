import { test, expect } from './fixtures';
import { makeCustomer, PRODUCTS } from './data/factories';

// Варіант 9 ЛР6 після рефакторингу: підсумкова сума на сторінці огляду
const ITEMS = [PRODUCTS.backpack, PRODUCTS.boltTShirt, PRODUCTS.onesie];
const TAX_RATE = 0.08;
const usd = (value: number): string => `$${value.toFixed(2)}`;
const cents = (value: number): number => Math.round(value * 100) / 100;

test.describe('Огляд замовлення: підсумкова сума', () => {
  test('Item total дорівнює сумі цін, Total - Item total + податок 8 %', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    const prices: number[] = [];
    await test.step('Зчитати ціни й додати товари до кошика', async () => {
      for (const name of ITEMS) {
        const card = inventoryPage.product(name);
        await expect(card.price).toHaveText(/^\$\d+\.\d{2}$/);
        prices.push(await card.priceValue());
        await card.addToCart();
      }
    });
    await test.step('Перейти до огляду замовлення', async () => {
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await checkoutPage.fillCustomer(makeCustomer());
    });
    await test.step('Перевірити позиції замовлення', async () => {
      await expect(checkoutPage.items).toHaveCount(ITEMS.length);
      for (const [i, name] of ITEMS.entries()) {
        await expect(checkoutPage.item(name).price).toHaveText(usd(prices[i]));
      }
    });
    await test.step('Перевірити Item total, податок і Total', async () => {
      const subtotal = cents(prices.reduce((sum, p) => sum + p, 0));
      const tax = cents(subtotal * TAX_RATE);
      await expect(checkoutPage.summary.subtotal).toHaveText(`Item total: ${usd(subtotal)}`);
      await expect(checkoutPage.summary.tax).toHaveText(`Tax: ${usd(tax)}`);
      await expect(checkoutPage.summary.total).toHaveText(`Total: ${usd(cents(subtotal + tax))}`);
    });
  });
});
