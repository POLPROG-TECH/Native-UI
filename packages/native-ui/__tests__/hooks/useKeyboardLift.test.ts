import { act, renderHook } from '@testing-library/react';
import { useKeyboardLift } from '../../src/hooks/useKeyboardLift';
import type { MeasurableView } from '../../src/utils/measureView';
import { captureKeyboardListeners, keyboardAt } from '../shared/keyboard';

function viewEndingAt640(): { current: MeasurableView } {
  return {
    current: {
      measure: jest.fn((callback) => callback(0, 0, 320, 40, 0, 600)),
    },
  };
}

describe('useKeyboardLift', () => {
  beforeEach(() => {
    jest.spyOn(global, 'requestAnimationFrame').mockImplementation((callback) => {
      callback(0);

      return 0;
    });
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN an enabled hook watching a view that ends at y = 640', () => {
    describe('WHEN the keyboard shows with its top at y = 400, then switches layout', () => {
      it('THEN the lift follows the overlap and the view is measured only once', () => {
        const listeners = captureKeyboardListeners();
        const ref = viewEndingAt640();
        const { result } = renderHook(() => useKeyboardLift(ref, true));

        act(() => listeners.get('keyboardDidShow')?.(keyboardAt(400)));
        const firstLift = result.current;
        act(() => listeners.get('keyboardDidShow')?.(keyboardAt(440)));

        expect(firstLift).toBe(240);
        expect(result.current).toBe(200);
        expect(ref.current.measure).toHaveBeenCalledTimes(1);

        act(() => listeners.get('keyboardDidHide')?.(keyboardAt(640)));
        expect(result.current).toBe(0);
      });
    });
  });

  describe('GIVEN a keyboard whose top edge is under the view', () => {
    describe('WHEN it shows', () => {
      it('THEN nothing moves', () => {
        const listeners = captureKeyboardListeners();
        const { result } = renderHook(() => useKeyboardLift(viewEndingAt640(), true));

        act(() => listeners.get('keyboardDidShow')?.(keyboardAt(700)));

        expect(result.current).toBe(0);
      });
    });
  });

  describe('GIVEN a disabled hook', () => {
    describe('WHEN it mounts', () => {
      it('THEN no listener is registered and the lift is zero', () => {
        const listeners = captureKeyboardListeners();

        const { result } = renderHook(() => useKeyboardLift(viewEndingAt640(), false));

        expect(listeners.size).toBe(0);
        expect(result.current).toBe(0);
      });
    });
  });

  describe('GIVEN a view whose position has not been measured yet', () => {
    describe('WHEN the keyboard hides before the measurement arrives', () => {
      it('THEN the view is not lifted for a keyboard that is gone', () => {
        const frames: Array<(time: number) => void> = [];
        jest.spyOn(global, 'requestAnimationFrame').mockImplementation((callback) => {
          frames.push(callback);

          return frames.length;
        });
        const listeners = captureKeyboardListeners();
        const { result } = renderHook(() => useKeyboardLift(viewEndingAt640(), true));

        act(() => listeners.get('keyboardDidShow')?.(keyboardAt(400)));
        act(() => listeners.get('keyboardDidHide')?.(keyboardAt(640)));
        act(() => frames.forEach((frame) => frame(0)));

        expect(frames).toHaveLength(1);
        expect(result.current).toBe(0);
      });
    });
  });
});
