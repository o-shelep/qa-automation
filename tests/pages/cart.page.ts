import { type Page, type Locator } from '@playwright/test';
import { CartItem } from '../components/cart-item.component';
import { Header } from '../components/header.component';

export class CartPage {
  readonly header: Header;
  readonly items: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async open(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }
}
