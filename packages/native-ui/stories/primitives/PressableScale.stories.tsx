import type { Meta, StoryObj } from '@storybook/react';
import { PressableScale } from '../../src/primitives/PressableScale';
import type { PressableScaleProps } from '../../src/primitives/PressableScale';
import { PressableScalePlayground } from '../examples/PressableScale/Playground';
import { PressableScaleScaleValues } from '../examples/PressableScale/ScaleValues';
import { PressableScaleCustomContent } from '../examples/PressableScale/CustomContent';
import { PressableScaleRespectReduceAnimations } from '../examples/PressableScale/RespectReduceAnimations';
import playgroundSource from '../examples/PressableScale/Playground.tsx?raw';
import scaleValuesSource from '../examples/PressableScale/ScaleValues.tsx?raw';
import customContentSource from '../examples/PressableScale/CustomContent.tsx?raw';
import respectReduceAnimationsSource from '../examples/PressableScale/RespectReduceAnimations.tsx?raw';

const meta: Meta<PressableScaleProps> = {
  title: 'Primitives/PressableScale',
  component: PressableScale,
  parameters: {
    docs: {
      description: {
        component: [
          'Pressable wrapper with spring scale animation on press. Used internally by Button, Card, IconButton, and other interactive components.',
          '',
          '### Behavior',
          '- Scales down on press (default: 0.97)',
          '- Spring animation for natural feel',
          '- Respects `reduceAnimations` theme setting',
          '- Includes haptic feedback (when configured)',
          '',
          '### When to use',
          '- For custom interactive elements that need press feedback',
          '- As the base for building new pressable components',
          '',
          '### When NOT to use',
          '- For standard buttons → use `Button`',
          '- For icon-only buttons → use `IconButton`',
          '- For pressable cards → use `Card` with `onPress`',
          '',
          '### Import',
          '```tsx',
          "import { PressableScale } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    scaleTo: {
      control: { type: 'number', min: 0.8, max: 1, step: 0.01 },
      description: 'Scale factor when pressed (0.8-1.0)',
    },
    disabled: { control: 'boolean' },
    onPress: { action: 'pressed' },
  },
};

export default meta;
type Story = StoryObj<PressableScaleProps>;

export const Playground: Story = {
  args: {
    scaleTo: 0.97,
    disabled: false,
  },
  render: (args) => <PressableScalePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const ScaleValues: Story = {
  name: 'Different Scale Values',
  render: () => <PressableScaleScaleValues />,
  parameters: { docs: { source: { code: scaleValuesSource } } },
};

export const CustomContent: Story = {
  name: 'Custom Pressable Content',
  render: () => <PressableScaleCustomContent />,
  parameters: { docs: { source: { code: customContentSource } } },
};

export const RespectReduceAnimations: Story = {
  name: 'respectReduceAnimations (opt-out)',
  parameters: {
    docs: {
      source: { code: respectReduceAnimationsSource },
      description: {
        story: [
          "`respectReduceAnimations` is `true` by default - when `theme.reduceAnimations` is enabled the spring collapses to an instant no-op so users with reduce-motion preferences don't get visible scaling.",
          '',
          'Set `respectReduceAnimations={false}` for cases where the scale is critical affordance (e.g. the only visual press feedback on an icon-only control). Prefer the default for everything else.',
        ].join('\n'),
      },
    },
  },
  render: () => <PressableScaleRespectReduceAnimations />,
};
