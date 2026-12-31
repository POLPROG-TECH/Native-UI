import {
  familyForWeight,
  spaceGroteskFontFamilies,
  systemFontFamilies,
} from '../../src/tokens/fonts';
import {
  typography,
  FONT_SCALE,
  buildTypography,
  compactTypography,
  resolveTypography,
} from '../../src/tokens/typography';
import type { Typography, TypographyVariant } from '../../src/tokens/typography';
import { typedKeys } from '../../src/utils/typedKeys';

type Metrics = readonly [fontSize: number, lineHeight: number, fontWeight: string];

const REGULAR_METRICS: Record<TypographyVariant, Metrics> = {
  displayLarge: [34, 41, '700'],
  displayMedium: [28, 34, '700'],
  h1: [28, 34, '600'],
  h2: [22, 28, '600'],
  h3: [20, 25, '600'],
  heading: [22, 28, '700'],
  title: [17, 22, '600'],
  bodyLarge: [17, 22, '500'],
  body: [17, 22, '400'],
  bodyMedium: [16, 21, '400'],
  bodySmall: [15, 20, '400'],
  label: [17, 22, '600'],
  labelSmall: [15, 20, '600'],
  caption: [13, 18, '400'],
  overline: [11, 13, '600'],
  mono: [20, 25, '700'],
  monoLarge: [28, 34, '700'],
  monoSmall: [15, 20, '600'],
};

const COMPACT_METRICS: Record<TypographyVariant, Metrics> = {
  displayLarge: [48, 56, '700'],
  displayMedium: [32, 38, '700'],
  h1: [32, 38, '600'],
  h2: [26, 32, '600'],
  h3: [21, 28, '600'],
  heading: [24, 30, '700'],
  title: [18, 24, '600'],
  bodyLarge: [17, 22, '500'],
  body: [15, 22, '400'],
  bodyMedium: [14, 20, '400'],
  bodySmall: [12, 16, '400'],
  label: [13, 18, '600'],
  labelSmall: [12, 16, '600'],
  caption: [11, 14, '400'],
  overline: [10, 12, '600'],
  mono: [18, 24, '700'],
  monoLarge: [32, 38, '700'],
  monoSmall: [13, 18, '600'],
};

const DENSITIES = [
  { density: 'regular', build: buildTypography, metrics: REGULAR_METRICS },
  { density: 'compact', build: compactTypography, metrics: COMPACT_METRICS },
] as const;

const HIERARCHY = [
  { level: 'displayLarge', below: 'displayMedium' },
  { level: 'h1', below: 'h2' },
  { level: 'h2', below: 'h3' },
  { level: 'h3', below: 'body' },
  { level: 'body', below: 'bodySmall' },
  { level: 'bodySmall', below: 'caption' },
  { level: 'caption', below: 'overline' },
] as const;

function metricsOf(scale: Typography) {
  return Object.fromEntries(
    typedKeys(scale).map((variant) => {
      const { fontSize, lineHeight, fontWeight } = scale[variant];

      return [variant, [fontSize, lineHeight, fontWeight]];
    }),
  );
}

describe.each(DENSITIES)('typography tokens ($density)', ({ build, metrics }) => {
  describe('GIVEN the scale for the system fonts', () => {
    const scale = build(systemFontFamilies);

    describe('WHEN its styles are compared to the documentation', () => {
      it('THEN each has the documented size, line height and weight', () => {
        expect(metricsOf(scale)).toEqual(metrics);
      });
    });

    describe('WHEN two levels of the hierarchy meet on a screen', () => {
      it.each(HIERARCHY)('THEN the higher one is larger ($level over $below)', (step) => {
        expect(scale[step.level].fontSize).toBeGreaterThan(scale[step.below].fontSize);
      });
    });

    describe('WHEN a text has several lines', () => {
      it('THEN they do not overlap in any style', () => {
        const overlapping = typedKeys(scale).filter(
          (variant) => scale[variant].lineHeight < scale[variant].fontSize,
        );

        expect(overlapping).toEqual([]);
      });
    });

    describe('WHEN a number changes', () => {
      it.each(['mono', 'monoLarge', 'monoSmall'] as const)(
        'THEN its digits keep their width (%s)',
        (variant) => {
          expect(scale[variant].fontVariant).toContain('tabular-nums');
        },
      );
    });

    describe('WHEN a section title is set in capitals', () => {
      it('THEN its letters are spaced out', () => {
        expect(scale.overline.letterSpacing).toBeGreaterThan(0);
      });
    });
  });

  describe('GIVEN a font with a file for every weight', () => {
    const scale = build(spaceGroteskFontFamilies);

    describe('WHEN a style is drawn', () => {
      it('THEN it names the file of its weight, whichever style it is', () => {
        const misnamed = typedKeys(scale).filter((variant) => {
          const { fontFamily, fontWeight } = scale[variant];

          return fontFamily !== familyForWeight(spaceGroteskFontFamilies, fontWeight);
        });

        expect(misnamed).toEqual([]);
      });
    });
  });
});

describe('typography (static fallback)', () => {
  describe('GIVEN the static typography export', () => {
    describe('WHEN it is used without a provider', () => {
      it('THEN it has the text styles of the platform in its own font', () => {
        expect(typography).toEqual(buildTypography(systemFontFamilies));
      });
    });
  });
});

describe('FONT_SCALE', () => {
  describe('GIVEN the font sizes of the accessibility settings', () => {
    describe('WHEN their steps are read', () => {
      it('THEN the default adds nothing and the others two and four points', () => {
        expect(FONT_SCALE).toEqual({ default: 0, medium: 2, large: 4 });
      });
    });
  });
});

describe('resolveTypography', () => {
  describe('GIVEN the two density presets', () => {
    describe('WHEN each is resolved for the system fonts', () => {
      it('THEN compact and regular return their own scales', () => {
        const compact = resolveTypography('compact', systemFontFamilies);
        const regular = resolveTypography('regular', systemFontFamilies);

        expect(compact).toEqual(compactTypography(systemFontFamilies));
        expect(regular).toEqual(buildTypography(systemFontFamilies));
        expect(compact.body.fontSize).toBeLessThan(regular.body.fontSize);
      });
    });
  });
});
