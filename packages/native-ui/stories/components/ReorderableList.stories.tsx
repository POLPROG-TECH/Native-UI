import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { ReorderableList, type ReorderableListProps } from '../../src/components/ReorderableList';
import { ReorderableListMixedHeights } from '../examples/ReorderableList/MixedHeights';
import { ReorderableListPlayground } from '../examples/ReorderableList/Playground';
import mixedHeightsSource from '../examples/ReorderableList/MixedHeights.tsx?raw';
import playgroundSource from '../examples/ReorderableList/Playground.tsx?raw';
import { dragBy, rowsPlaced } from './listGestures';

const meta: Meta<ReorderableListProps<string>> = {
  id: 'components-reorderablelist',
  title: 'Components/Lists/ReorderableList',
  component: ReorderableList,
  args: { disabled: false },
  argTypes: {
    disabled: { control: 'boolean' },
    haptic: { control: false },
    data: { control: false },
    keyExtractor: { control: false },
    renderItem: { control: false },
    itemLabel: { control: false },
    gap: { control: false },
    onReorder: { action: 'onReorder' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'A list whose rows the user puts in order: favorites, accounts, the steps of a plan.',
          '',
          '### Handle',
          '`renderItem` gets a `handle` to put into the row, for example as `trailing` of a `ListItem`. A finger drags the row by it, so the rest of the row still scrolls the page and answers a tap.',
          '',
          '### Order',
          '`onReorder` runs once, when the row is let go at another place, and gets the whole new order. Keep it as `data`. If you do not, the row goes back.',
          '',
          '### Accessibility',
          '- The arrow keys move the row of a focused handle.',
          '- Screen readers find a button named after the row (`itemLabel`) with the actions "Move up" and "Move down", and hear where it went.',
          '',
          '### Limits',
          'It draws every row and does not scroll by itself while a row is dragged. Keep it for lists that fit on a screen or two.',
          '',
          '### Theming',
          'Sizes and timing come from `components.animatedList`, the bounce from `motion.bounce.slide`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<ReorderableListProps<string>>;

const TWO_ROWS_DOWN = 170;

export const Playground: Story = {
  render: ({ disabled }) => <ReorderableListPlayground disabled={disabled} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await rowsPlaced(canvas.getByRole('list'));
    await dragBy(canvas.getByRole('button', { name: /Daily account/ }), { y: TWO_ROWS_DOWN });

    await waitFor(() =>
      expect(canvas.getByText('First on the home screen: Savings')).toBeVisible(),
    );
  },
};

export const WithKeyboard: Story = {
  globals: { locale: 'en' },
  render: () => <ReorderableListPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = canvas.getByRole('button', { name: 'Reorder Savings' });

    handle.focus();
    await userEvent.keyboard('{ArrowUp}');

    await expect(canvas.getByText('First on the home screen: Savings')).toBeVisible();
    await expect(canvas.getByText('Savings, position 1 of 4')).toBeInTheDocument();
    await expect(handle).toHaveFocus();
  },
};

export const MixedHeights: Story = {
  render: () => <ReorderableListMixedHeights />,
  parameters: { docs: { source: { code: mixedHeightsSource } } },
};
