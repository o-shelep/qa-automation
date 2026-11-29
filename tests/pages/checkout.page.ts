import { type Page, type Locator } from '@playwright/test';
import { CartItem } from '../components/cart-item.component';
import { OrderSummary } from '../components/order-summary.component';
import { type Customer } from '../data/factories';

// Оформлення: крок 1 (дані покупця), крок 2 (огляд), завершення
export class CheckoutPage {
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;
  readonly error: Locator;
  readonly items: Locator;
  readonly summary: OrderSummary;
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.error = page.getByTestId('error');
    this.items = page.getByTestId('inventory-item');
    this.summary = new OrderSummary(page.getByTestId('checkout-summary-container'));
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillCustomer(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
