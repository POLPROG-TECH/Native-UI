import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { NumberInput, type NumberInputProps } from '../../src/components/NumberInput';
import { NumberInputPlayground } from '../examples/NumberInput/Playground';
import { NumberInputLocales } from '../examples/NumberInput/Locales';
import { NumberInputMoney } from '../examples/NumberInput/Money';
import playgroundSource from '../examples/NumberInput/Playground.tsx?raw';
import localesSource from '../examples/NumberInput/Locales.tsx?raw';
import moneySource from '../examples/NumberInput/Money.tsx?raw';

const meta: Meta<NumberInputProps> = {
  title: 'Components/NumberInput',
  tags: ['new'],
  component: NumberInput,
  parameters: {
    docs: {
      description: {
        component: [
          'Text field for a number or an amount. It reads and writes numbers the way the locale does and reports them as exact decimal strings.',
          '',
          '### Behavior',
          '- `value` is a decimal string such as `"1234.5"`, `null` when the field is empty, or `INVALID_NUMBER` when the text is not an acceptable number.',
          '- `onChange` is called while typing, so a Save button never works with an old number.',
          '- The text is formatted when the field is left. Digits are not grouped while it has focus, so deleting one does not break a group.',
          '- Text with anything that is not part of a number is an error. "12 kg" is not 12.',
          '- Too many decimal places are an error too: nothing is rounded or clamped.',
          '',
          '### Money',
          'Keep amounts in the smallest unit of the currency. `decimalToMinorUnits` and `minorUnitsToDecimal` convert them exactly, and `formatDecimal` writes them for a locale.',
          '',
          '### Accessibility',
          'The messages come from `labels.numberInvalid`, `numberTooSmall`, `numberTooLarge` and `numberTooPrecise`. They are part of the accessible name and appear after the field is left.',
          '',
          '### In a product',
          '[Expenses](?path=/story/product-examples-expenses--expenses) keeps an exact total.',
          '',
          '### Import',
          '```tsx',
          "import { NumberInput, INVALID_NUMBER } from '@polprog/native-ui';",
          "import type { NumberInputValue } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    min: { control: 'text' },
    max: { control: 'text' },
    locale: { control: 'select', options: ['pl-PL', 'de-DE', 'en-US', 'de-CH', 'en-IN'] },
    minFractionDigits: { control: { type: 'number', min: 0, max: 4 } },
    maxFractionDigits: { control: { type: 'number', min: 0, max: 4 } },
    required: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<NumberInputProps>;

export const Playground: Story = {
  /* The checks below type and read numbers written the American way. */
  globals: { locale: 'en' },
  render: (args) => <NumberInputPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');

    await userEvent.clear(field);
    await userEvent.type(field, '12 kg');
    await userEvent.tab();
    await expect(canvas.getByText('Value: not a number')).toBeVisible();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a number');

    await userEvent.clear(field);
    await userEvent.type(field, '9876.5');
    await userEvent.tab();
    await expect(field).toHaveValue('9,876.50');
    await expect(canvas.getByText('Value: 9876.5')).toBeVisible();
  },
};

export const Locales: Story = {
  name: 'One Value in Four Locales',
  render: () => <NumberInputLocales />,
  parameters: { docs: { source: { code: localesSource } } },
};

export const Money: Story = {
  name: 'Money in Minor Units',
  render: () => <NumberInputMoney />,
  parameters: { docs: { source: { code: moneySource } } },
};
