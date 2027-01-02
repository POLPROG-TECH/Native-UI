import {
  buildToastSurfaceStyle,
  resolveAccent,
  resolveEdgeStyle,
  resolveToastColors,
  resolveToastInks,
} from '../../src/components/toast/toastAppearance';
import type { ToastVariant } from '../../src/components/toast/types';
import type { ThemeVariantName } from '../../src/theme/variants';
import { contrastRatio, mixHex, withAlpha } from '../../src/tokens/colorUtils';
import { captureTheme } from '../test-utils';

const NO_INSETS = { top: 0, bottom: 0, left: 0, right: 0 };

describe('toastAppearance', () => {
  describe('GIVEN each toast variant', () => {
    describe('WHEN the accent is resolved', () => {
      it('THEN it is the matching theme color', () => {
        const theme = captureTheme();
        const expected: Record<ToastVariant, string> = {
          default: theme.colors.primary,
          success: theme.colors.success,
          warning: theme.colors.warning,
          error: theme.colors.error,
          info: theme.colors.info,
        };

        for (const variant of Object.keys(expected) as ToastVariant[]) {
          expect(resolveAccent(variant, theme)).toBe(expected[variant]);
        }
      });
    });

    describe('WHEN an accent override is passed', () => {
      it('THEN the override wins over the variant color', () => {
        expect(resolveAccent('error', captureTheme(), '#112233')).toBe('#112233');
      });
    });
  });

  describe('GIVEN a device without safe-area insets', () => {
    describe('WHEN a top toast is positioned', () => {
      it('THEN it keeps the minimum edge inset plus the offset', () => {
        const theme = captureTheme();
        const { minEdgeInset } = theme.components.toast;

        expect(resolveEdgeStyle(theme, { position: 'top', insets: NO_INSETS, offset: 8 })).toEqual({
          top: minEdgeInset + 8,
        });
      });
    });
  });

  describe('GIVEN a device with a home indicator', () => {
    describe('WHEN a bottom toast is positioned', () => {
      it('THEN it clears the safe area instead of the smaller minimum', () => {
        const theme = captureTheme();
        const bottom = theme.components.toast.minEdgeInset + 18;

        expect(
          resolveEdgeStyle(theme, {
            position: 'bottom',
            insets: { ...NO_INSETS, bottom },
            offset: 0,
          }),
        ).toEqual({ bottom });
      });
    });
  });

  describe('GIVEN cards that lie on top of each other', () => {
    describe('WHEN a card is styled', () => {
      it('THEN a faint line in its text color sets it apart, and the accent stays on one side', () => {
        const theme = captureTheme();
        const { edgeWidth, edgeOpacity, accentBorderWidth } = theme.components.toast;

        expect(buildToastSurfaceStyle(theme, theme.colors.error)).toMatchObject({
          borderWidth: edgeWidth,
          borderColor: withAlpha(theme.colors.onInverseSurface, edgeOpacity),
          borderStartWidth: accentBorderWidth,
          borderStartColor: theme.colors.error,
        });
      });
    });
  });

  describe('GIVEN the inverse toast appearance', () => {
    describe('WHEN the card colors are resolved', () => {
      it('THEN the card uses the inverse surface and its readable ink', () => {
        const theme = captureTheme({
          colorMode: 'light',
          components: { toast: { appearance: 'inverse' } },
        });

        expect(resolveToastColors(theme)).toEqual({
          surface: theme.colors.inverseSurface,
          text: theme.colors.onInverseSurface,
        });
      });
    });
  });

  describe('GIVEN every built-in look in both modes', () => {
    const looks = (['default', 'bloom', 'lumen'] satisfies ThemeVariantName[]).flatMap((theme) =>
      (['light', 'dark'] as const).map((colorMode) => ({ theme, colorMode })),
    );
    const variants: ToastVariant[] = ['default', 'success', 'warning', 'error', 'info'];

    describe.each([4.5, 7])('WHEN text has to reach %s to 1', (minTextContrast) => {
      it.each(looks)('THEN $theme in $colorMode writes the action readably', (look) => {
        const theme = captureTheme({ ...look, minTextContrast });
        const { surface, text } = resolveToastColors(theme);
        const fill = mixHex(surface, text, theme.components.toast.actionFillOpacity);

        for (const variant of variants) {
          const { icon, action } = resolveToastInks(theme, resolveAccent(variant, theme));

          expect(contrastRatio(icon, surface)).toBeGreaterThanOrEqual(minTextContrast);
          expect(contrastRatio(action, fill)).toBeGreaterThanOrEqual(minTextContrast);
        }
      });
    });
  });

  describe('GIVEN the surface toast appearance', () => {
    describe('WHEN the card is styled', () => {
      it('THEN it sits on the elevated surface with the accent on its edge', () => {
        const theme = captureTheme({
          colorMode: 'light',
          components: { toast: { appearance: 'surface' } },
        });
        const style = buildToastSurfaceStyle(theme, theme.colors.success);

        expect(resolveToastColors(theme)).toEqual({
          surface: theme.colors.surfaceElevated,
          text: theme.colors.textPrimary,
        });
        expect(style.borderStartColor).toBe(theme.colors.success);
        expect(style.backgroundColor).toBe(theme.colors.surfaceElevated);
      });
    });
  });
});
