import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { Menu, type MenuProps } from '../../src/components/Menu';
import { Box } from '../../src/primitives/Box';
import { MenuContextMenu } from '../examples/Menu/ContextMenu';
import { MenuLongMenu } from '../examples/Menu/LongMenu';
import { MenuPlayground } from '../examples/Menu/Playground';
import { MenuSelection } from '../examples/Menu/Selection';
import contextMenuSource from '../examples/Menu/ContextMenu.tsx?raw';
import longMenuSource from '../examples/Menu/LongMenu.tsx?raw';
import playgroundSource from '../examples/Menu/Playground.tsx?raw';
import selectionSource from '../examples/Menu/Selection.tsx?raw';

/** The controls below are for the menu of a button. */
type ButtonMenuProps = Exclude<MenuProps, { openOn: 'longPress' }>;

const meta: Meta<ButtonMenuProps> = {
  id: 'components-menu',
  title: 'Components/Overlays/Menu',
  component: Menu,
  args: {
    placement: 'bottom',
    align: 'start',
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    title: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Actions in a card next to the button that opens it. Choosing one closes the menu first and then runs it. For many actions on a phone, or for long texts, take `ActionSheet`.',
          '',
          '### Items',
          'An item has an `id`, a `label` and `onPress`, and may have an `icon`, a `hint`, a destructive `tone`, `disabled` and `selected`. Group items with `{ id, title, items }`: a line keeps the groups apart.',
          '',
          '### Context menu',
          'With `openOn="longPress"` the menu belongs to whatever is held down, such as a `Card`. In a browser the right mouse button opens it at the pointer. Nobody can see that the menu is there, so offer the same actions in a visible place as well.',
          '',
          '### Accessibility',
          '- The rows are `menuitem`s in a `menu`; a row with `selected` is a `menuitemcheckbox` in a browser and says its state on a phone.',
          '- Arrows, Home, End and the first letters of a label move between the rows, Enter and Space choose, Escape and Tab close.',
          '- A destructive action is drawn in the error color and should also say what it does ("Delete invoice").',
          '',
          '### Theming',
          'Row height, paddings, icon size, type variants and timing come from `components.menu`; the card itself follows `components.popover`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<ButtonMenuProps>;

const withRoom: Decorator = (Story) => (
  <Box style={{ minHeight: 420, alignItems: 'center', padding: 24 }}>
    <Story />
  </Box>
);

function pageOf(canvasElement: HTMLElement) {
  return within(canvasElement.ownerDocument.body);
}

export const Playground: Story = {
  decorators: [withRoom],
  render: ({ placement, align, title }) => (
    <MenuPlayground placement={placement} align={align} title={title} />
  ),
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const page = pageOf(canvasElement);
    const trigger = within(canvasElement).getByRole('button', { name: 'Invoice actions' });

    await userEvent.click(trigger);

    const details = await page.findByRole('menuitem', { name: 'Details, ⌘I' });

    await waitFor(() => expect(details).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await waitFor(() => expect(page.getByRole('menuitem', { name: /Find/ })).toHaveFocus());
    await userEvent.keyboard('{Enter}');

    await waitFor(() => expect(page.queryByRole('menu')).not.toBeInTheDocument());
    await expect(page.getByText('Last action: find')).toBeVisible();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Selection: Story = {
  decorators: [withRoom],
  render: () => <MenuSelection />,
  parameters: { docs: { source: { code: selectionSource } } },
  play: async ({ canvasElement }) => {
    const page = pageOf(canvasElement);

    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Newest first' }));
    await userEvent.click(await page.findByRole('menuitemcheckbox', { name: 'Amount' }));

    await expect(await page.findByRole('button', { name: 'Amount' })).toBeVisible();
  },
};

export const ContextMenu: Story = {
  decorators: [withRoom],
  render: () => <MenuContextMenu />,
  parameters: { docs: { source: { code: contextMenuSource } } },
  play: async ({ canvasElement }) => {
    const page = pageOf(canvasElement);
    const card = page.getByText('Invoice 2026/11');
    const { left, top } = card.getBoundingClientRect();

    await fireEvent.contextMenu(card, { clientX: left, clientY: top });
    await userEvent.click(await page.findByRole('menuitem', { name: 'Share' }));

    await expect(await page.findByText('Last action: share')).toBeVisible();
  },
};

export const LongMenu: Story = {
  decorators: [withRoom],
  render: () => <MenuLongMenu />,
  parameters: { docs: { source: { code: longMenuSource } } },
};
