import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn } from 'storybook/test';
import { Input } from '../../src/components/Input';
import type { InputProps } from '../../src/components/Input';
import { InputPlayground } from '../examples/Input/Playground';
import { InputWithLabel } from '../examples/Input/WithLabel';
import { InputRequired } from '../examples/Input/Required';
import { InputErrorState } from '../examples/Input/ErrorState';
import { InputDisabled } from '../examples/Input/Disabled';
import { InputKeyboardTypes } from '../examples/Input/KeyboardTypes';
import { InputControlled } from '../examples/Input/Controlled';
import { InputFormLayout } from '../examples/Input/FormLayout';
import playgroundSource from '../examples/Input/Playground.tsx?raw';
import withLabelSource from '../examples/Input/WithLabel.tsx?raw';
import requiredSource from '../examples/Input/Required.tsx?raw';
import errorStateSource from '../examples/Input/ErrorState.tsx?raw';
import disabledSource from '../examples/Input/Disabled.tsx?raw';
import keyboardTypesSource from '../examples/Input/KeyboardTypes.tsx?raw';
import controlledSource from '../examples/Input/Controlled.tsx?raw';
import formLayoutSource from '../examples/Input/FormLayout.tsx?raw';

const meta: Meta<InputProps> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    docs: {
      description: {
        component: [
          'Text input field with label, error state, and accessibility support. Extends all native `TextInputProps`.',
          '',
          '### States',
          '- **Default**: Neutral border',
          '- **Focused**: Primary color border',
          '- **Error**: Error color border + error message below',
          '- **Disabled**: Reduced opacity, not editable',
          '',
          '### Accessibility',
          '- Error messages use `accessibilityLiveRegion="polite"` for screen reader announcements',
          '- Required fields add `*` to the label',
          '- Inherits all TextInput accessibility props',
          '',
          '### Design tokens',
          '- Border radius: `borderRadius.lg` (18px)',
          '- Padding: 10px vertical, `spacing.md` (16px) horizontal',
          '- Typography: `body`',
          '- Error text: `bodySmall` in `colors.error`',
          '',
          '### Import',
          '```tsx',
          "import { Input } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Label displayed above input' },
    placeholder: { control: 'text' },
    error: { control: 'text', description: 'Error message below input' },
    required: { control: 'boolean', description: 'Adds * to label' },
    editable: {
      control: 'boolean',
      description: 'Whether input is editable (disabled when false)',
    },
    secureTextEntry: { control: 'boolean', description: 'Password masking' },
    keyboardType: {
      control: 'select',
      options: ['default', 'email-address', 'numeric', 'phone-pad', 'decimal-pad'],
    },
    onChangeText: { action: 'onChangeText' },
  },
};

export default meta;
type Story = StoryObj<InputProps>;

export const Playground: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    required: false,
    error: '',
    editable: true,
    onChangeText: fn(),
  },
  render: (args) => <InputPlayground key={String(args.value)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('you@example.com');
    await expect(input).toBeInTheDocument();
    await userEvent.clear(input);
    await userEvent.type(input, 'test@example.com');
    await expect(input).toHaveValue('test@example.com');
  },
};

export const WithLabel: Story = {
  name: 'With Label',
  render: () => <InputWithLabel />,
  parameters: { docs: { source: { code: withLabelSource } } },
};

export const Required: Story = {
  name: 'Required Field',
  render: () => <InputRequired />,
  parameters: { docs: { source: { code: requiredSource } } },
};

export const ErrorState: Story = {
  name: 'Error State',
  render: () => <InputErrorState />,
  parameters: { docs: { source: { code: errorStateSource } } },
};

export const Disabled: Story = {
  name: 'Disabled',
  render: () => <InputDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};

export const KeyboardTypes: Story = {
  name: 'Keyboard Types',
  render: () => <InputKeyboardTypes />,
  parameters: { docs: { source: { code: keyboardTypesSource } } },
};

export const Controlled: Story = {
  name: 'Controlled with Validation',
  render: () => <InputControlled />,
  parameters: { docs: { source: { code: controlledSource } } },
};

export const FormLayout: Story = {
  name: 'Form Layout',
  render: () => <InputFormLayout />,
  parameters: { docs: { source: { code: formLayoutSource } } },
};
