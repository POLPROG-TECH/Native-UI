import type { Meta, StoryObj } from '@storybook/react';
import { ElevationScaleExample } from '../examples/Elevation/ElevationScale';
import { ElevationOnDarkExample } from '../examples/Elevation/ElevationOnDark';
import { ElevationRadiusScale } from '../examples/Elevation/RadiusScale';
import elevationScaleSource from '../examples/Elevation/ElevationScale.tsx?raw';
import elevationOnDarkSource from '../examples/Elevation/ElevationOnDark.tsx?raw';
import radiusScaleSource from '../examples/Elevation/RadiusScale.tsx?raw';

const meta: Meta = {
  title: 'Tokens/Radius & Elevation',
  parameters: {
    docs: {
      description: {
        component: [
          'Border-radius and elevation tokens used across native-ui. Both scales',
          'are consumed directly by primitives (`Box`, `Card`, overlays) and via',
          '`useTheme().borderRadius` / `useTheme().elevation`.',
          '',
          '### Import',
          '```tsx',
          "import { Box, elevation, borderRadius } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const ElevationScale: Story = {
  name: 'Elevation Scale',
  render: () => <ElevationScaleExample />,
  parameters: { docs: { source: { code: elevationScaleSource } } },
};

export const ElevationOnDark: Story = {
  name: 'Elevation on Dark Surfaces',
  parameters: {
    docs: {
      source: { code: elevationOnDarkSource },
      description: {
        story:
          'Set **Mode** in the **Appearance** menu to Dark to preview the same scale against a dark surface. Shadows become visually weaker in dark mode; prefer surface-color stepping (e.g. `surface` vs `surfaceSecondary`) to communicate elevation.',
      },
    },
  },
  render: () => <ElevationOnDarkExample />,
};

export const RadiusScale: Story = {
  name: 'Border Radius Scale',
  render: () => <ElevationRadiusScale />,
  parameters: { docs: { source: { code: radiusScaleSource } } },
};
