import type { Meta, StoryObj } from '@storybook/react';
import { SettingsCompleteSettings } from '../examples/Settings/CompleteSettings';
import { SettingsThemePickerScreen } from '../examples/Settings/ThemePickerScreen';
import completeSettingsSource from '../examples/Settings/CompleteSettings.tsx?raw';
import themePickerScreenSource from '../examples/Settings/ThemePickerScreen.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Settings',
  parameters: {
    docs: {
      description: {
        component: [
          'Complete settings screen layouts composed from ListSection, ListItem, ListSwitchItem, and ListHeader.',
          '',
          '### Screens',
          '- Main settings screen with account info, appearance, data and a danger zone',
          '- Theme picker using Chips or Radios',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const CompleteSettings: Story = {
  name: 'Complete Settings Screen',
  render: () => <SettingsCompleteSettings />,
  parameters: { docs: { source: { code: completeSettingsSource } } },
};

export const ThemePickerScreen: Story = {
  name: 'Theme Picker',
  render: () => <SettingsThemePickerScreen />,
  parameters: { docs: { source: { code: themePickerScreenSource } } },
};
