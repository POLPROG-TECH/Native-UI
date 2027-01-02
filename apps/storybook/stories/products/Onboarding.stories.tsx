import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { OnboardingProduct } from '../../../example/src/products/onboarding/OnboardingProduct';
import { ANSWERED, inPhone, pressAgain } from './shared/productStory';

const meta: Meta<typeof OnboardingProduct> = {
  title: 'Product Examples/Onboarding',
  component: OnboardingProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof OnboardingProduct>;

export const Onboarding: Story = {};

export const Finished: Story = {
  name: 'Interaction · From the first page to the last',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = () => canvas.getByTestId('next');

    await userEvent.click(next());
    await expect(await canvas.findByTestId('interests-left', {}, ANSWERED)).toHaveTextContent(
      '3 to go',
    );
    await expect(next()).toBeDisabled();

    for (const name of ['Travel', 'Books', 'Plants']) {
      await userEvent.click(canvas.getByText(name));
    }

    await waitFor(() => expect(next()).toBeEnabled());
    await pressAgain(next());

    const teal = await canvas.findByRole('radio', { name: 'Teal' }, ANSWERED);

    await userEvent.click(teal);
    await expect(teal).toBeChecked();
    await pressAgain(next());
    await waitFor(() => expect(canvas.getByText('You are all set')).toBeVisible(), ANSWERED);
    await expect(canvas.getByText('Teal')).toBeVisible();
  },
};
