// src/discount.test.ts
import { describe, it, expect } from 'vitest';
import { calcDiscountRate, type Tier } from '../../src/discount';

describe('calcDiscountRate', () => {
  describe('базова ставка за рівнем', () => {
    it.each<[Tier, number]>([
      ['basic', 0],
      ['silver', 0.05],
      ['gold', 0.1],
    ])('%s → %d (без promo, subtotal < 2000)', (tier, expected) => {
      expect(calcDiscountRate(tier, 100)).toBeCloseTo(expected, 10);
    });

    it('без promo результат такий самий, як з promo = 0', () => {
      expect(calcDiscountRate('silver', 100)).toBeCloseTo(
        calcDiscountRate('silver', 100, 0),
        10,
      );
    });
  });

  describe('бонус +0.05 за subtotal від 2000 включно', () => {
    it('subtotal 1999.99 → бонусу немає', () => {
      expect(calcDiscountRate('basic', 1999.99)).toBeCloseTo(0, 10);
    });

    it('subtotal рівно 2000 → бонус є (межа включна)', () => {
      expect(calcDiscountRate('basic', 2000)).toBeCloseTo(0.05, 10);
    });

    it('subtotal 2000.01 → бонус є', () => {
      expect(calcDiscountRate('basic', 2000.01)).toBeCloseTo(0.05, 10);
    });

    it.each<[Tier, number]>([
      ['basic', 0.05],
      ['silver', 0.1],
      ['gold', 0.15],
    ])('%s з великим subtotal → %d', (tier, expected) => {
      expect(calcDiscountRate(tier, 5000)).toBeCloseTo(expected, 10);
    });
  });

  describe('promo', () => {
    it('promo додається до ставки рівня', () => {
      expect(calcDiscountRate('silver', 100, 0.03)).toBeCloseTo(0.08, 10);
    });

    it('promo додається разом із бонусом за subtotal', () => {
      expect(calcDiscountRate('silver', 3000, 0.05)).toBeCloseTo(0.15, 10);
    });

    it('promo = 0 допустимий', () => {
      expect(() => calcDiscountRate('gold', 100, 0)).not.toThrow();
    });
  });

  describe('обмеження зверху 0.25', () => {
    it('сума рівно 0.25 не змінюється', () => {
      // gold 0.1 + бонус 0.05 + promo 0.1 = 0.25
      expect(calcDiscountRate('gold', 3000, 0.1)).toBeCloseTo(0.25, 10);
    });

    it('сума понад 0.25 обрізається до 0.25', () => {
      expect(calcDiscountRate('gold', 3000, 0.2)).toBe(0.25);
    });

    it('великий promo для basic теж обрізається', () => {
      expect(calcDiscountRate('basic', 100, 1)).toBe(0.25);
    });

    it.each<[Tier, number, number]>([
      ['basic', 0, 0],
      ['silver', 2000, 0.5],
      ['gold', 10_000, 0.3],
    ])('результат ніколи не перевищує 0.25 (%s, %d, %d)', (tier, subtotal, promo) => {
      expect(calcDiscountRate(tier, subtotal, promo)).toBeLessThanOrEqual(0.25);
    });
  });

  describe('від’ємний promo', () => {
    it('кидає INVALID_PROMO', () => {
      expect(() => calcDiscountRate('basic', 100, -0.01)).toThrowError(/^INVALID_PROMO$/);
    });

    it('кидає INVALID_PROMO навіть тоді, коли ставка інакше була б обрізана', () => {
      expect(() => calcDiscountRate('gold', 5000, -1)).toThrowError(/^INVALID_PROMO$/);
    });
  });
});
