import { contrastRatio } from '../../src/tokens/colorUtils';
import { chromaLimit, colorDistance, hexToOklch, oklchToHex } from '../../src/tokens/oklch';

const DEGREES = 180 / Math.PI;
const CHANNEL_STEP = 51;
const CHANNELS = Array.from({ length: 6 }, (_, index) =>
  (index * CHANNEL_STEP).toString(16).padStart(2, '0'),
);
const WEB_SAFE_COLORS = CHANNELS.flatMap((red) =>
  CHANNELS.flatMap((green) => CHANNELS.map((blue) => `#${red}${green}${blue}`)),
);

describe('oklch', () => {
  describe('GIVEN colors from every corner of the screen', () => {
    describe('WHEN they are converted there and back', () => {
      it('THEN each one comes back unchanged', () => {
        const changed = WEB_SAFE_COLORS.filter((hex) => oklchToHex(hexToOklch(hex)) !== hex);

        expect(changed).toEqual([]);
      });
    });
  });

  describe('GIVEN reference values of the OKLCH definition', () => {
    describe('WHEN pure red is converted', () => {
      it('THEN its lightness, chroma and hue match', () => {
        const { lightness, chroma, hue } = hexToOklch('#FF0000');

        expect(lightness).toBeCloseTo(0.628, 3);
        expect(chroma).toBeCloseTo(0.2577, 3);
        expect(hue * DEGREES).toBeCloseTo(29.23, 1);
      });
    });

    describe('WHEN a gray is converted', () => {
      it('THEN it has no chroma', () => {
        expect(hexToOklch('#808080').chroma).toBeLessThan(0.0001);
      });
    });
  });

  describe('GIVEN a color that no screen can show', () => {
    describe('WHEN it is written as hex', () => {
      it('THEN only the chroma gives way, the lightness and the hue stay', () => {
        const wanted = { lightness: 0.7, chroma: 0.39, hue: 2.5 };

        const shown = hexToOklch(oklchToHex(wanted));

        expect(shown.lightness).toBeCloseTo(wanted.lightness, 2);
        expect(shown.hue).toBeCloseTo(wanted.hue, 1);
        expect(shown.chroma).toBeCloseTo(chromaLimit(wanted.lightness, wanted.hue), 2);
      });
    });
  });

  describe('GIVEN lightness at both ends', () => {
    describe('WHEN a strong hue is asked for', () => {
      it('THEN black and white come out', () => {
        expect(oklchToHex({ lightness: 0, chroma: 0.2, hue: 1 })).toBe('#000000');
        expect(contrastRatio(oklchToHex({ lightness: 1, chroma: 0.2, hue: 1 }), '#FFFFFF')).toBe(1);
      });
    });
  });

  describe('GIVEN two colors', () => {
    describe('WHEN their distance is measured', () => {
      it('THEN equal ones are at 0, and black is 1 away from white', () => {
        expect(colorDistance('#7C3AED', '#7C3AED')).toBe(0);
        expect(colorDistance('#000000', '#FFFFFF')).toBeCloseTo(1, 3);
      });
    });
  });
});
