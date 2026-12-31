import type { Meta, StoryObj } from '@storybook/react';
import { SystemIcon } from '../../src/primitives/SystemIcon';
import type { SystemIconName, SystemIconProps } from '../../src/primitives/SystemIcon';
import { SystemIconPlayground } from '../examples/SystemIcon/Playground';
import { SystemIconGallery } from '../examples/SystemIcon/Gallery';
import playgroundSource from '../examples/SystemIcon/Playground.tsx?raw';
import gallerySource from '../examples/SystemIcon/Gallery.tsx?raw';

const NAMES: readonly SystemIconName[] = [
  'close',
  'check',
  'alert',
  'info',
  'chevronDown',
  'chevronUp',
  'chevronLeft',
  'chevronRight',
  'plus',
  'minus',
  'search',
  'more',
];

const meta: Meta<SystemIconProps> = {
  title: 'Primitives/SystemIcon',
  component: SystemIcon,
  parameters: {
    docs: {
      description: {
        component: [
          'Interface glyphs drawn with plain Views. Unlike Unicode characters they look the same on iOS and Android, follow the theme color and scale with `size`.',
          '',
          'Decorative: hidden from screen readers, so the owning control provides the accessible name.',
          '',
          '### Import',
          '```tsx',
          "import { SystemIcon } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: NAMES },
    size: { control: { type: 'number', min: 8, max: 64 } },
    color: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<SystemIconProps>;

export const Playground: Story = {
  args: { name: 'check', size: 24 },
  render: (args) => <SystemIconPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Gallery: Story = {
  render: () => <SystemIconGallery />,
  parameters: { docs: { source: { code: gallerySource } } },
};
