import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { PaymentProduct } from '../../../example/src/products/payment/PaymentProduct';
import { STORY_LOCALE } from '../../shared/languages';
import { ANSWERED, findDialog, inPhone, screenOf } from './shared/productStory';

const meta: Meta<typeof PaymentProduct> = {
  title: 'Product Examples/Payment',
  component: PaymentProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  /* The checks read amounts in English. */
  globals: { locale: STORY_LOCALE.en },
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof PaymentProduct>;

const REVIEW = 'Check the payment';

export const Payment: Story = {};

export const Paid: Story = {
  name: 'Interaction · Type an amount and pay',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const press = (key: string) => userEvent.click(canvas.getByTestId(`pad-${key}`));

    await expect(canvas.getByTestId('continue')).toBeDisabled();

    for (const key of ['4', '8', '.', '5']) {
      await press(key);
    }

    await expect(canvas.getByLabelText('Amount, 48.50 PLN')).toBeVisible();
    await userEvent.click(canvas.getByTestId('continue'));

    const sheet = await findDialog(canvasElement, REVIEW);

    await userEvent.click(sheet.getByTestId('pay'));
    await expect(await canvas.findByTestId('sent', {}, ANSWERED)).toHaveTextContent(
      '48.50 PLN sent',
    );
  },
};

export const TooMuch: Story = {
  name: 'Interaction · More than the account holds',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const key of ['9', '0', '0']) {
      await userEvent.click(canvas.getByTestId(`pad-${key}`));
    }

    await expect(canvas.getByTestId('balance')).toHaveTextContent('Only 842.60 PLN on Daily');
    await expect(canvas.getByTestId('continue')).toBeDisabled();

    await userEvent.click(canvas.getByTestId('pad-erase'));
    await expect(canvas.getByTestId('continue')).toBeEnabled();
  },
};

export const OtherPerson: Story = {
  name: 'Interaction · Send to somebody else',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Change' }));
    await userEvent.click(
      await screenOf(canvasElement).findByRole('menuitemcheckbox', { name: 'Grace Lis' }, ANSWERED),
    );
    await waitFor(() => expect(canvas.getByText('Grace Lis')).toBeVisible(), ANSWERED);
  },
};
