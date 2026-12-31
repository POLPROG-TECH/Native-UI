import React from 'react';
import { render, renderHook } from '@testing-library/react';

import { NativeUIProvider, useColors, useSemantic, useTheme } from '../../src/theme';
import { colors } from '../../src/tokens/colors';
import { systemFontFamilies } from '../../src/tokens/fonts';
import {
  buildTypography,
  FONT_SCALE,
  resolveTypography,
  type Typography,
} from '../../src/tokens/typography';
import { typedKeys } from '../../src/utils/typedKeys';
import { captureTheme } from '../test-utils';

function wrapper(config?: React.ComponentProps<typeof NativeUIProvider>['config']) {
  return ({ children }: { children: React.ReactNode }) => (
    <NativeUIProvider config={config}>{children}</NativeUIProvider>
  );
}

function sizesOf(typography: Typography) {
  return typedKeys(typography).map((variant) => {
    const { fontSize, lineHeight } = typography[variant];

    return { variant, fontSize, lineHeight };
  });
}

describe('NativeUIProvider / useTheme', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN a tree without a NativeUIProvider ancestor', () => {
    describe('WHEN useTheme is invoked', () => {
      it('THEN a descriptive error mentioning NativeUIProvider is thrown', () => {
        const callOutside = () => renderHook(() => useTheme());

        expect(callOutside).toThrow(/NativeUIProvider/);
      });
    });
  });

  describe('GIVEN a provider with a fixed color mode', () => {
    describe('WHEN useTheme is read inside it', () => {
      it.each([
        { colorMode: 'dark', isDark: true },
        { colorMode: 'light', isDark: false },
      ] as const)('THEN the theme has the colors of $colorMode mode', ({ colorMode, isDark }) => {
        const theme = captureTheme({ colorMode });

        expect(theme.isDark).toBe(isDark);
        expect(theme.colors).toEqual(colors[colorMode]);
      });
    });
  });

  describe('GIVEN a provider with colorMode="system"', () => {
    describe('WHEN the device is set to a mode', () => {
      it.each([
        { scheme: 'dark', isDark: true },
        { scheme: 'light', isDark: false },
      ] as const)('THEN the theme mirrors it ($scheme)', ({ scheme, isDark }) => {
        const reactNative: typeof import('react-native') = require('react-native');
        jest.spyOn(reactNative, 'useColorScheme').mockReturnValue(scheme);

        expect(captureTheme({ colorMode: 'system' }).isDark).toBe(isDark);
      });
    });
  });

  describe('GIVEN two providers that differ only in fontSize preference', () => {
    describe('WHEN their text styles are compared', () => {
      it.each(['medium', 'large'] as const)(
        'THEN every style and its line height grow by the step of that size (%s)',
        (fontSize) => {
          const step = FONT_SCALE[fontSize];
          const base = sizesOf(captureTheme().typography);

          const scaled = sizesOf(captureTheme({ fontSize }).typography);

          expect(scaled).toEqual(
            base.map((style) => ({
              variant: style.variant,
              fontSize: style.fontSize + step,
              lineHeight: style.lineHeight + step,
            })),
          );
        },
      );
    });
  });

  describe('GIVEN a provider with reduceAnimations=true', () => {
    describe('WHEN useTheme is read', () => {
      it('THEN the flag is surfaced on the theme object', () => {
        expect(captureTheme({ reduceAnimations: true }).reduceAnimations).toBe(true);
      });
    });
  });

  describe('GIVEN a provider overriding the `actionPrimary` semantic color', () => {
    describe('WHEN useSemantic is read', () => {
      it('THEN the override is reflected in the resolved tokens', () => {
        const { result } = renderHook(() => useSemantic(), {
          wrapper: wrapper({
            colorMode: 'light',
            semanticTokens: { colors: { actionPrimary: 'primaryLight' } },
          }),
        });

        expect(result.current.colors.actionPrimary).toBe('primaryLight');
      });
    });
  });

  describe('GIVEN a provider that picks a typography density', () => {
    describe('WHEN useTheme is read', () => {
      it.each([
        { typography: 'regular', density: 'regular' },
        { typography: 'compact', density: 'compact' },
        { typography: undefined, density: 'compact' },
      ] as const)(
        'THEN the text styles are the ones of $density for typography=$typography',
        ({ typography, density }) => {
          const theme = captureTheme({ typography });

          expect(theme.typography).toEqual(resolveTypography(density, theme.fontFamilies));
        },
      );
    });
  });

  describe('GIVEN a provider with a typography of its own', () => {
    describe('WHEN it is a finished scale', () => {
      it('THEN the supplied values are used verbatim', () => {
        const scale = buildTypography(systemFontFamilies);
        const typography = { ...scale, bodyMedium: { ...scale.bodyMedium, fontSize: 42 } };

        expect(captureTheme({ typography }).typography).toEqual(typography);
      });
    });

    describe('WHEN it is a function', () => {
      it('THEN it builds the scale from the fonts of the theme', () => {
        const { fontFamilies, typography } = captureTheme({
          typography: buildTypography,
          fontFamilies: { bold: 'Brand-Bold' },
        });

        expect(typography).toEqual(buildTypography(fontFamilies));
        expect(typography.displayLarge.fontFamily).toBe('Brand-Bold');
      });
    });
  });

  describe('GIVEN a provider tree', () => {
    describe('WHEN useColors is invoked', () => {
      it('THEN it returns the colors of the current theme', () => {
        const { result } = renderHook(() => useColors(), { wrapper: wrapper() });

        expect(result.current).toEqual(captureTheme({}).colors);
      });
    });
  });

  describe('GIVEN a NativeUIProvider with default configuration', () => {
    describe('WHEN arbitrary children are rendered inside it', () => {
      it('THEN the children appear in the DOM', () => {
        const { getByText } = render(
          <NativeUIProvider>
            <span>hello</span>
          </NativeUIProvider>,
        );

        expect(getByText('hello')).toBeInTheDocument();
      });
    });
  });
});
