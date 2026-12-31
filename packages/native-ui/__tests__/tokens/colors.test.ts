import {
  colors,
  contrastRatio,
  defaultColorPalette,
  getContrastText,
  resolveColorScheme,
  SEMANTIC_COLOR,
  THEME_PRESETS,
} from '../../src/tokens/colors';
import type { ColorScheme, FontColor, ResolveColorOptions } from '../../src/tokens/colors';
import { FONT_COLOR } from '../../src/tokens/palettes/types';

const DEFAULT_OPTIONS: ResolveColorOptions = {
  isDark: false,
  preset: 'default',
  fontColor: 'default',
  highContrast: false,
  customAccent: null,
};

const MODES = [
  { mode: 'light', isDark: false },
  { mode: 'dark', isDark: true },
] as const;

const COLOR_VALUE = /^(#[\da-f]{6}|rgba\([\d., ]+\))$/i;

function resolve(options: Partial<ResolveColorOptions> = {}) {
  return resolveColorScheme({ ...DEFAULT_OPTIONS, ...options });
}

function lightness(color: string): number {
  return contrastRatio(color, '#000000');
}

function warmth(color: string): number {
  return parseInt(color.slice(1, 3), 16) - parseInt(color.slice(5, 7), 16);
}

function textContrast({ textPrimary, background }: ColorScheme): number {
  return contrastRatio(textPrimary, background);
}

describe('resolveColorScheme', () => {
  describe('GIVEN each preset of the default palette', () => {
    describe('WHEN it is resolved for light mode', () => {
      it.each(THEME_PRESETS)(
        'THEN pages and accents have its colors, and cards the white of the palette ($id)',
        ({ id, light }) => {
          expect(resolve({ preset: id })).toMatchObject({
            background: light.bg,
            surface: defaultColorPalette.lightSurface,
            surfaceElevated: defaultColorPalette.lightSurfaceElevated,
            surfaceSecondary: light.secondary,
            primary: light.accent,
            primaryLight: light.accentLight,
            primaryDark: light.accentDark,
          });
        },
      );
    });

    describe('WHEN it is resolved for dark mode', () => {
      it.each(THEME_PRESETS)(
        'THEN pages, cards and accents all have its colors ($id)',
        ({ id, dark }) => {
          expect(resolve({ preset: id, isDark: true })).toMatchObject({
            background: dark.bg,
            surface: dark.secondary,
            surfaceElevated: dark.elevated,
            surfaceSecondary: dark.tertiary,
            primary: dark.accent,
            primaryLight: dark.accentLight,
            primaryDark: dark.accentDark,
          });
        },
      );
    });
  });

  describe('GIVEN the two modes of a preset', () => {
    describe('WHEN their pages are compared', () => {
      it.each(THEME_PRESETS)('THEN the one of dark mode is darker ($id)', ({ id }) => {
        const light = resolve({ preset: id });
        const dark = resolve({ preset: id, isDark: true });

        expect(lightness(dark.background)).toBeLessThan(lightness(light.background));
      });
    });
  });

  describe.each(MODES)('GIVEN the default options in $mode mode', ({ mode, isDark }) => {
    describe('WHEN the color scheme is resolved', () => {
      it('THEN feedback, borders and charts have the colors of that mode', () => {
        expect(resolve({ isDark })).toMatchObject({
          ...defaultColorPalette.semantic[mode],
          ...defaultColorPalette.neutrals[mode],
          chart: defaultColorPalette.chart[mode],
        });
      });

      it('THEN the accent and the four kinds of feedback can be told apart', () => {
        const scheme = resolve({ isDark });
        const fills = Object.values(SEMANTIC_COLOR).map((name) => scheme[name]);

        expect(new Set(fills).size).toBe(5);
      });

      it('THEN ten series of a chart can be told apart', () => {
        expect(new Set(resolve({ isDark }).chart).size).toBe(10);
      });

      it('THEN every value is a color that can be drawn', () => {
        const unusable = Object.values(resolve({ isDark }))
          .flat()
          .filter((color) => !COLOR_VALUE.test(color));

        expect(unusable).toEqual([]);
      });
    });

    describe('WHEN the user asks for more contrast', () => {
      it('THEN text and feedback have the high-contrast colors of that mode', () => {
        const { highContrastText, highContrastSemantic } = defaultColorPalette;

        expect(resolve({ isDark, highContrast: true })).toMatchObject({
          textPrimary: highContrastText[mode].textPrimary,
          ...highContrastSemantic[mode],
        });
      });

      it('THEN the text stands out more from the page', () => {
        const normal = textContrast(resolve({ isDark }));

        expect(textContrast(resolve({ isDark, highContrast: true }))).toBeGreaterThan(normal);
      });
    });

    describe('WHEN the font color is chosen', () => {
      it.each(Object.values(FONT_COLOR))('THEN the text has that color (%s)', (fontColor) => {
        const { textPrimary } = defaultColorPalette.fontColors[fontColor][mode];

        expect(resolve({ isDark, fontColor }).textPrimary).toBe(textPrimary);
      });

      it('THEN warm text is redder and cool text bluer than the default one', () => {
        const warmthOf = (fontColor: FontColor) =>
          warmth(resolve({ isDark, fontColor }).textPrimary);

        expect(warmthOf('warm')).toBeGreaterThan(warmthOf('default'));
        expect(warmthOf('cool')).toBeLessThan(warmthOf('default'));
      });
    });
  });

  describe('GIVEN options containing a custom accent hex color', () => {
    const customAccent = '#FF5733';

    describe('WHEN the color scheme is resolved', () => {
      it.each(MODES)('THEN the primary color equals the provided accent ($mode)', ({ isDark }) => {
        expect(resolve({ isDark, customAccent }).primary).toBe(customAccent);
      });
    });

    describe('WHEN its two shades are derived for light mode', () => {
      it('THEN the tint is lighter and the strong shade darker than the accent', () => {
        const { primaryLight, primaryDark } = resolve({ customAccent });

        expect(lightness(primaryLight)).toBeGreaterThan(lightness(customAccent));
        expect(lightness(primaryDark)).toBeLessThan(lightness(customAccent));
      });
    });

    describe('WHEN its two shades are derived for dark mode', () => {
      it('THEN the tint is darker and the strong shade lighter than the accent', () => {
        const { primaryLight, primaryDark } = resolve({ isDark: true, customAccent });

        expect(lightness(primaryLight)).toBeLessThan(lightness(customAccent));
        expect(lightness(primaryDark)).toBeGreaterThan(lightness(customAccent));
      });
    });
  });
});

describe('resolveColorScheme with a palette of the app', () => {
  describe('GIVEN neutrals that were copied from a whole color scheme', () => {
    describe('WHEN the scheme is resolved with another accent', () => {
      it('THEN only the neutrals come from the copy', () => {
        const palette = {
          ...defaultColorPalette,
          neutrals: {
            ...defaultColorPalette.neutrals,
            light: { ...colors.light, divider: '#dddddd' },
          },
        };
        const options = { ...DEFAULT_OPTIONS, customAccent: '#0055FF' };

        expect(resolveColorScheme(options, palette)).toEqual({
          ...resolveColorScheme(options),
          divider: '#dddddd',
        });
      });
    });
  });
});

describe('getContrastText', () => {
  describe('GIVEN a background for text', () => {
    describe('WHEN getContrastText is called for it', () => {
      it.each([
        { kind: 'white', background: '#FFFFFF', ink: '#0C0C0F' },
        { kind: 'nearly white', background: '#FAFAFA', ink: '#0C0C0F' },
        { kind: 'black', background: '#000000', ink: '#F5F5F7' },
        { kind: 'nearly black', background: '#0C0C0F', ink: '#F5F5F7' },
        { kind: 'not a color', background: 'not-a-color', ink: '#F5F5F7' },
        { kind: 'a broken hex value', background: '#GGG', ink: '#F5F5F7' },
      ])('THEN the ink on $background is $ink ($kind)', ({ background, ink }) => {
        expect(getContrastText(background)).toBe(ink);
      });
    });
  });
});

describe('colors (static fallback)', () => {
  describe('GIVEN the static colors export', () => {
    describe('WHEN it is used without a provider', () => {
      it.each(MODES)('THEN it has the default colors of $mode mode', ({ mode, isDark }) => {
        expect(colors[mode]).toEqual(resolve({ isDark }));
      });
    });
  });
});

describe('THEME_PRESETS', () => {
  describe('GIVEN the ids that apps store in the settings of their users', () => {
    describe('WHEN the presets are listed', () => {
      it('THEN each of them is still there, the default first', () => {
        expect(THEME_PRESETS.map(({ id }) => id)).toEqual([
          'default',
          'midnight',
          'ocean',
          'forest',
          'sunset',
          'rose',
          'amoled',
        ]);
      });
    });
  });
});
