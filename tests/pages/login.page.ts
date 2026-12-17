import { type Page, type Locator } from '@playwright/test';

// Сторінка входу. Локатори полів приватні: тест працює лише через loginAs()
export class LoginPage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async loginAs(username: string, password: string): Promise<void> {
    await this.fillSecret(this.username, username);
    await this.fillSecret(this.password, password);
    await this.submit.click();
  }

  // Облікові дані - секрети (варіант 9). fill() і keyboard.insertText()
  // записують значення в назву кроку, яка потрапляє в blob-звіт і Allure.
  // evaluate() передає значення аргументом, а подія input оновлює стан React-форми.
  private async fillSecret(field: Locator, value: string): Promise<void> {
    await field.evaluate((input: HTMLInputElement, text: string) => {
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setValue?.call(input, text);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
  }
}
