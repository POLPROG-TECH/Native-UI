import type { Platform } from 'react-native';
import {
  spacing,
  borderRadius,
  iconSize,
  hitSlop,
  elevation,
  duration,
  zIndex,
  opacity,
  borderWidth,
  easing,
  glowShadow,
} from '../../src/tokens/spacing';
import { defined } from '../shared/defined';

type SpacingTokens = typeof import('../../src/tokens/spacing');

const ELEVATION_STEPS = [
  { level: 'xs', below: 'none' },
  { level: 'sm', below: 'xs' },
  { level: 'md', below: 'sm' },
  { level: 'lg', below: 'md' },
  { level: 'xl', below: 'lg' },
] as const;

function loadTokens(platform: typeof Platform.OS): SpacingTokens {
  let tokens: SpacingTokens | undefined;

  jest.isolateModules(() => {
    const reactNative: typeof import('react-native') = require('react-native');
    reactNative.Platform.OS = platform;
    tokens = require('../../src/tokens/spacing');
  });

  return defined(tokens, 'spacing tokens');
}

describe('spacing tokens', () => {
  describe('GIVEN the exported spacing object', () => {
    describe('WHEN it is compared to the expected scale', () => {
      it('THEN the object matches the documented scale exactly', () => {
        expect(spacing).toEqual({
          '2xs': 2,
          xs: 4,
          sm: 8,
          smPlus: 12,
          md: 16,
          mdPlus: 20,
          lg: 24,
          xl: 32,
          '2xl': 40,
          '3xl': 56,
        });
      });
    });
  });
});

describe('borderRadius tokens', () => {
  describe('GIVEN the exported borderRadius object', () => {
    describe('WHEN it is compared to the expected scale', () => {
      it('THEN the object matches the documented scale exactly', () => {
        expect(borderRadius).toEqual({
          xs: 6,
          sm: 10,
          md: 14,
          lg: 18,
          xl: 24,
          '2xl': 32,
          full: 9999,
        });
      });
    });
  });
});

describe('iconSize tokens', () => {
  describe('GIVEN the exported iconSize object', () => {
    describe('WHEN it is compared to the expected scale', () => {
      it('THEN the object matches the documented scale exactly', () => {
        expect(iconSize).toEqual({ sm: 16, md: 20, lg: 24, xl: 32 });
      });
    });
  });
});

describe('hitSlop tokens', () => {
  describe('GIVEN the exported hitSlop object', () => {
    describe('WHEN its platform presets are read', () => {
      it('THEN each platform preset uses the documented uniform insets', () => {
        const ios = hitSlop.ios;
        const android = hitSlop.android;

        expect(ios).toEqual({ top: 8, bottom: 8, left: 8, right: 8 });
        expect(android).toEqual({ top: 10, bottom: 10, left: 10, right: 10 });
      });
    });
  });
});

describe('elevation tokens', () => {
  describe('GIVEN iOS, which draws shadows', () => {
    describe('WHEN a level is compared to the one below it', () => {
      it.each(ELEVATION_STEPS)(
        'THEN its shadow is stronger and wider ($level over $below)',
        ({ level, below }) => {
          const { shadowOpacity, shadowRadius } = elevation[below];

          expect(elevation[level].shadowOpacity).toBeGreaterThan(Number(shadowOpacity));
          expect(elevation[level].shadowRadius).toBeGreaterThan(Number(shadowRadius));
        },
      );
    });

    describe('WHEN a surface is flat', () => {
      it('THEN it has no shadow', () => {
        expect(elevation.none.shadowOpacity).toBe(0);
      });
    });
  });

  describe('GIVEN Android, which draws the shadow of a height', () => {
    describe('WHEN a level is compared to the one below it', () => {
      it.each(ELEVATION_STEPS)('THEN it does not lie lower ($level over $below)', (step) => {
        const levels = loadTokens('android').elevation;

        expect(levels[step.level].elevation).toBeGreaterThanOrEqual(
          Number(levels[step.below].elevation),
        );
      });
    });

    describe('WHEN a surface is raised by any level', () => {
      it.each(ELEVATION_STEPS)('THEN it lies above a flat one ($level)', ({ level }) => {
        const levels = loadTokens('android').elevation;

        expect(levels.none.elevation).toBe(0);
        expect(levels[level].elevation).toBeGreaterThan(0);
      });
    });
  });
});

