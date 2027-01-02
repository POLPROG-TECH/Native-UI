import js from '@eslint/js';
import globals from 'globals';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import reactHooks from 'eslint-plugin-react-hooks';
import { houseStyle, untypedTsHouseStyle, vocabularyRules } from '../../eslint/house-style.mjs';
import { typeAwareRules } from '../../eslint/strict-types.mjs';

/**
 * eslint-plugin-react and eslint-plugin-react-native do not support ESLint 10
 * yet. Add them back once a release does.
 */

/** Lowest first. */
const LAYERS = [
  'utils',
  'tokens',
  'theme',
  'hooks',
  'gestures',
  'primitives',
  'components',
  'modules',
];

export default [
  {
    ignores: ['dist/**', 'lib/**', 'node_modules/**', 'coverage/**'],
  },
  js.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        __DEV__: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      ...typeAwareRules,
      'react-hooks/exhaustive-deps': ['error', { additionalHooks: '^useAnimatedStyle$' }],
      'no-console': 'warn',
      '@typescript-eslint/no-magic-numbers': [
        'error',
        { ignore: [-1, 0, 1, 2, 100], ignoreTypeIndexes: true, ignoreNumericLiteralTypes: true },
      ],
      'max-lines-per-function': [
        'error',
        { max: 30, skipBlankLines: true, skipComments: true, IIFEs: true },
      ],
    },
  },
  { files: ['src/**/*.{ts,tsx}'], ...houseStyle },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'house/layer-borders': ['error', { root: `${import.meta.dirname}/src`, layers: LAYERS }],
    },
  },
  {
    /* Optional peers can only be loaded with a `require` that may fail. */
    files: ['src/components/datePicker/nativePickerModule.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': [
        'error',
        { allow: ['^@react-native-community/datetimepicker(/package\\.json)?$'] },
      ],
    },
  },
  untypedTsHouseStyle({
    files: ['stories/**/*.{ts,tsx}'],
    globals: { ...globals.browser, __DEV__: 'readonly' },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs['recommended-latest'].rules, ...vocabularyRules },
  }),
  untypedTsHouseStyle({
    files: ['__tests__/**/*.{ts,tsx,js}', '__mocks__/**/*.js', 'scripts/**/*.mjs', '*.{js,mjs,ts}'],
    globals: { ...globals.node, ...globals.jest, ...globals.browser, __DEV__: 'readonly' },
  }),
  {
    /*
     * Token builders are data tables: their length is the list of tokens, and
     * the token that holds a number is its name.
     */
    files: ['src/tokens/**/*.ts'],
    rules: { 'max-lines-per-function': 'off', '@typescript-eslint/no-magic-numbers': 'off' },
  },
];
