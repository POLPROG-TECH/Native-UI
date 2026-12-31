import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionTile } from '../../src/components/ActionTile';
import type { ActionTileProps } from '../../src/components/ActionTile';
import { ActionTilePlayground } from '../examples/ActionTile/Playground';
import { ActionTileQuickActions } from '../examples/ActionTile/QuickActions';
import { ActionTileDisabled } from '../examples/ActionTile/Disabled';
import playgroundSource from '../examples/ActionTile/Playground.tsx?raw';
import quickActionsSource from '../examples/ActionTile/QuickActions.tsx?raw';
import disabledSource from '../examples/ActionTile/Disabled.tsx?raw';

const meta: Meta<ActionTileProps> = {
  title: 'Components/ActionTile',
  component: ActionTile,
  parameters: {
    docs: {
      description: {
        component: [
          'Compact tappable tile with a tinted icon chip and a label below it.',
          '',
          'Designed for quick-action grids on dashboards and home screens. Lay several out in an `HStack` with `flex: 1` each. Press handling is debounced and fires light haptics, matching the other interactive components.',
          '',
          '### Tones',
          'The `tone` prop tints the icon chip background:',
          '',
          '| Tone | Background key |',
          '|---|---|',
          '| `primary` | `primaryLight` (default) |',
          '| `success` | `successLight` |',
          '| `warning` | `warningLight` |',
          '| `error`   | `errorLight` |',
          '| `neutral` | `surfaceSecondary` |',
          '',
          '### Icons',
          'Prefer a render function: `icon={({ color, size }) => <SystemIcon name="plus" color={color} size={size} />}` receives the tone foreground (`primaryText`, `successText`, ...) and `theme.iconSize.lg`. Nodes and emoji strings still work for backwards compatibility.',
          '',
          '### Import',
          '```tsx',
          "import { ActionTile } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  args: {
    onPress: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    tone: { control: 'select', options: ['primary', 'success', 'warning', 'error', 'neutral'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<ActionTileProps>;

export const Playground: Story = {
  args: {
    label: 'Add entry',
    tone: 'primary',
    disabled: false,
  },
  render: (args) => <ActionTilePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const QuickActions: Story = {
  name: 'Quick actions grid',
  render: () => <ActionTileQuickActions />,
  parameters: { docs: { source: { code: quickActionsSource } } },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
  },
  render: (args) => <ActionTileDisabled {...args} />,
  parameters: { docs: { source: { code: disabledSource } } },
};