describe('duration tokens', () => {
  describe('GIVEN the exported duration object', () => {
    describe('WHEN the timing values are read', () => {
      it('THEN each value matches the documented duration', () => {
        const { instant, fast, normal, slow } = duration;

        expect(instant).toBe(100);
        expect(fast).toBe(200);
        expect(normal).toBe(300);
        expect(slow).toBe(500);
      });
    });
  });
});

describe('zIndex tokens', () => {
  describe('GIVEN the exported zIndex object', () => {
    describe('WHEN each successive layer is compared to the next', () => {
      it('THEN values strictly increase along the layering order', () => {
        const { base, card, stickyHeader, overlay, modal, toast } = zIndex;

        expect(base).toBeLessThan(card);
        expect(card).toBeLessThan(stickyHeader);
        expect(stickyHeader).toBeLessThan(overlay);
        expect(overlay).toBeLessThan(modal);
        expect(modal).toBeLessThan(toast);
      });
    });
  });
});

describe('opacity tokens', () => {
  describe('GIVEN the exported opacity object', () => {
    describe('WHEN each value is checked against the allowed range', () => {
      it('THEN every value is greater than 0 and at most 1', () => {
        Object.values(opacity).forEach((value) => {
          expect(value).toBeGreaterThan(0);
          expect(value).toBeLessThanOrEqual(1);
        });
      });
    });

    describe('WHEN the disabled value is read', () => {
      it('THEN it equals 0.5', () => {
        const disabled = opacity.disabled;

        expect(disabled).toBe(0.5);
      });
    });
  });
});

describe('borderWidth tokens', () => {
  describe('GIVEN the exported borderWidth object', () => {
    describe('WHEN the none value is read', () => {
      it('THEN it is zero', () => {
        const none = borderWidth.none;

        expect(none).toBe(0);
      });
    });

    describe('WHEN successive widths are compared', () => {
      it('THEN widths ascend from none to thick', () => {
        const { none, hairline, thin, thick } = borderWidth;

        expect(none).toBeLessThan(hairline);
        expect(hairline).toBeLessThanOrEqual(thin);
        expect(thin).toBeLessThan(thick);
      });
    });
  });
});

describe('easing tokens', () => {
  describe('GIVEN the exported easing object', () => {
    describe('WHEN it is compared to the standard curves of Material Design', () => {
      it('THEN three curves have their control points', () => {
        expect(easing).toMatchObject({
          standard: [0.4, 0, 0.2, 1],
          decelerate: [0, 0, 0.2, 1],
          accelerate: [0.4, 0, 1, 1],
        });
      });
    });

    describe('WHEN the curves of the components are read', () => {
      it('THEN what appears starts fast and settles slowly', () => {
        const { out, inOut, sheet } = easing;

        expect({ out, inOut, sheet }).toEqual({
          out: [0.23, 1, 0.32, 1],
          inOut: [0.77, 0, 0.175, 1],
          sheet: [0.32, 0.72, 0, 1],
        });
      });
    });
  });
});

describe('glowShadow', () => {
  describe('GIVEN a red hex color', () => {
    describe('WHEN glowShadow is called with that color', () => {
      it('THEN the glow has that color and spreads evenly to all sides', () => {
        expect(glowShadow('#FF0000')).toEqual({
          shadowColor: '#FF0000',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
        });
      });

      it('THEN Android raises the surface instead', () => {
        expect(loadTokens('android').glowShadow('#FF0000')).toEqual({ elevation: 4 });
      });
    });
  });
});
