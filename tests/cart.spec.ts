// ЛР10, крок 4: сценарії з плану агента-планувальника (specs/cart.plan.md), які пройшли відбір.
// Згенеровані агентом-генератором версії (experiments/agents/) НЕ прийнято: твердження
// toBeVisible() не перевіряли ні кількість у лічильнику, ні ціну; локатори item-N-title-link
// залежали від id товару; у тесті перезавантаження була жорстко прописана адреса стенда.
// Тут ті самі сценарії переписано вручну через сторінкові об'єкти, фікстуру preparedCart
// й очікування зі специфікації каталогу.
import { test, expect } from './fixtures';
import { PRODUCTS, CATALOG_PRICES } from './data/factories';
import { usd } from '../src/pricing';

test.describe('Кошик', () => {
  test.describe('один товар', () => {
    test.use({ cartItems: [PRODUCTS.backpack] });

    test('позиція показує назву, ціну з каталогу й кількість 1', async ({ preparedCart }) => {
      const item = preparedCart.item(PRODUCTS.backpack);
      await expect(item.name).toHaveText(PRODUCTS.backpack);
      await expect(item.price).toHaveText(usd(CATALOG_PRICES[PRODUCTS.backpack]));
      await expect(item.quantity).toHaveText('1');
      await expect(preparedCart.header.cartBadge).toHaveText('1');
    });

    test('«Continue Shopping» повертає до каталогу й зберігає кошик', async ({ page, preparedCart, inventoryPage }) => {
      await preparedCart.continueShopping();
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    });
  });

  test.describe('два товари', () => {
    test.use({ cartItems: [PRODUCTS.bikeLight, PRODUCTS.onesie] });

    test('вміст кошика зберігається після перезавантаження сторінки', async ({ page, preparedCart }) => {
      await page.reload();
      await expect(preparedCart.items).toHaveCount(2);
      await expect(preparedCart.item(PRODUCTS.bikeLight).root).toBeVisible();
      await expect(preparedCart.header.cartBadge).toHaveText('2');
    });
  });
});
