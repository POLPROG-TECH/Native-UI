import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from '../../src/primitives/Divider';
import type { DividerProps } from '../../src/primitives/Divider';
import { DividerPlayground } from '../examples/Divider/Playground';
import { DividerFullWidth } from '../examples/Divider/FullWidth';
import { DividerInsetStory } from '../examples/Divider/InsetStory';
import playgroundSource from '../examples/Divider/Playground.tsx?raw';
import fullWidthSource from '../examples/Divider/FullWidth.tsx?raw';
import insetStorySource from '../examples/Divider/InsetStory.tsx?raw';

const meta: Meta<DividerProps> = {
  title: 'Primitives/Divider',
  component: Divider,
  parameters: {
    docs: {
      description: {
        component: [
          'Thin horizontal separator using theme divider color and hairline width.',
          '',
          '### When to use',
          '- Between list items',
          '- Between content sections',
          '- Visual separation within cards',
          '',
          '### Import',
          '```tsx',
          "import { Divider } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    inset: {
      control: { type: 'number', min: 0, max: 64, step: 4 },
      description: 'Left and right margin inset in pixels',
    },
  },
};

export default meta;
type Story = StoryObj<DividerProps>;

export const Playground: Story = {
  args: { inset: 0 },
  render: (args) => <DividerPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const FullWidth: Story = {
  name: 'Full Width',
  render: () => <DividerFullWidth />,
  parameters: { docs: { source: { code: fullWidthSource } } },
};

export const InsetStory: Story = {
  name: 'With Inset',
  render: () => <DividerInsetStory />,
  parameters: { docs: { source: { code: insetStorySource } } },
};
