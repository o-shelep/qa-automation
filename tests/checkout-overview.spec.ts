import { test, expect } from './fixtures';
import { makeCustomer, PRODUCTS, CATALOG_PRICES } from './data/factories';
import { orderTotals, usd } from '../src/pricing';

// Варіант 9 ЛР6 після рефакторингу: підсумкова сума на сторінці огляду.
// ЛР10: арифметику винесено в src/pricing.ts (модульні тести), а ціни звіряються
// з каталогом-специфікацією - мутація ціни на сторінці більше не проходить непоміченою.
const ITEMS = [PRODUCTS.backpack, PRODUCTS.boltTShirt, PRODUCTS.onesie];

test.describe('Огляд замовлення: підсумкова сума', () => {
  test('Item total дорівнює сумі цін, Total - Item total + податок 8 %', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    const prices: number[] = [];
    await test.step('Зчитати ціни й додати товари до кошика', async () => {
      for (const name of ITEMS) {
        const card = inventoryPage.product(name);
        await expect(card.price).toHaveText(usd(CATALOG_PRICES[name]));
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
      const { itemTotal, tax, total } = orderTotals(prices);
      await expect(checkoutPage.summary.subtotal).toHaveText(`Item total: ${usd(itemTotal)}`);
      await expect(checkoutPage.summary.tax).toHaveText(`Tax: ${usd(tax)}`);
      await expect(checkoutPage.summary.total).toHaveText(`Total: ${usd(total)}`);
    });
  });
});
