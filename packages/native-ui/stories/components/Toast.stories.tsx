import type { Meta, StoryObj } from '@storybook/react';
import { ToastPlayground } from '../examples/Toast/Playground';
import { ToastBasicToast } from '../examples/Toast/BasicToast';
import { ToastWithAction } from '../examples/Toast/WithAction';
import { ToastCustomDuration } from '../examples/Toast/CustomDuration';
import { ToastMultipleExamples } from '../examples/Toast/MultipleExamples';
import { ToastVariants } from '../examples/Toast/Variants';
import { ToastCustomIcon } from '../examples/Toast/CustomIcon';
import { ToastPositions } from '../examples/Toast/Positions';
import { ToastStacking } from '../examples/Toast/Stacking';
import { ToastExpanded } from '../examples/Toast/Expanded';
import { ToastPromiseResult } from '../examples/Toast/PromiseResult';
import { ToastUpdateInPlace } from '../examples/Toast/UpdateInPlace';
import { ToastWithDescription } from '../examples/Toast/WithDescription';
import playgroundSource from '../examples/Toast/Playground.tsx?raw';
import basicToastSource from '../examples/Toast/BasicToast.tsx?raw';
import withActionSource from '../examples/Toast/WithAction.tsx?raw';
import customDurationSource from '../examples/Toast/CustomDuration.tsx?raw';
import multipleExamplesSource from '../examples/Toast/MultipleExamples.tsx?raw';
import variantsSource from '../examples/Toast/Variants.tsx?raw';
import customIconSource from '../examples/Toast/CustomIcon.tsx?raw';
import positionsSource from '../examples/Toast/Positions.tsx?raw';
import stackingSource from '../examples/Toast/Stacking.tsx?raw';
import expandedSource from '../examples/Toast/Expanded.tsx?raw';
import promiseResultSource from '../examples/Toast/PromiseResult.tsx?raw';
import updateInPlaceSource from '../examples/Toast/UpdateInPlace.tsx?raw';
import withDescriptionSource from '../examples/Toast/WithDescription.tsx?raw';

const meta: Meta = {
  id: 'components-toast',
  title: 'Components/Feedback/Toast',
  /**
   * All roots share one store, so a generated page with every example would show
   * each message several times. `apps/storybook/docs/Toast.mdx` is written by hand.
   */
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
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

export const Stacking: StoryObj = {
  name: 'Stack of toasts',
  parameters: {
    docs: {
      source: { code: stackingSource },
      description: {
        story:
          'New toasts stand in front of older ones. The stack opens under the mouse, on a tap or with keyboard focus, and no toast leaves while the user reads. `maxVisible={1}` shows only the newest one, and an older one comes back if it still has time left.',
      },
    },
  },
  render: () => <ToastStacking />,
};

export const Expanded: StoryObj = {
  name: 'Always expanded',
  parameters: {
    docs: {
      source: { code: expandedSource },
      description: { story: '`expanded` on the root shows every toast in full from the start.' },
    },
  },
  render: () => <ToastExpanded />,
};

export const PromiseResult: StoryObj = {
  name: 'Promise (loading / success / error)',
  parameters: {
    docs: {
      source: { code: promiseResultSource },
      description: {
        story:
          '`promise()` shows a spinner until the work settles, then turns the same toast into the result. It returns the promise it was given.',
      },
    },
  },
  render: () => <ToastPromiseResult />,
};

export const UpdateInPlace: StoryObj = {
  name: 'Update in place',
  parameters: {
    docs: {
      source: { code: updateInPlaceSource },
      description: {
        story:
          'A toast shown again with the same `id` changes in place and gets its full time again, instead of piling up.',
      },
    },
  },
  render: () => <ToastUpdateInPlace />,
};

export const WithDescription: StoryObj = {
  name: 'Message with a description',
  parameters: {
    docs: {
      source: { code: withDescriptionSource },
      description: {
        story: '`description` adds a second line. Screen readers read both lines as one message.',
      },
    },
  },
  render: () => <ToastWithDescription />,
};
