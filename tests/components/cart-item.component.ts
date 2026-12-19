import { type Locator } from '@playwright/test';

// Позиція замовлення: однакова розмітка в кошику та на сторінці огляду
export class CartItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.quantity = root.getByTestId('item-quantity');
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
