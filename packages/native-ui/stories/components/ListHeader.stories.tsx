import type { Meta, StoryObj } from '@storybook/react';
import { ListHeader } from '../../src/components/ListHeader';
import type { ListHeaderProps } from '../../src/components/ListHeader';
import { ListHeaderPlayground } from '../examples/ListHeader/Playground';
import { ListHeaderTitleOnly } from '../examples/ListHeader/TitleOnly';
import { ListHeaderWithSubtitle } from '../examples/ListHeader/WithSubtitle';
import { ListHeaderTransform } from '../examples/ListHeader/Transform';
import playgroundSource from '../examples/ListHeader/Playground.tsx?raw';
import titleOnlySource from '../examples/ListHeader/TitleOnly.tsx?raw';
import withSubtitleSource from '../examples/ListHeader/WithSubtitle.tsx?raw';
import transformSource from '../examples/ListHeader/Transform.tsx?raw';

const meta: Meta<ListHeaderProps> = {
  title: 'Components/ListHeader',
  component: ListHeader,
  parameters: {
    docs: {
      description: {
        component: [
          'Screen-level heading for settings and list pages. Uses h1 typography for the title.',
          '',
          '### Import',
          '```tsx',
          "import { ListHeader } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<ListHeaderProps>;

export const Playground: Story = {
  args: { title: 'Settings', subtitle: 'Manage your preferences' },
  render: (args) => <ListHeaderPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const TitleOnly: Story = {
  render: () => <ListHeaderTitleOnly />,
  parameters: { docs: { source: { code: titleOnlySource } } },
};

export const WithSubtitle: Story = {
  render: () => <ListHeaderWithSubtitle />,
  parameters: { docs: { source: { code: withSubtitleSource } } },
};

export const Transform: Story = {
  name: 'Title transforms',
  parameters: {
    docs: {
      source: { code: transformSource },
      description: {
        story:
          'The `transform` prop mirrors CSS `text-transform` and also accepts a custom function for arbitrary transformations (e.g. localization, locale-aware uppercasing).',
      },
    },
  },
  render: () => <ListHeaderTransform />,
};
