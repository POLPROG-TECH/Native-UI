import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from '../../src/components/ProgressBar';
import type { ProgressBarProps } from '../../src/components/ProgressBar';
import { ProgressBarPlayground } from '../examples/ProgressBar/Playground';
import { ProgressBarValues } from '../examples/ProgressBar/Values';
import { ProgressBarSemanticColors } from '../examples/ProgressBar/SemanticColors';
import { ProgressBarHeights } from '../examples/ProgressBar/Heights';
import { ProgressBarBudgetExample } from '../examples/ProgressBar/BudgetExample';
import { ProgressBarTracks } from '../examples/ProgressBar/Tracks';
import playgroundSource from '../examples/ProgressBar/Playground.tsx?raw';
import valuesSource from '../examples/ProgressBar/Values.tsx?raw';
import semanticColorsSource from '../examples/ProgressBar/SemanticColors.tsx?raw';
import heightsSource from '../examples/ProgressBar/Heights.tsx?raw';
import budgetExampleSource from '../examples/ProgressBar/BudgetExample.tsx?raw';
import tracksSource from '../examples/ProgressBar/Tracks.tsx?raw';

const meta: Meta<ProgressBarProps> = {
  id: 'components-progressbar',
  title: 'Components/Feedback/ProgressBar',
  component: ProgressBar,
  parameters: {
    docs: {
      description: {
        component: [
          'Horizontal progress indicator showing completion percentage.',
          '',
          '### Accessibility',
          '- `accessibilityRole="progressbar"`',
          '- `accessibilityValue` with min/max/now',
          '- `accessibilityLabel` says what is measured; without it a screen reader reads only a percentage',
          '',
          '### Colors',
          '- Semantic: `primary`, `success`, `warning`, `error`',
          '- Custom: any hex color string',
          '',
          '### Common patterns',
          '- Budget usage (green → yellow → red)',
          '- Upload/download progress',
          '- Form completion',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    color: { control: 'select', options: ['primary', 'success', 'warning', 'error'] },
    height: { control: { type: 'number', min: 2, max: 20 } },
    accessibilityLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<ProgressBarProps>;

export const Playground: Story = {
  args: { value: 0.6, color: 'primary', height: 8 },
  render: (args) => <ProgressBarPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Values: Story = {
  name: 'Value Range',
  render: () => <ProgressBarValues />,
  parameters: { docs: { source: { code: valuesSource } } },
};

export const SemanticColors: Story = {
  name: 'Semantic Colors',
  render: () => <ProgressBarSemanticColors />,
  parameters: { docs: { source: { code: semanticColorsSource } } },
};

export const Heights: Story = {
  name: 'Different Heights',
  render: () => <ProgressBarHeights />,
  parameters: { docs: { source: { code: heightsSource } } },
};

export const BudgetExample: Story = {
  name: 'Budget Usage Pattern',
  render: () => <ProgressBarBudgetExample />,
  parameters: { docs: { source: { code: budgetExampleSource } } },
};

export const Tracks: Story = {
  name: 'Strong and soft track',
  parameters: {
    docs: {
      source: { code: tracksSource },
      description: {
        story:
          '`components.progressBar.track` chooses the look. A soft track is light, so a dot marks its end and the shape stays visible without color. `components.slider.track` takes the same values.',
      },
    },
  },
  render: () => <ProgressBarTracks />,
};
