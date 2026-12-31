import type { Meta, StoryObj } from '@storybook/react';
import type { EmptyStateProps } from '../../src/components/EmptyState';
import { EmptyState } from '../../src/components/EmptyState';
import { EmptyStatePlayground } from '../examples/EmptyState/Playground';
import { EmptyStateNoData } from '../examples/EmptyState/NoData';
import { EmptyStateNoSearchResults } from '../examples/EmptyState/NoSearchResults';
import { EmptyStateErrorState } from '../examples/EmptyState/ErrorState';
import { EmptyStateNoProject } from '../examples/EmptyState/NoProject';
import { EmptyStateAllVariations } from '../examples/EmptyState/AllVariations';
import playgroundSource from '../examples/EmptyState/Playground.tsx?raw';
import noDataSource from '../examples/EmptyState/NoData.tsx?raw';
import noSearchResultsSource from '../examples/EmptyState/NoSearchResults.tsx?raw';
import errorStateSource from '../examples/EmptyState/ErrorState.tsx?raw';
import noProjectSource from '../examples/EmptyState/NoProject.tsx?raw';
import allVariationsSource from '../examples/EmptyState/AllVariations.tsx?raw';

const meta: Meta<EmptyStateProps> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  parameters: {
    docs: {
      description: {
        component: [
          'Full-screen zero-state placeholder for empty lists, error states, and onboarding.',
          '',
          '### Anatomy',
          '- Optional icon: a render function `({ color, size }) => <SystemIcon ... />` (preferred; gets `textSecondary` and the size preset icon size), a node, or an emoji string (kept for compatibility)',
          '- Required title',
          '- Optional message',
          '- Optional action (ReactNode, typically a Button)',
          '',
          '### When to use',
          '- Empty lists (no data yet)',
          '- No search results',
          '- Error/failed load states',
          '- Post-deletion states',
          '',
          '### Import',
          '```tsx',
          "import { EmptyState } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    icon: {
      control: 'text',
      description: 'Render function (preferred), node, or emoji string sized by the size preset',
    },
    title: { control: 'text' },
    message: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<EmptyStateProps>;

export const Playground: Story = {
  args: { icon: '📋', title: 'No entries yet', message: 'Add your first entry to get started.' },
  render: (args) => <EmptyStatePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const NoData: Story = {
  name: 'No Data',
  render: () => <EmptyStateNoData />,
  parameters: { docs: { source: { code: noDataSource } } },
};

export const NoSearchResults: Story = {
  name: 'No Search Results',
  render: () => <EmptyStateNoSearchResults />,
  parameters: { docs: { source: { code: noSearchResultsSource } } },
};

export const ErrorState: Story = {
  name: 'Error State',
  render: () => <EmptyStateErrorState />,
  parameters: { docs: { source: { code: errorStateSource } } },
};

export const NoProject: Story = {
  name: 'No Active Project',
  render: () => <EmptyStateNoProject />,
  parameters: { docs: { source: { code: noProjectSource } } },
};

export const AllVariations: Story = {
  name: 'Common Patterns',
  render: () => <EmptyStateAllVariations />,
  parameters: { docs: { source: { code: allVariationsSource } } },
};
