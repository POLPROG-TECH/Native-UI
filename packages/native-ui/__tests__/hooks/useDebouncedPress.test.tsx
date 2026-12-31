import { Activity } from 'react';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useDebouncedPress } from '../../src/hooks/useDebouncedPress';

describe('useDebouncedPress', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('GIVEN a debounced handler wrapping a mocked onPress', () => {
    describe('WHEN the handler is invoked once', () => {
      it('THEN the callback fires immediately on the leading edge', () => {
        const onPress = jest.fn();
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));

        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the handler is invoked several times within the window', () => {
      it('THEN only the first press is honoured', () => {
        const onPress = jest.fn();
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));

        act(() => result.current());
        act(() => result.current());
        act(() => {
          jest.advanceTimersByTime(399);
        });
        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a debounced handler that has already fired once', () => {
    describe('WHEN the debounce window elapses and the handler is invoked again', () => {
      it('THEN the callback fires a second time', () => {
        const onPress = jest.fn();
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));
        act(() => result.current());

        act(() => {
          jest.advanceTimersByTime(400);
        });
        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('GIVEN a callback that takes longer than the window', () => {
    describe('WHEN a tap that waited for it is handled', () => {
      it('THEN it is ignored, because the window begins once the callback is done', () => {
        const onPress = jest.fn(() => {
          jest.advanceTimersByTime(1000);
        });
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));

        act(() => result.current());
        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a callback that sets off the same control', () => {
    describe('WHEN the handler is invoked', () => {
      it('THEN the callback is not entered a second time', () => {
        const onPress = jest.fn<void, []>(() => result.current());
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));

        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a callback that throws', () => {
    describe('WHEN the handler is invoked again after the window', () => {
      it('THEN the error reached the caller and the control still works', () => {
        const onPress = jest.fn().mockImplementationOnce(() => {
          throw new Error('offline');
        });
        const { result } = renderHook(() => useDebouncedPress(onPress, 400));

        expect(() => result.current()).toThrow('offline');
        act(() => {
          jest.advanceTimersByTime(400);
        });
        act(() => result.current());

        expect(onPress).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('GIVEN a debounced handler rendered with an initial callback', () => {
    describe('WHEN the hook re-renders with a new callback', () => {
      it('THEN the returned handler keeps the same identity', () => {
        const { result, rerender } = renderHook(
          ({ cb }: { cb: () => void }) => useDebouncedPress(cb, 400),
          { initialProps: { cb: jest.fn() } },
        );
        const first = result.current;

        rerender({ cb: jest.fn() });

        expect(result.current).toBe(first);
      });
    });

    describe('WHEN the callback is replaced and the handler is invoked', () => {
      it('THEN the most recent callback runs instead of the stale one', () => {
        const first = jest.fn();
        const second = jest.fn();
        const { result, rerender } = renderHook(
          ({ cb }: { cb: () => void }) => useDebouncedPress(cb, 400),
          { initialProps: { cb: first } },
        );

        rerender({ cb: second });
        act(() => result.current());

        expect(first).not.toHaveBeenCalled();
        expect(second).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a pressed handler inside a React Activity', () => {
    describe('WHEN the screen is hidden within the window and shown again', () => {
      it('THEN the handler still reacts to a press', () => {
        const onPress = jest.fn();
        function PressTarget() {
          return <button onClick={useDebouncedPress(onPress, 400)}>Save</button>;
        }

        const screenWith = (mode: 'visible' | 'hidden') => (
          <Activity mode={mode}>
            <PressTarget />
          </Activity>
        );
        const { rerender } = render(screenWith('visible'));
        fireEvent.click(screen.getByText('Save'));

        rerender(screenWith('hidden'));
        rerender(screenWith('visible'));
        act(() => {
          jest.advanceTimersByTime(1000);
        });
        fireEvent.click(screen.getByText('Save'));

        expect(onPress).toHaveBeenCalledTimes(2);
      });
    });
  });
});
