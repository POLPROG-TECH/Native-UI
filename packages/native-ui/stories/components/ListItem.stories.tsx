import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import type { ListItemProps } from '../../src/components/ListItem';
import { ListItem } from '../../src/components/ListItem';
import { ListItemPlayground } from '../examples/ListItem/Playground';
import { ListItemNavigationRows } from '../examples/ListItem/NavigationRows';
import { ListItemWithSystemIcons } from '../examples/ListItem/WithSystemIcons';
import { ListItemWithValues } from '../examples/ListItem/WithValues';
import { ListItemWithTrailing } from '../examples/ListItem/WithTrailing';
import { ListItemDestructive } from '../examples/ListItem/Destructive';
import { ListItemWithSubtitles } from '../examples/ListItem/WithSubtitles';
import { ListItemDisabledRows } from '../examples/ListItem/DisabledRows';
import { ListItemDensity } from '../examples/ListItem/Density';
import playgroundSource from '../examples/ListItem/Playground.tsx?raw';
import navigationRowsSource from '../examples/ListItem/NavigationRows.tsx?raw';
import withSystemIconsSource from '../examples/ListItem/WithSystemIcons.tsx?raw';
import withValuesSource from '../examples/ListItem/WithValues.tsx?raw';
import withTrailingSource from '../examples/ListItem/WithTrailing.tsx?raw';
import destructiveSource from '../examples/ListItem/Destructive.tsx?raw';
import withSubtitlesSource from '../examples/ListItem/WithSubtitles.tsx?raw';
import disabledRowsSource from '../examples/ListItem/DisabledRows.tsx?raw';
import densitySource from '../examples/ListItem/Density.tsx?raw';

const meta: Meta<ListItemProps> = {
  title: 'Components/ListItem',
  component: ListItem,
  parameters: {
    docs: {
      description: {
        component: [
          'Configurable list row for settings screens, menus, and data lists. 48px minimum height.',
          '',
          '### Anatomy',
          '- Optional leading icon',
          '- Title + optional subtitle',
          '- Optional value (right-aligned)',
          '- Optional trailing element (Badge, Switch, Radio, etc.)',
          '- Auto chevron when `onPress` provided and no trailing',
          '- Optional bottom divider',
          '',
          '### Variants',
          '- Navigation row (onPress + chevron)',
          '- Value display (title + value)',
          '- Destructive row (red text)',
          '- With trailing element (Switch, Badge, Radio)',
          '',
          '### Import',
          '```tsx',
          "import { ListItem } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    value: { control: 'text' },
    showChevron: { control: 'boolean' },
    destructive: { control: 'boolean' },
    disabled: { control: 'boolean' },
    hideDivider: { control: 'boolean' },
    onPress: { action: 'onPress' },
  },
};

export default meta;
type Story = StoryObj<ListItemProps>;

export const Playground: Story = {
  args: {
    title: 'Settings Item',
    subtitle: 'Description text',
    value: '',
    destructive: false,
    disabled: false,
    hideDivider: false,
    onPress: fn(),
  },
  render: (args) => <ListItemPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const NavigationRows: Story = {
  name: 'Navigation Rows',
  render: () => <ListItemNavigationRows />,
  parameters: { docs: { source: { code: navigationRowsSource } } },
};

export const WithSystemIcons: Story = {
  name: 'With SystemIcon render functions',
  render: () => <ListItemWithSystemIcons />,
  parameters: { docs: { source: { code: withSystemIconsSource } } },
};

export const WithValues: Story = {
  name: 'With Values',
  render: () => <ListItemWithValues />,
  parameters: { docs: { source: { code: withValuesSource } } },
};

export const WithTrailing: Story = {
  name: 'With Trailing Elements',
  render: () => <ListItemWithTrailing />,
  parameters: { docs: { source: { code: withTrailingSource } } },
};

export const Destructive: Story = {
  name: 'Destructive Row',
  render: () => <ListItemDestructive />,
  parameters: { docs: { source: { code: destructiveSource } } },
};

export const WithSubtitles: Story = {
  name: 'With Subtitles',
  render: () => <ListItemWithSubtitles />,
  parameters: { docs: { source: { code: withSubtitlesSource } } },
};

export const DisabledRows: Story = {
  name: 'Disabled',
  render: () => <ListItemDisabledRows />,
  parameters: { docs: { source: { code: disabledRowsSource } } },
};

/**
 * Density comparison - side-by-side `regular` vs `compact` typography
 * density. Useful for data-dense screens (settings bundles, transaction
 * lists) where the compact scale recovers ~12 % vertical real estate.
 *
 * Density is set globally via `NativeUIProvider config={{ typography }}`.
 */
export const Density: Story = {
  name: 'Density (regular vs compact)',
  parameters: {
    docs: {
      source: { code: densitySource },
      description: {
        story: [
          'Typography density is a **global** token, applied at the `NativeUIProvider`. Changing it from `regular` to `compact` reduces body / subtitle line-heights and trims vertical padding proportionally - without touching any component prop.',
          '',
          'Use `compact` for:',
          '- Long settings bundles',
          '- Transaction / activity feeds',
          '- Power-user admin screens',
          '',
          'Stay on `regular` for:',
          '- Primary navigation',
          '- Onboarding and marketing surfaces',
          '- Anything read once (not scanned).',
        ].join('\n'),
      },
    },
  },
  render: () => <ListItemDensity />,
};
