import { brandTheme, inspectBrand, type BrandThemeOptions } from '../../src/theme/brandTheme';
import { lumenThemeVariant, resolveThemeVariant } from '../../src/theme/variants';
import type { ColorPalette } from '../../src/tokens/colors';
import { contrastRatio } from '../../src/tokens/colorUtils';
import { colorDistance, hexToOklch } from '../../src/tokens/oklch';
import { defined } from '../shared/defined';
import { withDev } from '../shared/withDev';

const VIOLET = '#7C3AED';
const YELLOW = '#FACC15';
const BLUE = '#3B82F6';
const WHITE = '#FFFFFF';
const BLACK = '#000000';
/** Neither white nor near-black reaches 7:1 on it. */
const MIDDLE_GRAY = '#767676';
const LEAST_SEEN_DIFFERENCE = 0.02;

function paletteOf(brand: string | BrandThemeOptions): ColorPalette {
  return resolveThemeVariant(brandTheme(brand).theme).colorPalette;
}

function shadesOf(brand: string | BrandThemeOptions) {
  return defined(paletteOf(brand).presets[0]);
}

function chromaOf(hex: string): number {
  return hexToOklch(hex).chroma;
}

describe('brandTheme', () => {
  describe('GIVEN a brand color that carries a readable label', () => {
    describe('WHEN a theme is made from it', () => {
      it('THEN both modes fill with exactly that color', () => {
        const { light, dark } = shadesOf(VIOLET);

        expect(light.accent).toBe(VIOLET);
        expect(dark.accent).toBe(VIOLET);
      });

      it('THEN the rest of the look comes from Lumen', () => {
        const variant = resolveThemeVariant(brandTheme(VIOLET).theme);

        expect(variant.borderRadius).toBe(lumenThemeVariant.borderRadius);
        expect(variant.fontFamilies).toBe(lumenThemeVariant.fontFamilies);
        expect(variant.elevation).toBe(lumenThemeVariant.elevation);
      });

      it('THEN the config leaves the contrast minimum alone', () => {
        expect(brandTheme(VIOLET)).not.toHaveProperty('minTextContrast');
      });
    });

    describe('WHEN it is written in short form', () => {
      it('THEN it is read as the long one', () => {
        expect(shadesOf('#F00').light.accent).toBe('#FF0000');
      });
    });
  });

  describe('GIVEN the same input twice', () => {
    describe('WHEN it is passed while rendering', () => {
      it('THEN the same object comes back, so the provider keeps its theme', () => {
        expect(brandTheme(VIOLET)).toBe(brandTheme(VIOLET));
        expect(brandTheme({ color: VIOLET, tint: 0.2 })).toBe(
          brandTheme({ color: VIOLET, tint: 0.2 }),
        );
      });
    });

    describe('WHEN an option differs', () => {
      it('THEN a different theme comes back', () => {
        expect(brandTheme({ color: VIOLET, tint: 0.2 })).not.toBe(
          brandTheme({ color: VIOLET, tint: 0.3 }),
        );
      });
    });

    describe('WHEN a color picker went through many colors in between', () => {
      it('THEN the theme is made again with equal values', () => {
        const before = brandTheme(VIOLET);

        Array.from({ length: 30 }, (_, index) => brandTheme(`#0000${index + 10}`));

        expect(brandTheme(VIOLET)).toEqual(before);
      });
    });
  });

  describe('GIVEN a bright brand', () => {
    describe('WHEN the accent has to be seen without a label in light mode', () => {
      it('THEN the control takes a deeper shade of the same hue', () => {
        const { accent, accentControl } = shadesOf(YELLOW).light;
        const control = defined(accentControl);

        expect(accent).toBe(YELLOW);
        expect(contrastRatio(control, WHITE)).toBeGreaterThanOrEqual(3);
        expect(hexToOklch(control).hue).toBeCloseTo(hexToOklch(YELLOW).hue, 1);
      });
    });
  });

  describe('GIVEN a brand without a hue', () => {
    describe('WHEN it would sink into the surface', () => {
      it('THEN black turns near-white in dark mode and white turns near-black in light mode', () => {
        expect(hexToOklch(shadesOf(BLACK).dark.accent).lightness).toBeGreaterThan(0.9);
        expect(shadesOf(BLACK).light.accent).toBe(BLACK);
        expect(hexToOklch(shadesOf(WHITE).light.accent).lightness).toBeLessThan(0.3);
        expect(shadesOf(WHITE).dark.accent).toBe(WHITE);
      });

      it('THEN the neutrals are pure grays', () => {
        const { bg, secondary } = shadesOf({ color: '#808080', tint: 1 }).dark;

        expect(chromaOf(bg)).toBeLessThan(0.001);
        expect(chromaOf(secondary)).toBeLessThan(0.001);
      });
    });
  });

  describe('GIVEN different tints', () => {
    describe('WHEN the neutrals are compared', () => {
      it('THEN 0 gives pure grays and more gives a stronger hint of the brand', () => {
        const [none, some, most] = [0, 0.5, 1].map((tint) =>
          chromaOf(shadesOf({ color: VIOLET, tint }).dark.secondary),
        );

        expect(none).toBeLessThan(0.001);
        expect(some).toBeGreaterThan(defined(none) + 0.005);
        expect(most).toBeGreaterThan(defined(some) + 0.005);
      });

      it('THEN values out of range work like the nearest end', () => {
        const at = (tint: number) => shadesOf({ color: VIOLET, tint }).dark.secondary;

        expect(at(4)).toBe(at(1));
        expect(at(-4)).toBe(at(0));
      });

      it('THEN every neutral keeps the lightness of the base', () => {
        const base = defined(lumenThemeVariant.colorPalette.presets[0]);
        const { bg } = shadesOf({ color: VIOLET, tint: 1 }).dark;

        expect(hexToOklch(bg).lightness).toBeCloseTo(hexToOklch(base.dark.bg).lightness, 2);
      });
    });
  });

  describe('GIVEN white labels', () => {
    describe('WHEN white is hard to read on the brand', () => {
      it('THEN the brand gets just deep enough to carry it', () => {
        const { accent } = shadesOf({ color: BLUE, label: 'white' }).light;

        expect(contrastRatio(BLUE, WHITE)).toBeLessThan(4.5);
        expect(contrastRatio(accent, WHITE)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(accent, WHITE)).toBeLessThan(4.65);
      });
    });

    describe('WHEN the brand is gray', () => {
      it('THEN it works like auto', () => {
        const white = shadesOf({ color: WHITE, label: 'white' });

        expect(white.dark.accent).toBe(WHITE);
      });
    });
  });

  describe('GIVEN high contrast', () => {
    describe('WHEN the config is built', () => {
      it('THEN it also asks the provider for 7:1', () => {
        expect(brandTheme({ color: VIOLET, contrast: 'high' }).minTextContrast).toBe(7);
      });
    });
  });

  describe('GIVEN another base', () => {
    describe('WHEN its name or the variant itself is passed', () => {
      it('THEN the shapes come from it', () => {
        const round = { ...lumenThemeVariant, borderRadius: { ...lumenThemeVariant.borderRadius } };

        expect(resolveThemeVariant(brandTheme({ color: VIOLET, base: 'bloom' }).theme).id).toBe(
          'bloom',
        );
        expect(
          resolveThemeVariant(brandTheme({ color: VIOLET, base: round }).theme).borderRadius,
        ).toEqual(round.borderRadius);
      });
    });
  });

  describe('GIVEN a chart', () => {
    describe('WHEN its series are listed', () => {
      it('THEN the brand leads, and no series looks like it', () => {
        const [first, ...others] = paletteOf('#04755D').chart.light;

        expect(first).toBe('#04755D');
        expect(others).toHaveLength(lumenThemeVariant.colorPalette.chart.light.length - 1);
        expect(others.every((color) => colorDistance(color, '#04755D') > 0.1)).toBe(true);
      });
    });
  });

  describe('GIVEN an invalid color', () => {
    describe('WHEN a theme is made from it', () => {
      it('THEN development warns and the base theme is used', () => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        withDev(() => {
          const { theme } = brandTheme('not a color');

          expect(resolveThemeVariant(theme)).toBe(lumenThemeVariant);
        });

        expect(warn).toHaveBeenCalledWith(expect.stringContaining('Invalid brand color'));
        warn.mockRestore();
      });

      it('THEN the contrast that was asked for stays', () => {
        expect(brandTheme({ color: 'teal', contrast: 'high' }).minTextContrast).toBe(7);
      });
    });
  });
});

