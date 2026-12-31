import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import { untypedTsHouseStyle, vocabularyRules } from '../../eslint/house-style.mjs';
import { typeAwareRules } from '../../eslint/strict-types.mjs';

export default [
  {
    ignores: ['storybook-static/**', 'node_modules/**'],
  },
  js.configs.recommended,
  untypedTsHouseStyle({
    files: [
      '.storybook/**/*.{ts,tsx}',
      'stories/**/*.{ts,tsx}',
      'docs/**/*.{ts,tsx}',
      'shared/**/*.{ts,tsx}',
      'scripts/**/*.mjs',
      'e2e/**/*.{mjs,tsx}',
      '*.{mjs,ts}',
    ],
    globals: { ...globals.browser, ...globals.node },
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs['recommended-latest'].rules,
  }),
  {
    files: [
      '.storybook/**/*.{ts,tsx}',
      'stories/**/*.{ts,tsx}',
      'docs/**/*.{ts,tsx}',
      'shared/**/*.{ts,tsx}',
      '*.ts',
    ],
    languageOptions: {
      parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
    },
    rules: { ...typeAwareRules, ...vocabularyRules },
  },
  {
    /*
     * Storybook bundles manager addons with the classic JSX transform, so
     * `React` must be in scope there.
     */
    files: ['.storybook/manager/**/*.tsx'],
    languageOptions: { parserOptions: { jsxPragma: 'React' } },
  },
];
