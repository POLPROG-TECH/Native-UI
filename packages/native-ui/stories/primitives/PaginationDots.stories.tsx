import type { Meta, StoryObj } from '@storybook/react';
import { PaginationDots } from '../../src/primitives/PaginationDots';
import type { PaginationDotsProps } from '../../src/primitives/PaginationDots';
import { PaginationDotsPlayground } from '../examples/PaginationDots/Playground';
import { PaginationDotsProgressStates } from '../examples/PaginationDots/ProgressStates';
import { PaginationDotsCustomSizes } from '../examples/PaginationDots/CustomSizes';
import { PaginationDotsCustomColors } from '../examples/PaginationDots/CustomColors';
import { PaginationDotsInteractiveStepper } from '../examples/PaginationDots/InteractiveStepper';
import playgroundSource from '../examples/PaginationDots/Playground.tsx?raw';
import progressStatesSource from '../examples/PaginationDots/ProgressStates.tsx?raw';
import customSizesSource from '../examples/PaginationDots/CustomSizes.tsx?raw';
import customColorsSource from '../examples/PaginationDots/CustomColors.tsx?raw';
import interactiveStepperSource from '../examples/PaginationDots/InteractiveStepper.tsx?raw';

const meta: Meta<PaginationDotsProps> = {
  title: 'Primitives/PaginationDots',
  component: PaginationDots,
  parameters: {
    docs: {
      description: {
        component: [
          'Row of dots representing discrete steps or pages. The active dot expands and uses the accent color; inactive dots stay compact. Common carousel / onboarding pattern.',
          '',
          '### Behavior',
          '- Animates the active-dot width + color when `animated` is true (default).',
          '- Honors `theme.reduceAnimations` automatically.',
          '- Purely presentational - pair with a stepper/swiper for interaction.',
          '',
          '### Import',
          '```tsx',
          "import { PaginationDots } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    count: { control: { type: 'number', min: 2, max: 12, step: 1 } },
    current: { control: { type: 'number', min: 0, max: 11, step: 1 } },
    dotWidth: { control: { type: 'number', min: 4, max: 16, step: 1 } },
    activeWidth: { control: { type: 'number', min: 8, max: 40, step: 1 } },
    height: { control: { type: 'number', min: 4, max: 16, step: 1 } },
    gap: { control: { type: 'number', min: 0, max: 20, step: 1 } },
    animated: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<PaginationDotsProps>;

export const Playground: Story = {
  args: {
    count: 5,
    current: 1,
    dotWidth: 5,
    activeWidth: 16,
    height: 5,
    gap: 6,
    animated: true,
  },
  render: (args) => <PaginationDotsPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const ProgressStates: Story = {
  name: 'All Progress States',
  render: () => <PaginationDotsProgressStates />,
  parameters: { docs: { source: { code: progressStatesSource } } },
};

export const CustomSizes: Story = {
  name: 'Size Variants',
  render: () => <PaginationDotsCustomSizes />,
  parameters: { docs: { source: { code: customSizesSource } } },
};

export const CustomColors: Story = {
  name: 'Custom Colors',
  render: () => <PaginationDotsCustomColors />,
  parameters: { docs: { source: { code: customColorsSource } } },
};

export const InteractiveStepper: Story = {
  name: 'Interactive Stepper',
  render: () => <PaginationDotsInteractiveStepper />,
  parameters: { docs: { source: { code: interactiveStepperSource } } },
};
