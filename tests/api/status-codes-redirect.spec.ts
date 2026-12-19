import { test, expect } from '@playwright/test';

const STATUS_CODES = [200, 301, 404, 500] as const;

test.describe('GET /status_codes/{code}', () => {
  for (const code of STATUS_CODES) {
    test(`SC-${code}: повертає статус ${code} і відповідний текст`, async ({ request }) => {
      // maxRedirects: 0 — щоб у SC-301 клієнт не пішов за переадресацією.
      const response = await request.get(`/status_codes/${code}`, { maxRedirects: 0 });

      expect(response.status()).toBe(code);

      const body = await response.text();
      expect(body).toContain(`This page returned a ${code} status code.`);
    });
  }
});

test.describe('GET /redirect', () => {
  test('RD-01: без слідування повертає 302 з Location на /status_codes', async ({ request }) => {
    const response = await request.get('/redirect', { maxRedirects: 0 });

    expect(response.status()).toBe(302);

    const location = response.headers()['location'];
    expect(location, 'заголовок Location має бути присутній').toBeTruthy();

    // Location може бути відносним або абсолютним — порівнюємо лише шлях.
    const resolved = new URL(location, response.url());
    expect(resolved.pathname).toBe('/status_codes');
  });

  // RD-02 (згенерований) відхилено під час аудиту: дублює RD-01 + SC-200 і перевіряє
  // радше клієнт (слідування за переадресацією), ніж сервер.
});
