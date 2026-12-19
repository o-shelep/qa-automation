import { defineConfig } from 'vitest/config';

// Модульний рівень піраміди: чисті функції з src/, без браузера
export default defineConfig({
  test: { include: ['src/**/*.test.ts'] },
});
