import type { Meta, StoryObj } from '@storybook/react';
import { IconSlotConventions } from '../examples/IconSlot/Conventions';
import conventionsSource from '../examples/IconSlot/Conventions.tsx?raw';

const meta: Meta = {
  title: 'Primitives/Icon slot',
  parameters: {
    publicApi: { imports: ['renderIconSlot', 'type IconSlot'], sourceFile: 'iconSlot' },
    docs: {
      description: {
        component: [
          'Every component that shows an icon accepts the same `IconSlot`:',
          '',
          '- **Render function** (preferred): `({ color, size }) => <Icon color={color} size={size} />`. The component passes the color and size for its state, so the icon follows the theme, selection and RTL.',
          '- **React node**: rendered as-is.',
          '- **String**: rendered as text, e.g. an emoji. Kept for compatibility; emoji look different on every platform and ignore the theme.',
          '',
          'Custom components can use the same convention through `renderIconSlot(slot, { color, size })`.',
          '',
          '### Import',
          '```tsx',
          "import { renderIconSlot, type IconSlot } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Conventions: Story = {
  render: () => <IconSlotConventions />,
  parameters: { docs: { source: { code: conventionsSource } } },
};
