import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from '../../src/components/Chip';
import type { ChipProps } from '../../src/components/Chip';
import { ChipPlayground } from '../examples/Chip/Playground';
import { ChipStates } from '../examples/Chip/States';
import { ChipWithIcons } from '../examples/Chip/WithIcons';
import { ChipWithSystemIcons } from '../examples/Chip/WithSystemIcons';
import { ChipSizes } from '../examples/Chip/Sizes';
import { ChipMultiSelect } from '../examples/Chip/MultiSelect';
import { ChipShapes } from '../examples/Chip/Shapes';
import playgroundSource from '../examples/Chip/Playground.tsx?raw';
import statesSource from '../examples/Chip/States.tsx?raw';
import withIconsSource from '../examples/Chip/WithIcons.tsx?raw';
import withSystemIconsSource from '../examples/Chip/WithSystemIcons.tsx?raw';
import sizesSource from '../examples/Chip/Sizes.tsx?raw';
import multiSelectSource from '../examples/Chip/MultiSelect.tsx?raw';
import shapesSource from '../examples/Chip/Shapes.tsx?raw';

const meta: Meta<ChipProps> = {
  title: 'Components/Chip',
  component: Chip,
  parameters: {
    docs: {
      description: {
        component: [
          'Selectable filter tag for multi-select or category picking. Pairs with `ChipGroup` for flex-row layout.',
          '',
          '### Sizes',
          '- `sm`: Compact, 28px high',
          '- `md`: Default, 44px high',
          '',
          '### States',
          '- Default: muted background',
          '- Selected: primary background + border',
          '- Disabled: reduced opacity',
          '',
          '### Common patterns',
          '- Category selection in forms',
          '- Tag filtering in lists',
          '- Quick toggles in settings',
          '',
          '### Import',
          '```tsx',
          "import { Chip, ChipGroup } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    selected: { control: 'boolean' },
    icon: {
      control: 'text',
      description:
        'Leading icon: a render function `({ color, size }) => node` (preferred, follows the label color), a node, or an emoji string (kept for compatibility)',
    },
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['sm', 'md'] },
    onPress: { action: 'onPress' },
  },
};

export default meta;
type Story = StoryObj<ChipProps>;

export const Playground: Story = {
  args: {
    label: 'Category',
    selected: false,
    icon: '',
    disabled: false,
    size: 'md',
    onPress: fn(),
  },
  render: (args) => <ChipPlayground key={String(args.selected)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const States: Story = {
  render: () => <ChipStates />,
  parameters: { docs: { source: { code: statesSource } } },
};

export const WithIcons: Story = {
  name: 'With Icons',
  render: () => <ChipWithIcons />,
  parameters: { docs: { source: { code: withIconsSource } } },
};

export const WithSystemIcons: Story = {
  name: 'With SystemIcon render functions',
  render: () => <ChipWithSystemIcons />,
  parameters: { docs: { source: { code: withSystemIconsSource } } },
};

export const Sizes: Story = {
  render: () => <ChipSizes />,
  parameters: { docs: { source: { code: sizesSource } } },
};

export const MultiSelect: Story = {
  name: 'Multi-Select (Interactive)',
  render: () => <ChipMultiSelect />,
  parameters: { docs: { source: { code: multiSelectSource } } },
};

export const Shapes: Story = {
  name: 'Shapes (pill / rounded / square)',
  parameters: {
    docs: {
      source: { code: shapesSource },
      description: {
        story:
          'The `shape` prop controls border-radius. `pill` is the default (fully rounded). `rounded` matches card radii (`lg`) for flush alignment inside cards. `square` is a subtle radius (`sm`) for tag-grid layouts.',
      },
    },
  },
  render: () => <ChipShapes />,
};
