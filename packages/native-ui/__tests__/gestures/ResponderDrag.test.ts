import { DRAG_SLOP } from '../../src/gestures/dragMath';
import { ResponderDrag } from '../../src/gestures/ResponderDrag';
import { DRAG_AXIS, type DragPlan } from '../../src/gestures/types';
import { measureInWindow, type ViewRef } from '../../src/utils/measureView';
import { captureResponder } from '../shared/panResponder';

jest.mock('../../src/utils/measureView');

const AREA_LEFT = 20;

function setup(overrides: Partial<DragPlan<string>> = {}) {
  const { fire } = captureResponder();
  const plan = {
    axis: DRAG_AXIS.vertical,
    claimsTouch: true,
    onTouch: jest.fn((tell: (message: string) => void) => tell('touched')),
    onMove: jest.fn(),
    onRelease: jest.fn(),
    onCancel: jest.fn(),
    onMessage: jest.fn(),
    onTap: jest.fn(),
    ...overrides,
  } satisfies DragPlan<string>;
  const drag = new ResponderDrag<string>(plan);

  return { fire, plan, drag };
}

function attachMeasured(drag: ResponderDrag<string>) {
  drag.attach({} as ViewRef);
  jest
    .mocked(measureInWindow)
    .mockImplementation((_view, onMeasured) =>
      onMeasured({ x: AREA_LEFT, y: 0, width: 200, height: 32 }),
    );
}

