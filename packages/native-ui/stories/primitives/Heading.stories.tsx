import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from '../../src/primitives/Heading';
import type { HeadingProps } from '../../src/primitives/Heading';
import { HeadingPlayground } from '../examples/Heading/Playground';
import { HeadingAllLevels } from '../examples/Heading/AllLevels';
import { HeadingWithBodyText } from '../examples/Heading/WithBodyText';
import playgroundSource from '../examples/Heading/Playground.tsx?raw';
import allLevelsSource from '../examples/Heading/AllLevels.tsx?raw';
import withBodyTextSource from '../examples/Heading/WithBodyText.tsx?raw';

const meta: Meta<HeadingProps> = {
  title: 'Primitives/Heading',
  component: Heading,
  parameters: {
    docs: {
      description: {
        component: [
          'Semantic heading component with `accessibilityRole="header"`. Use for all section titles and page headings.',
          '',
          '### vs Text',
          'Use `Heading` instead of `<Text variant="h1">` when the text represents a section heading - it ensures proper screen reader navigation.',
          '',
          '### Levels',
          '- `display` - 48px, splash screens',
          '- `displayMedium` - 32px',
          '- `1` - 32px, page titles (default)',
          '- `2` - 26px, section titles',
          '- `3` - 21px, subsection titles',
          '',
          'Sizes are those of the default `compact` scale. The level is visual: screen readers announce a heading, not its level.',
          '',
          '### Import',
          '```tsx',
          "import { Heading } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    level: { control: 'select', options: [1, 2, 3, 'display', 'displayMedium'] },
    color: { control: 'select', options: ['textPrimary', 'textSecondary', 'primary', 'error'] },
    align: { control: 'select', options: ['auto', 'left', 'center', 'right'] },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<HeadingProps>;

export const Playground: Story = {
  args: {
    level: 1,
    children: 'Page Heading',
  },
  render: (args) => <HeadingPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const AllLevels: Story = {
  name: 'All Heading Levels',
  render: () => <HeadingAllLevels />,
  parameters: { docs: { source: { code: allLevelsSource } } },
};

export const WithBodyText: Story = {
  name: 'Heading + Body Hierarchy',
  render: () => <HeadingWithBodyText />,
  parameters: { docs: { source: { code: withBodyTextSource } } },
};
