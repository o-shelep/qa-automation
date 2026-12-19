// src/discount.test.ts
import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from './discount';

// 0.1 + 0.05 === 0.15000000000000002, тому дробові результати порівнюємо через toBeCloseTo
const PRECISION = 10;

describe('calcDiscountRate', () => {
  describe('A. Базові ставки рівнів', () => {
    it.each<[string, Tier, number, number]>([
      ['A1', 'basic', 100, 0],
      ['A2', 'silver', 100, 0.05],
      ['A3', 'gold', 100, 0.1],
    ])('%s: %s, subtotal=%d → %d', (_id, tier, subtotal, expected) => {
      expect(calcDiscountRate(tier, subtotal)).toBeCloseTo(expected, PRECISION);
    });
  });

  describe('B. Межа subtotal 1999 / 2000 / 2001 (надбавка від 2000 включно)', () => {
    it.each<[string, Tier, number, number]>([
      ['B1', 'silver', 1999, 0.05],
      ['B2', 'silver', 2000, 0.1], // специфікація: від 2000 включно
      ['B3', 'silver', 2001, 0.1],
      ['B4', 'basic', 2000, 0.05], // специфікація: від 2000 включно
      ['B5', 'gold', 2001, 0.15],
    ])('%s: %s, subtotal=%d → %d', (_id, tier, subtotal, expected) => {
      expect(calcDiscountRate(tier, subtotal, 0)).toBeCloseTo(expected, PRECISION);
    });
  });

  describe('C. Обмеження 0.25 (межі 0.24 / 0.25 / 0.30)', () => {
    it.each<[string, Tier, number, number, number]>([
      // id,  tier,   subtotal, promo, expected
      ['C1', 'basic', 100, 0.24, 0.24],
      ['C2', 'basic', 100, 0.25, 0.25],
      ['C3', 'basic', 100, 0.3, 0.25],
      ['C4', 'gold', 2001, 0.09, 0.24],
      ['C5', 'gold', 2001, 0.1, 0.25],
      ['C6', 'gold', 2001, 0.15, 0.25],
    ])('%s: %s, subtotal=%d, promo=%d → %d', (_id, tier, subtotal, promo, expected) => {
      expect(calcDiscountRate(tier, subtotal, promo)).toBeCloseTo(expected, PRECISION);
    });

    it('результат ніколи не перевищує 0.25', () => {
      expect(calcDiscountRate('gold', 10_000, 1)).toBeLessThanOrEqual(0.25);
    });
  });

  describe('D. Promo', () => {
    it('D1: promo додається до ставки', () => {
      expect(calcDiscountRate('silver', 100, 0.05)).toBeCloseTo(0.1, PRECISION);
    });

    it('D2: promo за замовчуванням дорівнює 0', () => {
      expect(calcDiscountRate('gold', 100)).toBeCloseTo(0.1, PRECISION);
    });

    it('D3: promo = 0 допустимий і не кидає виняток', () => {
      expect(() => calcDiscountRate('gold', 100, 0)).not.toThrow();
      expect(calcDiscountRate('gold', 100, 0)).toBeCloseTo(0.1, PRECISION);
    });

    it('D4: від\'ємний promo кидає INVALID_PROMO', () => {
      expect(() => calcDiscountRate('gold', 100, -0.01)).toThrow('INVALID_PROMO');
    });

    it('D5: INVALID_PROMO кидається незалежно від tier і subtotal', () => {
      expect(() => calcDiscountRate('basic', 5000, -1)).toThrow('INVALID_PROMO');
    });
  });
});

// ---- Дописано вручну після мутаційної перевірки (крок 2, ЛР10) ----
// Мутанти M6 (subtotal > 1999) і M7 (promo < -0.005) вижили:
// у наборі В немає копійчаних значень біля меж. Очікування - зі специфікації.
describe('E. Додатково: копійчані межі (закривають мутанти M6, M7)', () => {
  it('E1: subtotal 1999.99 - ще без надбавки', () => {
    expect(calcDiscountRate('silver', 1999.99)).toBeCloseTo(0.05, PRECISION);
  });

  it('E2: найменший від\'ємний promo теж відхиляється', () => {
    expect(() => calcDiscountRate('basic', 100, -0.001)).toThrow('INVALID_PROMO');
  });
});
