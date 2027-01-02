import { measureStack, placeToast, type StackShape } from '../../src/components/toast/stackLayout';

const TOKENS = { maxVisible: 3, stackPeek: 14, stackScaleStep: 0.05, stackGap: 8 };
/* The newest first: a short one in front of a tall one. */
const HEIGHTS = [40, 100, 60, 50];

const shape = (overrides: Partial<StackShape> = {}): StackShape => ({
  heights: HEIGHTS,
  isExpanded: false,
  tokens: TOKENS,
  ...overrides,
});

describe('placeToast', () => {
  describe('GIVEN a closed stack', () => {
    describe('WHEN its cards are placed', () => {
      it('THEN the newest one lies flat and shows its content', () => {
        expect(placeToast(0, shape())).toEqual({
          offset: 0,
          scale: 1,
          height: 40,
          isVisible: true,
          isReadable: true,
        });
      });

      it('THEN the older ones peek out behind it, smaller and as high as the newest one', () => {
        expect(placeToast(2, shape())).toEqual({
          offset: 2 * TOKENS.stackPeek,
          scale: 0.9,
          height: 40,
          isVisible: true,
          isReadable: false,
        });
      });

      it('THEN a card past the limit waits invisibly', () => {
        expect(placeToast(3, shape()).isVisible).toBe(false);
      });
    });

    describe('WHEN the newest card is not measured yet', () => {
      it('THEN an older one keeps its own height', () => {
        expect(placeToast(1, shape({ heights: [0, 100] })).height).toBe(100);
      });
    });
  });

  describe('GIVEN an open stack', () => {
    describe('WHEN its cards are placed', () => {
      it('THEN every card is whole and stands clear of the ones in front', () => {
        expect(placeToast(2, shape({ isExpanded: true }))).toEqual({
          offset: 40 + 100 + 2 * TOKENS.stackGap,
          scale: 1,
          height: 60,
          isVisible: true,
          isReadable: true,
        });
      });
    });
  });
});

describe('measureStack', () => {
  describe('GIVEN more toasts than the stack shows', () => {
    describe('WHEN its height is measured', () => {
      it('THEN it covers the visible cards and the gaps between them', () => {
        expect(measureStack(shape({ isExpanded: true }))).toBe(40 + 100 + 60 + 2 * TOKENS.stackGap);
        expect(measureStack(shape())).toBe(40 + 2 * TOKENS.stackPeek);
      });
    });
  });

  describe('GIVEN no toast', () => {
    describe('WHEN its height is measured', () => {
      it('THEN it takes no room', () => {
        expect(measureStack(shape({ heights: [] }))).toBe(0);
      });
    });
  });
});
