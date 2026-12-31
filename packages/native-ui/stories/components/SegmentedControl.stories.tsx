import type { Meta, StoryObj } from '@storybook/react';
import { SegmentedControl } from '../../src/components/SegmentedControl';
import type { SegmentedControlProps } from '../../src/components/SegmentedControl';
import { SegmentedControlPlayground } from '../examples/SegmentedControl/Playground';
import { SegmentedControlDisabled } from '../examples/SegmentedControl/Disabled';
import playgroundSource from '../examples/SegmentedControl/Playground.tsx?raw';
import disabledSource from '../examples/SegmentedControl/Disabled.tsx?raw';

const meta: Meta<SegmentedControlProps<string>> = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    docs: {
      description: {
        component: [
          'Single-choice segmented control: a track with equally sized segments, the selected one raised on a thumb.',
          '',
          '### Accessibility',
          '- Exposed as a `radiogroup`; each segment is a `radio` with `checked` / `selected` state.',
          '- Name the group with `accessibilityLabel`.',
          '',
          '### Theming',
          'Paddings, radii, thumb elevation and colors come from `components.segmentedControl` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { SegmentedControl } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<SegmentedControlProps<string>>;

export const Playground: Story = {
  render: () => <SegmentedControlPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Disabled: Story = {
  render: () => <SegmentedControlDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};
