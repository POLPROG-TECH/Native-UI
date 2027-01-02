import { brandTheme, type BrandThemeOptions } from '../../src/theme/brandTheme';
import { resolveThemeVariant } from '../../src/theme/variants';
import { resolveColorScheme, type ColorScheme } from '../../src/tokens/colors';
import { contrastRatio, mixHex } from '../../src/tokens/colorUtils';
import { NON_TEXT_CONTRAST } from '../../src/tokens/controlColors';
import { colorDistance, oklchToHex } from '../../src/tokens/oklch';

const AA = 4.5;
const AAA = 7;
/** Five times the least difference that the eye sees side by side. */
const LEAST_FEEDBACK_DISTANCE = 0.1;
/** The share that `Banner` mixes into the surface. */
const BANNER_TINT = 0.08;

const EDGE_CASES = [
  '#000000',
  '#FFFFFF',
  '#FFFF00',
  '#FF0000',
  '#00FF00',
  '#0000FF',
  '#808080',
  '#767676',
  '#F9A8D4',
  '#FDF2F8',
  '#111827',
];
const HUE_COUNT = 12;
const LIGHTNESSES = [0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 0.97];
const CHROMAS = [0.02, 0.1, 0.3];

const HUES = Array.from({ length: HUE_COUNT }, (_, index) => (index / HUE_COUNT) * 2 * Math.PI);
const WHEEL = HUES.flatMap((hue) =>
  LIGHTNESSES.flatMap((lightness) =>
    CHROMAS.map((chroma) => oklchToHex({ lightness, chroma, hue })),
  ),
);
const BRANDS = [...EDGE_CASES, ...WHEEL];

type ColorKey = Exclude<keyof ColorScheme, 'chart'>;

const SURFACES = ['background', 'surface', 'surfaceElevated', 'surfaceSecondary'] as const;
const TEXTS = [
  'textPrimary',
  'textSecondary',
  'textTertiary',
  'primaryText',
  'successText',
  'warningText',
  'errorText',
  'infoText',
] as const;
const FEEDBACK = ['success', 'warning', 'error', 'info'] as const;

const TEXT_PAIRS: ReadonlyArray<readonly [ColorKey, ColorKey]> = [
  ...TEXTS.flatMap((text) => SURFACES.map((surface) => [text, surface] as const)),
  ['primaryText', 'primaryLight'],
  ['textPrimary', 'primaryLight'],
  ['textPrimary', 'surfaceSelected'],
  ['onPrimary', 'primary'],
  ['onSuccess', 'success'],
  ['onWarning', 'warning'],
  ['onError', 'error'],
  ['onInfo', 'info'],
  ['onInverseSurface', 'inverseSurface'],
  ['inversePrimaryText', 'inverseSurface'],
];

const CONTROL_PAIRS: ReadonlyArray<readonly [ColorKey, ColorKey]> = [
  ...SURFACES.flatMap((surface) => [
    ['primaryControl', surface] as const,
    ['controlBorder', surface] as const,
    ['error', surface] as const,
  ]),
  ['controlTrack', 'background'],
  ['controlTrack', 'surface'],
  ['controlTrack', 'surfaceElevated'],
  ['onPrimary', 'primaryControl'],
];

interface Case {
  id: string;
  scheme: ColorScheme;
}

function schemesOf(options: BrandThemeOptions): Case[] {
  const { theme, minTextContrast } = brandTheme(options);
  const { colorPalette } = resolveThemeVariant(theme);

  return [false, true].map((isDark) => ({
    id: `${options.color} ${isDark ? 'dark' : 'light'}`,
    scheme: resolveColorScheme(
      {
        isDark,
        preset: colorPalette.defaultPreset,
        fontColor: 'default',
        highContrast: false,
        customAccent: null,
        minContrast: minTextContrast,
      },
      colorPalette,
    ),
  }));
}

function casesOf(options: Omit<BrandThemeOptions, 'color'>, brands = BRANDS): Case[] {
  return brands.flatMap((color) => schemesOf({ ...options, color }));
}

