import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import { layerBorders } from './layer-borders.mjs';
import { namedVocabulary } from './named-vocabulary.mjs';
import { noLeakedRender } from './no-leaked-render.mjs';
import { noLineComments } from './no-line-comments.mjs';

const LOOP = 'ForStatement, ForOfStatement, ForInStatement, WhileStatement, DoWhileStatement';

/** What an animated style may call: functions of Reanimated and our own with a 'worklet' line. */
const WORKLETS = ['interpolate', 'interpolateColor', 'poseAt', 'lowestRestOf'];

export const housePlugin = {
  rules: {
    'layer-borders': layerBorders,
    'named-vocabulary': namedVocabulary,
    'no-leaked-render': noLeakedRender,
    'no-line-comments': noLineComments,
  },
};

export const houseRules = {
  'house/no-line-comments': 'error',
  curly: ['error', 'all'],
  complexity: ['error', 10],
  'max-lines': ['error', 700],
  'no-else-return': 'error',
  'no-implicit-coercion': 'error',
  'no-lonely-if': 'error',
  'no-nested-ternary': 'error',
  'no-param-reassign': 'error',
  'no-unneeded-ternary': 'error',
  'object-shorthand': 'error',
  'prefer-const': 'error',
  'prefer-template': 'error',
  /* Strict comparisons only; `== null` stays as the idiom for null or undefined. */
  eqeqeq: ['error', 'always', { null: 'ignore' }],
  'padding-line-between-statements': [
    'error',
    { blankLine: 'always', prev: '*', next: ['return', 'if'] },
    { blankLine: 'always', prev: 'block-like', next: '*' },
  ],
  'no-restricted-syntax': [
    'error',
    {
      selector: 'IfStatement > BlockStatement > IfStatement',
      message: 'Do not nest if inside if: use a guard clause or extract a helper.',
    },
    {
      selector: `:matches(${LOOP}) > BlockStatement > :matches(${LOOP})`,
      message: 'Do not nest loops: extract the inner loop into a helper.',
    },
    {
      selector: 'CallExpression[callee.name="useAnimatedStyle"][arguments.length<2]',
      message: 'List the inputs: without the Babel plugin of Worklets the style needs them.',
    },
    {
      selector: `CallExpression[callee.name="useAnimatedStyle"] > ArrowFunctionExpression CallExpression[callee.type="Identifier"][callee.name!=/^(${WORKLETS.join('|')})$/]`,
      message: 'Call it before the style: on the UI thread a function that is no worklet crashes.',
    },
  ],
};

/** For code that ships or that readers copy: tests and tooling spell values out on purpose. */
export const vocabularyRules = { 'house/named-vocabulary': 'error' };

export const houseStyle = {
  plugins: { house: housePlugin },
  rules: { ...houseRules, ...vocabularyRules },
};

/**
 * For files linted without type information. The rule of typescript-eslint
 * replaces the core one, which misreads type-only usages.
 */
export function untypedTsHouseStyle({ files, globals, plugins = {}, rules = {} }) {
  return {
    files,
    languageOptions: {
      parser: tsparser,
      /* The automatic JSX runtime needs no `React` in scope, so an unused import is reported. */
      parserOptions: { ecmaFeatures: { jsx: true }, jsxPragma: null },
      globals,
    },
    plugins: { house: housePlugin, '@typescript-eslint': tseslint, ...plugins },
    rules: {
      ...houseRules,
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      ...rules,
    },
  };
}
