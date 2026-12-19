import { test, expect } from '@playwright/test';
import { requireEnv } from '../data/credentials';

const EXPECTED_CHALLENGE = 'Basic realm="Restricted Area"';
const SUCCESS_TEXT = 'Congratulations! You must have the proper credentials.';

function basicAuthHeader(user: string, password: string): string {
  return `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`;
}

test.describe('GET /basic_auth', () => {
  test('BA-01: без заголовка Authorization повертає 401 і виклик Basic', async ({ request }) => {
    const response = await request.get('/basic_auth');

    expect(response.status()).toBe(401);
    expect(response.headers()['www-authenticate']).toBe(EXPECTED_CHALLENGE);
    expect(await response.text()).not.toContain(SUCCESS_TEXT);
  });

  test('BA-02: з неправильним паролем повертає 401 і виклик Basic', async ({ request }) => {
    // requireEnv усередині тесту: без змінних падають лише BA-02/BA-03.
    const user = requireEnv('INTERNET_BASIC_USER');
    const wrongPassword = `${requireEnv('INTERNET_BASIC_PASSWORD')}-invalid`;

    const response = await request.get('/basic_auth', {
      headers: { Authorization: basicAuthHeader(user, wrongPassword) },
    });

    expect(response.status()).toBe(401);
    expect(response.headers()['www-authenticate']).toBe(EXPECTED_CHALLENGE);
    expect(await response.text()).not.toContain(SUCCESS_TEXT);
  });

  test('BA-03: з правильними обліковими даними повертає 200 і текст привітання', async ({ request }) => {
    const user = requireEnv('INTERNET_BASIC_USER');
    const password = requireEnv('INTERNET_BASIC_PASSWORD');

    const response = await request.get('/basic_auth', {
      headers: { Authorization: basicAuthHeader(user, password) },
    });

    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(SUCCESS_TEXT);
  });

  // Дописано вручну після мутаційної перевірки (ЛР10, ч. 2): мутант «сервер перевіряє лише пароль»
  // вижив - у згенерованому наборі не було кейсу з неправильним логіном.
  test('BA-04: з неправильним логіном і правильним паролем повертає 401', async ({ request }) => {
    const wrongUser = `${requireEnv('INTERNET_BASIC_USER')}-invalid`;
    const password = requireEnv('INTERNET_BASIC_PASSWORD');

    const response = await request.get('/basic_auth', {
      headers: { Authorization: basicAuthHeader(wrongUser, password) },
    });

    expect(response.status()).toBe(401);
    expect(await response.text()).not.toContain(SUCCESS_TEXT);
  });
});
