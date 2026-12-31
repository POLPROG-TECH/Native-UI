import type { Meta, StoryObj } from '@storybook/react';
import { MarqueeText } from '../../src/primitives/MarqueeText';
import type { MarqueeTextProps } from '../../src/primitives/MarqueeText';
import { MarqueeTextPlayground } from '../examples/MarqueeText/Playground';
import { MarqueeTextFitsVsOverflows } from '../examples/MarqueeText/FitsVsOverflows';
import { MarqueeTextSpeedVariants } from '../examples/MarqueeText/SpeedVariants';
import playgroundSource from '../examples/MarqueeText/Playground.tsx?raw';
import fitsVsOverflowsSource from '../examples/MarqueeText/FitsVsOverflows.tsx?raw';
import speedVariantsSource from '../examples/MarqueeText/SpeedVariants.tsx?raw';

const meta: Meta<MarqueeTextProps> = {
  title: 'Primitives/MarqueeText',
  component: MarqueeText,
  parameters: {
    docs: {
      description: {
        component: [
          'Single-line text that auto-scrolls horizontally when its content overflows the container. Renders as a static, truncated `Text` when the content fits or when `theme.reduceAnimations` is enabled - falling back gracefully is part of the design.',
          '',
          '### When to use',
          '- Long titles inside fixed-width cards (activity feeds, chips, list headers).',
          '- Places where truncation (`…`) hides information the user needs.',
          '',
          '### Behavior',
          '- Measures the intrinsic text width in a hidden off-screen layer.',
          '- Scrolls only when `intrinsicWidth > containerWidth` (with `overflowTolerance`).',
          '- Pauses `pauseDuration` ms between cycles; scroll speed is `speed` px/s.',
          '',
          '### Import',
          '```tsx',
          "import { MarqueeText } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    text: { control: 'text' },
    speed: { control: { type: 'number', min: 10, max: 120, step: 5 } },
    pauseDuration: { control: { type: 'number', min: 0, max: 6000, step: 250 } },
    gap: { control: { type: 'number', min: 0, max: 200, step: 4 } },
  },
};

export default meta;
type Story = StoryObj<MarqueeTextProps>;

export const Playground: Story = {
  args: {
    text: 'This is a fairly long title that will scroll horizontally inside the fixed-width frame',
    speed: 30,
    pauseDuration: 2000,
    gap: 40,
  },
  render: (args) => <MarqueeTextPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const FitsVsOverflows: Story = {
  name: 'Fits vs Overflows',
  render: () => <MarqueeTextFitsVsOverflows />,
  parameters: { docs: { source: { code: fitsVsOverflowsSource } } },
};

export const SpeedVariants: Story = {
  name: 'Speed Variants',
  render: () => <MarqueeTextSpeedVariants />,
  parameters: { docs: { source: { code: speedVariantsSource } } },
};
