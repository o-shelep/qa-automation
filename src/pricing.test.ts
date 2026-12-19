import { describe, it, expect } from 'vitest';
import { cents, usd, parseUsd, orderTotals } from './pricing';

// Очікувані значення пораховано вручну за специфікацією (8 %, округлення до центів),
// а не викликом тієї самої функції.
describe('pricing', () => {
  it.each([
    ['$29.99', 29.99],
    ['$7.99', 7.99],
    [' $49.99 ', 49.99],
  ])('parseUsd(%s) = %d', (text, expected) => {
    expect(parseUsd(text)).toBe(expected);
  });

  it.each(['29.99', '$29.9', '$abc', ''])('parseUsd(%j) кидає INVALID_PRICE', (text) => {
    expect(() => parseUsd(text)).toThrow('INVALID_PRICE');
  });

  it('usd форматує два знаки після коми', () => {
    expect(usd(7.9)).toBe('$7.90');
    expect(usd(58.29)).toBe('$58.29');
  });

  it('cents прибирає похибку двійкових дробів', () => {
    expect(cents(0.1 + 0.2)).toBe(0.3);
  });

  it('Backpack + Bolt T-Shirt + Onesie: 53.97 + 4.32 = 58.29', () => {
    expect(orderTotals([29.99, 15.99, 7.99])).toEqual({ itemTotal: 53.97, tax: 4.32, total: 58.29 });
  });

  it('податок округлюється до центів: 9.99 → 0.80', () => {
    // 9.99 * 0.08 = 0.7992
    expect(orderTotals([9.99])).toEqual({ itemTotal: 9.99, tax: 0.8, total: 10.79 });
  });

  it('порожній кошик дає нулі', () => {
    expect(orderTotals([])).toEqual({ itemTotal: 0, tax: 0, total: 0 });
  });
});
