import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Tabs, type TabsProps } from '../../src/components/Tabs';
import { TabsPlayground } from '../examples/Tabs/Playground';
import { TabsScrollable } from '../examples/Tabs/Scrollable';
import { TabsWithDisabledTab } from '../examples/Tabs/WithDisabledTab';
import playgroundSource from '../examples/Tabs/Playground.tsx?raw';
import scrollableSource from '../examples/Tabs/Scrollable.tsx?raw';
import withDisabledTabSource from '../examples/Tabs/WithDisabledTab.tsx?raw';

const meta: Meta<TabsProps<string>> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component: [
          'Row of tabs with a line under the selected one, for switching between views of the same screen. It renders the tab row only: the app shows the content that matches `value`.',
          '',
          '### Accessibility',
          '- Exposed as a `tablist`; each tab is a `tab` with `selected` state.',
          '- Name the list with `accessibilityLabel`.',
          '',
          '### Theming',
          'Height, paddings, indicator and colors come from `components.tabs` and can be overridden in `NativeUIProvider`.',
          '',
          '### Import',
          '```tsx',
          "import { Tabs } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
    guidelines: {
      do: [
        'Use tabs to switch between sibling views of one screen.',
        'Turn on `scrollable` when the labels do not fit side by side.',
      ],
      dont: [
        'Do not use tabs for a setting with two or three values: that is a `SegmentedControl`.',
        'Do not use tabs as the main app navigation: that is a `BottomTabBar`.',
      ],
    },
  },
};

export default meta;
type Story = StoryObj<TabsProps<string>>;

export const Playground: Story = {
  render: () => <TabsPlayground />,
  parameters: { docs: { source: { code: playgroundSource } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('tab', { name: 'Completed' }));

    await expect(canvas.getByRole('tab', { name: 'Completed' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(canvas.getByRole('tab', { name: 'Open' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    await expect(canvas.getByText('Showing: done')).toBeVisible();
  },
};

export const Scrollable: Story = {
  render: () => <TabsScrollable />,
  parameters: { docs: { source: { code: scrollableSource } } },
};

export const WithDisabledTab: Story = {
  render: () => <TabsWithDisabledTab />,
  parameters: { docs: { source: { code: withDisabledTabSource } } },
};
