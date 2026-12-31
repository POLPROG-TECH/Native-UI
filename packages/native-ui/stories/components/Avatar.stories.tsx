import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '../../src/components/Avatar';
import type { AvatarProps } from '../../src/components/Avatar';
import { AvatarPlayground } from '../examples/Avatar/Playground';
import { AvatarAllSizes } from '../examples/Avatar/AllSizes';
import { AvatarDifferentColors } from '../examples/Avatar/DifferentColors';
import { AvatarGroupExample } from '../examples/Avatar/AvatarGroup';
import { AvatarWithImage } from '../examples/Avatar/WithImage';
import playgroundSource from '../examples/Avatar/Playground.tsx?raw';
import allSizesSource from '../examples/Avatar/AllSizes.tsx?raw';
import differentColorsSource from '../examples/Avatar/DifferentColors.tsx?raw';
import avatarGroupSource from '../examples/Avatar/AvatarGroup.tsx?raw';
import withImageSource from '../examples/Avatar/WithImage.tsx?raw';

const meta: Meta<AvatarProps> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    docs: {
      description: {
        component: [
          'Circular user avatar showing an image or initials. Automatically calculates text contrast against background.',
          '',
          '### Sizes',
          '| Size | Dimensions | Font | Use case |',
          '|---|---|---|---|',
          '| `sm` | 28px | 11px | Compact lists, inline mentions |',
          '| `md` | 36px | 14px | Standard lists, comments (default) |',
          '| `lg` | 48px | 18px | Profile headers, cards |',
          '| `xl` | 64px | 24px | Profile pages, prominent display |',
          '',
          '### Behavior',
          '- Shows image when `source` is provided',
          '- Falls back to initials with colored background',
          '- Text color automatically contrasts against `color` prop',
          '',
          '### Import',
          '```tsx',
          "import { Avatar } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    initials: { control: 'text', description: '1-2 character initials' },
    color: { control: 'color', description: 'Background color for initials' },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    accessibilityLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<AvatarProps>;

export const Playground: Story = {
  args: { initials: 'JD', color: '#4F46E5', size: 'md', accessibilityLabel: 'John Doe' },
  render: (args) => <AvatarPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => <AvatarAllSizes />,
  parameters: { docs: { source: { code: allSizesSource } } },
};

export const DifferentColors: Story = {
  name: 'Background Colors',
  render: () => <AvatarDifferentColors />,
  parameters: { docs: { source: { code: differentColorsSource } } },
};

export const AvatarGroup: Story = {
  name: 'Avatar Group',
  render: () => <AvatarGroupExample />,
  parameters: { docs: { source: { code: avatarGroupSource } } },
};

export const WithImage: Story = {
  name: 'With Image (Placeholder)',
  render: () => <AvatarWithImage />,
  parameters: { docs: { source: { code: withImageSource } } },
};
