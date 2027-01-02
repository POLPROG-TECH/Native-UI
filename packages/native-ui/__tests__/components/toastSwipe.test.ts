import { followSwipe, shouldDismissToast } from '../../src/components/toast/toastSwipe';

const TOKENS = { dismissDistance: 45, dismissVelocity: 0.11, dragResistance: 24 };
const SLOW_MS = 10_000;

describe('toastSwipe', () => {
  describe('GIVEN a toast that may be swiped away', () => {
    describe('WHEN it follows the finger', () => {
      it('THEN it stays under it towards the edge and resists the other way', () => {
        expect(followSwipe(30, true, TOKENS.dragResistance)).toBe(30);
        expect(followSwipe(-300, true, TOKENS.dragResistance)).toBeGreaterThan(
          -TOKENS.dragResistance,
        );
      });
    });
  });

  describe('GIVEN a toast that has to stay', () => {
    describe('WHEN it follows the finger towards the edge', () => {
      it('THEN it only gives way a little', () => {
        const moved = followSwipe(300, false, TOKENS.dragResistance);

        expect(moved).toBeGreaterThan(0);
        expect(moved).toBeLessThan(TOKENS.dragResistance);
      });
    });
  });

  describe('GIVEN a finger that lifts', () => {
    describe('WHEN the swipe is judged', () => {
      it.each([
        { name: 'a slow one past the distance', distance: 45, elapsedMs: SLOW_MS, goes: true },
        { name: 'a slow one short of it', distance: 44, elapsedMs: SLOW_MS, goes: false },
        { name: 'a short flick', distance: 12, elapsedMs: 60, goes: true },
        { name: 'a flick within one millisecond', distance: 12, elapsedMs: 0, goes: true },
        { name: 'a flick away from the edge', distance: -80, elapsedMs: 60, goes: false },
      ])('THEN $name dismisses: $goes', ({ distance, elapsedMs, goes }) => {
        expect(shouldDismissToast(distance, elapsedMs, TOKENS)).toBe(goes);
      });
    });
  });
});