describe('inspectBrand', () => {
  describe('GIVEN a color that is used as it is', () => {
    describe('WHEN it is inspected', () => {
      it('THEN nothing is adjusted', () => {
        expect(inspectBrand(VIOLET)).toEqual({
          requested: VIOLET,
          light: { used: VIOLET, isAdjusted: false },
          dark: { used: VIOLET, isAdjusted: false },
        });
      });
    });
  });

  describe('GIVEN a color on which no label reaches the minimum', () => {
    describe('WHEN it is inspected in high contrast', () => {
      it('THEN the report names the fill that the theme uses', () => {
        const brand: BrandThemeOptions = { color: MIDDLE_GRAY, contrast: 'high' };

        const report = defined(inspectBrand(brand));

        expect(report.light.isAdjusted).toBe(true);
        expect(report.light.used).toBe(shadesOf(brand).light.accent);
        expect(report.dark.used).toBe(shadesOf(brand).dark.accent);
      });
    });
  });

  describe('GIVEN a color that misses the minimum by very little', () => {
    describe('WHEN it is moved', () => {
      it('THEN the eye does not see the move', () => {
        const almost = '#DE0A0A';
        const { used } = defined(inspectBrand({ color: almost, label: 'white' })).dark;

        expect(colorDistance(used, almost)).toBeLessThan(LEAST_SEEN_DIFFERENCE);
      });
    });
  });

  describe('GIVEN an invalid color', () => {
    describe('WHEN it is inspected', () => {
      it('THEN there is no report', () => {
        expect(inspectBrand('#12')).toBeNull();
      });
    });
  });
});
