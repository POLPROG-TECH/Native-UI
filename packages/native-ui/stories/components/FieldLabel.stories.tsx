import type { Meta, StoryObj } from '@storybook/react';
import { FieldLabel } from '../../src/components/FieldLabel';
import type { FieldLabelProps } from '../../src/components/FieldLabel';
import { FieldLabelDefault } from '../examples/FieldLabel/Default';
import { FieldLabelRequired } from '../examples/FieldLabel/Required';
import defaultSource from '../examples/FieldLabel/Default.tsx?raw';
import requiredSource from '../examples/FieldLabel/Required.tsx?raw';

const meta: Meta<FieldLabelProps> = {
  title: 'Components/FieldLabel',
  component: FieldLabel,
  parameters: {
    docs: {
      description: {
        component:
          '## FieldLabel\n\nShared uppercase label used above form fields (Input, TextArea, Select).',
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
