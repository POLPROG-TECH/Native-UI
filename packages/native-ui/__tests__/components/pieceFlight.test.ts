import { planFlight, poseAt } from '../../src/components/confetti/pieceFlight';
import { CONFETTI_ORIGIN, type ConfettiTokens } from '../../src/tokens/components/display';
import { captureTheme } from '../test-utils';

const AREA = { width: 400, height: 800 };
const FLIGHT_S = 3.2;
/** Even the slowest piece leaves the lower quarter of the screen. */
const HIGHEST_START = 0.75;

function plan(index: number, overrides: Partial<ConfettiTokens> = {}) {
  return planFlight(index, AREA, { ...captureTheme().components.confetti, ...overrides });
}

function heightsOf(flight: ReturnType<typeof plan>): number[] {
  return Array.from({ length: 33 }, (_, step) => poseAt(flight, step / 10).y);
}

describe('planFlight', () => {
  describe('GIVEN confetti from two cannons', () => {
    describe('WHEN two pieces are launched', () => {
      it('THEN they start in opposite bottom corners and fly up and inwards', () => {
        const [left, right] = [plan(0), plan(1)];

        expect([left.startX, left.startY]).toEqual([0, AREA.height]);
        expect([right.startX, right.startY]).toEqual([AREA.width, AREA.height]);
        expect(left.speedX).toBeGreaterThanOrEqual(0);
        expect(right.speedX).toBeLessThanOrEqual(0);
        expect(Math.max(left.speedY, right.speedY)).toBeLessThan(0);
      });
    });
  });

  describe('GIVEN confetti that falls from the top', () => {
    describe('WHEN a piece is launched', () => {
      it('THEN it starts above the screen and is not thrown', () => {
        const flight = plan(0, { origin: CONFETTI_ORIGIN.top });

        expect(flight.startY).toBeLessThanOrEqual(0);
        expect([flight.speedX, flight.speedY]).toEqual([0, 0]);
      });
    });
  });
});

describe('poseAt', () => {
  describe('GIVEN a piece from a cannon', () => {
    describe('WHEN it flies', () => {
      it('THEN it starts where it was launched, goes up, turns and falls down', () => {
        const flight = plan(0);
        const heights = heightsOf(flight);
        const top = Math.min(...heights);

        expect(poseAt(flight, 0)).toMatchObject({ x: flight.startX, y: flight.startY });
        expect(top).toBeLessThan(flight.startY * HIGHEST_START);
        expect(poseAt(flight, FLIGHT_S).y).toBeGreaterThan(top);
      });
    });
  });
});
