import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '../../src/primitives/Text';
import type { TextProps } from '../../src/primitives/Text';
import { TextPlayground } from '../examples/Text/Playground';
import { TextAllVariants } from '../examples/Text/AllVariants';
import { TextSemanticColors } from '../examples/Text/SemanticColors';
import { TextAlignment } from '../examples/Text/Alignment';
import { TextTabularNumbers } from '../examples/Text/TabularNumbers';
import { TextLongContent } from '../examples/Text/LongContent';
import playgroundSource from '../examples/Text/Playground.tsx?raw';
import allVariantsSource from '../examples/Text/AllVariants.tsx?raw';
import semanticColorsSource from '../examples/Text/SemanticColors.tsx?raw';
import alignmentSource from '../examples/Text/Alignment.tsx?raw';
import tabularNumbersSource from '../examples/Text/TabularNumbers.tsx?raw';
import longContentSource from '../examples/Text/LongContent.tsx?raw';

const meta: Meta<TextProps> = {
  title: 'Primitives/Text',
  component: Text,
  parameters: {
    docs: {
      description: {
        component: [
          'Typography primitive with theme-aware styling. Supports every type variant of the theme and the semantic color tokens.',
          '',
          '### When to use',
          '- For all text content in your app',
          '- Replaces raw `<Text>` from react-native with token-based styling',
          '',
          '### When NOT to use',
          '- For headings that need `accessibilityRole="header"` → use `Heading`',
          '',
          '### Import',
          '```tsx',
          "import { Text } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'displayLarge',
        'displayMedium',
        'h1',
        'h2',
        'h3',
        'bodyLarge',
        'body',
        'bodySmall',
        'label',
        'labelSmall',
        'caption',
        'mono',
        'monoLarge',
        'monoSmall',
      ],
      description: 'Typography variant',
    },
    color: {
      control: 'select',
      options: [
        'textPrimary',
        'textSecondary',
        'textTertiary',
        'primary',
        'success',
        'warning',
        'error',
      ],
      description: 'Semantic color token',
    },
    align: { control: 'select', options: ['auto', 'left', 'right', 'center', 'justify'] },
    numberOfLines: { control: 'number' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<TextProps>;

export const Playground: Story = {
  args: {
    variant: 'body',
    color: 'textPrimary',
    align: 'left',
    children: 'The quick brown fox jumps over the lazy dog',
  },
  render: (args) => <TextPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => <TextAllVariants />,
  parameters: { docs: { source: { code: allVariantsSource } } },
};

export const SemanticColors: Story = {
  name: 'Semantic Colors',
  render: () => <TextSemanticColors />,
  parameters: { docs: { source: { code: semanticColorsSource } } },
};

export const Alignment: Story = {
  name: 'Text Alignment',
  render: () => <TextAlignment />,
  parameters: { docs: { source: { code: alignmentSource } } },
};

export const TabularNumbers: Story = {
  name: 'Tabular Numbers (Mono)',
  render: () => <TextTabularNumbers />,
  parameters: { docs: { source: { code: tabularNumbersSource } } },
};

export const LongContent: Story = {
  name: 'Long Content & Truncation',
  render: () => <TextLongContent />,
  parameters: { docs: { source: { code: longContentSource } } },
};
