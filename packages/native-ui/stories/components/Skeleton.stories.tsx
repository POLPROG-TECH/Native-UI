import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '../../src/components/Skeleton';
import type { SkeletonProps } from '../../src/components/Skeleton';
import { SkeletonPlayground } from '../examples/Skeleton/Playground';
import { SkeletonShapes } from '../examples/Skeleton/Shapes';
import { SkeletonCardSkeleton } from '../examples/Skeleton/CardSkeleton';
import { SkeletonListSkeleton } from '../examples/Skeleton/ListSkeleton';
import { SkeletonDashboardSkeleton } from '../examples/Skeleton/DashboardSkeleton';
import { SkeletonCardPresetExample } from '../examples/Skeleton/SkeletonCardPreset';
import playgroundSource from '../examples/Skeleton/Playground.tsx?raw';
import shapesSource from '../examples/Skeleton/Shapes.tsx?raw';
import cardSkeletonSource from '../examples/Skeleton/CardSkeleton.tsx?raw';
import listSkeletonSource from '../examples/Skeleton/ListSkeleton.tsx?raw';
import dashboardSkeletonSource from '../examples/Skeleton/DashboardSkeleton.tsx?raw';
import skeletonCardPresetSource from '../examples/Skeleton/SkeletonCardPreset.tsx?raw';

const meta: Meta<SkeletonProps> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    docs: {
      description: {
        component: [
          'Loading placeholder with a pulsing opacity. Use it to show the content layout while data is loading.',
          '',
          '### Behavior',
          '- The opacity pulses with react-native-reanimated',
          '- Respects `reduceAnimations` theme setting (shows static placeholder)',
          '',
          '### When to use',
          '- Replace text, images, or cards while loading',
          '- Match the approximate size of the real content',
          '- Combine multiple skeletons to represent a full UI layout',
          '',
          '### Import',
          '```tsx',
          "import { Skeleton } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    width: { control: 'text', description: 'Width (number or string like "100%")' },
    height: { control: 'number' },
    borderRadius: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<SkeletonProps>;

export const Playground: Story = {
  args: { width: 200, height: 20, borderRadius: 10 },
  render: (args) => <SkeletonPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Shapes: Story = {
  name: 'Common Shapes',
  render: () => <SkeletonShapes />,
  parameters: { docs: { source: { code: shapesSource } } },
};

export const CardSkeleton: Story = {
  name: 'Card Loading State',
  render: () => <SkeletonCardSkeleton />,
  parameters: { docs: { source: { code: cardSkeletonSource } } },
};

export const ListSkeleton: Story = {
  name: 'List Loading State',
  render: () => <SkeletonListSkeleton />,
  parameters: { docs: { source: { code: listSkeletonSource } } },
};

export const DashboardSkeleton: Story = {
  name: 'Dashboard Loading State',
  render: () => <SkeletonDashboardSkeleton />,
  parameters: { docs: { source: { code: dashboardSkeletonSource } } },
};

export const SkeletonCardPreset: Story = {
  name: 'Skeleton.Card preset',
  parameters: {
    docs: {
      source: { code: skeletonCardPresetSource },
      description: {
        story:
          '`Skeleton.Card` is a bordered card-shaped preset with a title bar and a configurable number of body lines. Typical use: list-loading placeholders. Pass `withAvatar` for list-item placeholders.',
      },
    },
  },
  render: () => <SkeletonCardPresetExample />,
};
