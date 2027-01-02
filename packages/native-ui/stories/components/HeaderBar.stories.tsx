import React from 'react';
import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { HeaderBar } from '../../src/components/HeaderBar';
import { useTheme } from '../../src/theme/ThemeProvider';
import type { HeaderBarProps } from '../../src/components/HeaderBar';
import { HeaderBarPlayground } from '../examples/HeaderBar/Playground';
import { HeaderBarDefault } from '../examples/HeaderBar/Default';
import { HeaderBarWithBackButton } from '../examples/HeaderBar/WithBackButton';
import { HeaderBarWithRightSlot } from '../examples/HeaderBar/WithRightSlot';
import { HeaderBarUntitled } from '../examples/HeaderBar/Untitled';
import { HeaderBarCustomRenderTitle } from '../examples/HeaderBar/CustomRenderTitle';
import { HeaderBarStackedTitleAndSubtitle } from '../examples/HeaderBar/StackedTitleAndSubtitle';
import playgroundSource from '../examples/HeaderBar/Playground.tsx?raw';
import defaultSource from '../examples/HeaderBar/Default.tsx?raw';
import withBackButtonSource from '../examples/HeaderBar/WithBackButton.tsx?raw';
import withRightSlotSource from '../examples/HeaderBar/WithRightSlot.tsx?raw';
import untitledSource from '../examples/HeaderBar/Untitled.tsx?raw';
import customRenderTitleSource from '../examples/HeaderBar/CustomRenderTitle.tsx?raw';
import stackedTitleAndSubtitleSource from '../examples/HeaderBar/StackedTitleAndSubtitle.tsx?raw';

const PhoneFrame = ({ children }: { children: React.ReactNode }) => {
  const theme = useTheme();

  return (
    <View
      style={{
        maxWidth: 420,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: 'hidden',
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
      }}
    >
      {children}
    </View>
  );
};

const withPhoneFrame = (Story: React.ComponentType) => (
  <PhoneFrame>
    <Story />
  </PhoneFrame>
);

const meta: Meta<HeaderBarProps> = {
  id: 'components-headerbar',
  title: 'Components/Navigation/HeaderBar',
  component: HeaderBar,
  parameters: {
    canvasPadding: 0,
    docs: {
      description: {
        component: [
          'The bar at the top of a screen: a title, a back button and room for one action on the other side. The title has the size of the iOS `NavigationStack` (17/22, semibold).',
          '',
          '### Layout',
          '- The back button appears only with `onBack`. Leave it out on root screens.',
          '- `right` takes any node, usually an `IconButton`. A centered title stays in the middle without it too.',
          '- `renderTitle` draws a logo in place of the text. `title` then stays the name for TalkBack and browsers.',
          '',
          '### Accessibility',
          '- The title is a heading, so a screen reader can jump to it.',
          '- The back button is named by `labels.goBack`. `backAccessibilityLabel` can say where it leads.',
          '',
          '### Theming',
          'Button size, gaps, title alignment and type variants come from `components.headerBar`.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    onBack: { action: 'onBack' },
    backAccessibilityLabel: { control: 'text' },
  },
  decorators: [withPhoneFrame],
};

export default meta;
type Story = StoryObj<HeaderBarProps>;

export const Playground: Story = {
  args: {
    title: 'Settings',
    onBack: fn(),
  },
  render: (args) => <HeaderBarPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  args: {
    title: 'Settings',
  },
  render: (args) => <HeaderBarDefault {...args} />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const WithBackButton: Story = {
  args: {
    title: 'Profile',
    onBack: fn(),
  },
  render: (args) => <HeaderBarWithBackButton {...args} />,
  parameters: { docs: { source: { code: withBackButtonSource } } },
};

export const WithRightSlot: Story = {
  args: {
    title: 'Inbox',
    onBack: fn(),
  },
  render: (args) => <HeaderBarWithRightSlot {...args} />,
  parameters: { docs: { source: { code: withRightSlotSource } } },
};

export const Untitled: Story = {
  args: {
    onBack: fn(),
  },
  render: (args) => <HeaderBarUntitled {...args} />,
  parameters: { docs: { source: { code: untitledSource } } },
};

export const CustomRenderTitle: Story = {
  name: 'Custom `renderTitle` (brand wordmark)',
  parameters: {
    docs: {
      source: { code: customRenderTitleSource },
      description: {
        story:
          'Use `renderTitle` to drop a custom node in place of the default `Text` title - e.g. a brand wordmark, logo mark, or a two-line stacked title. Wins over the `title` prop when provided.',
      },
    },
  },
  render: (args) => <HeaderBarCustomRenderTitle {...args} />,
  args: {
    onBack: fn(),
  },
};

export const StackedTitleAndSubtitle: Story = {
  name: 'Two-line title via `renderTitle`',
  args: {
    onBack: fn(),
  },
  render: (args) => <HeaderBarStackedTitleAndSubtitle {...args} />,
  parameters: { docs: { source: { code: stackedTitleAndSubtitleSource } } },
};
