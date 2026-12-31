import { useLayoutEffect, useState } from 'react';
import { act, renderHook, screen } from '@testing-library/react';
import { I18nManager, PanResponder, type PanResponderCallbacks } from 'react-native';
import { Slider } from '../../src/components/Slider';
import { ADJUST_ACTIONS, useSliderAdjust } from '../../src/components/slider/useSliderAdjust';
import type { SliderDragOptions } from '../../src/components/slider/SliderDrag';
import { useSliderDrag } from '../../src/components/slider/useSliderDrag';
import { createAccessibilityActionEvent, createLayoutEvent, createTouchAt } from '../shared/events';
import { createGestureState } from '../shared/gestures';
import { defined, renderWithTheme } from '../test-utils';

const PERCENT = { min: 0, max: 100, step: 10 };
/* A 224pt row with a 24pt thumb leaves exactly 200pt of travel: 2pt per unit. */
const ROW_WIDTH = 224;
const THUMB_SIZE = 24;
const ROW_START = THUMB_SIZE / 2;

function lastCreateConfig(create: jest.SpyInstance<unknown, [PanResponderCallbacks]>) {
  return defined(create.mock.calls[create.mock.calls.length - 1])[0];
}

function setupDrag(overrides: Partial<SliderDragOptions> = {}) {
  const create = jest.spyOn(PanResponder, 'create');
  const options: SliderDragOptions = {
    value: 0,
    range: PERCENT,
    disabled: false,
    thumbSize: THUMB_SIZE,
    onValueChange: jest.fn(),
    onSlidingComplete: jest.fn(),
    ...overrides,
  };
  const { result } = renderHook(() => useSliderDrag(options));
  const callbacks: PanResponderCallbacks = lastCreateConfig(create);

  act(() => result.current.handleLayout(createLayoutEvent(ROW_WIDTH)));

  return { options, callbacks };
}

