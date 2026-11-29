import { type Locator } from '@playwright/test';

// Блок підсумків на сторінці огляду замовлення
export class OrderSummary {
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  constructor(root: Locator) {
    this.subtotal = root.getByTestId('subtotal-label');
    this.tax = root.getByTestId('tax-label');
    this.total = root.getByTestId('total-label');
  }
}