describe('ResponderDrag', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN an area that claims its touch', () => {
    describe('WHEN a finger comes down and drags along the axis', () => {
      it('THEN the area moves from where it is, with the speed in points per second', () => {
        const { fire, plan } = setup();

        fire('onPanResponderGrant', {}, { locationX: 30 });
        fire('onPanResponderMove', { dx: 2, dy: 50, vy: 0.4 });

        expect(plan.onMessage).toHaveBeenCalledWith('touched');
        expect(plan.onMove).toHaveBeenLastCalledWith(
          { x: 32, translationX: 0, translationY: 50 - DRAG_SLOP, velocityX: 0, velocityY: 400 },
          expect.any(Function),
        );
      });
    });

    describe('WHEN the finger only trembles', () => {
      it('THEN nothing moves, and lifting it is a tap', () => {
        const { fire, plan } = setup();

        fire('onPanResponderGrant', {}, { locationX: 30 });
        fire('onPanResponderMove', { dx: 1, dy: 3 });
        fire('onPanResponderRelease', { dx: 1, dy: 3 });

        expect(plan.onMove).not.toHaveBeenCalled();
        expect(plan.onRelease).not.toHaveBeenCalled();
        expect(plan.onCancel).toHaveBeenCalledTimes(1);
        expect(plan.onTap).toHaveBeenCalledWith({ x: 30 });
      });
    });

    describe('WHEN the finger goes across the axis', () => {
      it('THEN another view may take the touch, and lifting it is neither a drag nor a tap', () => {
        const { fire, plan } = setup();

        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dx: 40, dy: 8 });

        expect(fire('onPanResponderTerminationRequest')).toBe(true);

        fire('onPanResponderRelease', { dx: 40, dy: 8 });

        expect(plan.onCancel).toHaveBeenCalledTimes(1);
        expect(plan.onTap).not.toHaveBeenCalled();
      });
    });

    describe('WHEN a drag is under way and the finger drifts across', () => {
      it('THEN the area keeps the touch', () => {
        const { fire, plan } = setup();

        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 40 });
        fire('onPanResponderMove', { dx: 90, dy: 40 });

        expect(fire('onPanResponderTerminationRequest')).toBe(false);
        expect(plan.onMove).toHaveBeenCalledTimes(2);
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN the drag is cancelled, not released', () => {
        const { fire, plan } = setup();

        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 40 });
        fire('onPanResponderTerminate', { dy: 40 });

        expect(plan.onCancel).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).not.toHaveBeenCalled();
      });
    });

    describe('WHEN it renders again in the middle of a drag', () => {
      it('THEN the drag goes on and the newest plan answers', () => {
        const { fire, plan, drag } = setup();
        const onRelease = jest.fn();

        fire('onPanResponderGrant');
        drag.configure({ ...plan, onRelease });
        fire('onPanResponderRelease', { dy: 60 });

        expect(onRelease).toHaveBeenCalledTimes(1);
        expect(plan.onRelease).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN areas that want a touch at different moments', () => {
    const claimsOf = ({ fire }: ReturnType<typeof setup>) => ({
      start: fire('onStartShouldSetPanResponder'),
      along: fire('onMoveShouldSetPanResponder', { dx: 4, dy: 20 }),
      across: fire('onMoveShouldSetPanResponder', { dx: 20, dy: 4 }),
    });

    describe('WHEN a finger comes down and moves', () => {
      it('THEN each one takes it in time, and a disabled one never', () => {
        expect(claimsOf(setup())).toEqual({ start: true, along: true, across: false });
        expect(claimsOf(setup({ claimsTouch: false }))).toEqual({
          start: false,
          along: true,
          across: false,
        });
        expect(claimsOf(setup({ isEnabled: false }))).toEqual({
          start: false,
          along: false,
          across: false,
        });
      });
    });
  });

  describe('GIVEN an area that takes its touch from a child', () => {
    describe('WHEN the finger moves on', () => {
      it('THEN the place of the finger is counted from the edge of the area', () => {
        const { fire, plan, drag } = setup({
          axis: DRAG_AXIS.horizontal,
          claimsTouch: false,
          onTouch: undefined,
        });
        attachMeasured(drag);

        fire('onMoveShouldSetPanResponder', { dx: DRAG_SLOP });
        fire('onPanResponderGrant', {}, { pageX: AREA_LEFT + 100, locationX: 5 });
        fire('onPanResponderMove', { dx: 50 });

        expect(plan.onMove).toHaveBeenLastCalledWith(
          expect.objectContaining({ x: 150 }),
          expect.any(Function),
        );
      });
    });

    describe('WHEN the drag has begun on a button inside it', () => {
      it('THEN it follows from the first point on, because the way to it is already behind', () => {
        const { fire, plan, drag } = setup();
        attachMeasured(drag);

        fire('onMoveShouldSetPanResponder', { dy: DRAG_SLOP });
        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 1 });

        expect(fire('onPanResponderTerminationRequest')).toBe(false);
        expect(plan.onMove).toHaveBeenLastCalledWith(
          expect.objectContaining({ translationY: 1 }),
          expect.any(Function),
        );
      });
    });

    describe('WHEN the next finger comes down on the area itself', () => {
      it('THEN it has to go the whole way again', () => {
        const { fire, plan } = setup();

        fire('onMoveShouldSetPanResponder', { dy: DRAG_SLOP });
        fire('onPanResponderGrant');
        fire('onPanResponderRelease', { dy: 1 });
        fire('onStartShouldSetPanResponder');
        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 1 });

        expect(plan.onMove).not.toHaveBeenCalled();
      });
    });

    describe('WHEN its place is not known yet', () => {
      it('THEN nothing is guessed', () => {
        const { fire, plan, drag } = setup({ claimsTouch: false });
        jest.mocked(measureInWindow).mockImplementation(() => {});
        drag.attach({} as ViewRef);

        fire('onMoveShouldSetPanResponder', { dy: DRAG_SLOP });
        fire('onPanResponderGrant');
        fire('onPanResponderMove', { dy: 2 });
        fire('onPanResponderRelease', { dy: 2 });

        expect(plan.onMove).not.toHaveBeenCalled();
        expect(plan.onRelease).not.toHaveBeenCalled();
        expect(plan.onTap).not.toHaveBeenCalled();
        expect(plan.onCancel).toHaveBeenCalledTimes(1);
      });
    });
  });
});
