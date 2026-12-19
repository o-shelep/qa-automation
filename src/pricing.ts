// Розрахунок підсумків замовлення Swag Labs за специфікацією сторінки огляду:
// Item total = сума цін, Tax = 8 % від Item total (до центів), Total = Item total + Tax.
// Модульний рівень піраміди: арифметику перевіряють тести Vitest, UI-тест лише звіряє відображення.
export const TAX_RATE = 0.08;

export const cents = (value: number): number => Math.round(value * 100) / 100;

export const usd = (value: number): string => `$${value.toFixed(2)}`;

export function parseUsd(text: string): number {
  const match = /^\$(\d+\.\d{2})$/.exec(text.trim());
  if (!match) throw new Error(`INVALID_PRICE: ${text}`);
  return Number(match[1]);
}

export interface OrderTotals {
  itemTotal: number;
  tax: number;
  total: number;
}

export function orderTotals(prices: readonly number[], taxRate = TAX_RATE): OrderTotals {
  const itemTotal = cents(prices.reduce((sum, p) => sum + p, 0));
  const tax = cents(itemTotal * taxRate);
  return { itemTotal, tax, total: cents(itemTotal + tax) };
}
