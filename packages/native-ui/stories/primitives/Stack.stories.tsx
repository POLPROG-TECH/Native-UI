import type { Meta, StoryObj } from '@storybook/react';
import { type StackBaseProps } from '../../src/primitives/Stack';
import { StackPlayground } from '../examples/Stack/Playground';
import { StackVStackBasic } from '../examples/Stack/VStackBasic';
import { StackVStackGaps } from '../examples/Stack/VStackGaps';
import { StackHStackBasic } from '../examples/Stack/HStackBasic';
import { StackHStackJustify } from '../examples/Stack/HStackJustify';
import { StackHStackAlign } from '../examples/Stack/HStackAlign';
import { StackNestedStacks } from '../examples/Stack/NestedStacks';
import playgroundSource from '../examples/Stack/Playground.tsx?raw';
import vStackBasicSource from '../examples/Stack/VStackBasic.tsx?raw';
import vStackGapsSource from '../examples/Stack/VStackGaps.tsx?raw';
import hStackBasicSource from '../examples/Stack/HStackBasic.tsx?raw';
import hStackJustifySource from '../examples/Stack/HStackJustify.tsx?raw';
import hStackAlignSource from '../examples/Stack/HStackAlign.tsx?raw';
import nestedStacksSource from '../examples/Stack/NestedStacks.tsx?raw';

const meta: Meta = {
  title: 'Primitives/Stack',
  parameters: {
    publicApi: { imports: ['HStack', 'VStack'] },
    docs: {
      description: {
        component: [
          'Vertical and horizontal stack primitives with token-based gap spacing.',
          '',
          '- **VStack** - `flexDirection: column` with gap',
          '- **HStack** - `flexDirection: row` with gap, default `alignItems: center`',
          '',
          '### Import',
          '```tsx',
          "import { VStack, HStack } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    gap: { control: 'select', options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] },
    align: {
      control: 'select',
      options: ['flex-start', 'flex-end', 'center', 'stretch', 'baseline'],
    },
    justify: {
      control: 'select',
      options: [
        'flex-start',
        'flex-end',
        'center',
        'space-between',
        'space-around',
        'space-evenly',
      ],
    },
    wrap: { control: 'boolean' },
  },
};

export default meta;
type StoryType = StoryObj<StackBaseProps>;

export const Playground: StoryType = {
  args: { gap: 'md' },
  render: (args) => <StackPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const VStackBasic: StoryObj = {
  name: 'VStack - Basic',
  render: () => <StackVStackBasic />,
  parameters: { docs: { source: { code: vStackBasicSource } } },
};

export const VStackGaps: StoryObj = {
  name: 'VStack - Gap Sizes',
  render: () => <StackVStackGaps />,
  parameters: { docs: { source: { code: vStackGapsSource } } },
};

export const HStackBasic: StoryObj = {
  name: 'HStack - Basic',
  render: () => <StackHStackBasic />,
  parameters: { docs: { source: { code: hStackBasicSource } } },
};

export const HStackJustify: StoryObj = {
  name: 'HStack - Justify',
  render: () => <StackHStackJustify />,
  parameters: { docs: { source: { code: hStackJustifySource } } },
};

export const HStackAlign: StoryObj = {
  name: 'HStack - Align',
  render: () => <StackHStackAlign />,
  parameters: { docs: { source: { code: hStackAlignSource } } },
};

export const NestedStacks: StoryObj = {
  name: 'Nested Stacks',
  render: () => <StackNestedStacks />,
  parameters: { docs: { source: { code: nestedStacksSource } } },
};
