import type { Meta, StoryObj } from '@storybook/react';
import { ConfettiOverlay } from '../../src/components/ConfettiOverlay';
import type { ConfettiOverlayProps } from '../../src/components/ConfettiOverlay';
import { ConfettiOverlayPlayground } from '../examples/ConfettiOverlay/Playground';
import { ConfettiOverlayCustomPalette } from '../examples/ConfettiOverlay/CustomPalette';
import { ConfettiOverlayDense } from '../examples/ConfettiOverlay/Dense';
import playgroundSource from '../examples/ConfettiOverlay/Playground.tsx?raw';
import customPaletteSource from '../examples/ConfettiOverlay/CustomPalette.tsx?raw';
import denseSource from '../examples/ConfettiOverlay/Dense.tsx?raw';

const meta: Meta<ConfettiOverlayProps> = {
  title: 'Components/ConfettiOverlay',
  component: ConfettiOverlay,
  parameters: {
    docs: {
      description: {
        component: [
          'Celebratory confetti burst rendered as an absolute-positioned, non-interactive overlay. Triggered by a `false → true` transition of the `visible` prop; auto-hides after `duration` ms and invokes `onComplete`.',
          '',
          '### Behavior',
          '- Honors `theme.reduceAnimations` by default - no burst renders when reduce-motion is on. Pass `forceAnimation` to override (use sparingly).',
          '- `pointerEvents: none` on the root, so it never intercepts touches.',
          '- Palette is swappable via `colors`; pieces are round-robined.',
          '',
          '### When to use',
          '- Goal completed, streak reached, survey submitted, subscription activated.',
          '- Keep usage rare - confetti is a reward signal, not decoration.',
          '',
          '### Import',
          '```tsx',
          "import { ConfettiOverlay } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    visible: { control: 'boolean' },
    particleCount: { control: { type: 'number', min: 10, max: 120, step: 5 } },
    duration: { control: { type: 'number', min: 500, max: 8000, step: 250 } },
    forceAnimation: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<ConfettiOverlayProps>;

export const Playground: Story = {
  args: {
    visible: false,
    particleCount: 40,
    duration: 3000,
    forceAnimation: false,
  },
  render: (args) => <ConfettiOverlayPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const CustomPalette: Story = {
  name: 'Custom Palette',
  render: () => <ConfettiOverlayCustomPalette />,
  parameters: { docs: { source: { code: customPaletteSource } } },
};

export const Dense: Story = {
  name: 'Dense Burst',
  render: () => <ConfettiOverlayDense />,
  parameters: { docs: { source: { code: denseSource } } },
};
