import type { Meta, StoryObj } from '@storybook/react';
import { ToastPlayground } from '../examples/Toast/Playground';
import { ToastBasicToast } from '../examples/Toast/BasicToast';
import { ToastWithAction } from '../examples/Toast/WithAction';
import { ToastCustomDuration } from '../examples/Toast/CustomDuration';
import { ToastMultipleExamples } from '../examples/Toast/MultipleExamples';
import { ToastVariants } from '../examples/Toast/Variants';
import { ToastCustomIcon } from '../examples/Toast/CustomIcon';
import { ToastPositions } from '../examples/Toast/Positions';
import playgroundSource from '../examples/Toast/Playground.tsx?raw';
import basicToastSource from '../examples/Toast/BasicToast.tsx?raw';
import withActionSource from '../examples/Toast/WithAction.tsx?raw';
import customDurationSource from '../examples/Toast/CustomDuration.tsx?raw';
import multipleExamplesSource from '../examples/Toast/MultipleExamples.tsx?raw';
import variantsSource from '../examples/Toast/Variants.tsx?raw';
import customIconSource from '../examples/Toast/CustomIcon.tsx?raw';
import positionsSource from '../examples/Toast/Positions.tsx?raw';

const meta: Meta = {
  title: 'Components/Toast',
  /**
   * All roots share one store, so a docs page with every example would show
   * each message several times.
   */
  tags: ['!autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Non-blocking notification anchored to the nearest positioned ancestor. Uses an imperative API via `useToast()`.',
          '',
          '### Setup',
          'Render `<Toast />` once at the app root, inside `NativeUIProvider`. Then call `show()` from any component.',
          '',
          '### Config',
          '| Prop | Type | Default | Description |',
          '|---|---|---|---|',
          '| `message` | `string` | required | Toast text |',
          '| `actionLabel` | `string` | - | Action button text |',
          '| `onAction` | `() => void` | - | Action callback |',
          '| `duration` | `number` | `3000` | Auto-dismiss ms |',
          '| `variant` | `"success" \\| "warning" \\| "error" \\| "info"` | `"default"` | Semantic accent |',
          '| `position` | `"top" \\| "bottom"` | `"bottom"` | Per-call placement |',
          '',
          '### Storybook note',
          "Each story wraps the toast in a bounded, `position: relative` stage because Storybook's iframe doesn't provide the full-screen positioning context that a real app does.",
          '',
          '### Import',
          '```tsx',
          "import { Toast, useToast } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  render: () => <ToastPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const BasicToast: StoryObj = {
  name: 'Basic Toast',
  render: () => <ToastBasicToast />,
  parameters: { docs: { source: { code: basicToastSource } } },
};

export const WithAction: StoryObj = {
  name: 'With Action',
  render: () => <ToastWithAction />,
  parameters: { docs: { source: { code: withActionSource } } },
};

export const CustomDuration: StoryObj = {
  name: 'Custom Duration',
  render: () => <ToastCustomDuration />,
  parameters: { docs: { source: { code: customDurationSource } } },
};

export const MultipleExamples: StoryObj = {
  name: 'All Patterns',
  render: () => <ToastMultipleExamples />,
  parameters: { docs: { source: { code: multipleExamplesSource } } },
};

export const Variants: StoryObj = {
  name: 'Variants (success / warning / error / info)',
  parameters: {
    docs: {
      source: { code: variantsSource },
      description: {
        story:
          'Pass `variant` on `show()` to pick a semantic accent color and a default glyph (check, warning, cross or info). The default variant renders without an icon.',
      },
    },
  },
  render: () => <ToastVariants />,
};

export const CustomIcon: StoryObj = {
  name: 'Custom icon (brand / emoji)',
  render: () => <ToastCustomIcon />,
  parameters: { docs: { source: { code: customIconSource } } },
};

export const Positions: StoryObj = {
  name: 'Positions (top / bottom)',
  parameters: {
    docs: {
      source: { code: positionsSource },
      description: {
        story:
          'Per-call `position` on `show()` overrides the root `<Toast defaultPosition="…" />`. Defaults to `bottom` to match the platform snackbar pattern.',
      },
    },
  },
  render: () => <ToastPositions />,
};
