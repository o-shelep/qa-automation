import { type Locator } from '@playwright/test';

// Рядок таблиці #table1: Last Name, First Name, Email, Due, Web Site
export class TableRow {
  readonly lastName: Locator;
  readonly email: Locator;
  readonly due: Locator;

  constructor(readonly root: Locator) {
    const cells = root.locator('td');
    this.lastName = cells.nth(0);
    this.email = cells.nth(2);
    this.due = cells.nth(3);
  }
}
