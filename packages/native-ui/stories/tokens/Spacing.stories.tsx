import type { Meta, StoryObj } from '@storybook/react';
import { SpacingScaleExample } from '../examples/Spacing/SpacingScale';
import { SpacingBorderRadiusScale } from '../examples/Spacing/BorderRadiusScale';
import { SpacingIconSizes } from '../examples/Spacing/IconSizes';
import { SpacingAllTokens } from '../examples/Spacing/AllTokens';
import spacingScaleSource from '../examples/Spacing/SpacingScale.tsx?raw';
import borderRadiusScaleSource from '../examples/Spacing/BorderRadiusScale.tsx?raw';
import iconSizesSource from '../examples/Spacing/IconSizes.tsx?raw';
import allTokensSource from '../examples/Spacing/AllTokens.tsx?raw';

const meta: Meta = {
  title: 'Tokens/Spacing',
  parameters: {
    docs: {
      description: {
        component: [
          'native-ui uses a spacing scale with 10 named values from `2xs` (2px) to `3xl` (56px). Use them as props of `Box`, `VStack` and `HStack`, or read `theme.spacing`.',
          '',
          '### Import',
          '```tsx',
          "import { Box, spacing, useTheme, VStack } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;

export const SpacingScale: StoryObj = {
  name: 'Spacing Scale',
  render: () => <SpacingScaleExample />,
  parameters: { docs: { source: { code: spacingScaleSource } } },
};

export const BorderRadiusScale: StoryObj = {
  name: 'Border Radius',
  render: () => <SpacingBorderRadiusScale />,
  parameters: { docs: { source: { code: borderRadiusScaleSource } } },
};

export const IconSizes: StoryObj = {
  name: 'Icon Sizes',
  render: () => <SpacingIconSizes />,
  parameters: { docs: { source: { code: iconSizesSource } } },
};

export const AllTokens: StoryObj = {
  name: 'All Spacing Tokens',
  render: () => <SpacingAllTokens />,
  parameters: { docs: { source: { code: allTokensSource } } },
};
