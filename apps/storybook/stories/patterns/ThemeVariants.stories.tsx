import preview from '../../.storybook/preview';
import { ThemeVariantsBrand } from '../examples/ThemeVariants/Brand';
import { ThemeVariantsDark } from '../examples/ThemeVariants/Dark';
import { ThemeVariantsLight } from '../examples/ThemeVariants/Light';
import brandSource from '../examples/ThemeVariants/Brand.tsx?raw';
import darkSource from '../examples/ThemeVariants/Dark.tsx?raw';
import lightSource from '../examples/ThemeVariants/Light.tsx?raw';

const meta = preview.meta({
  title: 'Patterns/Theme variants',
  parameters: {
    canvasPadding: 0,
    docs: {
      description: {
        component:
          'Aurora, Bloom and Lumen side by side on the components that differ most: accent fills, the switch and the raised card. Colour, corners, shadow and motion all belong to the variant.',
      },
    },
  },
});

export const Light = meta.story({
  name: 'All variants · light',
  render: () => <ThemeVariantsLight />,
  parameters: { docs: { source: { code: lightSource } } },
});

export const Dark = meta.story({
  name: 'All variants · dark',
  render: () => <ThemeVariantsDark />,
  parameters: { docs: { source: { code: darkSource } } },
});

export const Brand = meta.story({
  name: 'From one brand color',
  render: () => <ThemeVariantsBrand />,
  parameters: {
    docs: {
      source: { code: brandSource },
      description: {
        story:
          '`brandTheme` makes the whole theme from one color. Try your own in Guides / Theme editor.',
      },
    },
  },
});
