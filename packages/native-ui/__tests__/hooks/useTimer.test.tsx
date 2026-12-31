import { act, renderHook } from '@testing-library/react';
import { useTimer } from '../../src/hooks/useTimer';

const DELAY_MS = 100;

describe('useTimer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a call that waits', () => {
    describe('WHEN its delay ends', () => {
      it('THEN it runs once and already sees that nothing waits', () => {
        const { result } = renderHook(() => useTimer());
        const seen: boolean[] = [];

        result.current.start(() => seen.push(result.current.isWaiting()), DELAY_MS);

        expect(result.current.isWaiting()).toBe(true);
        act(() => jest.advanceTimersByTime(DELAY_MS * 2));
        expect(seen).toEqual([false]);
      });
    });

    describe('WHEN another one is started', () => {
      it('THEN only the newer one runs, after its own delay', () => {
        const { result } = renderHook(() => useTimer());
        const older = jest.fn();
        const newer = jest.fn();

        result.current.start(older, DELAY_MS);
        act(() => jest.advanceTimersByTime(DELAY_MS - 1));
        result.current.start(newer, DELAY_MS);
        act(() => jest.advanceTimersByTime(DELAY_MS - 1));

        expect(newer).not.toHaveBeenCalled();
        act(() => jest.advanceTimersByTime(1));
        expect(newer).toHaveBeenCalledTimes(1);
        expect(older).not.toHaveBeenCalled();
      });
    });

    describe('WHEN it is stopped', () => {
      it('THEN it never runs', () => {
        const { result } = renderHook(() => useTimer());
        const run = jest.fn();

        result.current.start(run, DELAY_MS);
        result.current.stop();

        expect(result.current.isWaiting()).toBe(false);
        act(() => jest.advanceTimersByTime(DELAY_MS));
        expect(run).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the component unmounts', () => {
      it('THEN it never runs', () => {
        const { result, unmount } = renderHook(() => useTimer());
        const run = jest.fn();

        result.current.start(run, DELAY_MS);
        unmount();

        expect(jest.getTimerCount()).toBe(0);
        expect(run).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a component that renders again', () => {
    describe('WHEN its timer is read', () => {
      it('THEN it is the same one, so effects that use it do not run again', () => {
        const { result, rerender } = renderHook(() => useTimer());
        const first = result.current;

        rerender();

        expect(result.current).toBe(first);
      });
    });
  });
});
