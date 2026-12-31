import type { Meta, StoryObj } from '@storybook/react';
import { PlatformAwareCurrentPlatform } from '../examples/PlatformAware/CurrentPlatform';
import { PlatformAwareInputPromptDemo } from '../examples/PlatformAware/InputPromptDemo';
import { PlatformAwarePlatformPatterns } from '../examples/PlatformAware/PlatformPatterns';
import currentPlatformSource from '../examples/PlatformAware/CurrentPlatform.tsx?raw';
import inputPromptDemoSource from '../examples/PlatformAware/InputPromptDemo.tsx?raw';
import platformPatternsSource from '../examples/PlatformAware/PlatformPatterns.tsx?raw';

const meta: Meta = {
  title: 'Patterns/Platform Aware',
  parameters: {
    docs: {
      description: {
        component: [
          'native-ui provides components that automatically adapt their implementation',
          'based on the target platform (iOS, Android, Web).',
          '',
          '### Platform Patterns',
          '',
          '| Component | iOS | Android | Web |',
          '|---|---|---|---|',
          '| **InputPrompt** | System `Alert.prompt` | `Modal` with a text field | `Modal` with a text field |',
          '| **DatePickerInput** | Compact system picker | System dialogs (date, then time for `datetime`) | Read-only text, no native picker |',
          '| **PinInput** | Code from an SMS offered above the keyboard | SMS code autofill | One-time code autofill where the browser supports it |',
          '| **KeyboardLiftedFooter** | Inert by default | Lifts above the keyboard | Normal page flow |',
          '| **Modal, BottomSheet** | Content moves above the keyboard | Content moves above the keyboard | No keyboard handling |',
          '| **Slider** | Screen reader gestures | Screen reader gestures | Also arrow, Home and End keys |',
          '',
          '`Select`, `Toast` and `PressableScale` use one implementation everywhere: `Select` opens a `BottomSheet`, `PressableScale` animates with Reanimated.',
          '',
          '### How it works',
          '',
          'Components read `Platform.OS` and `Platform.select()`. The app writes the same code for every platform.',
          'The Storybook preview runs on **web** via `react-native-web`.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const CurrentPlatform: Story = {
  name: 'Current Platform',
  render: () => <PlatformAwareCurrentPlatform />,
  parameters: { docs: { source: { code: currentPlatformSource } } },
};

export const InputPromptDemo: Story = {
  name: 'InputPrompt',
  render: () => <PlatformAwareInputPromptDemo />,
  parameters: { docs: { source: { code: inputPromptDemoSource } } },
};

export const PlatformPatterns: Story = {
  name: 'Platform Patterns',
  render: () => <PlatformAwarePlatformPatterns />,
  parameters: { docs: { source: { code: platformPatternsSource } } },
};
