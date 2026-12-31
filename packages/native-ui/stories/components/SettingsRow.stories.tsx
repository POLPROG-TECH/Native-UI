import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { SettingsRow } from '../../src/components/SettingsRow';
import type { SettingsRowProps } from '../../src/components/SettingsRow';
import { SettingsRowPlayground } from '../examples/SettingsRow/Playground';
import { SettingsRowDefault } from '../examples/SettingsRow/Default';
import { SettingsRowWithSystemIcons } from '../examples/SettingsRow/WithSystemIcons';
import { SettingsRowWithSubtitle } from '../examples/SettingsRow/WithSubtitle';
import { SettingsRowWithValue } from '../examples/SettingsRow/WithValue';
import { SettingsRowWithSwitch } from '../examples/SettingsRow/WithSwitch';
import { SettingsRowDestructive } from '../examples/SettingsRow/Destructive';
import { SettingsRowDisabled } from '../examples/SettingsRow/Disabled';
import { SettingsRowCompleteSettingsScreen } from '../examples/SettingsRow/CompleteSettingsScreen';
import { SettingsRowDensity } from '../examples/SettingsRow/Density';
import playgroundSource from '../examples/SettingsRow/Playground.tsx?raw';
import defaultSource from '../examples/SettingsRow/Default.tsx?raw';
import withSystemIconsSource from '../examples/SettingsRow/WithSystemIcons.tsx?raw';
import withSubtitleSource from '../examples/SettingsRow/WithSubtitle.tsx?raw';
import withValueSource from '../examples/SettingsRow/WithValue.tsx?raw';
import withSwitchSource from '../examples/SettingsRow/WithSwitch.tsx?raw';
import destructiveSource from '../examples/SettingsRow/Destructive.tsx?raw';
import disabledSource from '../examples/SettingsRow/Disabled.tsx?raw';
import completeSettingsScreenSource from '../examples/SettingsRow/CompleteSettingsScreen.tsx?raw';
import densitySource from '../examples/SettingsRow/Density.tsx?raw';

const meta: Meta<SettingsRowProps> = {
  title: 'Components/SettingsRow',
  component: SettingsRow,
  parameters: {
    docs: {
      description: {
        component: [
          'High-level settings row that wraps `ListItem` with a squared icon. Designed for building iOS-style settings screens quickly.',
          '',
          '### Anatomy',
          '- Icon in a rounded square: a render function `({ color, size }) => <SystemIcon ... />` (preferred) draws `onPrimary` on a solid `primary` square; emoji strings (kept for compatibility) keep their tint from the emoji color map',
          '- Title + optional subtitle',
          '- Optional right-aligned value text',
          '- Optional trailing element or auto chevron',
          '',
          '### Related',
          '- `SettingsSwitchRow` - toggle variant using `ListSwitchItem`',
          '- `ListItem` - lower-level building block',
          '',
          '### Import',
          '```tsx',
          "import { SettingsRow, SettingsSwitchRow } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Row label' },
    subtitle: { control: 'text', description: 'Secondary text below label' },
    value: { control: 'text', description: 'Right-aligned value text' },
    icon: {
      control: 'text',
      description: 'Render function (preferred), node, or emoji string (tinted by the emoji map)',
    },
    showChevron: { control: 'boolean', description: 'Show trailing chevron' },
    destructive: { control: 'boolean', description: 'Red destructive styling' },
    disabled: { control: 'boolean', description: 'Disabled state' },
    isLast: { control: 'boolean', description: 'Leave out the space below the row' },
    onPress: { action: 'onPress' },
  },
};

export default meta;
type Story = StoryObj<SettingsRowProps>;

export const Playground: Story = {
  args: {
    label: 'General',
    icon: '⚙️',
    subtitle: '',
    value: '',
    destructive: false,
    disabled: false,
    isLast: false,
    onPress: fn(),
  },
  render: (args) => <SettingsRowPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  name: 'Navigation Rows',
  render: () => <SettingsRowDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const WithSystemIcons: Story = {
  name: 'With SystemIcon render functions',
  render: () => <SettingsRowWithSystemIcons />,
  parameters: { docs: { source: { code: withSystemIconsSource } } },
};

export const WithSubtitle: Story = {
  name: 'With Subtitle',
  render: () => <SettingsRowWithSubtitle />,
  parameters: { docs: { source: { code: withSubtitleSource } } },
};

export const WithValue: Story = {
  name: 'With Value',
  render: () => <SettingsRowWithValue />,
  parameters: { docs: { source: { code: withValueSource } } },
};

export const WithSwitch: Story = {
  name: 'With Switch (SettingsSwitchRow)',
  render: () => <SettingsRowWithSwitch />,
  parameters: { docs: { source: { code: withSwitchSource } } },
};

export const Destructive: Story = {
  name: 'Destructive',
  render: () => <SettingsRowDestructive />,
  parameters: { docs: { source: { code: destructiveSource } } },
};

export const Disabled: Story = {
  name: 'Disabled',
  render: () => <SettingsRowDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};

export const CompleteSettingsScreen: Story = {
  name: 'Complete Settings Screen',
  render: () => <SettingsRowCompleteSettingsScreen />,
  parameters: { docs: { source: { code: completeSettingsScreenSource } } },
};

/**
 * Density comparison - `regular` vs `compact` typography density.
 * SettingsRow inherits density from the enclosing `NativeUIProvider`, so
 * the switch is a single-line token flip at the app root.
 */
export const Density: Story = {
  name: 'Density (regular vs compact)',
  parameters: {
    docs: {
      source: { code: densitySource },
      description: {
        story: [
          'Long settings screens gain most from the `compact` typography density, because every row gets shorter.',
          '',
          'Below: identical `SettingsRow` markup rendered under both densities. Note the reduced row height and tighter subtitle leading on the compact side.',
        ].join('\n'),
      },
    },
  },
  render: () => <SettingsRowDensity />,
};
