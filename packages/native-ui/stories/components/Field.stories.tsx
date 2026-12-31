import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Field, type FieldProps } from '../../src/components/Field';
import { FieldPlayground } from '../examples/Field/Playground';
import { FieldCodeWithHint } from '../examples/Field/CodeWithHint';
import playgroundSource from '../examples/Field/Playground.tsx?raw';
import codeWithHintSource from '../examples/Field/CodeWithHint.tsx?raw';

const meta: Meta<FieldProps> = {
  title: 'Components/Field',
  tags: ['new'],
  component: Field,
  parameters: {
    docs: {
      description: {
        component: [
          'Label, hint and error around a control that has none of its own, such as `Slider`, `Stepper`, `PinInput`, `SegmentedControl` or a control of your app. `Input`, `Select` and the other fields already have the same parts built in, including `hint`.',
          '',
          '### Accessibility',
          '- Spread `controlProps` on the control. They carry the accessible name (label, "required" and the error) and the hint.',
          '- On iOS and Android the hint is read as an accessibility hint. In a browser the control points at the hint with `aria-describedby`.',
          '- The ids stay the same while the field is mounted and are passed as the second argument.',
          '',
          '### In a product',
          '[Settings](?path=/story/product-examples-settings--settings) labels its segmented controls with it.',
          '',
          '### Import',
          '```tsx',
          "import { Field } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    required: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<FieldProps>;

export const Playground: Story = {
  render: (args) => <FieldPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const CodeWithHint: Story = {
  name: 'Around a PinInput',
  render: () => <FieldCodeWithHint />,
  parameters: { docs: { source: { code: codeWithHintSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');

    await expect(field).toHaveAccessibleDescription('Try 111111, then 123456');
    await userEvent.type(field, '111111');
    await expect(canvas.getByRole('alert')).toHaveTextContent('This code is not correct');

    await userEvent.clear(field);
    await userEvent.type(field, '123456');
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
};
