import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ExpensesProduct } from '../../../example/src/products/expenses/ExpensesProduct';
import { STORY_LOCALE } from '../../shared/languages';
import { ANSWERED, inPhone, findDialog, pressAgain, screenOf } from './shared/productStory';

const meta: Meta<typeof ExpensesProduct> = {
  title: 'Product Examples/Expenses',
  component: ExpensesProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  /* The checks read numbers and names in English. */
  globals: { locale: STORY_LOCALE.en },
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof ExpensesProduct>;

const DISCARD = 'Discard changes?';

export const Expenses: Story = {};

export const FailedSave: Story = {
  name: 'Interaction · A failed save keeps the changes',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const screen = screenOf(canvasElement);

    await expect(canvas.getByTestId('expense-total')).toHaveTextContent('315.40 PLN');
    await userEvent.click(canvas.getByTestId('expense-add'));
    await userEvent.click(canvas.getByTestId('expense-save'));
    await waitFor(() => expect(canvas.getByRole('textbox', { name: /title/i })).toHaveFocus());

    await userEvent.type(canvas.getByRole('textbox', { name: /title/i }), 'Coffee');
    await userEvent.type(canvas.getByRole('textbox', { name: /amount/i }), '0.1');
    await userEvent.click(canvas.getByRole('button', { name: /category/i }));
    await userEvent.click(await screen.findByRole('radio', { name: 'Food' }));

    await userEvent.click(canvas.getByRole('switch', { name: /server/i }));
    await pressAgain(canvas.getByTestId('expense-save'));
    await expect(await canvas.findByTestId('save-error', {}, ANSWERED)).toBeVisible();
    await expect(canvas.getByRole('textbox', { name: /title/i })).toHaveValue('Coffee');

    await userEvent.click(canvas.getByRole('switch', { name: /server/i }));
    await pressAgain(canvas.getByTestId('expense-save'));
    await expect(await canvas.findByTestId('expense-total', {}, ANSWERED)).toHaveTextContent(
      '315.50 PLN',
    );
  },
};

export const UnsavedChanges: Story = {
  name: 'Interaction · Leaving asks about unsaved changes',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = () => canvas.getByRole('textbox', { name: /title/i });

    await userEvent.click(canvas.getByTestId('expense-1'));
    await userEvent.type(title(), ' and more');
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await userEvent.click(
      (await findDialog(canvasElement, DISCARD)).getByRole('button', { name: 'Keep editing' }),
    );
    await expect(title()).toHaveValue('Groceries and more');

    await pressAgain(canvas.getByRole('button', { name: 'Cancel' }));
    await userEvent.click(
      (await findDialog(canvasElement, DISCARD)).getByRole('button', { name: 'Discard' }),
    );
    await expect(await canvas.findByTestId('expense-total')).toHaveTextContent('315.40 PLN');
  },
};

export const Deletion: Story = {
  name: 'Interaction · Deleting updates the total, Reset brings it back',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByTestId('expense-2'));
    await userEvent.click(canvas.getByRole('button', { name: 'Delete expense' }));

    const dialog = await findDialog(canvasElement, 'Delete expense?');

    await userEvent.click(dialog.getByRole('button', { name: 'Delete' }));
    await expect(await canvas.findByTestId('expense-total', {}, ANSWERED)).toHaveTextContent(
      '186.40 PLN',
    );

    await userEvent.click(canvas.getByTestId('product-reset'));
    await expect(canvas.getByTestId('expense-total')).toHaveTextContent('315.40 PLN');
  },
};
