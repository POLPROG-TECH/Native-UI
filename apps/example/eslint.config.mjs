import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import { untypedTsHouseStyle, vocabularyRules } from '../../eslint/house-style.mjs';

export default [
  {
    ignores: ['ios/**', 'android/**', '.expo/**', 'node_modules/**'],
  },
  js.configs.recommended,
  untypedTsHouseStyle({
    files: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs', '*.{ts,js,mjs}'],
    globals: { ...globals.node, __DEV__: 'readonly' },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs['recommended-latest'].rules, ...vocabularyRules },
  }),
];
