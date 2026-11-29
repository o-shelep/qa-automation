import { expect } from '@playwright/test';
import { seededTest } from './seed';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

type CartFixtures = {
  // Варіант 9: які товари покласти в кошик до початку тесту (задається через test.use)
  cartItems: string[];
  // Кошик із товарами cartItems, відкрита сторінка кошика
  preparedCart: CartPage;
};

// seedFaker (auto) успадковано від seededTest
export const test = seededTest.extend<Pages & CartFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  cartItems: [[], { option: true }],
  preparedCart: async ({ inventoryPage, cartPage, cartItems }, use) => {
    await inventoryPage.addProducts(cartItems);
    await inventoryPage.header.openCart();
    // Фікстура гарантує, що підготовка вдалася, інакше тест не почнеться
    await expect(cartPage.items).toHaveCount(cartItems.length);
    await use(cartPage);
  },
});

export { expect };
