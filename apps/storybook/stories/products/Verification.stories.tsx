import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { VerificationProduct } from '../../../example/src/products/verification/VerificationProduct';
import { ANSWERED, inPhone } from './shared/productStory';

const meta: Meta<typeof VerificationProduct> = {
  title: 'Product Examples/Verification',
  component: VerificationProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof VerificationProduct>;

export const Verification: Story = {};

export const WrongCode: Story = {
  name: 'Interaction · A wrong code, then the right one',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const code = () => canvas.getByRole('textbox', { name: /code/i });

    await userEvent.type(code(), '111111');
    await waitFor(() => expect(canvas.getByText(/not correct/)).toBeVisible(), ANSWERED);

    await userEvent.clear(code());
    await waitFor(() => expect(canvas.queryByText(/not correct/)).toBeNull());
    await userEvent.type(code(), '482915');
    await expect(await canvas.findByText('Number verified', {}, ANSWERED)).toBeVisible();
  },
};

export const NewCode: Story = {
  name: 'Interaction · A new code replaces the old one',
  args: { resendAfterMs: 1000 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const code = () => canvas.getByRole('textbox', { name: /code/i });

    await expect(canvas.queryByTestId('resend')).toBeNull();
    await userEvent.click(await canvas.findByTestId('resend', {}, ANSWERED));
    await userEvent.type(code(), '482915');
    await waitFor(() => expect(canvas.getByText(/not correct/)).toBeVisible(), ANSWERED);

    await userEvent.clear(code());
    await userEvent.type(code(), '730264');
    await expect(await canvas.findByText('Number verified', {}, ANSWERED)).toBeVisible();
  },
};