describe('Slider', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    I18nManager.isRTL = false;
  });

  describe('GIVEN a slider row that has been measured', () => {
    describe('WHEN the row is touched in the middle and nothing else happens', () => {
      it('THEN the value does not change yet, so a scroll can still begin', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());

        expect(options.onValueChange).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the row is tapped in the middle', () => {
      it('THEN on release the value moves to the step under the finger and completes', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderRelease?.(createTouchAt(0), createGestureState());

        expect(options.onValueChange).toHaveBeenCalledWith(50);
        expect(options.onSlidingComplete).toHaveBeenCalledWith(50);
      });
    });

    describe('WHEN the finger drags sideways from the touch point', () => {
      it('THEN the value follows the finger and snaps to steps', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 61 }));

        expect(options.onValueChange).toHaveBeenLastCalledWith(80);
      });
    });

    describe('WHEN the finger moves mostly up or down', () => {
      it('THEN the value stays and the scroll view may take the gesture', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 8, dy: 60 }));
        const released = callbacks.onPanResponderTerminationRequest?.(
          createTouchAt(0),
          createGestureState({ dx: 8, dy: 60 }),
        );

        expect(options.onValueChange).not.toHaveBeenCalled();
        expect(released).toBe(true);
      });
    });

    describe('WHEN a sideways drag is under way', () => {
      it('THEN the slider keeps the gesture even if the finger drifts vertically', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 40 }));
        const released = callbacks.onPanResponderTerminationRequest?.(
          createTouchAt(0),
          createGestureState({ dx: 40, dy: 90 }),
        );
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 60, dy: 90 }));

        expect(released).toBe(false);
        expect(options.onValueChange).toHaveBeenLastCalledWith(80);
      });
    });

    describe('WHEN the finger moves on right after the render with the new value', () => {
      it('THEN the value the slider already has is not reported again', () => {
        const create = jest.spyOn(PanResponder, 'create');
        const onValueChange = jest.fn();
        const moveToMiddle = () =>
          lastCreateConfig(create).onPanResponderMove?.(
            createTouchAt(0),
            createGestureState({ dx: 100 }),
          );
        const { result } = renderHook(() => {
          const [value, setValue] = useState(0);
          const drag = useSliderDrag({
            value,
            range: PERCENT,
            disabled: false,
            thumbSize: THUMB_SIZE,
            onValueChange: (next) => {
              onValueChange(next);
              setValue(next);
            },
            onSlidingComplete: undefined,
          });

          /* Before the passive effects, like a touch that waited for the render. */
          useLayoutEffect(() => void moveToMiddle(), [value]);

          return drag;
        });
        act(() => result.current.handleLayout(createLayoutEvent(ROW_WIDTH)));
        lastCreateConfig(create).onPanResponderGrant?.(
          createTouchAt(ROW_START),
          createGestureState(),
        );

        act(() => void moveToMiddle());

        expect(onValueChange.mock.calls).toEqual([[50]]);
      });
    });

    describe('WHEN the finger is dragged past the end of the track', () => {
      it('THEN the value stops at the maximum', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 900 }));

        expect(options.onValueChange).toHaveBeenLastCalledWith(100);
      });
    });

    describe('WHEN the finger lifts after a drag', () => {
      it('THEN onSlidingComplete receives the final value once', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderRelease?.(createTouchAt(0), createGestureState({ dx: 40 }));

        expect(options.onSlidingComplete).toHaveBeenCalledTimes(1);
        expect(options.onSlidingComplete).toHaveBeenCalledWith(70);
      });
    });

    describe('WHEN the system takes the gesture away in the middle of a drag', () => {
      it('THEN onSlidingComplete still receives the last reported value once', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderMove?.(createTouchAt(0), createGestureState({ dx: 40 }));
        callbacks.onPanResponderTerminate?.(createTouchAt(0), createGestureState({ dx: 40 }));

        expect(options.onValueChange).toHaveBeenLastCalledWith(70);
        expect(options.onSlidingComplete).toHaveBeenCalledTimes(1);
        expect(options.onSlidingComplete).toHaveBeenCalledWith(70);
      });
    });

    describe('WHEN a scroll view takes the gesture before any sideways drag', () => {
      it('THEN no change and no completion are reported', () => {
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderTerminate?.(createTouchAt(0), createGestureState({ dy: 60 }));

        expect(options.onValueChange).not.toHaveBeenCalled();
        expect(options.onSlidingComplete).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the tap lands on the value the slider already has', () => {
      it('THEN no change is reported', () => {
        const { options, callbacks } = setupDrag({ value: 50 });

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 100), createGestureState());
        callbacks.onPanResponderRelease?.(createTouchAt(0), createGestureState());

        expect(options.onValueChange).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a right-to-left layout', () => {
    describe('WHEN the row is touched a quarter of the way from the left', () => {
      it('THEN the value is measured from the right edge', () => {
        I18nManager.isRTL = true;
        const { options, callbacks } = setupDrag();

        callbacks.onPanResponderGrant?.(createTouchAt(ROW_START + 50), createGestureState());
        callbacks.onPanResponderRelease?.(createTouchAt(0), createGestureState());

        expect(options.onValueChange).toHaveBeenCalledWith(80);
      });
    });
  });

  describe('GIVEN a finger that comes down on the row or slides onto it from beside it', () => {
    const claimsOf = ({ callbacks }: ReturnType<typeof setupDrag>) =>
      [callbacks.onStartShouldSetPanResponder, callbacks.onMoveShouldSetPanResponder].map(
        (shouldClaim) => shouldClaim?.(createTouchAt(ROW_START), createGestureState()),
      );

    describe('WHEN the slider is enabled', () => {
      it('THEN it becomes the responder both times', () => {
        expect(claimsOf(setupDrag())).toEqual([true, true]);
      });
    });

    describe('WHEN the slider is disabled', () => {
      it('THEN it leaves the touch to the views around it', () => {
        expect(claimsOf(setupDrag({ disabled: true }))).toEqual([false, false]);
      });
    });
  });

  describe('GIVEN a row that has not been measured yet', () => {
    describe('WHEN it is touched', () => {
      it('THEN the value falls back to the minimum instead of NaN', () => {
        const create = jest.spyOn(PanResponder, 'create');
        const onValueChange = jest.fn();
        renderHook(() =>
          useSliderDrag({
            value: 30,
            range: PERCENT,
            disabled: false,
            thumbSize: THUMB_SIZE,
            onValueChange,
            onSlidingComplete: undefined,
          }),
        );
        const callbacks: PanResponderCallbacks = lastCreateConfig(create);

        callbacks.onPanResponderGrant?.(createTouchAt(80), createGestureState());
        callbacks.onPanResponderRelease?.(createTouchAt(0), createGestureState());

        expect(onValueChange).toHaveBeenCalledWith(0);
      });
    });
  });

  describe('GIVEN a screen reader adjusting the slider', () => {
    describe('WHEN the increment action arrives', () => {
      it('THEN the value moves one step up and the change is completed', () => {
        const onValueChange = jest.fn();
        const onSlidingComplete = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 40,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.increment));

        expect(onValueChange).toHaveBeenCalledWith(50);
        expect(onSlidingComplete).toHaveBeenCalledWith(50);
      });
    });

    describe('WHEN the decrement action arrives', () => {
      it('THEN the value moves one step down', () => {
        const onValueChange = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 40,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete: undefined,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.decrement));

        expect(onValueChange).toHaveBeenCalledWith(30);
      });
    });
  });

  describe('GIVEN a slider already at its maximum', () => {
    describe('WHEN the increment action arrives', () => {
      it('THEN no change is reported, as for a key press at the bound', () => {
        const onValueChange = jest.fn();
        const onSlidingComplete = jest.fn();
        const { result } = renderHook(() =>
          useSliderAdjust({
            value: 100,
            range: PERCENT,
            continuousStepRatio: 0.1,
            onValueChange,
            onSlidingComplete,
          }),
        );

        result.current(createAccessibilityActionEvent(ADJUST_ACTIONS.increment));

        expect(onValueChange).not.toHaveBeenCalled();
        expect(onSlidingComplete).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a rendered slider at 40 of 100', () => {
    describe('WHEN its accessibility value is read', () => {
      it('THEN the range, the value and the formatted text are exposed', () => {
        renderWithTheme(
          <Slider
            accessibilityLabel="Volume"
            value={40}
            onValueChange={() => {}}
            maximumValue={100}
            step={10}
            formatValue={(value) => `${value}%`}
          />,
        );

        const slider = screen.getByLabelText('Volume');

        expect(slider).toHaveAttribute('aria-valuenow', '40');
        expect(slider).toHaveAttribute('aria-valuemax', '100');
        expect(slider).toHaveAttribute('aria-valuetext', '40%');
      });
    });

    describe('WHEN the fill is inspected', () => {
      it('THEN it covers the same share of the track as the value', () => {
        renderWithTheme(
          <Slider
            accessibilityLabel="Volume"
            value={40}
            onValueChange={() => {}}
            maximumValue={100}
            color="#112233"
            testID="volume"
          />,
        );

        const fill = defined(screen.getByTestId('volume').firstElementChild?.firstElementChild);

        expect(fill).toHaveStyle({ width: '40%', backgroundColor: '#112233' });
      });
    });
  });
});
