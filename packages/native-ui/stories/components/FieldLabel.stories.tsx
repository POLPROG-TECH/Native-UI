import type { Meta, StoryObj } from '@storybook/react';
import { FieldLabel } from '../../src/components/FieldLabel';
import type { FieldLabelProps } from '../../src/components/FieldLabel';
import { FieldLabelDefault } from '../examples/FieldLabel/Default';
import { FieldLabelRequired } from '../examples/FieldLabel/Required';
import defaultSource from '../examples/FieldLabel/Default.tsx?raw';
import requiredSource from '../examples/FieldLabel/Required.tsx?raw';

const meta: Meta<FieldLabelProps> = {
  id: 'components-fieldlabel',
  title: 'Components/Text fields/FieldLabel',
  component: FieldLabel,
  parameters: {
    docs: {
      description: {
        component: [
          'The uppercase label above a form field. `Input`, `TextArea`, `Select` and the other fields render it for you from their `label` prop, and `Field` does it for any other control. Use it on its own only when you build a field from parts.',
          '',
          '### Accessibility',
          '- With `required` it shows a `*`, and screen readers hear the word from `labels.required` instead of an asterisk.',
          '- It is plain text, so it does not name the control by itself. Give it a `nativeID` and point to it with `aria-labelledby`, or pass the control an `accessibilityLabel`.',
          '',
          '### Theming',
          'The color is `colors.textSecondary`, the gap and the letter spacing come from `components.fieldLabel`.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    required: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<FieldLabelProps>;

export const Default: Story = {
  args: { label: 'Email address' },
  render: (args) => <FieldLabelDefault {...args} />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const Required: Story = {
  args: { label: 'Password', required: true },
  render: (args) => <FieldLabelRequired {...args} />,
  parameters: { docs: { source: { code: requiredSource } } },
};
