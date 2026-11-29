import { type Locator } from '@playwright/test';

// Блок Enable/disable сторінки /dynamic_controls; усе шукається від кореня форми
export class InputExample {
  readonly textbox: Locator;
  readonly toggleButton: Locator;
  readonly loading: Locator;
  readonly message: Locator;

  constructor(readonly root: Locator) {
    this.textbox = root.getByRole('textbox');
    this.toggleButton = root.getByRole('button');
    this.loading = root.getByText('Wait for it...');
    this.message = root.locator('#message');
  }

  async toggle(): Promise<void> {
    await this.toggleButton.click();
  }

  async type(text: string): Promise<void> {
    await this.textbox.fill(text);
  }
}
