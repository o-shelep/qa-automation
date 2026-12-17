import { type Page, type Locator } from '@playwright/test';
import { TableRow } from '../components/table-row.component';

export class TablePage {
  readonly rows: Locator;
  readonly lastNames: Locator;
  private readonly lastNameHeader: Locator;
  private readonly dues: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator('#table1 tbody tr');
    this.lastNames = page.locator('#table1 tbody tr td:first-child');
    this.dues = page.locator('#table1 tbody tr td:nth-child(4)');
    this.lastNameHeader = page.locator('#table1 thead th').first();
  }

  async open(): Promise<void> { await this.page.goto('/tables'); }

  row(text: string): TableRow { return new TableRow(this.rows.filter({ hasText: text })); }

  async sortByLastName(): Promise<void> { await this.lastNameHeader.click(); }

  async lastNameValues(): Promise<string[]> { return this.lastNames.allTextContents(); }

  async dueValues(): Promise<number[]> {
    const texts = await this.dues.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
