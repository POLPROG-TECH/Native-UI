import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { FormStatePlayground } from '../examples/FormState/Playground';
import { FormStateSharedFields } from '../examples/FormState/SharedFields';
import { FormStateDynamicRows } from '../examples/FormState/DynamicRows';
import { FormStateWithZod } from '../examples/FormState/WithZod';
import { FormStateWithReactHookForm } from '../examples/FormState/WithReactHookForm';
import playgroundSource from '../examples/FormState/Playground.tsx?raw';
import sharedFieldsSource from '../examples/FormState/SharedFields.tsx?raw';
import dynamicRowsSource from '../examples/FormState/DynamicRows.tsx?raw';
import withZodSource from '../examples/FormState/WithZod.tsx?raw';
import withReactHookFormSource from '../examples/FormState/WithReactHookForm.tsx?raw';

const meta: Meta = {
  title: 'Modules/Forms',
  tags: ['new'],
  parameters: {
    docs: {
      description: {
        component: [
          '`useForm` holds the values, errors and submit state of a form. It has its own entry point, so apps that do not use it do not load it.',
          '',
          '### Behavior',
          '- A field shows its error after the user leaves it, and every field does after a submit. The first invalid field takes the focus.',
          '- A second press while submitting is ignored. After a failure the values stay and submit works again.',
          '- `asyncValidators` start after a pause in typing. A late answer to an older value is dropped, also after a reset or unmount.',
          '- `textInputProps`, `numberInputProps`, `valueProps`, `switchProps` and `checkboxProps` connect a field with a control.',
          '',
          '### Optional libraries',
          '- `schemaValidator` accepts any Standard Schema, for example from Zod: `npm install zod`',
          '- `fromController` connects React Hook Form: `npm install react-hook-form`',
          '',
          'The package depends on neither.',
          '',
          '### In a product',
          '[Expenses](?path=/story/product-examples-expenses--expenses) and [Profile](?path=/story/product-examples-profile--profile) are complete forms.',
          '',
          '### Import',
          '```tsx',
          "import { useForm, textInputProps } from '@polprog/native-ui/forms';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;

const VALID_PASSWORD = 'correct horse';

export const Playground: StoryObj<{ onSubmit: () => void }> = {
  name: 'Async Check and Submit',
  globals: { locale: 'en' },
  args: { onSubmit: fn() },
  render: (args) => <FormStatePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const submit = canvas.getByRole('button', { name: 'Create account' });

    await userEvent.click(submit);
    await waitFor(() => expect(canvas.getByRole('textbox', { name: /handle/i })).toHaveFocus());

    await userEvent.type(canvas.getByRole('textbox', { name: /handle/i }), 'ada');
    await waitFor(() => expect(canvas.getByText('This handle is taken')).toBeVisible());

    await userEvent.type(canvas.getByRole('textbox', { name: /handle/i }), 'lovelace');
    await userEvent.type(
      canvas.getByLabelText(/^password/i, { selector: 'input' }),
      VALID_PASSWORD,
    );
    await userEvent.click(submit);
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1), { timeout: 4000 });
    await expect(args.onSubmit).toHaveBeenCalledWith({
      handle: 'adalovelace',
      password: VALID_PASSWORD,
    });
  },
};

export const SharedFields: StoryObj = {
  name: 'Fields in Separate Components',
  render: () => <FormStateSharedFields />,
  parameters: { docs: { source: { code: sharedFieldsSource } } },
};

export const DynamicRows: StoryObj = {
  name: 'Rows Added by the User',
  render: () => <FormStateDynamicRows />,
  parameters: { docs: { source: { code: dynamicRowsSource } } },
};

export const WithZod: StoryObj = {
  name: 'With Zod',
  render: () => <FormStateWithZod />,
  parameters: { docs: { source: { code: withZodSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole('textbox', { name: /email/i }), 'ada@example.com');
    await userEvent.type(
      canvas.getByLabelText(/^password/i, { selector: 'input' }),
      VALID_PASSWORD,
    );
    await userEvent.type(
      canvas.getByLabelText(/^repeat password/i, { selector: 'input' }),
      'something else',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Register' }));
    await waitFor(() => expect(canvas.getByText('The passwords differ')).toBeVisible());
  },
};

export const WithReactHookForm: StoryObj = {
  name: 'With React Hook Form',
  render: () => <FormStateWithReactHookForm />,
  parameters: { docs: { source: { code: withReactHookFormSource } } },
};
