import { defineConfig } from 'vitest/config';

// Експеримент з оракулом (ЛР10, крок 1): сирі відповіді асистента А/Б/В.
// Не входить до основного прогону: набір А навмисно лишено як є.
export default defineConfig({
  test: { include: ['experiments/**/*.test.ts'] },
});
