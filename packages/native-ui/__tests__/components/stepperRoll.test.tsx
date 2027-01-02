import type { ReactNode } from 'react';
import { withDelay, withSpring } from 'react-native-reanimated';
import { useItemArrival } from '../../src/components/actionSheet/useItemArrival';
import { useValueRoll } from '../../src/components/stepper/useValueRoll';
import { NativeUIProvider } from '../../src/theme';
import { animatedStyleMock, captureTheme, renderHook } from '../test-utils';

const wrapper = ({ children }: { children: ReactNode }) => (
  <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
);

describe('useValueRoll', () => {
  /** Where the new number starts: the mocked spring is held at its first moment. */
  const startOf = (from: number, to: number) => {
    const { rerender } = renderHook(({ value }) => useValueRoll(value), {
      wrapper,
      initialProps: { value: from },
    });
    jest.mocked(withSpring).mockImplementationOnce(() => 0);
    animatedStyleMock().mockClear();

    rerender({ value: to });

    return animatedStyleMock().mock.calls[0]?.[0]();
  };

  describe('GIVEN a number on a stepper', () => {
    describe('WHEN it grows or shrinks', () => {
      it('THEN the new one comes from below or from above', () => {
        const { valueShift } = captureTheme().components.stepper;

        expect(startOf(1, 2)).toEqual({ opacity: 0, transform: [{ translateY: valueShift }] });
        expect(startOf(2, 1)).toEqual({ opacity: 0, transform: [{ translateY: -valueShift }] });
      });
    });

    describe('WHEN it stays the same', () => {
      it('THEN nothing moves', () => {
        jest.mocked(withSpring).mockClear();
        const { rerender } = renderHook(({ value }) => useValueRoll(value), {
          wrapper,
          initialProps: { value: 3 },
        });

        rerender({ value: 3 });

        expect(withSpring).not.toHaveBeenCalled();
      });
    });
  });
});

describe('useItemArrival', () => {
  const delayOf = (index: number) => {
    jest.mocked(withDelay).mockClear();
    renderHook(() => useItemArrival(index), { wrapper });

    return jest.mocked(withDelay).mock.calls[0]?.[0] ?? 0;
  };

  describe('GIVEN the actions of a sheet', () => {
    describe('WHEN they arrive', () => {
      it('THEN each one follows the one above it, but nobody waits for a long menu', () => {
        const { itemStaggerMs } = captureTheme().components.actionSheet;

        expect([0, 1, 2].map(delayOf)).toEqual([0, itemStaggerMs, 2 * itemStaggerMs]);
        expect(delayOf(40)).toBe(delayOf(20));
      });
    });
  });
});
