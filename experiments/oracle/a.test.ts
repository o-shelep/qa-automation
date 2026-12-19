// src/discount.test.ts
import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../../src/discount';

describe('calcDiscountRate', () => {
  describe('базова ставка за рівнем (без промо, subtotal ≤ 2000)', () => {
    it.each<[Tier, number]>([
      ['basic', 0],
      ['silver', 0.05],
      ['gold', 0.1],
    ])('%s → %d', (tier, expected) => {
      expect(calcDiscountRate(tier, 100)).toBeCloseTo(expected, 10);
    });

    it('promo за замовчуванням дорівнює 0', () => {
      expect(calcDiscountRate('silver', 100)).toBe(calcDiscountRate('silver', 100, 0));
    });
  });

  describe('бонус за великий subtotal', () => {
    it('при subtotal рівно 2000 бонус не додається (строге ">")', () => {
      expect(calcDiscountRate('basic', 2000)).toBeCloseTo(0, 10);
      expect(calcDiscountRate('gold', 2000)).toBeCloseTo(0.1, 10);
    });

    it('при subtotal трохи більше 2000 додається +0.05', () => {
      expect(calcDiscountRate('basic', 2000.01)).toBeCloseTo(0.05, 10);
    });

    it.each<[Tier, number]>([
      ['basic', 0.05],
      ['silver', 0.1],
      ['gold', 0.15],
    ])('%s з subtotal 5000 → %d', (tier, expected) => {
      expect(calcDiscountRate(tier, 5000)).toBeCloseTo(expected, 10);
    });

    it('нульовий subtotal не дає бонусу', () => {
      expect(calcDiscountRate('silver', 0)).toBeCloseTo(0.05, 10);
    });
  });

  describe('промо', () => {
    it('додається до ставки рівня', () => {
      expect(calcDiscountRate('basic', 100, 0.1)).toBeCloseTo(0.1, 10);
      expect(calcDiscountRate('silver', 100, 0.1)).toBeCloseTo(0.15, 10);
    });

    it('додається разом із бонусом за subtotal', () => {
      // 0.05 (silver) + 0.05 (subtotal) + 0.1 (promo) = 0.2
      expect(calcDiscountRate('silver', 3000, 0.1)).toBeCloseTo(0.2, 10);
    });

    it('promo = 0 дозволене', () => {
      expect(() => calcDiscountRate('gold', 100, 0)).not.toThrow();
    });

    it('від’ємне promo кидає INVALID_PROMO', () => {
      expect(() => calcDiscountRate('basic', 100, -0.01)).toThrow('INVALID_PROMO');
    });

    it('перевірка promo відбувається незалежно від рівня і subtotal', () => {
      expect(() => calcDiscountRate('gold', 5000, -1)).toThrow('INVALID_PROMO');
    });
  });

  describe('верхня межа 0.25', () => {
    it('сума рівно 0.25 не обрізається', () => {
      // 0.1 + 0.05 + 0.1 = 0.25
      expect(calcDiscountRate('gold', 3000, 0.1)).toBeCloseTo(0.25, 10);
    });

    it('сума понад 0.25 обрізається до 0.25', () => {
      expect(calcDiscountRate('gold', 3000, 0.2)).toBe(0.25);
    });

    it('велике promo саме по собі обрізається до 0.25', () => {
      expect(calcDiscountRate('basic', 100, 0.9)).toBe(0.25);
    });

    it('результат ніколи не перевищує 0.25', () => {
      const tiers: Tier[] = ['basic', 'silver', 'gold'];
      for (const tier of tiers) {
        for (const subtotal of [0, 2000, 2001, 1e6]) {
          for (const promo of [0, 0.05, 0.15, 0.3, 1]) {
            expect(calcDiscountRate(tier, subtotal, promo)).toBeLessThanOrEqual(0.25);
          }
        }
      }
    });
  });
});
