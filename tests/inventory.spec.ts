import { test, expect } from './fixtures';
import { PRODUCTS } from './data/factories';

test.describe('Каталог товарів', () => {
  test('каталог містить шість товарів', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  test('сортування за зростанням ціни', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('додавання товару оновлює лічильник кошика', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await inventoryPage.product(PRODUCTS.backpack).addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
    const bikeLight = inventoryPage.product(PRODUCTS.bikeLight);
    await bikeLight.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await bikeLight.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  });
});
