import { StyleSheet } from 'react-native';
import { Skeleton } from '../../src/components/Skeleton';
import { contrastRatio } from '../../src/tokens/colorUtils';
import type { NativeUIConfig } from '../../src/theme/types';
import { SKELETON_ANIMATION } from '../../src/tokens/components/controls';
import { captureTheme, fireEvent, renderWithTheme, screen } from './test-utils';

/** A placeholder is decoration, so it only has to be seen, not to meet the 3:1 of controls. */
const MIN_BLOCK_CONTRAST = 1.15;

describe('Skeleton (real React Native renderer)', () => {
  describe('GIVEN a placeholder without a name', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN it is decoration on iOS and on Android', async () => {
        await renderWithTheme(<Skeleton width={120} height={16} testID="block" />);
        const block = screen.getByTestId('block', { includeHiddenElements: true });

        expect(screen.queryByTestId('block')).toBeNull();
        expect(block).toHaveProp('importantForAccessibility', 'no-hide-descendants');
      });
    });
  });

  describe('GIVEN a placeholder with a name', () => {
    describe('WHEN the accessibility tree is queried', () => {
      it('THEN it is announced as a loading indicator', async () => {
        await renderWithTheme(
          <Skeleton width={120} height={16} accessibilityLabel="Loading orders" />,
        );

        expect(screen.getByRole('progressbar', { name: 'Loading orders' })).toBeOnTheScreen();
      });
    });
  });

  describe('GIVEN a placeholder on a card or directly on the screen', () => {
    describe('WHEN it is drawn in any theme', () => {
      it.each([
        { theme: 'default', colorMode: 'light' },
        { theme: 'default', colorMode: 'dark' },
        { theme: 'bloom', colorMode: 'light' },
        { theme: 'bloom', colorMode: 'dark' },
        { theme: 'lumen', colorMode: 'light' },
        { theme: 'lumen', colorMode: 'dark' },
      ] as const)('THEN it stands out in $theme $colorMode', async (config) => {
        const { colors } = await captureTheme(config);
        await renderWithTheme(<Skeleton width={120} height={16} testID="block" />, { config });
        const block = screen.getByTestId('block', { includeHiddenElements: true });
        const { backgroundColor } = StyleSheet.flatten(block.props.style);

        expect(contrastRatio(backgroundColor, colors.surface)).toBeGreaterThan(MIN_BLOCK_CONTRAST);
        expect(contrastRatio(backgroundColor, colors.background)).toBeGreaterThan(
          MIN_BLOCK_CONTRAST,
        );
      });
    });
  });

  describe('GIVEN a placeholder whose size is known', () => {
    const lightOf = async (config: NativeUIConfig) => {
      await renderWithTheme(<Skeleton width={120} height={16} testID="block" />, { config });
      const block = screen.getByTestId('block', { includeHiddenElements: true });
      const cover = block.children[0];

      if (typeof cover === 'string' || !cover) {
        return null;
      }

      await fireEvent(cover, 'layout', { nativeEvent: { layout: { width: 120, height: 16 } } });

      return cover.children[0] ?? null;
    };

    describe('WHEN the theme allows animations', () => {
      it('THEN a soft band of light lies in it', async () => {
        const { sweepRadius } = (await captureTheme()).components.skeleton;

        const light = await lightOf({ colorMode: 'light' });

        expect(light).toHaveStyle({
          boxShadow: expect.stringContaining(`0 0 ${sweepRadius}px`),
        });
      });
    });

    describe('WHEN the theme asks for a pulse or for less motion', () => {
      it.each([
        { components: { skeleton: { animation: SKELETON_ANIMATION.pulse } } },
        { reduceAnimations: true },
      ])('THEN there is no light (%j)', async (config) => {
        expect(await lightOf({ colorMode: 'light', ...config })).toBeNull();
      });
    });
  });

  describe('GIVEN a card preset', () => {
    describe('WHEN it is drawn', () => {
      it('THEN it has the surface of a card', async () => {
        const { colors } = await captureTheme();
        await renderWithTheme(<Skeleton.Card testID="card" />);

        expect(screen.getByTestId('card')).toHaveStyle({ backgroundColor: colors.surface });
      });
    });
  });
});
