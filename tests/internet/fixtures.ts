import { expect } from '@playwright/test';
import { seededTest } from '../fixtures/seed';
import { DropdownPage, CheckboxesPage, SliderPage } from './pages/forms.page';
import { TablePage } from './pages/table.page';
import { AlertsPage } from './pages/alerts.page';
import { UploadPage, DownloadPage } from './pages/files.page';
import { WindowsPage, EditorPage } from './pages/windows.page';
import { DynamicLoadingPage, DynamicControlsPage, DynamicContentPage } from './pages/dynamic.page';

type Pages = {
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablePage: TablePage;
  alertsPage: AlertsPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  windowsPage: WindowsPage;
  editorPage: EditorPage;
  dynamicLoadingPage: DynamicLoadingPage;
  dynamicControlsPage: DynamicControlsPage;
  dynamicContentPage: DynamicContentPage;
};

// Кожна фікстура створює об'єкт і відкриває його сторінку
const opened = <T extends { open(): Promise<void> }>(make: (p: import('@playwright/test').Page) => T) =>
  async ({ page }: { page: import('@playwright/test').Page }, use: (v: T) => Promise<void>) => {
    const object = make(page);
    await object.open();
    await use(object);
  };

export const test = seededTest.extend<Pages>({
  dropdownPage: opened((p) => new DropdownPage(p)),
  checkboxesPage: opened((p) => new CheckboxesPage(p)),
  sliderPage: opened((p) => new SliderPage(p)),
  tablePage: opened((p) => new TablePage(p)),
  alertsPage: opened((p) => new AlertsPage(p)),
  uploadPage: opened((p) => new UploadPage(p)),
  downloadPage: opened((p) => new DownloadPage(p)),
  windowsPage: opened((p) => new WindowsPage(p)),
  editorPage: opened((p) => new EditorPage(p)),
  dynamicLoadingPage: opened((p) => new DynamicLoadingPage(p)),
  dynamicControlsPage: opened((p) => new DynamicControlsPage(p)),
  dynamicContentPage: opened((p) => new DynamicContentPage(p)),
});

export { expect };
