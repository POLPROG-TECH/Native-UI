import type { Meta, StoryObj } from '@storybook/react';
import { within, userEvent, expect, fn } from 'storybook/test';
import { BottomTabBar } from '../../src/components/BottomTabBar';
import type { BottomTabBarProps } from '../../src/components/BottomTabBar';
import { BottomTabBarPlayground } from '../examples/BottomTabBar/Playground';
import { BottomTabBarAllStates } from '../examples/BottomTabBar/AllStates';
import { BottomTabBarSafeAreaComparison } from '../examples/BottomTabBar/SafeAreaComparison';
import { BottomTabBarThreeTabsMinimal } from '../examples/BottomTabBar/ThreeTabsMinimal';
import { BottomTabBarVectorIcons } from '../examples/BottomTabBar/VectorIcons';
import { BottomTabBarKeyboardFocus } from '../examples/BottomTabBar/KeyboardFocus';
import playgroundSource from '../examples/BottomTabBar/Playground.tsx?raw';
import allStatesSource from '../examples/BottomTabBar/AllStates.tsx?raw';
import safeAreaComparisonSource from '../examples/BottomTabBar/SafeAreaComparison.tsx?raw';
import threeTabsMinimalSource from '../examples/BottomTabBar/ThreeTabsMinimal.tsx?raw';
import vectorIconsSource from '../examples/BottomTabBar/VectorIcons.tsx?raw';
import keyboardFocusSource from '../examples/BottomTabBar/KeyboardFocus.tsx?raw';

const meta: Meta<BottomTabBarProps> = {
  title: 'Components/BottomTabBar',
  component: BottomTabBar,
  parameters: {
    canvasPadding: 0,
    docs: {
      description: {
        component: [
          'Bottom navigation bar for the main areas of an app, usually three to five tabs.',
          '',
          '### Layout rules',
          '- Surface = `colors.surface` (not `background`) so it sits visually above canvas',
          '- Top hairline border (`colors.border`)',
          '- Active label = `colors.primaryText`, inactive label = `colors.textTertiary`',
          '- Icon renderers receive `color` = `colors.primaryText` (active) or `colors.textSecondary` (inactive), plus `size` and `focused`',
          '- The active icon sits on a Material 3 style pill (`colors.primaryLight`), because a tinted 10px label alone is a weak cue and emoji icons cannot be tinted. It grows and fades in over `indicatorDurationMs` unless `reduceAnimations` is on',
          '- 22px icon, 10px medium-weight label, 44px minimum tap target',
          '- Vertical paddings: 4 top, 4 (iOS) / 8 (Android) bottom **plus** safe-area inset',
          '',
          '### Tokens (`components.bottomTabBar`)',
          "- `indicator`: `'pill'` (default) or `'none'` for the label-only look",
          '- `indicatorWidth`, `indicatorHeight`, `indicatorRadius` (default `borderRadius.full`)',
          '- `indicatorColor`: `undefined` uses `colors.primaryLight`; a custom fill must keep `primaryText` readable on it',
          '- `indicatorDurationMs`: width and opacity transition',
          '',
          '### Accessibility',
          '- The bar is a `tablist`; each item is a `Pressable` with `accessibilityRole="tab"` and optional `accessibilityLabel` fallback to `label`',
          '- Selected tab exposes `accessibilityState={{ selected: true }}`',
          '- Keyboard focus (Tab key on web, D-pad, hardware keyboards) draws the themed focus ring; pointer focus does not',
          '',
          '### Import',
          '```tsx',
          "import { BottomTabBar } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
    a11y: {
      options: {
        rules: {
          'button-name': { enabled: true },
        },
      },
    },
  },
  argTypes: {
    activeKey: { control: 'text', description: 'Key of the currently selected tab' },
    safeBottomInset: {
      control: { type: 'number', min: 0, max: 48, step: 2 },
      description: 'Bottom safe-area inset (e.g. from `useSafeAreaInsets().bottom`)',
    },
    onSelect: { description: 'Called with the key of the tapped tab' },
  },
};

export default meta;
type Story = StoryObj<BottomTabBarProps>;

export const Playground: Story = {
  args: {
    activeKey: 'home',
    safeBottomInset: 24,
    onSelect: fn(),
  },
  render: (args) => <BottomTabBarPlayground key={String(args.activeKey)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const stats = canvas.getByRole('tab', { name: /stats/i });
    await userEvent.click(stats);
    await expect(args.onSelect).toHaveBeenCalledWith('stats');
  },
};

export const AllStates: Story = {
  name: 'All States',
  render: () => <BottomTabBarAllStates />,
  parameters: { docs: { source: { code: allStatesSource } } },
};

export const SafeAreaComparison: Story = {
  name: 'iOS vs Android safe area',
  parameters: {
    docs: {
      source: { code: safeAreaComparisonSource },
      description: {
        story:
          'iPhones with the home-indicator need a ~34px bottom inset; Android devices with gesture nav need a ~24px inset; legacy 3-button Android gets 0. Pass the actual value from `useSafeAreaInsets().bottom`.',
      },
    },
  },
  render: () => <BottomTabBarSafeAreaComparison />,
};

export const ThreeTabsMinimal: Story = {
  name: 'Minimum 3 tabs',
  render: () => <BottomTabBarThreeTabsMinimal />,
  parameters: { docs: { source: { code: threeTabsMinimalSource } } },
};

export const VectorIcons: Story = {
  name: 'Vector icons (SystemIcon)',
  parameters: {
    docs: {
      source: { code: vectorIconsSource },
      description: {
        story:
          'Icon renderers that honour `color` show the active state twice: tinted `primaryText` on the pill, and `textSecondary` elsewhere.',
      },
    },
  },
  render: () => <BottomTabBarVectorIcons />,
};

export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  parameters: {
    docs: {
      source: { code: keyboardFocusSource },
      description: {
        story:
          'Press Tab to move between tabs: the focused tab gets the themed ring from `components.focusRing`. Clicking a tab moves focus without drawing it.',
      },
    },
  },
  render: () => <BottomTabBarKeyboardFocus />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('tab', { name: 'Search' });
    const create = canvas.getByRole('tab', { name: 'Create' });

    await userEvent.tab();
    await expect(search).toHaveFocus();
    await expect(getComputedStyle(search).outlineStyle).toBe('solid');

    await userEvent.click(create);
    await expect(getComputedStyle(create).outlineStyle).not.toBe('solid');
  },
};
