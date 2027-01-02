import type { ReactNode } from 'react';
import { Platform } from 'react-native';
import { withSpring } from 'react-native-reanimated';
import { useSheetDrag } from '../../src/components/bottomSheet/useSheetDrag';
import { useSnapState, type SnapProps } from '../../src/components/bottomSheet/useSnapState';
import { DRAG_SLOP } from '../../src/gestures/dragMath';
import { NativeUIProvider } from '../../src/theme';
import { fingerOn } from '../shared/finger';
import { act, captureTheme, renderHook } from '../test-utils';

const ENTER_MS = 400;
const EXIT_MS = 250;
const SHEET_HEIGHT = 700;

interface Options extends SnapProps {
  canDismiss?: boolean;
  exitMs?: number;
  isHeightLate?: boolean;
  isMeasured?: boolean;
}

function setup(options: Options = {}) {
  const { canDismiss = true, exitMs = EXIT_MS, isHeightLate, isMeasured, ...snapProps } = options;
  const onDismiss = jest.fn();
  const onFeedback = jest.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
  );
  const { result, rerender } = renderHook(
    (props: SnapProps) =>
      useSheetDrag({
        isEnabled: true,
        canDismiss,
        snap: useSnapState(props),
        onDismiss,
        onFeedback,
        enterMs: ENTER_MS,
        exitMs,
      }),
    { wrapper, initialProps: snapProps },
  );

  if (isHeightLate) {
    jest.spyOn(result.current.sheetHeight, 'set').mockImplementation(() => undefined);
  }

  if (isMeasured !== false) {
    act(() => result.current.measure(SHEET_HEIGHT));
  }

  return {
    tokens: captureTheme().components.bottomSheet,
    onDismiss,
    onFeedback,
    rerender,
    finger: fingerOn(() => result.current.plan),
    measure: (height: number) => act(() => result.current.measure(height)),
    place: (offset: number) => act(() => result.current.offset.set(offset)),
    offset: () => result.current.offset.get(),
    grip: () => result.current.grip.get(),
  };
}

