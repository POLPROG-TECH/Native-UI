import tseslint from '@typescript-eslint/eslint-plugin';

function rulesOf(preset) {
  return Object.assign({}, ...tseslint.configs[preset].map(({ rules = {} }) => rules));
}

export const typeAwareRules = {
  ...rulesOf('flat/strict-type-checked'),
  ...rulesOf('flat/stylistic-type-checked'),
  'house/no-leaked-render': 'error',
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/no-import-type-side-effects': 'error',
  '@typescript-eslint/no-unsafe-type-assertion': 'error',
  '@typescript-eslint/switch-exhaustiveness-check': 'error',
  '@typescript-eslint/no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
  ],
  '@typescript-eslint/max-params': ['error', { max: 3 }],
  '@typescript-eslint/array-type': ['error', { default: 'array', readonly: 'generic' }],
  '@typescript-eslint/no-confusing-void-expression': [
    'error',
    { ignoreArrowShorthand: true, ignoreVoidOperator: true },
  ],
  '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
  /* A type alias cannot be merged with another declaration of the same name, an interface can. */
  '@typescript-eslint/consistent-type-definitions': 'off',
  /* `void | Promise<void>` is how a callback says that it may, but need not, return a promise. */
  '@typescript-eslint/no-invalid-void-type': 'off',
  /* `Record<never, never>` tests in a type whether a key may be left out. */
  '@typescript-eslint/no-generated-empty-object-type': 'off',
};
