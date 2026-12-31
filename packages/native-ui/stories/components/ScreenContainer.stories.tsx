import type { Meta, StoryObj } from '@storybook/react';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import type { ScreenContainerProps } from '../../src/components/ScreenContainer';
import { ScreenContainerPlayground } from '../examples/ScreenContainer/Playground';
import { ScreenContainerDefault } from '../examples/ScreenContainer/Default';
import { ScreenContainerNoPadding } from '../examples/ScreenContainer/NoPadding';
import playgroundSource from '../examples/ScreenContainer/Playground.tsx?raw';
import defaultSource from '../examples/ScreenContainer/Default.tsx?raw';
import noPaddingSource from '../examples/ScreenContainer/NoPadding.tsx?raw';

const meta: Meta<ScreenContainerProps> = {
  title: 'Components/ScreenContainer',
  component: ScreenContainer,
  parameters: {
    canvasPadding: 0,
    docs: {
      description: {
        component: [
          'Full-screen wrapper with safe area insets and max-width constraint (768px for tablet support).',
          '',
          '### Features',
          '- Respects safe area insets via `react-native-safe-area-context`',
          '- Max-width 768px (centered on tablets)',
          '- Horizontal padding (24px), turned off with `padded={false}`',
          '- Safe area edges chosen with `edges` (none by default)',
          '',
          '### When to use',
          '- As the outermost wrapper for every screen',
          '- Provides consistent padding and safe area handling',
          '',
          '### Import',
          '```tsx',
          "import { ScreenContainer } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    padded: { control: 'boolean' },
    edges: { control: 'check', options: ['top', 'bottom'] },
  },
};

export default meta;
type Story = StoryObj<ScreenContainerProps>;

export const Playground: Story = {
  args: {
    padded: true,
  },
  render: (args) => <ScreenContainerPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  render: () => <ScreenContainerDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const NoPadding: Story = {
  name: 'Without Padding',
  render: () => <ScreenContainerNoPadding />,
  parameters: { docs: { source: { code: noPaddingSource } } },
};
