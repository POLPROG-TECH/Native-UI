import preview from '../../.storybook/preview';
import { ThemeVariantsDark } from '../examples/ThemeVariants/Dark';
import { ThemeVariantsLight } from '../examples/ThemeVariants/Light';
import darkSource from '../examples/ThemeVariants/Dark.tsx?raw';
import lightSource from '../examples/ThemeVariants/Light.tsx?raw';

const meta = preview.meta({
  title: 'Patterns/Theme variants',
  parameters: {
    canvasPadding: 0,
    docs: {
      description: {
        component:
          'Aurora and Bloom rendered side by side on the components with the largest visual difference - accent fills and the elevated Card surface (colour, corner radius, and shadow all shift between variants).',
      },
    },
  },
});

export const Light = meta.story({
  name: 'Aurora vs Bloom · light',
  render: () => <ThemeVariantsLight />,
  parameters: { docs: { source: { code: lightSource } } },
});

export const Dark = meta.story({
  name: 'Aurora vs Bloom · dark',
  render: () => <ThemeVariantsDark />,
  parameters: { docs: { source: { code: darkSource } } },
});
