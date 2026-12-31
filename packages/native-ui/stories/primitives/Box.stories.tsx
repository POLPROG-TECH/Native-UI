import type { Meta, StoryObj } from '@storybook/react';
import { Box } from '../../src/primitives/Box';
import type { BoxProps } from '../../src/primitives/Box';
import { BoxPlayground } from '../examples/Box/Playground';
import { BoxSpacing } from '../examples/Box/Spacing';
import { BoxBackgroundColors } from '../examples/Box/BackgroundColors';
import { BoxElevationLevels } from '../examples/Box/ElevationLevels';
import { BoxComposition } from '../examples/Box/Composition';
import playgroundSource from '../examples/Box/Playground.tsx?raw';
import spacingSource from '../examples/Box/Spacing.tsx?raw';
import backgroundColorsSource from '../examples/Box/BackgroundColors.tsx?raw';
import elevationLevelsSource from '../examples/Box/ElevationLevels.tsx?raw';
import compositionSource from '../examples/Box/Composition.tsx?raw';

const meta: Meta<BoxProps> = {
  title: 'Primitives/Box',
  component: Box,
  parameters: {
    docs: {
      description: {
        component: [
          'Low-level layout primitive - a View wrapper accepting token-based props for consistent styling.',
          '',
          '### When to use',
          '- As a container for any layout that needs token-based spacing, colors, or elevation',
          '- When you need a quick wrapper with padding, background, or border radius',
          '- As the building block for custom composed components',
          '',
          '### When NOT to use',
          '- For vertical stacks with gap → use `VStack`',
          '- For horizontal rows with gap → use `HStack`',
          '- When you just need a View with no token props → use plain `View`',
          '',
          '### Import',
          '```tsx',
          "import { Box } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    p: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'],
      description: 'Uniform padding (spacing token)',
    },
    px: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Horizontal padding',
    },
    py: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Vertical padding',
    },
    m: {
      control: 'select',
      options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: 'Uniform margin',
    },
    bg: {
      control: 'select',
      options: [
        'surface',
        'surfaceSecondary',
        'primary',
        'primaryLight',
        'error',
        'errorLight',
        'success',
        'successLight',
      ],
      description: 'Background color token',
    },
    radius: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
      description: 'Border radius token',
    },
    elevation: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
      description: 'Shadow elevation',
    },
    flex: { control: 'number', description: 'Flex value' },
  },
};

export default meta;
type Story = StoryObj<BoxProps>;

export const Playground: Story = {
  args: {
    p: 'lg',
    bg: 'surface',
    radius: 'md',
    elevation: 'sm',
  },
  render: (args) => <BoxPlayground {...args} />,
  parameters: { docs: { source: { code: playgroundSource } } },
};

export const Spacing: Story = {
  name: 'Spacing Tokens',
  render: () => <BoxSpacing />,
  parameters: { docs: { source: { code: spacingSource } } },
};

export const BackgroundColors: Story = {
  name: 'Background Tokens',
  render: () => <BoxBackgroundColors />,
  parameters: { docs: { source: { code: backgroundColorsSource } } },
};

export const ElevationLevels: Story = {
  name: 'Elevation',
  render: () => <BoxElevationLevels />,
  parameters: { docs: { source: { code: elevationLevelsSource } } },
};

export const Composition: Story = {
  name: 'Real-World Composition',
  render: () => <BoxComposition />,
  parameters: { docs: { source: { code: compositionSource } } },
};
