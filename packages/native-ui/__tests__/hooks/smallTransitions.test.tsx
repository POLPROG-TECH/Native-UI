import type { ReactNode } from 'react';
import { withSpring, withTiming } from 'react-native-reanimated';
import { useColorTransition } from '../../src/hooks/useColorTransition';
import { usePopOnChange } from '../../src/hooks/usePopOnChange';
import { NativeUIProvider } from '../../src/theme';
import { renderHook } from '../test-utils';

const withSpringMock = jest.mocked(withSpring);
const withTimingMock = jest.mocked(withTiming);

const wrapperWith =
  (reduceAnimations: boolean) =>
  ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light', reduceAnimations }}>
      {children}
    </NativeUIProvider>
  );

describe('useColorTransition', () => {
  const renderColor = (reduceAnimations: boolean) =>
    renderHook(({ color }) => useColorTransition(color), {
      wrapper: wrapperWith(reduceAnimations),
      initialProps: { color: '#111111' },
    });

  beforeEach(() => {
    withTimingMock.mockClear();
  });

  describe('GIVEN a label in one color', () => {
    describe('WHEN its color changes', () => {
      it('THEN it fades to the new one', () => {
        const { result, rerender } = renderColor(false);

        rerender({ color: '#222222' });

        expect(result.current.get()).toBe('#222222');
        expect(withTimingMock).toHaveBeenLastCalledWith('#222222', expect.anything());
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN the color changes', () => {
      it('THEN it switches at once', () => {
        const { result, rerender } = renderColor(true);

        rerender({ color: '#222222' });

        expect(result.current.get()).toBe('#222222');
        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });
});

describe('usePopOnChange', () => {
  const renderPop = () =>
    renderHook(({ content }) => usePopOnChange(content), {
      wrapper: wrapperWith(false),
      initialProps: { content: '8' },
    });

  beforeEach(() => {
    withSpringMock.mockClear();
  });

  describe('GIVEN a badge that shows a number', () => {
    describe('WHEN it appears or renders again with the same number', () => {
      it('THEN it stands still', () => {
        const { rerender } = renderPop();

        rerender({ content: '8' });

        expect(withSpringMock).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the number changes', () => {
      it('THEN it pops back to its full size', () => {
        const { rerender } = renderPop();

        rerender({ content: '9' });

        expect(withSpringMock).toHaveBeenCalledTimes(1);
        expect(withSpringMock).toHaveBeenCalledWith(1, expect.anything());
      });
    });
  });
});
