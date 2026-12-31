import { resolveRevealOffset } from '../../src/components/tabs/revealOffset';

const ROW = { offset: 200, viewportWidth: 300, contentWidth: 1000, inset: 16 };

describe('resolveRevealOffset', () => {
  describe('GIVEN a row scrolled to 200 with a viewport of 300', () => {
    describe('WHEN the tab is fully visible', () => {
      it('THEN no scroll is needed', () => {
        expect(resolveRevealOffset({ ...ROW, tab: { x: 200, width: 300 } })).toBeNull();
      });
    });

    describe('WHEN the tab is cut on the left', () => {
      it('THEN the row moves back just far enough, with the inset', () => {
        expect(resolveRevealOffset({ ...ROW, tab: { x: 150, width: 80 } })).toBe(134);
      });
    });

    describe('WHEN the tab is cut on the right', () => {
      it('THEN the row moves forward just far enough, with the inset', () => {
        expect(resolveRevealOffset({ ...ROW, tab: { x: 480, width: 80 } })).toBe(276);
      });
    });

    describe('WHEN the tab sits at either end of the content', () => {
      it('THEN the offset stays inside the scroll range', () => {
        expect(resolveRevealOffset({ ...ROW, tab: { x: 0, width: 80 } })).toBe(0);
        expect(resolveRevealOffset({ ...ROW, tab: { x: 920, width: 80 } })).toBe(700);
      });
    });
  });
});
