import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { SettingsProduct } from '../../../example/src/products/settings/SettingsProduct';
import { findDialog, inPhone, pressAgain, screenOf } from './shared/productStory';

const meta: Meta<typeof SettingsProduct> = {
  title: 'Product Examples/Settings',
  component: SettingsProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof SettingsProduct>;

export const Settings: Story = {};

export const IndependentSwitches: Story = {
  name: 'Interaction · Switches change one at a time',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const reminders = () => canvas.getByRole('switch', { name: /reminders/i });
    const summary = () => canvas.getByRole('switch', { name: /weekly summary/i });

    await userEvent.click(summary());
    await expect(reminders()).toBeChecked();
    await expect(summary()).toBeChecked();

    await userEvent.click(reminders());
    await expect(reminders()).not.toBeChecked();
    await expect(summary()).toBeChecked();
  },
};

export const ThemeAndLanguage: Story = {
  name: 'Interaction · Theme and language keep the other settings',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = screenOf(canvasElement);

    await userEvent.click(canvas.getByRole('switch', { name: /weekly summary/i }));
    await userEvent.click(canvas.getByRole('radio', { name: 'Dark' }));
    await userEvent.click(canvas.getByRole('radio', { name: 'Bloom' }));
    await userEvent.click(canvas.getByRole('button', { name: /language/i }));
    await userEvent.click(await screen.findByRole('radio', { name: 'Polski' }));

    await expect(await canvas.findByText('Ustawienia')).toBeVisible();
    await expect(canvas.getByRole('switch', { name: /podsumowanie tygodnia/i })).toBeChecked();
    await expect(canvas.getByRole('radio', { name: 'Ciemny' })).toBeChecked();
  },
};

const QUESTION = 'Delete offline files?';

export const DialogOverSheet: Story = {
  name: 'Interaction · Escape closes the dialog, then the sheet',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = screenOf(canvasElement);

    await userEvent.click(canvas.getByTestId('offline-files'));
    await userEvent.click(await screen.findByTestId('delete-files'));
    await findDialog(canvasElement, QUESTION);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByText(QUESTION)).toBeNull());
    await expect(screen.getByTestId('files-size')).toHaveTextContent('248 MB');

    await pressAgain(screen.getByTestId('delete-files'));

    const dialog = await findDialog(canvasElement, QUESTION);

    await userEvent.click(dialog.getByRole('button', { name: 'Delete files' }));
    await waitFor(() =>
      expect(screen.getByTestId('files-size')).toHaveTextContent('No files on this device'),
    );
    await waitFor(() => expect(screen.queryByText(QUESTION)).toBeNull());
  },
};
