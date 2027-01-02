import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ProfileProduct } from '../../../example/src/products/profile/ProfileProduct';
import { STORY_LOCALE } from '../../shared/languages';
import { ANSWERED, inPhone, screenOf } from './shared/productStory';

const meta: Meta<typeof ProfileProduct> = {
  title: 'Product Examples/Profile',
  component: ProfileProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  globals: { locale: STORY_LOCALE.en },
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof ProfileProduct>;

export const Profile: Story = {};

export const EditProfile: Story = {
  name: 'Interaction · A taken handle, then a saved profile',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = () => canvas.getByRole('textbox', { name: /handle/i });

    await userEvent.click(await canvas.findByTestId('profile-edit', {}, ANSWERED));
    await userEvent.clear(handle());
    await userEvent.type(handle(), 'grace');
    await waitFor(() => expect(canvas.getByText('This handle is taken')).toBeVisible(), ANSWERED);

    await userEvent.type(handle(), '.nowak');
    await userEvent.clear(canvas.getByRole('textbox', { name: /rate/i }));
    await userEvent.type(canvas.getByRole('textbox', { name: /rate/i }), '92.5');
    await userEvent.click(canvas.getByTestId('profile-save'));
    await expect(await canvas.findByText('@grace.nowak', {}, ANSWERED)).toBeVisible();
    await expect(canvas.getByTestId('profile-rate')).toHaveTextContent('92.5 EUR per hour');
  },
};

export const LateAnswer: Story = {
  name: 'Interaction · A late answer to an older search is dropped',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = screenOf(canvasElement);

    await userEvent.click(await canvas.findByTestId('profile-edit', {}, ANSWERED));
    await userEvent.click(canvas.getByRole('button', { name: /skills/i }));

    const search = await screen.findByRole('textbox', { name: /search/i });

    /* The first letter alone starts a search that takes four times longer. */
    await userEvent.type(search, 'g');
    await new Promise((resolve) => {
      setTimeout(resolve, 350);
    });
    await userEvent.type(search, 'raph');
    await waitFor(
      () =>
        expect(screen.getAllByRole('checkbox').map((row) => row.ariaLabel)).toEqual(['GraphQL']),
      ANSWERED,
    );
    await new Promise((resolve) => {
      setTimeout(resolve, 1300);
    });
    await expect(screen.getAllByRole('checkbox')).toHaveLength(1);
  },
};
