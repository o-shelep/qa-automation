import { type Page, type Locator } from '@playwright/test';

export class NewWindowPage {
  readonly heading: Locator;
  constructor(readonly page: Page) { this.heading = page.locator('h3'); }
  async close(): Promise<void> { await this.page.close(); }
}

export class WindowsPage {
  readonly heading: Locator;
  private readonly openLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('h3');
    this.openLink = page.getByRole('link', { name: 'Click Here' });
  }

  async open(): Promise<void> { await this.page.goto('/windows'); }

  async openNewWindow(): Promise<NewWindowPage> {
    const pagePromise = this.page.context().waitForEvent('page');
    await this.openLink.click();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    return new NewWindowPage(newPage);
  }
}

export class EditorPage {
  readonly editor: Locator;

  constructor(private readonly page: Page) {
    this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }

  async open(): Promise<void> { await this.page.goto('/iframe'); }

  async replaceText(text: string): Promise<void> {
    await this.editor.click();
    await this.page.keyboard.press('ControlOrMeta+A');
    await this.page.keyboard.type(text);
  }
}
