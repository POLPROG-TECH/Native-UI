import type { ReactNode } from 'react';
import { I18nManager, Text } from 'react-native';
import { withSpring } from 'react-native-reanimated';
import { SwipeableRow, type SwipeableRowProps } from '../../src/components/SwipeableRow';
import { useSwipeableRow } from '../../src/components/swipeableRow/useSwipeableRow';
import { DRAG_SLOP } from '../../src/gestures/dragMath';
import { NativeUIProvider } from '../../src/theme';
import { configureHaptics } from '../../src/utils/haptics';
import { fingerOn } from '../shared/finger';
import {
  act,
  captureTheme,
  createHapticsMock,
  fireEvent,
  renderHook,
  renderWithTheme,
  screen,
} from '../test-utils';

const ROW_WIDTH = 400;
/* Two ticks at the same time would be felt as one, so the library drops the second. */
const A_MOMENT_MS = 100;
const ACTION_WIDTH = captureTheme().components.swipeableRow.actionWidth;

function createActions() {
  return {
    read: jest.fn(),
    archive: jest.fn(),
    remove: jest.fn(),
  };
}

function rowProps(run: ReturnType<typeof createActions>): Omit<SwipeableRowProps, 'children'> {
  return {
    leadingActions: [{ id: 'read', label: 'Read', onPress: run.read }],
    trailingActions: [
      { id: 'archive', label: 'Archive', onPress: run.archive },
      { id: 'delete', label: 'Delete', tone: 'danger', onPress: run.remove },
    ],
  };
}

function setup(options: Partial<SwipeableRowProps> = {}) {
  const run = createActions();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <NativeUIProvider config={{ colorMode: 'light' }}>{children}</NativeUIProvider>
  );
  const { result } = renderHook(
    () => useSwipeableRow({ children: null, ...rowProps(run), ...options }),
    { wrapper },
  );

  act(() => result.current.place.width.set(ROW_WIDTH));

  /* The test has no view to measure, so the area takes the touch at its start. */
  const finger = fingerOn(() => ({ ...result.current.plan, claimsTouch: true }));

  return {
    run,
    row: () => result.current,
    offset: () => result.current.place.offset.get(),
    place: (offset: number) => act(() => result.current.place.offset.set(offset)),
    swipe: (distance: number) => {
      const way = { dx: distance + Math.sign(distance) * DRAG_SLOP };

      finger.touch();
      finger.move(way);
      finger.release(way);
    },
    finger,
  };
}

describe('SwipeableRow', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    configureHaptics(createHapticsMock());
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    I18nManager.isRTL = false;
  });

  describe('GIVEN a closed row', () => {
    describe('WHEN a swipe uncovers its trailing actions', () => {
      it('THEN it stays open as wide as they are', () => {
        const { swipe, offset, row, run } = setup();

        swipe(-120);

        expect(offset()).toBe(-2 * ACTION_WIDTH);
        expect(row().isOpen).toBe(true);
        expect(run.remove).not.toHaveBeenCalled();
      });
    });

    describe('WHEN a swipe goes the other way', () => {
      it('THEN the leading action comes out', () => {
        const { swipe, offset } = setup();

        swipe(60);

        expect(offset()).toBe(ACTION_WIDTH);
      });
    });

    describe('WHEN a long swipe is let go', () => {
      it('THEN the outermost action runs once and the row comes back', () => {
        const { swipe, offset, run, row } = setup();

        swipe(-300);

        expect(offset()).toBe(-ROW_WIDTH);
        expect(run.remove).toHaveBeenCalledTimes(1);
        expect(run.archive).not.toHaveBeenCalled();

        act(() => jest.runAllTimers());

        expect(offset()).toBe(0);
        expect(row().isOpen).toBe(false);
      });
    });

    describe('WHEN the finger passes the point of the long swipe and goes back', () => {
      it('THEN each crossing is felt and nothing runs', () => {
        const haptics = createHapticsMock();
        configureHaptics(haptics);
        const { finger, run } = setup();

        finger.touch();
        finger.move({ dx: -300 });
        finger.move({ dx: -310 });

        expect(haptics.selection).toHaveBeenCalledTimes(1);

        jest.advanceTimersByTime(A_MOMENT_MS);
        finger.move({ dx: -100 });
        finger.release({ dx: -100 });

        expect(haptics.selection).toHaveBeenCalledTimes(2);
        expect(run.remove).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the system takes the touch away', () => {
      it('THEN it goes back to where it was', () => {
        const { finger, offset, run } = setup();

        finger.touch();
        finger.move({ dx: -300 });
        finger.lose();

        expect(offset()).toBe(0);
        expect(run.remove).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a row on its way', () => {
    describe('WHEN a finger only touches it', () => {
      it('THEN nothing stops or sends it elsewhere', () => {
        const { finger, offset, place, row, swipe } = setup();

        swipe(-120);
        place(-20);
        jest.mocked(withSpring).mockClear();
        finger.tap();

        expect(withSpring).not.toHaveBeenCalled();
        expect(offset()).toBe(-20);
        expect(row().isOpen).toBe(true);
      });
    });

    describe('WHEN a finger drags it and the system takes the touch away', () => {
      it('THEN it comes to rest at the nearest place and knows which one that is', () => {
        const { finger, offset, place, row } = setup();

        place(-100);
        finger.touch();
        finger.move({ dx: -10 });
        finger.lose();

        expect(offset()).toBe(-2 * ACTION_WIDTH);
        expect(row().isOpen).toBe(true);
      });
    });
  });

  describe('GIVEN a row that asks before it runs anything', () => {
    describe('WHEN a long swipe is let go', () => {
      it('THEN it only opens', () => {
        const { swipe, offset, run } = setup({ fullSwipe: false });

        swipe(-390);

        expect(offset()).toBe(-2 * ACTION_WIDTH);
        expect(run.remove).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN two rows', () => {
    describe('WHEN the second one opens', () => {
      it('THEN the first one closes', () => {
        const first = setup();
        const second = setup();

        first.swipe(-120);
        second.swipe(-120);

        expect(first.offset()).toBe(0);
        expect(first.row().isOpen).toBe(false);
        expect(second.row().isOpen).toBe(true);
      });
    });
  });

  describe('GIVEN a disabled row or one without actions', () => {
    describe('WHEN its plan is read', () => {
      it('THEN no finger can move it', () => {
        expect(setup({ disabled: true }).row().plan.isEnabled).toBe(false);
        expect(setup({ leadingActions: [], trailingActions: [] }).row().plan.isEnabled).toBe(false);
      });
    });
  });

  describe('GIVEN an app that reads from right to left', () => {
    describe('WHEN a swipe goes to the right', () => {
      it('THEN it uncovers the trailing actions', () => {
        I18nManager.isRTL = true;
        const { swipe, offset, run } = setup();

        swipe(120);

        expect(offset()).toBe(2 * ACTION_WIDTH);

        swipe(300);

        expect(run.remove).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a mounted row', () => {
    const mount = () => {
      const run = createActions();

      renderWithTheme(
        <SwipeableRow {...rowProps(run)}>
          <Text>Invoice</Text>
        </SwipeableRow>,
      );

      return run;
    };

    describe('WHEN a screen reader looks for its actions', () => {
      it('THEN every one is a button that runs, open or not', () => {
        const run = mount();

        fireEvent.click(screen.getByRole('button', { name: 'Archive' }));

        expect(screen.getAllByRole('button')).toHaveLength(3);
        expect(run.archive).toHaveBeenCalledTimes(1);
      });
    });
  });
});
