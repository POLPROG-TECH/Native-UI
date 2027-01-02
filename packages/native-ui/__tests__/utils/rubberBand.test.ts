import { rubberBand } from '../../src/utils/rubberBand';

const LIMIT = 40;

describe('rubberBand', () => {
  describe('GIVEN a drag in a direction that leads nowhere', () => {
    describe('WHEN the finger moves further and further', () => {
      it('THEN every point gives less than the one before and the limit is never reached', () => {
        const [near, middle, far] = [20, 40, 10_000].map((pull) => rubberBand(pull, LIMIT));

        expect(near).toBeGreaterThan(0);
        expect(near).toBeLessThan(20);
        expect(Number(middle) - Number(near)).toBeLessThan(Number(near));
        expect(far).toBeGreaterThan(Number(middle));
        expect(far).toBeLessThan(LIMIT);
      });
    });

    describe('WHEN the finger moves the other way', () => {
      it('THEN the pull is the same with the opposite sign', () => {
        expect(rubberBand(-20, LIMIT)).toBe(-rubberBand(20, LIMIT));
      });
    });

    describe('WHEN there is no room to give at all', () => {
      it('THEN nothing moves', () => {
        expect(rubberBand(20, 0)).toBe(0);
      });
    });
  });
});