function pairsBelow(
  cases: Case[],
  pairs: ReadonlyArray<readonly [ColorKey, ColorKey]>,
  minimum: number,
): string[] {
  return cases.flatMap(({ id, scheme }) =>
    pairs
      .filter(([front, back]) => contrastRatio(scheme[front], scheme[back]) < minimum)
      .map(([front, back]) => `${id}: ${front} on ${back}`),
  );
}

function bannerLinksBelow(cases: Case[], minimum: number): string[] {
  return cases.flatMap(({ id, scheme }) =>
    FEEDBACK.filter((tone) => {
      const banner = mixHex(scheme.surface, scheme[tone], BANNER_TINT);

      return contrastRatio(scheme.primaryText, banner) < minimum;
    }).map((tone) => `${id}: link on a ${tone} banner`),
  );
}

function feedbackLikeBrand(cases: Case[]): string[] {
  return cases.flatMap(({ id, scheme }) =>
    FEEDBACK.filter(
      (tone) => colorDistance(scheme.primary, scheme[tone]) < LEAST_FEEDBACK_DISTANCE,
    ).map((tone) => `${id}: ${tone} ${scheme[tone]} next to ${scheme.primary}`),
  );
}

const SETTINGS: ReadonlyArray<{ name: string; settings: Omit<BrandThemeOptions, 'color'> }> = [
  { name: 'the default settings', settings: {} },
  { name: 'white labels', settings: { label: 'white' } },
  { name: 'strongly tinted neutrals', settings: { tint: 1 } },
  { name: 'the shapes of Aurora', settings: { base: 'default' } },
  { name: 'the shapes of Bloom', settings: { base: 'bloom' } },
];

describe('contrast of brand themes', () => {
  describe.each(SETTINGS)(
    'GIVEN brands of every hue, lightness and strength with $name',
    ({ settings }) => {
      const normal = casesOf(settings);
      const high = casesOf({ ...settings, contrast: 'high' });

      describe('WHEN text is measured on everything it can lie on', () => {
        it('THEN it reaches 4.5:1', () => {
          expect(pairsBelow(normal, TEXT_PAIRS, AA)).toEqual([]);
          expect(bannerLinksBelow(normal, AA)).toEqual([]);
        });

        it('THEN it reaches 7:1 in high contrast', () => {
          expect(pairsBelow(high, TEXT_PAIRS, AAA)).toEqual([]);
          expect(bannerLinksBelow(high, AAA)).toEqual([]);
        });
      });

      describe('WHEN controls are measured against the surfaces', () => {
        it('THEN they reach 3:1 in both contrasts', () => {
          expect(pairsBelow([...normal, ...high], CONTROL_PAIRS, NON_TEXT_CONTRAST)).toEqual([]);
        });
      });

      describe('WHEN the feedback colors are compared with the brand', () => {
        it('THEN each one stays easy to tell apart', () => {
          expect(feedbackLikeBrand([...normal, ...high])).toEqual([]);
        });
      });
    },
  );

  describe('GIVEN an app that turns on `highContrast` over a brand theme', () => {
    describe('WHEN the feedback colors are replaced by the stronger ones', () => {
      it('THEN labels stay readable on them and they stay apart from the brand', () => {
        const failures = EDGE_CASES.flatMap((color) => {
          const { colorPalette } = resolveThemeVariant(brandTheme(color).theme);
          const schemeOf = (isDark: boolean) =>
            resolveColorScheme(
              {
                isDark,
                preset: colorPalette.defaultPreset,
                fontColor: 'default',
                highContrast: true,
                customAccent: null,
              },
              colorPalette,
            );
          const cases = [false, true].map((isDark) => ({
            id: `${color} ${isDark}`,
            scheme: schemeOf(isDark),
          }));

          return [...pairsBelow(cases, TEXT_PAIRS, AA), ...feedbackLikeBrand(cases)];
        });

        expect(failures).toEqual([]);
      });
    });
  });
});
