import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '../../src/components/Spinner';
import type { SpinnerProps } from '../../src/components/Spinner';
import { SpinnerPlayground } from '../examples/Spinner/Playground';
import { SpinnerDefault } from '../examples/Spinner/Default';
import { SpinnerWithLabel } from '../examples/Spinner/WithLabel';
import { SpinnerSizes } from '../examples/Spinner/Sizes';
import playgroundSource from '../examples/Spinner/Playground.tsx?raw';
import defaultSource from '../examples/Spinner/Default.tsx?raw';
import withLabelSource from '../examples/Spinner/WithLabel.tsx?raw';
import sizesSource from '../examples/Spinner/Sizes.tsx?raw';

const meta: Meta<SpinnerProps> = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    docs: {
      description: {
        component: [
          'Full-screen centered loading indicator with optional label.',
          '',
          '### When to use',
          '- Initial data loading (full screen)',
          '- Screen transitions',
          '- Long async operations',
          '',
          '### When NOT to use',
          '- Inline loading → use `Skeleton`',
          '- Button loading → use `Button` with `loading` prop',
          '- Progress indication → use `ProgressBar`',
          '',
          '### Import',
          '```tsx',
          "import { Spinner } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    size: { control: 'select', options: ['small', 'large'] },
  },
};

export default meta;
type Story = StoryObj<SpinnerProps>;

export const Playground: Story = {
  args: {
    size: 'large',
  },
  render: (args) => <SpinnerPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  render: () => <SpinnerDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const WithLabel: Story = {
  render: () => <SpinnerWithLabel />,
  parameters: { docs: { source: { code: withLabelSource } } },
};

export const Sizes: Story = {
  render: () => <SpinnerSizes />,
  parameters: { docs: { source: { code: sizesSource } } },
};
