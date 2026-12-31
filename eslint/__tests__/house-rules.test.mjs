import { describe, it } from 'node:test';
import tsparser from '@typescript-eslint/parser';
import { RuleTester } from 'eslint';
import { layerBorders } from '../layer-borders.mjs';
import { namedVocabulary } from '../named-vocabulary.mjs';
import { noLineComments } from '../no-line-comments.mjs';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parser: tsparser } });

const comparison = { messageId: 'comparison' };
const union = { messageId: 'union' };

tester.run('named-vocabulary', namedVocabulary, {
  valid: [
    { name: 'a named constant', code: 'if (size === CARD_SIZE.sm) { shrink(); }' },
    { name: 'the kinds that typeof returns', code: "const isText = typeof value === 'string';" },
    {
      name: 'the kinds that typeof returns, in a switch',
      code: "switch (typeof value) { case 'string': break; }",
    },
    { name: 'nothing entered yet', code: "const isEmpty = query === '';" },
    { name: 'a number', code: 'const isFirst = index === 0;' },
    {
      name: 'a type derived from a constant',
      code: 'type Size = (typeof CARD_SIZE)[keyof typeof CARD_SIZE];',
    },
    {
      name: 'keys picked from another type',
      code: "type Texts = Pick<Props, 'title' | 'message'>;",
    },
    {
      name: 'keys left out of an extended type',
      code: "interface Row extends Omit<Props, 'title' | 'message'> { id: string }",
    },
    { name: 'one literal beside another type', code: "type Width = number | 'auto';" },
  ],
  invalid: [
    {
      name: 'a value spelled out in a comparison',
      code: "if (size === 'sm') { shrink(); }",
      errors: [comparison],
    },
    {
      name: 'a value on the left side',
      code: "const isBig = 'lg' !== size;",
      errors: [comparison],
    },
    {
      name: 'a value spelled out in a case',
      code: "switch (size) { case 'sm': break; }",
      errors: [comparison],
    },
    { name: 'a list of values in a type', code: "type Size = 'sm' | 'lg';", errors: [union] },
    {
      name: 'a list of values in a prop',
      code: "interface Props { size?: 'sm' | 'lg' }",
      errors: [union],
    },
  ],
});

tester.run('no-line-comments', noLineComments, {
  valid: [{ name: 'block comments', code: '/** Why. */\nconst a = 1; /* Why. */' }],
  invalid: [
    { name: 'a line comment', code: 'const a = 1; // why', errors: [{ messageId: 'line' }] },
  ],
});

const options = [{ root: '/repo/src', layers: ['tokens', 'theme', 'components'] }];
const upward = { messageId: 'upward', data: { own: 'theme', target: 'components' } };

tester.run('layer-borders', layerBorders, {
  valid: [
    {
      name: 'an import from a lower layer',
      filename: '/repo/src/components/card/styles.ts',
      code: "import { colors } from '../../tokens/colors';",
      options,
    },
    {
      name: 'a folder that only shares its name with a layer',
      filename: '/repo/src/tokens/scales/type.ts',
      code: "import { card } from '../components/card';",
      options,
    },
    {
      name: 'a package',
      filename: '/repo/src/tokens/colors.ts',
      code: "import { View } from 'react-native';",
      options,
    },
    {
      name: 'the entry point, which is in no layer',
      filename: '/repo/src/index.ts',
      code: "export * from './components';",
      options,
    },
  ],
  invalid: [
    {
      name: 'an import from a higher layer',
      filename: '/repo/src/theme/types.ts',
      code: "import type { CardProps } from '../components/Card';",
      options,
      errors: [upward],
    },
    {
      name: 'a name passed on from a higher layer',
      filename: '/repo/src/theme/index.ts',
      code: "export { Card } from '../components/Card';",
      options,
      errors: [upward],
    },
  ],
});
