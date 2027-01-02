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
  id: 'components-listheader',
  title: 'Components/Lists/ListHeader',
  component: ListHeader,
  parameters: {
    docs: {
      description: {
        component: [
          'The title of a list or a settings screen with an optional subtitle.',
          '',
          '### Sizes',
          '- `lg`: the title of a screen (default)',
          '- `md`: a larger part of a screen',
          '- `sm`: the label of a group of rows',
          '- `xs`: a small muted uppercase label, as in the iOS settings',
          '',
          '### Accessibility',
          '- The title is a heading with the level that matches its size, so a screen reader can jump to it.',
          '',
          '### Theming',
          'The margins and the letter spacing of every size come from `components.listHeader`.',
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
