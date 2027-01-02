import type { ReactNode } from 'react';
import { usePresence } from '../../src/hooks/usePresence';
import { NativeUIProvider } from '../../src/theme';
import { act, renderHook } from '../test-utils';

const EXIT_MS = 200;

function renderPresence(reduceAnimations = false) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light', reduceAnimations }}>
      {children}
    </NativeUIProvider>
  );

  return renderHook(({ isShown }) => usePresence(isShown, EXIT_MS), {
    wrapper,
    initialProps: { isShown: true },
  });
}

describe('usePresence', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN an element on screen', () => {
    describe('WHEN it is hidden', () => {
      it('THEN it stays mounted until it had time to leave', () => {
        const { result, rerender } = renderPresence();

        rerender({ isShown: false });
        act(() => jest.advanceTimersByTime(EXIT_MS - 1));

        expect(result.current).toBe(true);

        act(() => jest.advanceTimersByTime(1));

        expect(result.current).toBe(false);
      });
    });

    describe('WHEN it is shown again on its way out', () => {
      it('THEN it stays', () => {
        const { result, rerender } = renderPresence();

        rerender({ isShown: false });
        act(() => jest.advanceTimersByTime(EXIT_MS - 1));
        rerender({ isShown: true });
        act(() => jest.advanceTimersByTime(EXIT_MS));

        expect(result.current).toBe(true);
      });
    });

    describe('WHEN it unmounts on its way out', () => {
      it('THEN no timer is left behind', () => {
        const { rerender, unmount } = renderPresence();

        rerender({ isShown: false });
        unmount();

        expect(jest.getTimerCount()).toBe(0);
      });
    });
  });

  describe('GIVEN a user who asked for less motion', () => {
    describe('WHEN the element is hidden', () => {
      it('THEN it is gone at once', () => {
        const { result, rerender } = renderPresence(true);

        rerender({ isShown: false });

        expect(result.current).toBe(false);
      });
    });
  });
});
