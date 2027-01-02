import type { ReactNode } from 'react';
import { withSpring } from 'react-native-reanimated';
import {
  OUTWARD,
  useToastDrag,
  type ToastDragInput,
} from '../../src/components/toast/useToastDrag';
import { DRAG_SLOP } from '../../src/gestures/dragMath';
import { NativeUIProvider } from '../../src/theme';
import { fingerOn } from '../shared/finger';
import { captureTheme, renderHook } from '../test-utils';

const LONG_MS = 5000;

type Options = Partial<Pick<ToastDragInput, 'outward' | 'canDismiss'>>;

function setup({ outward = OUTWARD.down, canDismiss = true }: Options = {}) {
  const input = {
    outward,
    canDismiss,
    onHold: jest.fn(),
    onTap: jest.fn(),
    onDismiss: jest.fn(),
  };
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
  );
  const { result, rerender } = renderHook(
    ({ isLeaving }: { isLeaving: boolean }) => useToastDrag(input, isLeaving),
    { wrapper, initialProps: { isLeaving: false } },
  );

  return {
    input,
    rerender,
    tokens: captureTheme().components.toast,
    finger: fingerOn(() => result.current.plan),
    offset: () => result.current.dragOffset.get(),
  };
}

describe('useToastDrag', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('GIVEN a toast at the bottom', () => {
    describe('WHEN it is held, dragged down slowly past the distance and released', () => {
      it('THEN it follows the finger and glides on until it is taken away', () => {
        const { finger, offset, input, tokens } = setup();
        const distance = tokens.dismissDistance + 5;
        jest.mocked(withSpring).mockClear();

        finger.touch();
        finger.move({ dy: distance + DRAG_SLOP });

        expect(offset()).toBe(distance);

        jest.advanceTimersByTime(LONG_MS);
        finger.release({ dy: distance + DRAG_SLOP, vy: 0.2 });

        expect(offset()).toBe(distance + tokens.dismissDistance);
        expect(withSpring).toHaveBeenLastCalledWith(
          expect.any(Number),
          expect.objectContaining({ velocity: 200 }),
        );
        expect(input.onDismiss).toHaveBeenCalledTimes(1);
        expect(input.onHold.mock.calls).toEqual([[true], [false]]);
      });
    });

    describe('WHEN it is released slowly and too early', () => {
      it('THEN it returns to its place', () => {
        const { finger, offset, input } = setup();

        finger.touch();
        finger.move({ dy: 20 });
        jest.advanceTimersByTime(LONG_MS);
        finger.release({ dy: 20 });

        expect(offset()).toBe(0);
        expect(input.onDismiss).not.toHaveBeenCalled();
      });
    });

    describe('WHEN it is only touched', () => {
      it('THEN the tap is reported and it stays', () => {
        const { finger, input } = setup();

        finger.tap();

        expect(input.onTap).toHaveBeenCalledTimes(1);
        expect(input.onDismiss).not.toHaveBeenCalled();
        expect(input.onHold).toHaveBeenLastCalledWith(false);
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN it returns to its place and is no longer held', () => {
        const { finger, offset, input } = setup();

        finger.touch();
        finger.move({ dy: 60 });
        finger.lose();

        expect(offset()).toBe(0);
        expect(input.onHold).toHaveBeenLastCalledWith(false);
        expect(input.onDismiss).not.toHaveBeenCalled();
      });
    });

    describe('WHEN it is shown again on its way out', () => {
      it('THEN it returns to its place', () => {
        const { finger, offset, rerender } = setup();

        finger.touch();
        finger.release({ dy: 200 });
        rerender({ isLeaving: true });

        expect(offset()).not.toBe(0);

        rerender({ isLeaving: false });

        expect(offset()).toBe(0);
      });
    });
  });

  describe('GIVEN a toast at the top', () => {
    describe('WHEN it is flicked up', () => {
      it('THEN it goes the way it came', () => {
        const { finger, offset, input } = setup({ outward: OUTWARD.up });

        finger.touch();
        jest.advanceTimersByTime(50);
        finger.release({ dy: -30 });

        expect(offset()).toBeLessThan(0);
        expect(input.onDismiss).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a toast that has to stay', () => {
    describe('WHEN it is dragged far towards the edge', () => {
      it('THEN it resists and returns', () => {
        const { finger, offset, input, tokens } = setup({ canDismiss: false });

        finger.touch();
        finger.move({ dy: 300 });

        expect(offset()).toBeLessThan(tokens.dragResistance);

        finger.release({ dy: 300 });

        expect(offset()).toBe(0);
        expect(input.onDismiss).not.toHaveBeenCalled();
      });
    });
  });
});
