import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules', 'playwright-report', 'test-results', 'blob-report', 'allure-*'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      // Порожній патерн {} - стандартна сигнатура фікстур Playwright
      'no-empty-pattern': 'off',
    },
  },
);
