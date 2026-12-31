import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../../src/components/Card';
import type { CardProps } from '../../src/components/Card';
import { CardPlayground } from '../examples/Card/Playground';
import { CardStatic } from '../examples/Card/Static';
import { CardPressable } from '../examples/Card/Pressable';
import { CardNoPadding } from '../examples/Card/NoPadding';
import { CardComplexContent } from '../examples/Card/ComplexContent';
import playgroundSource from '../examples/Card/Playground.tsx?raw';
import staticSource from '../examples/Card/Static.tsx?raw';
import pressableSource from '../examples/Card/Pressable.tsx?raw';
import noPaddingSource from '../examples/Card/NoPadding.tsx?raw';
import complexContentSource from '../examples/Card/ComplexContent.tsx?raw';

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: [
          'Surface container with elevation, rounded corners, and optional press interaction.',
          '',
          '### Behavior',
          '- Static by default (no press feedback)',
          '- Becomes pressable when `onPress` or `onLongPress` is provided',
          '- Scales to 0.98 on press with haptic feedback',
          '',
          '### Design tokens used',
          '- Background: `colors.surface`',
          '- Border radius: `borderRadius.lg` (18px), `borderRadius.md` (14px) for `compact`',
          '- Elevation: `elevation.sm`',
          '- Padding (when `padded`): `components.card`, 16 (`compact`), 24 (`regular`, default) or 32 (`spacious`)',
          '',
          '### Import',
          '```tsx',
          "import { Card } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    padded: { control: 'boolean', description: 'Add the padding of the chosen size' },
    onPress: { action: 'pressed', description: 'Makes card pressable' },
    onLongPress: { action: 'longPressed', description: 'Long-press handler' },
    accessibilityHint: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<CardProps>;

export const Playground: Story = {
  args: {
    padded: true,
  },
  render: (args) => <CardPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Static: Story = {
  name: 'Static (Non-Pressable)',
  render: () => <CardStatic />,
  parameters: { docs: { source: { code: staticSource } } },
};

export const Pressable: Story = {
  name: 'Pressable',
  render: () => <CardPressable />,
  parameters: { docs: { source: { code: pressableSource } } },
};

export const NoPadding: Story = {
  name: 'Without Padding',
  render: () => <CardNoPadding />,
  parameters: { docs: { source: { code: noPaddingSource } } },
};

export const ComplexContent: Story = {
  name: 'Complex Content',
  render: () => <CardComplexContent />,
  parameters: { docs: { source: { code: complexContentSource } } },
};
