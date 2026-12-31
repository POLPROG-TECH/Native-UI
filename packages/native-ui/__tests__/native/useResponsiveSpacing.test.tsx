import { Dimensions } from 'react-native';
import { useResponsiveSpacing } from '../../src/hooks/useResponsiveSpacing';
import { spacing } from '../../src/tokens/spacing';
import { act, renderHook } from './test-utils';

const WINDOW = { height: 844, scale: 3, fontScale: 1 };
const PHONE_WIDTH = 390;
const TABLET_WIDTH = 1024;

function resizeWindow(width: number) {
  const window = { ...WINDOW, width };

  return act(() => Dimensions.set({ window, screen: window }));
}

describe('useResponsiveSpacing (real React Native renderer)', () => {
  const original = Dimensions.get('window');

  afterEach(() => resizeWindow(original.width));

  describe('GIVEN an app on a phone', () => {
    describe('WHEN its spacing is read', () => {
      it('THEN it is the compact one', async () => {
        await resizeWindow(PHONE_WIDTH);

        const { result } = await renderHook(() => useResponsiveSpacing());

        expect(result.current).toEqual({
          pageHorizontal: spacing.lg,
          pageVertical: spacing.xl,
          sectionGap: spacing['2xl'],
          cardPadding: spacing.lg,
        });
      });
    });

    describe('WHEN its window grows to the size of a tablet', () => {
      it('THEN the spacing grows with it', async () => {
        await resizeWindow(PHONE_WIDTH);
        const { result } = await renderHook(() => useResponsiveSpacing());

        await resizeWindow(TABLET_WIDTH);

        expect(result.current).toEqual({
          pageHorizontal: spacing['3xl'],
          pageVertical: spacing['3xl'],
          sectionGap: spacing['2xl'],
          cardPadding: spacing['2xl'],
        });
      });
    });
  });

  describe('GIVEN a window that keeps its width', () => {
    describe('WHEN the component renders again', () => {
      it('THEN the spacing is the same object, so memoized children stay still', async () => {
        const { result, rerender } = await renderHook(() => useResponsiveSpacing());
        const first = result.current;

        await rerender(undefined);

        expect(result.current).toBe(first);
      });
    });
  });
});
