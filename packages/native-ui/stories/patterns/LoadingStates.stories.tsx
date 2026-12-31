import type { Meta, StoryObj } from '@storybook/react';
import { LoadingStatesSkeletonListLoading } from '../examples/LoadingStates/SkeletonListLoading';
import { LoadingStatesSkeletonDashboard } from '../examples/LoadingStates/SkeletonDashboard';
import { LoadingStatesFullScreenSpinner } from '../examples/LoadingStates/FullScreenSpinner';
import { LoadingStatesEmptyStatePatterns } from '../examples/LoadingStates/EmptyStatePatterns';
import { LoadingStatesButtonLoading } from '../examples/LoadingStates/ButtonLoading';
import { LoadingStatesProgressSteps } from '../examples/LoadingStates/ProgressSteps';
import skeletonListLoadingSource from '../examples/LoadingStates/SkeletonListLoading.tsx?raw';
import skeletonDashboardSource from '../examples/LoadingStates/SkeletonDashboard.tsx?raw';
import fullScreenSpinnerSource from '../examples/LoadingStates/FullScreenSpinner.tsx?raw';
import emptyStatePatternsSource from '../examples/LoadingStates/EmptyStatePatterns.tsx?raw';
import buttonLoadingSource from '../examples/LoadingStates/ButtonLoading.tsx?raw';
import progressStepsSource from '../examples/LoadingStates/ProgressSteps.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Loading States',
  parameters: {
    docs: {
      description: {
        component: [
          'Patterns for representing loading, empty, and error states consistently.',
          '',
          '### Guidelines',
          '- Use **Spinner** for initial full-screen loads',
          '- Use **Skeleton** for content placeholders (partial loads)',
          '- Use **ProgressBar** for determinate progress',
          '- Use **EmptyState** for zero-data states',
          '- Use **Button loading** for form submissions',
          '',
          '### Typical sequences',
          '- Dashboard: skeleton cards while loading',
          '- List: skeleton rows, then the data or an empty state',
          '- Save: the button shows its loading state',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const SkeletonListLoading: Story = {
  name: 'Skeleton: List Loading',
  render: () => <LoadingStatesSkeletonListLoading />,
  parameters: { docs: { source: { code: skeletonListLoadingSource } } },
};

export const SkeletonDashboard: Story = {
  name: 'Skeleton: Dashboard',
  render: () => <LoadingStatesSkeletonDashboard />,
  parameters: { docs: { source: { code: skeletonDashboardSource } } },
};

export const FullScreenSpinner: Story = {
  name: 'Full Screen Spinner',
  render: () => <LoadingStatesFullScreenSpinner />,
  parameters: { docs: { source: { code: fullScreenSpinnerSource } } },
};

export const EmptyStatePatterns: Story = {
  name: 'Empty State Patterns',
  render: () => <LoadingStatesEmptyStatePatterns />,
  parameters: { docs: { source: { code: emptyStatePatternsSource } } },
};

export const ButtonLoading: Story = {
  name: 'Button Loading States',
  render: () => <LoadingStatesButtonLoading />,
  parameters: { docs: { source: { code: buttonLoadingSource } } },
};

export const ProgressSteps: Story = {
  name: 'Progress Indicators',
  render: () => <LoadingStatesProgressSteps />,
  parameters: { docs: { source: { code: progressStepsSource } } },
};
