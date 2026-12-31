import { fn, within, userEvent, expect } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from '../../src/components/IconButton';
import type { IconButtonProps } from '../../src/components/IconButton';
import { IconButtonPlayground } from '../examples/IconButton/Playground';
import { IconButtonDisabledDoesNotFire } from '../examples/IconButton/DisabledDoesNotFire';
import { IconButtonAllVariants } from '../examples/IconButton/AllVariants';
import { IconButtonAllSizes } from '../examples/IconButton/AllSizes';
import { IconButtonDisabledState } from '../examples/IconButton/DisabledState';
import { IconButtonToolbarExample } from '../examples/IconButton/ToolbarExample';
import playgroundSource from '../examples/IconButton/Playground.tsx?raw';
import disabledDoesNotFireSource from '../examples/IconButton/DisabledDoesNotFire.tsx?raw';
import allVariantsSource from '../examples/IconButton/AllVariants.tsx?raw';
import allSizesSource from '../examples/IconButton/AllSizes.tsx?raw';
import disabledStateSource from '../examples/IconButton/DisabledState.tsx?raw';
import toolbarExampleSource from '../examples/IconButton/ToolbarExample.tsx?raw';

const meta: Meta<IconButtonProps> = {
  title: 'Components/IconButton',
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component: [
          'Circular icon-only button with variants. **Requires `accessibilityLabel`** - icon-only buttons must always have a screen reader label.',
          '',
          '### Variants',
          '| Variant | Background | Use case |',
          '|---|---|---|',
          '| `default` | surfaceSecondary | General actions |',
          '| `primary` | primaryLight | Emphasized actions |',
          '| `ghost` | transparent | Minimal UI (toolbars) |',
          '| `danger` | errorLight | Destructive actions |',
          '',
          '### Sizes',
          '- `sm`: 32px (toolbar, compact)',
          '- `md`: 40px (default)',
          '- `lg`: 48px (prominent actions)',
          '',
          '### Import',
          '```tsx',
          "import { IconButton } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    accessibilityLabel: { control: 'text' },
    onPress: { action: 'pressed' },
  },
};

export default meta;
type Story = StoryObj<IconButtonProps>;

export const Playground: Story = {
  args: {
    accessibilityLabel: 'Settings',
    variant: 'default',
    size: 'md',
    disabled: false,
    onPress: fn(),
  },
  render: (args) => <IconButtonPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /settings/i });
    await expect(button).toBeInTheDocument();
    await userEvent.click(button);
    await expect(args.onPress).toHaveBeenCalledTimes(1);
    await new Promise((resolve) => setTimeout(resolve, 350));
    await userEvent.click(button);
    await expect(args.onPress).toHaveBeenCalledTimes(2);
  },
};

/** Disabled button must NOT fire `onPress` even when clicked. */
export const DisabledDoesNotFire: Story = {
  name: 'Interaction · Disabled never fires',
  args: {
    accessibilityLabel: 'Settings (disabled)',
    disabled: true,
    onPress: fn(),
  },
  render: (args) => <IconButtonDisabledDoesNotFire {...args} />,
  parameters: { docs: { source: { code: disabledDoesNotFireSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /settings/i });
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onPress).not.toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => <IconButtonAllVariants />,
  parameters: { docs: { source: { code: allVariantsSource } } },
};

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => <IconButtonAllSizes />,
  parameters: { docs: { source: { code: allSizesSource } } },
};

export const DisabledState: Story = {
  name: 'Disabled',
  render: () => <IconButtonDisabledState />,
  parameters: { docs: { source: { code: disabledStateSource } } },
};

export const ToolbarExample: Story = {
  name: 'Toolbar Pattern',
  render: () => <IconButtonToolbarExample />,
  parameters: { docs: { source: { code: toolbarExampleSource } } },
};
