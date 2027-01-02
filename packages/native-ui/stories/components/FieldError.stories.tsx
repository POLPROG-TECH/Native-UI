import type { Meta, StoryObj } from '@storybook/react';
import { FieldError } from '../../src/components/FieldError';
import type { FieldErrorProps } from '../../src/components/FieldError';
import { FieldErrorDefault } from '../examples/FieldError/Default';
import defaultSource from '../examples/FieldError/Default.tsx?raw';

const meta: Meta<FieldErrorProps> = {
  id: 'components-fielderror',
  title: 'Components/Text fields/FieldError',
  component: FieldError,
  parameters: {
    docs: {
      description: {
        component: [
          'The error message below a form field. `Input`, `TextArea`, `Select` and the other fields render it for you from their `error` prop, and `Field` does it for any other control. Use it on its own only when you build a field from parts.',
          '',
          '### Accessibility',
          '- It is an `alert` with a polite live region, so a screen reader reads the error when it appears and does not interrupt itself.',
          '- Say how to fix the problem, not only that there is one. The color is never the only sign.',
          '',
          '### Theming',
          'The color is `colors.errorText`, the gap and the shift on arrival come from `components.fieldError`.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    error: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<FieldErrorProps>;

export const Default: Story = {
  args: { error: 'This field is required.' },
  render: (args) => <FieldErrorDefault {...args} />,
  parameters: { docs: { source: { code: defaultSource } } },
};
