import { scrollTo, useAnimatedReaction, useScrollOffset } from 'react-native-reanimated';
import { useScrollHold } from '../../../src/modules/gestureHandler/useScrollHold';
import { renderHook } from '../test-utils';

jest.mock('react-native-reanimated', () => {
  const actual: typeof import('react-native-reanimated') =
    jest.requireActual('react-native-reanimated');

  return {
    ...actual,
    scrollTo: jest.fn(),
    useAnimatedReaction: jest.fn(),
    useScrollOffset: jest.fn(),
  };
});

const FLING_IS_OVER_MS = 1000;

async function setup(start: number) {
  let place = start;
  jest.mocked(useScrollOffset).mockReturnValue({ get: () => place } as never);

  const { result } = await renderHook(() => useScrollHold());

  return {
    hold: result.current,
    /** What the list does by itself, as long as nobody holds it. */
    scrollBy: (points: number) => {
      const [prepare, react] = jest.mocked(useAnimatedReaction).mock.lastCall ?? [];

      place += points;
      react?.(prepare?.(), null);
    },
  };
}

const heldAt = (place: number) => [expect.anything(), 0, place, false];

describe('useScrollHold', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.mocked(scrollTo).mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN a list while the finger moves the sheet around it', () => {
    describe('WHEN the list tries to scroll', () => {
      it('THEN it is put back until the hold ends', async () => {
        const { hold, scrollBy } = await setup(40);

        scrollBy(5);
        expect(scrollTo).not.toHaveBeenCalled();

        hold.hold();
        scrollBy(10);
        expect(jest.mocked(scrollTo).mock.lastCall).toEqual(heldAt(45));

        hold.release();
        jest.mocked(scrollTo).mockClear();
        scrollBy(10);
        expect(scrollTo).not.toHaveBeenCalled();
      });
    });

    describe('WHEN the finger lifts and the list wants to fly on', () => {
      it('THEN it is held a moment longer, and then it is free', async () => {
        const { hold, scrollBy } = await setup(0);

        hold.hold();
        hold.releaseAfterFling();
        scrollBy(10);
        expect(jest.mocked(scrollTo).mock.lastCall).toEqual(heldAt(0));

        jest.mocked(scrollTo).mockClear();
        jest.advanceTimersByTime(FLING_IS_OVER_MS);
        scrollBy(10);
        expect(scrollTo).not.toHaveBeenCalled();
      });
    });
  });
});
