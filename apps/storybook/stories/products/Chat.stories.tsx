import type { Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, fn, userEvent, waitFor, within } from 'storybook/test';
import { ChatProduct } from '../../../example/src/products/chat/ChatProduct';
import { ANSWERED, inPhone, screenOf } from './shared/productStory';

const meta: Meta<typeof ChatProduct> = {
  title: 'Product Examples/Chat',
  component: ChatProduct,
  tags: ['!autodocs', 'new'],
  decorators: [inPhone],
  args: { onBack: fn() },
};

export default meta;
type Story = StoryObj<typeof ChatProduct>;

const EARLIER_MESSAGE = 'Of the river, and of one very proud cat.';
const LAST_MESSAGE = 'Dinner there on Friday?';

async function chooseAction(canvasElement: HTMLElement, action: string, message = LAST_MESSAGE) {
  await fireEvent.contextMenu(within(canvasElement).getByText(message));
  await userEvent.click(
    await screenOf(canvasElement).findByRole('menuitem', { name: action }, ANSWERED),
  );
}

export const Chat: Story = {};

export const Answered: Story = {
  name: 'Interaction · A message gets an answer',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByTestId('draft'), 'Gladly{Enter}');
    await waitFor(() => expect(canvas.getByText('Gladly')).toBeVisible(), ANSWERED);
    await expect(canvas.getByTestId('typing')).toBeInTheDocument();
    await waitFor(() => expect(canvas.getByText(/Seven o’clock/)).toBeVisible(), ANSWERED);
    await waitFor(() => expect(canvas.queryByTestId('typing')).toBeNull(), ANSWERED);
  },
};

export const Reply: Story = {
  name: 'Interaction · Reply to one message',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await chooseAction(canvasElement, 'Reply');
    await expect(await canvas.findByTestId('quoted')).toHaveTextContent(LAST_MESSAGE);
    await waitFor(() => expect(screenOf(canvasElement).queryByRole('menu')).toBeNull(), ANSWERED);
    await userEvent.type(canvas.getByTestId('draft'), 'Yes!{Enter}');
    await waitFor(() => expect(canvas.getByText('Yes!')).toBeVisible(), ANSWERED);
    await expect(canvas.queryByTestId('quoted')).toBeNull();
    await expect(canvas.getAllByText(LAST_MESSAGE)).toHaveLength(2);
  },
};

export const Deleted: Story = {
  name: 'Interaction · Delete and undo',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await chooseAction(canvasElement, 'Delete');
    await waitFor(() => expect(canvas.queryByText(LAST_MESSAGE)).toBeNull(), ANSWERED);
    await userEvent.click(await canvas.findByRole('button', { name: 'Undo' }, ANSWERED));
    await waitFor(() => expect(canvas.getByText(LAST_MESSAGE)).toBeVisible(), ANSWERED);
  },
};

export const DeletedTwice: Story = {
  name: 'Interaction · Undo in any order',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const undoButtons = () => canvas.getAllByRole('button', { name: 'Undo', hidden: true });

    for (const message of [EARLIER_MESSAGE, LAST_MESSAGE]) {
      await chooseAction(canvasElement, 'Delete', message);
      await waitFor(() => expect(canvas.queryByText(message)).toBeNull(), ANSWERED);
      await waitFor(() => expect(screenOf(canvasElement).queryByRole('menu')).toBeNull(), ANSWERED);
    }

    await waitFor(() => expect(undoButtons()).toHaveLength(2), ANSWERED);
    /* The older message first: its place has to survive that the newer one is still gone. */
    undoButtons().forEach((button) => button.click());
    await waitFor(() => expect(canvas.getByText(LAST_MESSAGE)).toBeVisible(), ANSWERED);

    const earlier = canvas.getByText(EARLIER_MESSAGE);

    await expect(
      earlier.compareDocumentPosition(canvas.getByText(LAST_MESSAGE)) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  },
};