describe('useSheetDrag', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    Platform.OS = 'android';
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    Platform.OS = 'ios';
  });

  describe('GIVEN a sheet that may close', () => {
    describe('WHEN the finger drags it down and then above its place', () => {
      it('THEN it follows down and only gives way a little up', () => {
        const { finger, offset, grip, tokens } = setup();

        finger.touch();
        finger.move({ dy: 120 + DRAG_SLOP });

        expect(offset()).toBe(120);
        expect(grip()).toBe(1);

        finger.move({ dy: -400 });

        expect(offset()).toBeLessThan(0);
        expect(offset()).toBeGreaterThan(-tokens.dragResistance);
      });
    });

    describe('WHEN it is released past the dismiss distance', () => {
      it('THEN it leaves and asks to close at once, and comes back when it stays open', () => {
        const { finger, offset, grip, onDismiss, tokens } = setup();

        finger.touch();
        finger.release({ dy: tokens.dismissDistance + DRAG_SLOP });

        expect(onDismiss).toHaveBeenCalledTimes(1);
        expect(offset()).toBe(SHEET_HEIGHT);
        expect(grip()).toBe(0);

        act(() => jest.advanceTimersByTime(EXIT_MS));

        expect(offset()).toBe(0);
      });
    });

    describe('WHEN the finger crosses the point of no return and comes back', () => {
      it('THEN the hand feels it both times', () => {
        const { finger, onFeedback, tokens } = setup();
        const past = tokens.dismissDistance + DRAG_SLOP;

        finger.touch();
        finger.move({ dy: past });
        finger.move({ dy: past + 20 });

        expect(onFeedback).toHaveBeenCalledTimes(1);

        finger.move({ dy: past - 20 });

        expect(onFeedback).toHaveBeenCalledTimes(2);
      });
    });

    describe('WHEN it is released early in a slow move', () => {
      it('THEN it springs back with the speed of the finger', () => {
        const { finger, offset, onDismiss } = setup();
        jest.mocked(withSpring).mockClear();

        finger.touch();
        finger.release({ dy: 20, vy: 0.05 });

        expect(onDismiss).not.toHaveBeenCalled();
        expect(offset()).toBe(0);
        expect(withSpring).toHaveBeenLastCalledWith(0, expect.objectContaining({ velocity: 50 }));
      });
    });

    describe('WHEN a short drag ends with a fast flick down', () => {
      it('THEN the flick alone closes it', () => {
        const { finger, onDismiss, tokens } = setup();

        finger.touch();
        finger.release({ dy: 10, vy: tokens.dismissVelocity });

        expect(onDismiss).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN its content gets shorter while it leaves', () => {
      it('THEN it does not jump back', () => {
        const { finger, offset, measure } = setup();

        finger.touch();
        finger.release({ dy: 300 });
        measure(SHEET_HEIGHT / 2);

        expect(offset()).toBe(SHEET_HEIGHT);
      });
    });

    describe('WHEN a finger comes down while it springs back, and drags it a moment later', () => {
      it('THEN it follows from where the finger found it', () => {
        const { finger, offset, place } = setup();

        place(90);
        finger.touch();
        place(40);
        finger.move({ dy: 10 + DRAG_SLOP });
        finger.move({ dy: 20 + DRAG_SLOP });

        expect(offset()).toBe(60);
      });
    });

    describe('WHEN another view takes the touch in the middle', () => {
      it('THEN the sheet returns', () => {
        const { finger, offset, onDismiss, tokens } = setup();

        finger.touch();
        finger.move({ dy: tokens.dismissDistance * 2 });
        finger.lose();

        expect(onDismiss).not.toHaveBeenCalled();
        expect(offset()).toBe(0);
      });
    });
  });

  describe('GIVEN iOS, where a dialog closes without a way out', () => {
    beforeEach(() => {
      Platform.OS = 'ios';
    });

    describe('WHEN the sheet is swiped away', () => {
      it('THEN it first leaves the screen and only then asks to close', () => {
        const { finger, offset, onDismiss } = setup();

        finger.touch();
        finger.release({ dy: 300 });

        expect(offset()).toBe(SHEET_HEIGHT);
        act(() => jest.advanceTimersByTime(EXIT_MS - 1));
        expect(onDismiss).not.toHaveBeenCalled();
        act(() => jest.advanceTimersByTime(1));
        expect(onDismiss).toHaveBeenCalledTimes(1);
        act(() => jest.runAllTimers());
        expect(offset()).toBe(0);
      });
    });

    describe('WHEN a finger catches the sheet on its way out', () => {
      it('THEN the sheet stays open', () => {
        const { finger, onDismiss } = setup();

        finger.touch();
        finger.release({ dy: 300 });
        finger.touch();
        act(() => jest.advanceTimersByTime(EXIT_MS));

        expect(onDismiss).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the user asked for less motion', () => {
      it('THEN the sheet asks to close at once', () => {
        const { finger, onDismiss } = setup({ exitMs: 0 });

        finger.touch();
        finger.release({ dy: 300 });

        expect(onDismiss).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a sheet with two snap points', () => {
    const LOWEST = 200;
    const HIGHEST = 600;
    const snapPoints = [LOWEST, HIGHEST];
    const LOW = SHEET_HEIGHT - LOWEST;
    const HIGH = SHEET_HEIGHT - HIGHEST;

    describe('WHEN it opens', () => {
      it('THEN it stands at the default one', () => {
        expect(setup({ snapPoints }).offset()).toBe(LOW);
        expect(setup({ snapPoints, defaultSnapIndex: 1 }).offset()).toBe(HIGH);
      });
    });

    describe('WHEN it is drawn for the first time, before it is measured', () => {
      it('THEN it already stands at the default one', () => {
        expect(setup({ snapPoints, isMeasured: false }).offset()).toBe(HIGHEST - LOWEST);
      });
    });

    describe('WHEN its height reaches the UI thread later, as it does on a phone', () => {
      it('THEN it still stands at the default one', () => {
        expect(setup({ snapPoints, isHeightLate: true }).offset()).toBe(LOW);
      });
    });

    describe('WHEN the finger lifts it to the higher one', () => {
      it('THEN it stops there and the app hears about it once', () => {
        const onSnapChange = jest.fn();
        const { finger, offset, onDismiss } = setup({ snapPoints, onSnapChange });

        finger.touch();
        finger.release({ dy: -350 });

        expect(offset()).toBe(HIGH);
        expect(onSnapChange.mock.calls).toEqual([[1]]);
        expect(onDismiss).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the app decides about the place and keeps the old one', () => {
      it('THEN the sheet goes back to it', () => {
        const onSnapChange = jest.fn();
        const { finger, offset } = setup({ snapPoints, snapIndex: 0, onSnapChange });

        finger.touch();
        finger.release({ dy: -350 });

        expect(onSnapChange).toHaveBeenCalledWith(1);
        expect(offset()).toBe(LOW);
      });
    });

    describe('WHEN the app or a turned screen changes the heights', () => {
      it('THEN the sheet goes to the new place of the same one', () => {
        const { rerender, offset } = setup({ snapPoints });

        rerender({ snapPoints: [300, 600] });

        expect(offset()).toBe(SHEET_HEIGHT - 300);
      });
    });

    describe('WHEN the app chooses another one', () => {
      it('THEN the sheet goes there', () => {
        const { rerender, offset } = setup({ snapPoints, snapIndex: 0 });

        rerender({ snapPoints, snapIndex: 1 });

        expect(offset()).toBe(HIGH);
      });
    });

    describe('WHEN it is tapped on its way to the one the app chose', () => {
      it('THEN it still gets there', () => {
        const onSnapChange = jest.fn();
        const { finger, offset, place } = setup({ snapPoints, snapIndex: 1, onSnapChange });

        place(LOW - 1);
        finger.tap();

        expect(offset()).toBe(HIGH);
        expect(onSnapChange).not.toHaveBeenCalled();
      });
    });

    describe('WHEN a keyboard makes it lower', () => {
      const LOWER = 500;

      it('THEN it finds its place again, but not out of the hand of the user', () => {
        const { finger, offset, measure } = setup({ snapPoints });

        finger.touch();
        finger.move({ dy: -50 - DRAG_SLOP });
        measure(LOWER);

        expect(offset()).toBe(LOW - 50);

        finger.lose();

        expect(offset()).toBe(LOWER - LOWEST);

        measure(SHEET_HEIGHT);

        expect(offset()).toBe(LOW);
      });
    });

    describe('WHEN it has to stay open and is pulled down hard', () => {
      it('THEN it returns to the lower one', () => {
        const { finger, offset, onDismiss, onFeedback } = setup({ snapPoints, canDismiss: false });

        finger.touch();
        finger.move({ dy: 400 });

        expect(offset()).toBeGreaterThan(LOW);

        finger.release({ dy: 400, vy: 3 });

        expect(offset()).toBe(LOW);
        expect(onDismiss).not.toHaveBeenCalled();
        expect(onFeedback).not.toHaveBeenCalled();
      });
    });
  });
});
