// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      'reports/**',
      'test-results/**',
      // Legacy JavaScript suite — superseded by the TypeScript framework.
      'wdio.conf.js',
      'playwright.config.js',
      'helpers/**',
      'constants/**',
      'capabilities/**',
      'test/**/*.js',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    // Type-aware rules need TS project info, which only the `.ts` blocks below
    // wire up. This flat config (and any legacy `.js`) isn't in the TS project,
    // so disable type-checked rules for `.js` files to avoid a parser-services
    // crash when ESLint lints itself.
    files: ['**/*.js'],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ['config/**/*.ts', 'test/**/*.ts'],
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // The single most valuable rule for async mobile automation: a forgotten
      // `await` on a WebdriverIO command is a silent, flaky-test bug.
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
);
