import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { SwipeableRow, type SwipeableRowProps } from '../../src/components/SwipeableRow';
import { SwipeableRowInbox } from '../examples/SwipeableRow/Inbox';
import { SwipeableRowPlayground } from '../examples/SwipeableRow/Playground';
import { SwipeableRowWithoutFullSwipe } from '../examples/SwipeableRow/WithoutFullSwipe';
import inboxSource from '../examples/SwipeableRow/Inbox.tsx?raw';
import playgroundSource from '../examples/SwipeableRow/Playground.tsx?raw';
import withoutFullSwipeSource from '../examples/SwipeableRow/WithoutFullSwipe.tsx?raw';
import { alongReading, dragBy, rowsPlaced } from './listGestures';

const meta: Meta<SwipeableRowProps> = {
  id: 'components-swipeablerow',
  title: 'Components/Lists/SwipeableRow',
  component: SwipeableRow,
  args: { fullSwipe: true, disabled: false },
  argTypes: {
    fullSwipe: { control: 'boolean' },
    disabled: { control: 'boolean' },
    haptic: { control: false },
    leadingActions: { control: false },
    trailingActions: { control: false },
    children: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A row with actions under it, which a swipe uncovers: archive a message, delete a payment, mark as read.',
          '',
          '### Swipe',
          '- `leadingActions` lie at the side where reading starts, `trailingActions` at the other one.',
          '- The row follows the finger, and a short flick is enough to open it.',
          '- A long swipe fills the row with the outermost action and runs it. Set `fullSwipe={false}` when the action cannot be undone.',
          '- Opening a row closes the one that was open before.',
          '',
          '### Accessibility',
          'Nobody can see a swipe and not everybody can do it, so the actions are buttons for screen readers all the time, and the row opens when the keyboard reaches them. Offer the most important ones in the details of the item as well.',
          '',
          '### Lists',
          'Put the rows into an `AnimatedList`, and the others close the gap after a removed one. Give a `ListItem` inside `omitSpacing`.',
          '',
          '### Theming',
          'Widths, thresholds and timing come from `components.swipeableRow`, the bounce from `motion.bounce.slide`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<SwipeableRowProps>;

const OPEN_BY = -110;
const FULL_BY = -330;

export const Playground: Story = {
  render: ({ fullSwipe, disabled }) => (
    <SwipeableRowPlayground fullSwipe={fullSwipe} disabled={disabled} />
  ),
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await dragBy(canvas.getByText('Invoice 2026/12'), { x: alongReading(OPEN_BY) });
    await userEvent.click(canvas.getByRole('button', { name: 'More' }));

    await expect(canvas.getByText('More was pressed')).toBeVisible();
  },
};

export const Inbox: Story = {
  render: () => <SwipeableRowInbox />,
  parameters: { docs: { source: { code: inboxSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await rowsPlaced(canvas.getByRole('list'));
    await dragBy(canvas.getByText('Studio North'), { x: alongReading(FULL_BY) });

    await waitFor(() => expect(canvas.queryByText('Studio North')).not.toBeInTheDocument());
    await expect(canvas.getByText('Anna')).toBeVisible();
  },
};

export const WithoutFullSwipe: Story = {
  name: 'Asks first',
  render: () => <SwipeableRowWithoutFullSwipe />,
  parameters: { docs: { source: { code: withoutFullSwipeSource } } },
};
