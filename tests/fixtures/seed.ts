import { test as base } from '@playwright/test';
import { faker } from '@faker-js/faker';

function hash(s: string): number {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

// Спільна основа фікстур: генератор Faker фіксується для кожного тесту окремо
export const seededTest = base.extend<{ seedFaker: void }>({
  seedFaker: [async ({}, use, testInfo) => {
    faker.seed(hash(testInfo.titlePath.join(' > ')));
    await use();
  }, { auto: true }],
});
