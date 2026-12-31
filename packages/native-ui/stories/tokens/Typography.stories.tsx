import type { Meta, StoryObj } from '@storybook/react';
import { DEFAULT_TYPOGRAPHY_DENSITY } from '../../src/tokens/typography';
import { TypographyFullScale } from '../examples/Typography/FullScale';
import { TypographyFontScaling } from '../examples/Typography/FontScaling';
import { TypographyTypeComparison } from '../examples/Typography/TypeComparison';
import { TypographyCompactVsRegular } from '../examples/Typography/CompactVsRegular';
import { TypographyDefaultFontFamilies } from '../examples/Typography/DefaultFontFamilies';
import fullScaleSource from '../examples/Typography/FullScale.tsx?raw';
import fontScalingSource from '../examples/Typography/FontScaling.tsx?raw';
import typeComparisonSource from '../examples/Typography/TypeComparison.tsx?raw';
import compactVsRegularSource from '../examples/Typography/CompactVsRegular.tsx?raw';
import defaultFontFamiliesSource from '../examples/Typography/DefaultFontFamilies.tsx?raw';

const meta: Meta = {
  title: 'Tokens/Typography',
  parameters: {
    docs: {
      description: {
        component: [
          `native-ui ships **two built-in scales**. The provider default is **\`${DEFAULT_TYPOGRAPHY_DENSITY}\`** (editorial / branded) and the \`regular\` scale follows the iOS text styles. Pick a scale via \`<NativeUIProvider config={{ typography: 'regular' | 'compact' }}>\` or pass a fully-formed \`Typography\` object for full control.`,
          '',
          '### Scales',
          '- **`compact` (default)** - editorial scale: displayLarge=48, h1=32, h2=26, h3=21, body=15, caption=11. Smaller text and larger displays.',
          '- **`regular`** - iOS text styles (17px body, 28px h1).',
          '',
          '### Default font family',
          '- The provider defaults `fontFamilies` to `spaceGroteskFontFamilies` - the branded Space Grotesk family.',
          '- Your app must load the Space Grotesk TTFs (e.g. `@expo-google-fonts/space-grotesk`).',
          '- Set `fontFamilies: systemFontFamilies` in `config` to fall back to San Francisco (iOS) / Roboto (Android).',
          '',
          '### Import',
          '```tsx',
          'import {',
          '  NativeUIProvider,',
          '  compactTypography,',
          '  spaceGroteskFontFamilies,',
          '  systemFontFamilies,',
          "} from '@polprog/native-ui';",
          '```',
        ].join('\n'),
      },
    },
  },
};

export default meta;

export const FullScale: StoryObj = {
  name: 'Full Typography Scale',
  render: () => <TypographyFullScale />,
  parameters: { docs: { source: { code: fullScaleSource } } },
};

export const FontScaling: StoryObj = {
  name: 'Font Scale Accessibility',
  render: () => <TypographyFontScaling />,
  parameters: { docs: { source: { code: fontScalingSource } } },
};

export const TypeComparison: StoryObj = {
  name: 'Side-by-Side Comparison',
  render: () => <TypographyTypeComparison />,
  parameters: { docs: { source: { code: typeComparisonSource } } },
};

export const CompactVsRegular: StoryObj = {
  name: 'Compact (default) vs Regular',
  parameters: {
    docs: {
      source: { code: compactVsRegularSource },
      description: {
        story:
          'Side-by-side comparison of the two built-in scales. The provider default is `compact` (editorial). Opt out with `<NativeUIProvider config={{ typography: "regular" }}>` for the iOS-native scale.',
      },
    },
  },
  render: () => <TypographyCompactVsRegular />,
};

export const DefaultFontFamilies: StoryObj = {
  name: 'Default font families',
  parameters: {
    docs: {
      source: { code: defaultFontFamiliesSource },
      description: {
        story:
          '`NativeUIProvider` defaults `fontFamilies` to `spaceGroteskFontFamilies`. Apps that do not load those TTFs can pass `fontFamilies={systemFontFamilies}` to fall back to the platform default.',
      },
    },
  },
  render: () => <TypographyDefaultFontFamilies />,
};
