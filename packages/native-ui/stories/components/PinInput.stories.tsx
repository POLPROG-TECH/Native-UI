import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { PinInput, type PinInputProps } from '../../src/components/PinInput';
import { PinInputPlayground } from '../examples/PinInput/Playground';
import { PinInputSecure } from '../examples/PinInput/Secure';
import { PinInputInvalid } from '../examples/PinInput/Invalid';
import { PinInputDisabled } from '../examples/PinInput/Disabled';
import playgroundSource from '../examples/PinInput/Playground.tsx?raw';
import secureSource from '../examples/PinInput/Secure.tsx?raw';
import invalidSource from '../examples/PinInput/Invalid.tsx?raw';
import disabledSource from '../examples/PinInput/Disabled.tsx?raw';

const meta: Meta<PinInputProps> = {
  title: 'Components/PinInput',
  component: PinInput,
  parameters: {
    docs: {
      description: {
        component: [
          'Fixed-length numeric code entry (one-time code or PIN) drawn as separate cells. A single transparent text field sits over the cells, so paste, SMS autofill and the hardware keyboard work as for any text field.',
          '',
          '### Accessibility',
          '- Announced as one text field named by `accessibilityLabel` (required); the cells are decorative.',
          '- Progress is spoken as its value ("3 of 6 digits entered", from `labels.pinProgress`).',
          '- `invalid` changes the border color only: pair it with a visible error text such as `FieldError`.',
          '',
          '### Autofill',
          'By default the system offers the code from an SMS. For a PIN the user knows by heart set `purpose="pin"`: nothing is suggested, filled in or saved. `secure` only hides the digits and can be combined with both.',
          '',
          '### Theming',
          'Cell size, radius, gap and the default length come from `components.pinInput` and can be overridden in `NativeUIProvider`.',
          '',
          '### In a product',
          '[Verification](?path=/story/product-examples-verification--verification) handles a wrong code, a correction and a new code.',
          '',
          '### Import',
          '```tsx',
          "import { PinInput } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<PinInputProps>;

export const Playground: Story = {
  render: () => <PinInputPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByLabelText('Verification code'), '4821');

    await expect(canvas.getByText('Code complete')).toBeVisible();
  },
};

export const Secure: Story = {
  render: () => <PinInputSecure />,
  parameters: { docs: { source: { code: secureSource } } },
};

export const Invalid: Story = {
  render: () => <PinInputInvalid />,
  parameters: { docs: { source: { code: invalidSource } } },
};

export const Disabled: Story = {
  render: () => <PinInputDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};
