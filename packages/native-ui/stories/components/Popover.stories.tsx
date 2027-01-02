import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Popover, type PopoverProps } from '../../src/components/Popover';
import { Box } from '../../src/primitives/Box';
import { PopoverAlignments } from '../examples/Popover/Alignments';
import { PopoverControlled } from '../examples/Popover/Controlled';
import { PopoverLongContent } from '../examples/Popover/LongContent';
import { PopoverNearEdges } from '../examples/Popover/NearEdges';
import { PopoverPlayground } from '../examples/Popover/Playground';
import { PopoverWithArrow } from '../examples/Popover/WithArrow';
import alignmentsSource from '../examples/Popover/Alignments.tsx?raw';
import controlledSource from '../examples/Popover/Controlled.tsx?raw';
import longContentSource from '../examples/Popover/LongContent.tsx?raw';
import nearEdgesSource from '../examples/Popover/NearEdges.tsx?raw';
import playgroundSource from '../examples/Popover/Playground.tsx?raw';
import withArrowSource from '../examples/Popover/WithArrow.tsx?raw';

const meta: Meta<PopoverProps> = {
  id: 'components-popover',
  title: 'Components/Overlays/Popover',
  component: Popover,
  args: {
    placement: 'bottom',
    align: 'start',
    showArrow: false,
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    showArrow: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Any content in a card next to the button that opens it: filters, a short form, an explanation. For a list of actions take `Menu`, for a hint of one line `Tooltip`.',
          '',
          '### Trigger',
          '`trigger` gets the props for the button: `onPress`, `aria-expanded` and `aria-haspopup`. Spread them on a `Button`, an `IconButton` or a `Pressable`. The popover opens by itself; pass `visible` and `onVisibleChange` to control it.',
          '',
          '### Placement',
          '`placement` is a preference. The card goes to the other side when there is more room, slides sideways to stay inside the window and the safe area, and scrolls when its content is too high. `align` follows the reading direction.',
          '',
          '### Accessibility',
          '- A tap outside, the hardware back button, Escape and the escape gesture of VoiceOver close it.',
          '- In a browser the focus goes into the card and returns to the button. The card is a `dialog` with the name of the button; set `accessibilityLabel` for a better one.',
          '- With reduced motion the card is there at once.',
          '',
          '### Theming',
          'Radius, padding, line, elevation, arrow and timing come from `components.popover`. Set `backdropColor` there to dim the screen behind.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<PopoverProps>;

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
  render: ({ placement, align, showArrow }) => (
    <PopoverPlayground placement={placement} align={align} showArrow={showArrow} />
  ),
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const page = pageOf(canvasElement);
    const trigger = within(canvasElement).getByRole('button', { name: 'Filters' });

    await userEvent.click(trigger);

    const dialog = await page.findByRole('dialog', { name: 'Filters' });

    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await userEvent.click(within(dialog).getByRole('checkbox', { name: 'Overdue' }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Done' }));

    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(page.getByText('Shown: Paid, Overdue')).toBeVisible();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const WithArrow: Story = {
  decorators: [withRoom],
  render: () => <PopoverWithArrow />,
  parameters: { docs: { source: { code: withArrowSource } } },
};

export const Alignments: Story = {
  decorators: [withRoom],
  render: () => <PopoverAlignments />,
  parameters: { docs: { source: { code: alignmentsSource } } },
};

export const NearEdges: Story = {
  render: () => <PopoverNearEdges />,
  parameters: { docs: { source: { code: nearEdgesSource } } },
  play: async ({ canvasElement }) => {
    const page = pageOf(canvasElement);
    const trigger = within(canvasElement).getByRole('button', { name: 'Corner' });

    await userEvent.click(trigger);

    const card = await page.findByTestId('corner');

    await waitFor(() => {
      const box = card.getBoundingClientRect();

      expect(box.top).toBeGreaterThanOrEqual(trigger.getBoundingClientRect().bottom);
      expect(box.left).toBeGreaterThanOrEqual(0);
    });
  },
};

export const LongContent: Story = {
  decorators: [withRoom],
  render: () => <PopoverLongContent />,
  parameters: { docs: { source: { code: longContentSource } } },
};

export const Controlled: Story = {
  decorators: [withRoom],
  render: () => <PopoverControlled />,
  parameters: { docs: { source: { code: controlledSource } } },
};
