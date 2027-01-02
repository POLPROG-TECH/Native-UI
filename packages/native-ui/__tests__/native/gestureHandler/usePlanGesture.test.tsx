import type { Insets } from 'react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler } from 'react-native-gesture-handler/jest-utils';
import { DRAG_AXIS, type DragPlan } from '../../../src/gestures/types';
import { usePlanGesture } from '../../../src/modules/gestureHandler/usePlanGesture';
import { renderHook, waitFor } from '../test-utils';

async function setup(overrides: Partial<DragPlan<string>> = {}, hitSlop?: Insets) {
  const plan = {
    axis: DRAG_AXIS.vertical,
    onTouch: jest.fn((tell: (message: string) => void) => tell('touched')),
    onMove: jest.fn(),
    onRelease: jest.fn(),
    onCancel: jest.fn(),
    onMessage: jest.fn(),
    ...overrides,
  } satisfies DragPlan<string>;
  const { result } = await renderHook(() => usePlanGesture(plan, hitSlop));

  return { plan, gesture: result.current };
}

const at = (state: State, translationY: number, velocityY = 0) => ({
  state,
  x: 12,
  translationX: 0,
  translationY,
  velocityX: 0,
  velocityY,
});

describe('usePlanGesture', () => {
  describe('GIVEN a drag along the axis', () => {
    describe('WHEN the finger moves and lifts', () => {
      it('THEN the plan counts from where the drag began', async () => {
        const { plan, gesture } = await setup();

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, 7),
          at(State.ACTIVE, 57, 300),
          at(State.END, 67, 900),
        ]);

        await waitFor(() => expect(plan.onMessage).toHaveBeenCalledWith('touched'));
        expect(plan.onMove).toHaveBeenLastCalledWith(
          { x: 12, translationX: 0, translationY: 50, velocityX: 0, velocityY: 300 },
          expect.any(Function),
        );
        expect(plan.onRelease).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).toHaveBeenCalledWith(
          expect.objectContaining({ translationY: 60, velocityY: 900 }),
          expect.any(Function),
        );
        expect(plan.onCancel).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN the drag is cancelled once and never released', async () => {
        const { plan, gesture } = await setup();

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, 7),
          at(State.CANCELLED, 40),
        ]);

        expect(plan.onCancel).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a finger that only rests', () => {
    describe('WHEN it lifts', () => {
      it('THEN the plan lets go of the area once', async () => {
        const { plan, gesture } = await setup();

        fireGestureHandler(gesture, [at(State.BEGAN, 0), at(State.FAILED, 2)]);

        expect(plan.onMove).not.toHaveBeenCalled();
        expect(plan.onRelease).not.toHaveBeenCalled();
        expect(plan.onCancel).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN an area that reaches past its edges', () => {
    describe('WHEN its gesture is made', () => {
      it('THEN a finger next to it starts the drag too', async () => {
        const hitSlop = { top: 12 };
        const { gesture } = await setup({}, hitSlop);

        expect(gesture.config).toMatchObject({ hitSlop });
      });
    });
  });

  describe('GIVEN a disabled plan', () => {
    describe('WHEN a finger drags', () => {
      it('THEN nothing happens', async () => {
        const { plan, gesture } = await setup({ isEnabled: false });

        fireGestureHandler(gesture, [at(State.BEGAN, 0), at(State.ACTIVE, 30), at(State.END, 60)]);

        expect(plan.onTouch).not.toHaveBeenCalled();
        expect(plan.onRelease).not.toHaveBeenCalled();
      });
    });
  });
});
