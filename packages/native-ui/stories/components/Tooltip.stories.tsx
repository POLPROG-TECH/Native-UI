import type { Decorator, Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Tooltip, type TooltipProps } from '../../src/components/Tooltip';
import { Box } from '../../src/primitives/Box';
import { VStack } from '../../src/primitives/Stack';
import { TooltipPlayground } from '../examples/Tooltip/Playground';
import { TooltipPlacements } from '../examples/Tooltip/Placements';
import { TooltipNearEdges } from '../examples/Tooltip/NearEdges';
import { TooltipDisabled } from '../examples/Tooltip/Disabled';
import playgroundSource from '../examples/Tooltip/Playground.tsx?raw';
import placementsSource from '../examples/Tooltip/Placements.tsx?raw';
import nearEdgesSource from '../examples/Tooltip/NearEdges.tsx?raw';
import disabledSource from '../examples/Tooltip/Disabled.tsx?raw';

const meta: Meta<TooltipProps> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Copies the invite link',
    placement: 'top',
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'Short hint anchored to its child: shown on hover and keyboard focus, and after a long press on touch screens.',
          '',
          '### Accessibility',
          '- The bubble is a visual aid. The child still needs its own `accessibilityLabel`, and nothing essential may live only in a tooltip.',
          '- The bubble never takes touches, so it cannot block the element it describes.',
          '',
          '### Placement',
          '`placement` is a preference. The bubble flips to the other side when the requested one has no room, and slides sideways so it never leaves the window (`components.tooltip.edgeInset`).',
          '',
          '### Theming',
          'Padding, radius, offset, maximum width and timing come from `components.tooltip` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { Tooltip } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj<TooltipProps>;

const withRoom: Decorator = (Story) => (
  <Box p="3xl">
    <VStack align="center">
      <Story />
    </VStack>
  </Box>
);

export const Playground: Story = {
  decorators: [withRoom],
  render: (args) => <TooltipPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.hover(canvas.getByTestId('copy-tip'));

    await expect(canvas.getByRole('tooltip')).toHaveTextContent('Copies the invite link');

    await userEvent.unhover(canvas.getByTestId('copy-tip'));

    await expect(canvas.queryByRole('tooltip')).not.toBeInTheDocument();
  },
};

export const Placements: Story = {
  decorators: [withRoom],
  render: () => <TooltipPlacements />,
  parameters: { docs: { source: { code: placementsSource } } },
};

/** No room above or to the left of the trigger: the bubble flips below it and slides right. */
export const NearEdges: Story = {
  render: () => <TooltipNearEdges />,
  parameters: { docs: { source: { code: nearEdgesSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bubble = await canvas.findByTestId('corner-tip-bubble');

    await waitFor(() => expect(bubble).toBeVisible());

    const box = bubble.getBoundingClientRect();
    const trigger = canvas.getByRole('button', { name: 'Corner' }).getBoundingClientRect();

    await expect(box.left).toBeGreaterThanOrEqual(0);
    await expect(box.top).toBeGreaterThanOrEqual(trigger.bottom);
  },
};

export const Disabled: Story = {
  decorators: [withRoom],
  args: { disabled: true },
  render: (args) => <TooltipDisabled {...args} />,
  parameters: { docs: { source: { code: disabledSource } } },
};
