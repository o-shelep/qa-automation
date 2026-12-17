import { type Page, type Locator } from '@playwright/test';
import { InputExample } from '../components/input-example.component';

export class DynamicLoadingPage {
  readonly finish: Locator;
  readonly loading: Locator;
  private readonly startButton: Locator;

  constructor(private readonly page: Page) {
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.finish = page.locator('#finish');
    this.loading = page.locator('#loading');
  }

  async open(): Promise<void> { await this.page.goto('/dynamic_loading/2'); }
  async start(): Promise<void> { await this.startButton.click(); }
}

export class DynamicControlsPage {
  readonly inputExample: InputExample;

  constructor(private readonly page: Page) {
    this.inputExample = new InputExample(page.locator('#input-example'));
  }

  async open(): Promise<void> { await this.page.goto('/dynamic_controls'); }
}
