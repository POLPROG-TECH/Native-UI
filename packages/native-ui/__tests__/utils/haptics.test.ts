import { configureHaptics, getHaptics } from '../../src/utils/haptics';
import { typedKeys } from '../../src/utils/typedKeys';
import { createHapticsMock } from '../test-utils';

const FEEDBACK = typedKeys(createHapticsMock());

const THROTTLE_MS = 50;

function setUpHaptics() {
  const haptics = createHapticsMock();
  configureHaptics(haptics);

  return haptics;
}

describe('haptics utility', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN an app that did not set up haptics', () => {
    describe('WHEN a component asks for feedback', () => {
      it.each(FEEDBACK)('THEN nothing happens and nothing fails (%s)', async (feedback) => {
        jest.resetModules();
        const untouched = await import('../../src/utils/haptics');

        expect(untouched.getHaptics()[feedback]()).toBeUndefined();
      });
    });
  });

  describe('GIVEN an app with its own haptics', () => {
    describe('WHEN a component asks for feedback', () => {
      it.each(FEEDBACK)('THEN exactly that feedback is played (%s)', (feedback) => {
        const haptics = setUpHaptics();

        getHaptics()[feedback]();

        const played = FEEDBACK.filter((name) => haptics[name].mock.calls.length > 0);
        expect(played).toEqual([feedback]);
      });
    });

    describe('WHEN the same feedback is asked for in quick succession', () => {
      it('THEN it is played once', () => {
        const haptics = setUpHaptics();

        getHaptics().light();
        jest.advanceTimersByTime(THROTTLE_MS - 1);
        getHaptics().light();

        expect(haptics.light).toHaveBeenCalledTimes(1);
      });

      it('THEN another kind of feedback is not held back', () => {
        const haptics = setUpHaptics();

        getHaptics().light();
        getHaptics().success();

        expect(haptics.success).toHaveBeenCalledTimes(1);
      });
    });

    describe('WHEN the same feedback is asked for again after a while', () => {
      it('THEN it is played again', () => {
        const haptics = setUpHaptics();

        getHaptics().light();
        jest.advanceTimersByTime(THROTTLE_MS);
        getHaptics().light();

        expect(haptics.light).toHaveBeenCalledTimes(2);
      });
    });

    describe('WHEN the app replaces them', () => {
      it('THEN only the new ones play', () => {
        const previous = setUpHaptics();
        const current = setUpHaptics();

        getHaptics().medium();

        expect(previous.medium).not.toHaveBeenCalled();
        expect(current.medium).toHaveBeenCalledTimes(1);
      });
    });
  });
});
