import { faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

// Довільний короткий текст для полів введення, редактора й діалогів
export function makePhrase(words = 3): string {
  return faker.lorem.words(words);
}

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
} as const;

// Ціни з каталогу (специфікація стенда), а не зчитані зі сторінки: інакше тест не мав би оракула
export const CATALOG_PRICES: Record<string, number> = {
  [PRODUCTS.backpack]: 29.99,
  [PRODUCTS.bikeLight]: 9.99,
  [PRODUCTS.boltTShirt]: 15.99,
  [PRODUCTS.fleeceJacket]: 49.99,
  [PRODUCTS.onesie]: 7.99,
};
