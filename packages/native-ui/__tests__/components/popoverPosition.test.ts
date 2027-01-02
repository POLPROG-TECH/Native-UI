import {
  resolvePopoverPosition,
  type PopoverPositionInput,
} from '../../src/components/popover/popoverPosition';

const WINDOW = { width: 400, height: 800 };
const INSET = { top: 50, bottom: 40, side: 10 };
const CARD = { width: 200, height: 300 };
const OFFSET = 6;
const ARROW_INSET = 24;

const IN_THE_MIDDLE = { x: 150, y: 100, width: 80, height: 40 };

function resolve(overrides: Partial<PopoverPositionInput>) {
  return resolvePopoverPosition({
    placement: 'bottom',
    align: 'start',
    isRightToLeft: false,
    anchor: IN_THE_MIDDLE,
    card: CARD,
    window: WINDOW,
    offset: OFFSET,
    inset: INSET,
    arrowInset: ARROW_INSET,
    heightLimit: Infinity,
    ...overrides,
  });
}

describe('resolvePopoverPosition', () => {
  describe('GIVEN a trigger with enough room below', () => {
    describe('WHEN a bottom card is placed', () => {
      it('THEN it hangs under the trigger and may be as high as the room', () => {
        expect(resolve({})).toMatchObject({
          placement: 'bottom',
          edgeDistance: 146,
          maxHeight: 800 - 40 - 146,
        });
      });
    });

    describe('WHEN the app wants a lower card', () => {
      it('THEN the card is only as high as the app wants', () => {
        expect(resolve({ heightLimit: 120 })).toMatchObject({ maxHeight: 120 });
      });
    });

    describe('WHEN a top card has no room above', () => {
      it('THEN it flips below', () => {
        expect(resolve({ placement: 'top' })).toMatchObject({
          placement: 'bottom',
          edgeDistance: 146,
        });
      });
    });
  });

  describe('GIVEN a trigger near the bottom edge', () => {
    const anchor = { ...IN_THE_MIDDLE, y: 700 };

    describe('WHEN the app wants a card that is low enough for the room below', () => {
      it('THEN the card stays there, however much its content scrolls', () => {
        const nearEdge = { ...IN_THE_MIDDLE, y: 560 };

        expect(resolve({ anchor: nearEdge, heightLimit: 120 })).toMatchObject({
          placement: 'bottom',
          maxHeight: 120,
        });
      });
    });

    describe('WHEN a bottom card is placed', () => {
      it('THEN it flips above and its distance counts from the bottom edge', () => {
        expect(resolve({ anchor })).toMatchObject({
          placement: 'top',
          edgeDistance: 106,
          maxHeight: 800 - 50 - 106,
        });
      });
    });

    describe('WHEN the card is low enough for the requested side', () => {
      it('THEN it stays below', () => {
        const card = { width: 200, height: 14 };

        expect(resolve({ anchor, card }).placement).toBe('bottom');
      });
    });
  });

  describe('GIVEN a card that fits on neither side', () => {
    const card = { width: 200, height: 2000 };

    describe('WHEN the requested side has more room', () => {
      it('THEN it stays there with a limited height', () => {
        expect(resolve({ card })).toMatchObject({ placement: 'bottom', maxHeight: 614 });
      });
    });

    describe('WHEN the other side has more room', () => {
      it('THEN it goes there', () => {
        const anchor = { ...IN_THE_MIDDLE, y: 600 };

        expect(resolve({ card, anchor })).toMatchObject({ placement: 'top', maxHeight: 544 });
      });
    });
  });

  describe('GIVEN a trigger that was scrolled out of the window', () => {
    describe('WHEN the card is placed', () => {
      it.each([
        { y: -400, placement: 'bottom', edgeDistance: INSET.top },
        { y: 1200, placement: 'top', edgeDistance: INSET.bottom },
      ])('THEN it waits at the safe area for y = $y', ({ y, placement, edgeDistance }) => {
        const anchor = { ...IN_THE_MIDDLE, y };

        expect(resolve({ anchor })).toMatchObject({ placement, edgeDistance });
      });
    });
  });

  describe('GIVEN a trigger in the middle of a line', () => {
    const anchor = { x: 160, y: 100, width: 80, height: 40 };
    const card = { width: 120, height: 100 };

    describe('WHEN each alignment is resolved in both directions', () => {
      it.each([
        { align: 'start', isRightToLeft: false, left: 160 },
        { align: 'center', isRightToLeft: false, left: 140 },
        { align: 'end', isRightToLeft: false, left: 120 },
        { align: 'start', isRightToLeft: true, left: 120 },
        { align: 'center', isRightToLeft: true, left: 140 },
        { align: 'end', isRightToLeft: true, left: 160 },
      ] as const)(
        'THEN $align with right-to-left $isRightToLeft starts at $left',
        ({ align, isRightToLeft, left }) => {
          expect(resolve({ anchor, card, align, isRightToLeft }).left).toBe(left);
        },
      );
    });
  });

  describe('GIVEN a trigger at a side of the window', () => {
    describe('WHEN the card would leave the window on the left', () => {
      it('THEN it slides back and the arrow stays with the trigger as far as the corner allows', () => {
        const anchor = { x: 0, y: 100, width: 40, height: 40 };

        expect(resolve({ anchor, align: 'end' })).toMatchObject({
          left: INSET.side,
          arrowX: ARROW_INSET,
          originX: 10,
        });
      });
    });

    describe('WHEN the card would leave the window on the right', () => {
      it('THEN it slides back and grows from the point next to the trigger', () => {
        const anchor = { x: 340, y: 100, width: 40, height: 40 };

        expect(resolve({ anchor })).toMatchObject({ left: 190, arrowX: 170, originX: 170 });
      });
    });

    describe('WHEN the card is wider than the window', () => {
      it('THEN it keeps the distance on the left', () => {
        expect(resolve({ card: { width: 500, height: 100 } }).left).toBe(INSET.side);
      });
    });
  });

  describe('GIVEN a point in place of a trigger', () => {
    describe('WHEN the card is placed without an offset', () => {
      it('THEN its corner lies on the point', () => {
        const anchor = { x: 120, y: 200, width: 0, height: 0 };

        expect(resolve({ anchor, offset: 0 })).toMatchObject({
          left: 120,
          edgeDistance: 200,
          originX: 0,
        });
      });
    });
  });

  describe('GIVEN a card that is narrower than its two round corners', () => {
    describe('WHEN the arrow is placed', () => {
      it('THEN it points from the middle', () => {
        expect(resolve({ card: { width: 40, height: 40 } }).arrowX).toBe(20);
      });
    });
  });

  describe('GIVEN sizes with fractions', () => {
    describe('WHEN the card is placed', () => {
      it('THEN it lies on whole points, so its text stays sharp', () => {
        const anchor = { x: 100.4, y: 100.3, width: 80, height: 40 };

        expect(resolve({ anchor })).toMatchObject({ left: 100, edgeDistance: 146 });
      });
    });
  });
});
