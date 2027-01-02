import type { ReactNode } from 'react';
import { Easing, withTiming } from 'react-native-reanimated';
import { useTransition, type TransitionOptions } from '../../src/hooks/useTransition';
import { NativeUIProvider } from '../../src/theme';
import { easing } from '../../src/tokens/spacing';
import { renderHook } from '../test-utils';

const DURATION_MS = 250;
const withTimingMock = jest.mocked(withTiming);

interface Run {
  target: number;
  reduceAnimations?: boolean;
}

function renderTransition(first: Run, options: Partial<TransitionOptions> = {}) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider
      config={{ colorMode: 'light', reduceAnimations: first.reduceAnimations ?? false }}
    >
      {children}
    </NativeUIProvider>
  );

  return renderHook(
    ({ target }: Run) => useTransition(target, { durationMs: DURATION_MS, ...options }),
    { wrapper, initialProps: first },
  );
}

describe('useTransition', () => {
  beforeEach(() => {
    withTimingMock.mockClear();
  });

  describe('GIVEN a value without a start of its own', () => {
    describe('WHEN it mounts', () => {
      it('THEN it already stands at its target', () => {
        const { result } = renderTransition({ target: 1 });

        expect(result.current.get()).toBe(1);
      });
    });

    describe('WHEN its target changes', () => {
      it('THEN it moves there with the curve for things that appear', () => {
        const { rerender } = renderTransition({ target: 0 });
        withTimingMock.mockClear();

        rerender({ target: 1 });

        expect(withTimingMock).toHaveBeenCalledTimes(1);
        expect(withTimingMock).toHaveBeenCalledWith(
          1,
          expect.objectContaining({ duration: DURATION_MS }),
        );
        expect(Easing.bezier).toHaveBeenLastCalledWith(...easing.out);
      });
    });

    describe('WHEN it renders again with the same target', () => {
      it('THEN no move starts', () => {
        const { rerender } = renderTransition({ target: 1 });
        withTimingMock.mockClear();

        rerender({ target: 1 });

        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a value that starts somewhere else', () => {
    describe('WHEN it mounts', () => {
      it('THEN it moves from there to its target', () => {
        renderTransition({ target: 1 }, { from: 0, curve: 'sheet' });

        expect(withTimingMock).toHaveBeenCalledWith(1, expect.anything());
        expect(Easing.bezier).toHaveBeenLastCalledWith(...easing.sheet);
      });
    });
  });

  describe('GIVEN a size that is not measured yet', () => {
    describe('WHEN its first real value arrives, and then another one', () => {
      it('THEN the first one is taken at once and only the second one moves', () => {
        const { result, rerender } = renderTransition({ target: 0 }, { unset: 0 });
        withTimingMock.mockClear();

        rerender({ target: 48 });

        expect(result.current.get()).toBe(48);
        expect(withTimingMock).not.toHaveBeenCalled();

        rerender({ target: 72 });

        expect(withTimingMock).toHaveBeenCalledWith(72, expect.anything());
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN the target changes', () => {
      it('THEN the value jumps there', () => {
        const { result, rerender } = renderTransition({ target: 0, reduceAnimations: true });

        rerender({ target: 1 });

        expect(result.current.get()).toBe(1);
        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a duration of 0', () => {
    describe('WHEN the target changes', () => {
      it('THEN the value jumps there', () => {
        const { result, rerender } = renderTransition({ target: 0 }, { durationMs: 0 });

        rerender({ target: 1 });

        expect(result.current.get()).toBe(1);
        expect(withTimingMock).not.toHaveBeenCalled();
      });
    });
  });
});
