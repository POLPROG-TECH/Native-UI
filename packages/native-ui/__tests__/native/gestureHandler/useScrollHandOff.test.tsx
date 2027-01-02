import { State } from 'react-native-gesture-handler';
import { fireGestureHandler } from 'react-native-gesture-handler/jest-utils';
import { DRAG_AXIS } from '../../../src/gestures/types';
import { useScrollHandOff } from '../../../src/modules/gestureHandler/useScrollHandOff';
import { useScrollHold } from '../../../src/modules/gestureHandler/useScrollHold';
import { renderHook } from '../test-utils';

jest.mock('../../../src/modules/gestureHandler/useScrollHold');

const DOWN = 400;
const UP = -400;

async function setup({ scrolled = 0, sheetIsUp = true } = {}) {
  const sheet = { isAtTop: sheetIsUp };
  const hold = {
    offset: { get: () => scrolled },
    hold: jest.fn(),
    release: jest.fn(),
    releaseAfterFling: jest.fn(),
    scrollRef: { current: null },
  };
  jest.mocked(useScrollHold).mockReturnValue(hold as never);
  const plan = {
    axis: DRAG_AXIS.vertical,
    onTouch: jest.fn(),
    onMove: jest.fn(),
    onRelease: jest.fn(),
    onCancel: jest.fn(),
    onMessage: jest.fn(),
  };
  const { result } = await renderHook(() => useScrollHandOff(plan, () => sheet.isAtTop));

  return { plan, hold, sheet, gesture: result.current.gesture };
}

const at = (state: State, translationY: number, velocityY = 0) => ({
  state,
  x: 0,
  translationX: 0,
  translationY,
  velocityX: 0,
  velocityY,
});

describe('useScrollHandOff', () => {
  describe('GIVEN an open sheet with a list that stands at its start', () => {
    describe('WHEN the finger goes down', () => {
      it('THEN the sheet moves from there and the list is held', async () => {
        const { plan, hold, gesture } = await setup();

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, 7, DOWN),
          at(State.ACTIVE, 10, DOWN),
          at(State.ACTIVE, 60, DOWN),
          at(State.END, 80, DOWN),
        ]);

        expect(plan.onTouch).toHaveBeenCalledTimes(1);
        expect(hold.hold).toHaveBeenCalledTimes(1);
        expect(plan.onMove).toHaveBeenCalledWith(
          expect.objectContaining({ translationY: 50 }),
          expect.any(Function),
        );
        expect(plan.onRelease).toHaveBeenCalledTimes(1);
        expect(hold.releaseAfterFling).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the finger goes up', () => {
      it('THEN the list scrolls and the sheet stays', async () => {
        const { plan, hold, gesture } = await setup();

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, -7, UP),
          at(State.ACTIVE, -60, UP),
          at(State.END, -80, UP),
        ]);

        expect(plan.onTouch).not.toHaveBeenCalled();
        expect(plan.onRelease).not.toHaveBeenCalled();
        expect(hold.hold).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN an open sheet with a list that is scrolled', () => {
    describe('WHEN the finger goes down', () => {
      it('THEN the list scrolls back first', async () => {
        const { plan, gesture } = await setup({ scrolled: 120 });

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, 7, DOWN),
          at(State.ACTIVE, 60, DOWN),
          at(State.END, 80, DOWN),
        ]);

        expect(plan.onMove).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a half open sheet', () => {
    describe('WHEN the finger lifts it all the way and goes on', () => {
      it('THEN the sheet rests at the top and the list takes over', async () => {
        const { plan, hold, sheet, gesture } = await setup({ sheetIsUp: false });
        plan.onMove.mockImplementation(() => {
          sheet.isAtTop = true;
        });

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, -7, UP),
          at(State.ACTIVE, -10, UP),
          at(State.ACTIVE, -300, UP),
          at(State.ACTIVE, -350, UP),
          at(State.END, -400, UP),
        ]);

        expect(plan.onMove).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).toHaveBeenCalledWith(
          expect.objectContaining({ translationY: -290, velocityY: 0 }),
          expect.any(Function),
        );
        expect(hold.release).toHaveBeenCalled();
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN the sheet lets go of the finger', async () => {
        const { plan, gesture } = await setup({ sheetIsUp: false });

        fireGestureHandler(gesture, [
          at(State.BEGAN, 0),
          at(State.ACTIVE, -7, UP),
          at(State.ACTIVE, -10, UP),
          at(State.CANCELLED, -40, UP),
        ]);

        expect(plan.onCancel).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).not.toHaveBeenCalled();
      });
    });
  });
});
