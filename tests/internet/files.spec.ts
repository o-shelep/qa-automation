import { test, expect } from './fixtures';
import path from 'node:path';
import fs from 'node:fs';

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ uploadPage }) => {
    const filePath = path.join(test.info().project.testDir, 'files', 'upload-sample.txt');
    await uploadPage.upload(filePath);
    await expect(uploadPage.uploadedFiles).toHaveText('upload-sample.txt');
  });

  test('завантаження файлу зі сторінки', async ({ downloadPage }) => {
    const download = await downloadPage.downloadFirstFile();
    const target = path.join(test.info().outputDir, download.suggestedFilename());
    await download.saveAs(target);
    expect(fs.statSync(target).size).toBeGreaterThan(0);
  });
});
