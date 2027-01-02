import {
  followSheetDrag,
  nearestSnap,
  shouldDismissSheet,
  SINGLE_REST,
  type SheetRelease,
} from '../../src/components/bottomSheet/sheetGesture';
import {
  lowestRestOf,
  resolveSnapHeights,
  restsOf,
  warnAboutOrder,
} from '../../src/components/bottomSheet/snapPoints';
import { withDev } from '../shared/withDev';

const TOKENS = { dismissDistance: 80, dismissVelocity: 0.5 };
const RESISTANCE = 60;
const SCREEN = 800;

const released = (overrides: Partial<SheetRelease>): SheetRelease => ({
  offset: 0,
  velocity: 0,
  rests: SINGLE_REST,
  canDismiss: true,
  ...overrides,
});

describe('shouldDismissSheet', () => {
  describe('GIVEN a sheet without snap points', () => {
    describe('WHEN it is let go', () => {
      it.each([
        ['slowly, exactly at the distance', { offset: 80, velocity: 100 }, true],
        ['early but quickly', { offset: 20, velocity: 800 }, true],
        ['early and slowly', { offset: 30, velocity: 200 }, false],
        ['above its place, whatever the speed', { offset: -120, velocity: 2000 }, false],
        ['far down, but it has to stay', { offset: 300, canDismiss: false }, false],
      ])('THEN %s', (_name, release, isDismissed) => {
        expect(shouldDismissSheet(released(release), TOKENS)).toBe(isDismissed);
      });
    });
  });

  describe('GIVEN a sheet with snap points', () => {
    describe('WHEN it is let go between them or below the lowest', () => {
      it('THEN only the way below the lowest one counts', () => {
        const rests = [500, 0];

        expect(shouldDismissSheet(released({ offset: 300, rests }), TOKENS)).toBe(false);
        expect(shouldDismissSheet(released({ offset: 580, rests }), TOKENS)).toBe(true);
      });
    });
  });
});

describe('followSheetDrag', () => {
  describe('GIVEN a finger that drags the sheet down', () => {
    describe('WHEN the sheet may close', () => {
      it('THEN it stays under the finger', () => {
        const limits = { rests: SINGLE_REST, canDismiss: true };

        expect(followSheetDrag(42, limits, RESISTANCE)).toBe(42);
      });
    });

    describe('WHEN the sheet has to stay', () => {
      it('THEN it gives way a little below its lowest place', () => {
        const limits = { rests: [200, 0], canDismiss: false };

        expect(followSheetDrag(150, limits, RESISTANCE)).toBe(150);
        expect(followSheetDrag(900, limits, RESISTANCE)).toBeGreaterThan(200);
        expect(followSheetDrag(900, limits, RESISTANCE)).toBeLessThan(200 + RESISTANCE);
      });
    });
  });

  describe('GIVEN a finger that drags the sheet up', () => {
    describe('WHEN the sheet follows', () => {
      it('THEN it gives way a little and never more than the resistance allows', () => {
        const limits = { rests: SINGLE_REST, canDismiss: true };
        const near = followSheetDrag(-42, limits, RESISTANCE);
        const far = followSheetDrag(-4000, limits, RESISTANCE);

        expect(near).toBeLessThan(0);
        expect(near).toBeGreaterThan(-42);
        expect(far).toBeLessThan(near);
        expect(far).toBeGreaterThan(-RESISTANCE);
      });
    });
  });
});

describe('nearestSnap', () => {
  describe('GIVEN three snap points', () => {
    const rests = [500, 250, 0];

    describe('WHEN the sheet is let go between two of them', () => {
      it('THEN a slow finger chooses the nearer one and a quick one the next in its way', () => {
        expect(nearestSnap(released({ offset: 200, rests }))).toBe(1);
        expect(nearestSnap(released({ offset: 200, velocity: -1500, rests }))).toBe(2);
        expect(nearestSnap(released({ offset: 300, velocity: 1500, rests }))).toBe(0);
      });
    });
  });
});

describe('snapPoints', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN points and shares of the screen', () => {
    describe('WHEN they become heights', () => {
      it('THEN every height fits on the screen', () => {
        expect(resolveSnapHeights([200, '50%', 2000], SCREEN)).toEqual([200, 400, 800]);
      });
    });

    describe('WHEN they do not rise', () => {
      it('THEN a warning says so', () => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

        withDev(() => warnAboutOrder(resolveSnapHeights([200, '50%'], SCREEN)));

        expect(warn).not.toHaveBeenCalled();

        withDev(() => warnAboutOrder(resolveSnapHeights(['90%', 200], SCREEN)));

        expect(warn).toHaveBeenCalledWith(expect.stringContaining('from the lowest'));
      });
    });
  });

  describe('GIVEN a sheet that is lower than its tallest snap point, above a keyboard', () => {
    describe('WHEN its resting places are asked for', () => {
      it('THEN none of them is above the sheet', () => {
        expect(restsOf([200, 400, 800], 600)).toEqual([400, 200, 0]);
        expect(lowestRestOf([200, 400, 800], 600)).toBe(400);
        expect(lowestRestOf(undefined, 600)).toBe(0);
      });
    });
  });
});
