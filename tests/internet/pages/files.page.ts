import { type Page, type Locator, type Download } from '@playwright/test';

export class UploadPage {
  readonly uploadedFiles: Locator;
  private readonly fileInput: Locator;
  private readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.fileInput = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async open(): Promise<void> { await this.page.goto('/upload'); }

  async upload(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.submit.click();
  }
}

export class DownloadPage {
  private readonly fileLinks: Locator;

  constructor(private readonly page: Page) {
    this.fileLinks = page.locator('#content a');
  }

  async open(): Promise<void> { await this.page.goto('/download'); }

  // Очікування події створюється до натискання - порядок інкапсульовано в методі
  async downloadFirstFile(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.fileLinks.first().click();
    return downloadPromise;
  }
}
