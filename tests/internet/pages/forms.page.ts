import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async open(): Promise<void> { await this.page.goto('/dropdown'); }

  async select(value: string): Promise<void> { await this.dropdown.selectOption(value); }
}

export class CheckboxesPage {
  readonly boxes: Locator;

  constructor(private readonly page: Page) {
    this.boxes = page.locator('#checkboxes input[type="checkbox"]');
  }

  async open(): Promise<void> { await this.page.goto('/checkboxes'); }

  checkbox(index: number): Locator { return this.boxes.nth(index); }

  // setChecked задає стан, а не перемикає його (як check/uncheck)
  async setChecked(index: number, checked: boolean): Promise<void> {
    await this.checkbox(index).setChecked(checked);
  }
}

export class SliderPage {
  readonly value: Locator;
  private readonly slider: Locator;

  constructor(private readonly page: Page) {
    this.slider = page.locator('input[type="range"]');
    this.value = page.locator('#range');
  }

  async open(): Promise<void> { await this.page.goto('/horizontal_slider'); }

  // focus(), а не click(): натискання переставляє повзунок у точку кліку
  async moveRight(steps: number): Promise<void> {
    await this.slider.focus();
    for (let i = 0; i < steps; i++) await this.slider.press('ArrowRight');
  }
}
