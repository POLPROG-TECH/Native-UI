import type { Meta, StoryObj } from '@storybook/react';
import { FieldHint, type FieldHintProps } from '../../src/components/FieldHint';
import { FieldHintDefault } from '../examples/FieldHint/Default';
import defaultSource from '../examples/FieldHint/Default.tsx?raw';

const meta: Meta<FieldHintProps> = {
  title: 'Components/FieldHint',
  tags: ['new'],
  component: FieldHint,
  parameters: {
    docs: {
      description: {
        component: [
          'Help text below a form field. `Input`, `TextArea`, `Select`, `MultiSelect`, `NumberInput` and the date fields render it for you from their `hint` prop, and `Field` does it for any other control. Use it on its own only when you build a field from parts.',
          '',
          '### Import',
          '```tsx',
          "import { FieldHint } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: { hint: { control: 'text' } },
};

export default meta;
type Story = StoryObj<FieldHintProps>;

export const Default: Story = {
  render: (args) => <FieldHintDefault {...args} />,
  parameters: { docs: { source: { code: defaultSource } } },
};
