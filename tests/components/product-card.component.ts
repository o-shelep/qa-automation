import { type Locator } from '@playwright/test';

// Картка товару в каталозі; усі локатори будуються від кореня картки
export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }

  async priceValue(): Promise<number> {
    return Number(((await this.price.textContent()) ?? '').replace('$', ''));
  }
}
