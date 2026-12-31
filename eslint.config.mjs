import js from '@eslint/js';
import globals from 'globals';
import { untypedTsHouseStyle } from './eslint/house-style.mjs';

export default [
  { ignores: ['apps/**', 'packages/**'] },
  js.configs.recommended,
  untypedTsHouseStyle({ files: ['**/*.mjs'], globals: globals.node }),
];
