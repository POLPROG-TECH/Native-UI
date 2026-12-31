import type { Meta, StoryObj } from '@storybook/react';
import { SemanticTokensDefault } from '../examples/SemanticTokens/Default';
import defaultSource from '../examples/SemanticTokens/Default.tsx?raw';

const meta: Meta = {
  title: 'Tokens/SemanticTokens',
  parameters: {
    docs: {
      description: {
        component: [
          'Semantic tokens provide an intent-based abstraction layer on top of primitive tokens.',
          'Consumer apps override these for branding without touching the underlying design primitives.',
          '',
          '### Categories',
          '- **Colors** - action, feedback, surface, text, and border intents',
          '- **Spacing** - page, card, input, and layout gap intents',
          '- **Typography** - page title, section title, body, label, and caption intents',
          '',
          'Read them with `useSemantic()` and override them with `config.semanticTokens`. The values are token names, not colors or sizes: `colors.actionPrimary` is `primary` and `spacing.cardPadding` is `lg`. Components of the library read `theme.colors` directly, so an override reaches only the components that call `useSemantic()`.',
          '',
          '### Import',
          '```tsx',
          "import { useSemantic } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => <SemanticTokensDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};
