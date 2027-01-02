import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn } from 'storybook/test';
import { Switch } from '../../src/components/Switch';
import type { SwitchProps } from '../../src/components/Switch';
import { SwitchPlayground } from '../examples/Switch/Playground';
import { SwitchStates } from '../examples/Switch/States';
import { SwitchWithSubtitle } from '../examples/Switch/WithSubtitle';
import { SwitchSettingsPattern } from '../examples/Switch/SettingsPattern';
import { SwitchAppearance } from '../examples/Switch/Appearance';
import playgroundSource from '../examples/Switch/Playground.tsx?raw';
import statesSource from '../examples/Switch/States.tsx?raw';
import withSubtitleSource from '../examples/Switch/WithSubtitle.tsx?raw';
import settingsPatternSource from '../examples/Switch/SettingsPattern.tsx?raw';
import appearanceSource from '../examples/Switch/Appearance.tsx?raw';

const meta: Meta<SwitchProps> = {
  id: 'components-switch',
  title: 'Components/Selection/Switch',
  component: Switch,
  parameters: {
    docs: {
      description: {
        component: [
          "Toggle control with optional label and subtitle. Wraps React Native's `Switch` with consistent styling.",
          '',
          '### Accessibility',
          '- Uses native `Switch` semantics (automatically announced as toggle)',
          '- 44px minimum row height for touch target',
          '',
          '### Design tokens',
          '- Track on: `colors.primaryControl`',
          '- Track off: `colors.border`',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    value: { control: 'boolean' },
    label: { control: 'text' },
    subtitle: { control: 'text' },
    disabled: { control: 'boolean' },
    onValueChange: { action: 'onValueChange' },
  },
};

export default meta;
type Story = StoryObj<SwitchProps>;

export const Playground: Story = {
  args: { value: false, label: 'Dark Mode', disabled: false, onValueChange: fn() },
  render: (args) => <SwitchPlayground key={String(args.value)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByLabelText('Dark Mode');
    await expect(toggle).toBeInTheDocument();
    await userEvent.click(toggle);
    await expect(args.onValueChange).toHaveBeenCalled();
  },
};

export const States: Story = {
  render: () => <SwitchStates />,
  parameters: { docs: { source: { code: statesSource } } },
};

export const WithSubtitle: Story = {
  name: 'With Subtitle',
  render: () => <SwitchWithSubtitle />,
  parameters: { docs: { source: { code: withSubtitleSource } } },
};

export const SettingsPattern: Story = {
  name: 'Settings Screen Pattern',
  render: () => <SwitchSettingsPattern />,
  parameters: { docs: { source: { code: settingsPatternSource } } },
};

export const Appearance: Story = {
  name: 'Themed and platform look',
  parameters: {
    docs: {
      source: { code: appearanceSource },
      description: {
        story:
          '`components.switch.appearance` is `platform` on iOS and `themed` on Android and web. The themed switch takes its size, shadow and motion from the theme, and its thumb stretches under the finger.',
      },
    },
  },
  render: () => <SwitchAppearance />,
  play: async ({ canvasElement }) => {
    const { clientWidth, scrollWidth } = canvasElement.ownerDocument.documentElement;

    await expect(scrollWidth).toBe(clientWidth);
  },
};
