import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../../src/components/Badge';
import type { BadgeProps } from '../../src/components/Badge';
import { BadgePlayground } from '../examples/Badge/Playground';
import { BadgeVariants } from '../examples/Badge/Variants';
import { BadgeCounts } from '../examples/Badge/Counts';
import { BadgeMaxOverflow } from '../examples/Badge/MaxOverflow';
import { BadgeOnIconButton } from '../examples/Badge/OnIconButton';
import playgroundSource from '../examples/Badge/Playground.tsx?raw';
import variantsSource from '../examples/Badge/Variants.tsx?raw';
import countsSource from '../examples/Badge/Counts.tsx?raw';
import maxOverflowSource from '../examples/Badge/MaxOverflow.tsx?raw';
import onIconButtonSource from '../examples/Badge/OnIconButton.tsx?raw';

const meta: Meta<BadgeProps> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    docs: {
      description: {
        component: [
          'Notification indicator showing a count or dot. Used for unread counts, status indicators, and alerts.',
          '',
          '### Behavior',
          '- **No count**: Renders as a small dot',
          '- **Count ≤ max**: Shows the number',
          '- **Count > max**: Shows "N+" (e.g., "99+")',
          '- **Count = 0 + hideZero**: Hidden (default behavior)',
          '',
          '### Variants',
          '| Variant | Color | Use case |',
          '|---|---|---|',
          '| `error` | Red | Unread counts, alerts (default) |',
          '| `primary` | Blue | Informational badges |',
          '| `warning` | Yellow | Pending items |',
          '| `success` | Green | Completed items |',
          '',
          '### Import',
          '```tsx',
          "import { Badge } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    count: { control: { type: 'number', min: 0, max: 200 } },
    variant: { control: 'select', options: ['error', 'primary', 'warning', 'success'] },
    max: { control: { type: 'number', min: 1, max: 999 } },
    hideZero: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<BadgeProps>;

export const Playground: Story = {
  args: { count: 5, variant: 'error', max: 99, hideZero: true },
  render: (args) => <BadgePlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Variants: Story = {
  render: () => <BadgeVariants />,
  parameters: { docs: { source: { code: variantsSource } } },
};

export const Counts: Story = {
  name: 'Count Values',
  render: () => <BadgeCounts />,
  parameters: { docs: { source: { code: countsSource } } },
};

export const MaxOverflow: Story = {
  name: 'Max Overflow',
  render: () => <BadgeMaxOverflow />,
  parameters: { docs: { source: { code: maxOverflowSource } } },
};

export const OnIconButton: Story = {
  name: 'On Icon Button',
  render: () => <BadgeOnIconButton />,
  parameters: { docs: { source: { code: onIconButtonSource } } },
};
