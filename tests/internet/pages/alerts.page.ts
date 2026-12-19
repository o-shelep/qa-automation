import { type Page, type Locator } from '@playwright/test';

export class AlertsPage {
  readonly result: Locator;
  private readonly alertButton: Locator;
  private readonly confirmButton: Locator;
  private readonly promptButton: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
  }

  async open(): Promise<void> { await this.page.goto('/javascript_alerts'); }

  async triggerAlert(): Promise<void> { await this.alertButton.click(); }
  async triggerConfirm(): Promise<void> { await this.confirmButton.click(); }
  async triggerPrompt(): Promise<void> { await this.promptButton.click(); }
}
