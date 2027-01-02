import {
  followRowSwipe,
  isFullSwipe,
  restOfRow,
  type RowLimits,
} from '../../src/components/swipeableRow/swipeMath';

const LIMITS: RowLimits = {
  left: 0,
  right: 150,
  width: 400,
  canSwipeFully: true,
  fullSwipeRatio: 0.5,
  resistance: 40,
};

describe('swipeMath', () => {
  describe('GIVEN a row with actions at its right side', () => {
    describe('WHEN it is let go past half of its actions', () => {
      it('THEN it stays open', () => {
        expect(restOfRow(-80, 0, LIMITS)).toBe(-150);
      });
    });

    describe('WHEN it is let go before that', () => {
      it('THEN it closes', () => {
        expect(restOfRow(-70, 0, LIMITS)).toBe(0);
      });
    });

    describe('WHEN a short flick lets it go', () => {
      it('THEN the speed decides', () => {
        expect(restOfRow(-20, -600, LIMITS)).toBe(-150);
        expect(restOfRow(-120, 600, LIMITS)).toBe(0);
      });
    });

    describe('WHEN a flick closes it so fast that it points to the other side', () => {
      it('THEN it stops closed', () => {
        expect(restOfRow(-140, 5000, LIMITS)).toBe(0);
      });
    });

    describe('WHEN a finger pulls it to the side without actions', () => {
      it('THEN it follows less and less', () => {
        expect(followRowSwipe(30, LIMITS)).toBeLessThan(30);
        expect(followRowSwipe(4000, LIMITS)).toBeLessThan(LIMITS.resistance);
        expect(restOfRow(30, 0, LIMITS)).toBe(0);
      });
    });
  });

  describe('GIVEN a row that a long swipe may run', () => {
    describe('WHEN the finger goes past the share of the width', () => {
      it('THEN letting go runs the outermost action', () => {
        expect(isFullSwipe(-199, LIMITS)).toBe(false);
        expect(isFullSwipe(-200, LIMITS)).toBe(true);
      });
    });

    describe('WHEN the finger goes further than the row is wide', () => {
      it('THEN the row stops at its own width', () => {
        expect(followRowSwipe(-300, LIMITS)).toBe(-300);
        expect(followRowSwipe(-900, LIMITS)).toBe(-LIMITS.width);
      });
    });

    describe('WHEN its actions take nearly the whole share', () => {
      it('THEN an open row still needs a clear pull', () => {
        const wide = { ...LIMITS, right: 190 };

        expect(isFullSwipe(-205, wide)).toBe(false);
        expect(isFullSwipe(-238, wide)).toBe(true);
      });
    });

    describe('WHEN nobody has measured it yet', () => {
      it('THEN no swipe is a long one', () => {
        expect(isFullSwipe(-4000, { ...LIMITS, width: 0 })).toBe(false);
      });
    });
  });

  describe('GIVEN a row without a long swipe', () => {
    describe('WHEN a finger pulls it past its actions', () => {
      it('THEN it resists and never runs one', () => {
        const limits = { ...LIMITS, canSwipeFully: false };

        expect(followRowSwipe(-400, limits)).toBeGreaterThan(-190);
        expect(isFullSwipe(-400, limits)).toBe(false);
      });
    });
  });
});
