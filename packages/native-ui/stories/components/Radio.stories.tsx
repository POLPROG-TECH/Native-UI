import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from '../../src/components/Radio';
import type { RadioProps } from '../../src/components/Radio';
import { RadioPlayground } from '../examples/Radio/Playground';
import { RadioStates } from '../examples/Radio/States';
import { RadioGroupExample } from '../examples/Radio/RadioGroup';
import { RadioWithoutLabel } from '../examples/Radio/WithoutLabel';
import playgroundSource from '../examples/Radio/Playground.tsx?raw';
import statesSource from '../examples/Radio/States.tsx?raw';
import radioGroupSource from '../examples/Radio/RadioGroup.tsx?raw';
import withoutLabelSource from '../examples/Radio/WithoutLabel.tsx?raw';

const meta: Meta<RadioProps> = {
  title: 'Components/Radio',
  component: Radio,
  parameters: {
    docs: {
      description: {
        component: [
          'Single-selection indicator. Use in a group where only one option can be selected.',
          '',
          '### Accessibility',
          '- `accessibilityRole="radio"`',
          '- Reports the selected and the disabled state',
          '- Put related radios in a view with `accessibilityRole="radiogroup"`',
          '',
          '### Design tokens',
          '- Selected: `colors.primary` fill',
          '- Unselected: `colors.controlBorder` ring',
          '- Size: 20px circle in a 44px high row',
          '',
          '### Note',
          'Radio is a controlled component - manage selected state in the parent. Use multiple Radio components in a group.',
          '',
          '### Import',
          '```tsx',
          "import { Radio } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    selected: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    onPress: { action: 'onPress' },
  },
};

export default meta;
type Story = StoryObj<RadioProps>;

export const Playground: Story = {
  args: { selected: false, label: 'Option A', disabled: false, onPress: fn() },
  render: (args) => <RadioPlayground key={String(args.selected)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const States: Story = {
  render: () => <RadioStates />,
  parameters: { docs: { source: { code: statesSource } } },
};

export const RadioGroup: Story = {
  name: 'Radio Group (Interactive)',
  render: () => <RadioGroupExample />,
  parameters: { docs: { source: { code: radioGroupSource } } },
};

export const WithoutLabel: Story = {
  name: 'Without Label (indicator only)',
  render: () => <RadioWithoutLabel />,
  parameters: { docs: { source: { code: withoutLabelSource } } },
};
