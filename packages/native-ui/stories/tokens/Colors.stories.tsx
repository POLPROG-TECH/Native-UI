import type { Meta, StoryObj } from '@storybook/react';
import { ColorsLightTheme } from '../examples/Colors/LightTheme';
import { ColorsDarkTheme } from '../examples/Colors/DarkTheme';
import { ColorsAllPresets } from '../examples/Colors/AllPresets';
import { ColorsChartColors } from '../examples/Colors/ChartColors';
import { ColorsContrastTextDemo } from '../examples/Colors/ContrastTextDemo';
import lightThemeSource from '../examples/Colors/LightTheme.tsx?raw';
import darkThemeSource from '../examples/Colors/DarkTheme.tsx?raw';
import allPresetsSource from '../examples/Colors/AllPresets.tsx?raw';
import chartColorsSource from '../examples/Colors/ChartColors.tsx?raw';
import contrastTextDemoSource from '../examples/Colors/ContrastTextDemo.tsx?raw';

const meta: Meta = {
  title: 'Tokens/Colors',
  parameters: {
    docs: {
      description: {
        component: [
          'native-ui uses a semantic color system. Aurora has 7 theme presets, Bloom 4 and Lumen 5, each with a light and a dark variant.',
          '',
          '### Color categories',
          '- **Surfaces** - background, surface, surfaceElevated, surfaceSecondary',
          '- **Text** - textPrimary, textSecondary, textTertiary, onPrimary',
          '- **Accent** - primary, primaryLight, primaryDark',
          '- **Semantic** - success, warning, error, info (+ light tints of the first three)',
          '- **System** - border, borderLight, divider, shadow, overlay',
          '- **Chart** - 10-color palette for data visualization',
          '',
          '### Import',
          '```tsx',
          "import { useColors } from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;

export const LightTheme: StoryObj = {
  name: 'Light Theme (Default)',
  render: () => <ColorsLightTheme />,
  parameters: { docs: { source: { code: lightThemeSource } } },
};

export const DarkTheme: StoryObj = {
  name: 'Dark Theme (Default)',
  render: () => <ColorsDarkTheme />,
  parameters: { docs: { source: { code: darkThemeSource } } },
};

export const AllPresets: StoryObj = {
  name: 'All Theme Presets',
  render: () => <ColorsAllPresets />,
  parameters: { docs: { source: { code: allPresetsSource } } },
};

export const ChartColors: StoryObj = {
  name: 'Chart Palette',
  render: () => <ColorsChartColors />,
  parameters: { docs: { source: { code: chartColorsSource } } },
};

export const ContrastTextDemo: StoryObj = {
  name: 'Contrast Text',
  render: () => <ColorsContrastTextDemo />,
  parameters: {
    /* Neither text color reaches 4.5:1 on the middle gray, which the story says. */
    a11y: { options: { rules: { 'color-contrast': { enabled: false } } } },
    docs: { source: { code: contrastTextDemoSource } },
  },
};
