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

// ЛР10, частина 2: сторінка з текстом і аватарами, що змінюються при кожному завантаженні
export class DynamicContentPage {
  readonly rows: Locator;
  readonly avatars: Locator;
  readonly texts: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('#content > .row');
    this.avatars = this.rows.locator('img');
    this.texts = this.rows.locator('.large-10');
  }

  async open(): Promise<void> { await this.page.goto('/dynamic_content'); }
}
