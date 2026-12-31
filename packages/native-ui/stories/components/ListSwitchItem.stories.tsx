import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react';
import { ListSwitchItem } from '../../src/components/ListSwitchItem';
import type { ListSwitchItemProps } from '../../src/components/ListSwitchItem';
import { ListSwitchItemPlayground } from '../examples/ListSwitchItem/Playground';
import { ListSwitchItemDefault } from '../examples/ListSwitchItem/Default';
import { ListSwitchItemWithSubtitleAndIcon } from '../examples/ListSwitchItem/WithSubtitleAndIcon';
import { ListSwitchItemDisabled } from '../examples/ListSwitchItem/Disabled';
import playgroundSource from '../examples/ListSwitchItem/Playground.tsx?raw';
import defaultSource from '../examples/ListSwitchItem/Default.tsx?raw';
import withSubtitleAndIconSource from '../examples/ListSwitchItem/WithSubtitleAndIcon.tsx?raw';
import disabledSource from '../examples/ListSwitchItem/Disabled.tsx?raw';

const meta: Meta<ListSwitchItemProps> = {
  title: 'Components/ListSwitchItem',
  component: ListSwitchItem,
  parameters: {
    docs: {
      description: {
        component: [
          'Convenience component composing `ListItem` with a `Switch` as the trailing element.',
          '',
          '### When to use',
          '- Settings toggle rows',
          '- Feature enable/disable',
          '',
          '### Import',
          '```tsx',
          "import { ListSwitchItem } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    subtitle: { control: 'text' },
    value: { control: 'boolean' },
    hideDivider: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onValueChange: { action: 'onValueChange' },
  },
};

export default meta;
type Story = StoryObj<ListSwitchItemProps>;

export const Playground: Story = {
  args: { label: 'Dark Mode', value: false, hideDivider: false, onValueChange: fn() },
  render: (args) => <ListSwitchItemPlayground key={String(args.value)} {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Default: Story = {
  render: () => <ListSwitchItemDefault />,
  parameters: { docs: { source: { code: defaultSource } } },
};

export const WithSubtitleAndIcon: Story = {
  name: 'With Subtitle and Icon',
  render: () => <ListSwitchItemWithSubtitleAndIcon />,
  parameters: { docs: { source: { code: withSubtitleAndIconSource } } },
};

export const Disabled: Story = {
  render: () => <ListSwitchItemDisabled />,
  parameters: { docs: { source: { code: disabledSource } } },
};
