import { RowOffsets } from '../../src/components/select/RowOffsets';

const USUAL = 50;
const ROWS = [{ value: 'a' }, { value: 'b' }, { value: 'c' }, { value: 'd' }];

function layoutsOf(offsets: RowOffsets, rows = ROWS) {
  return rows.map((_row, index) => offsets.layoutOf(rows, index));
}

describe('RowOffsets', () => {
  describe('GIVEN rows that were never drawn', () => {
    describe('WHEN their places are asked for', () => {
      it('THEN each takes the usual height', () => {
        expect(layoutsOf(new RowOffsets(USUAL))).toEqual([
          { index: 0, offset: 0, length: 50 },
          { index: 1, offset: 50, length: 50 },
          { index: 2, offset: 100, length: 50 },
          { index: 3, offset: 150, length: 50 },
        ]);
      });
    });
  });

  describe('GIVEN a row whose label takes two lines', () => {
    describe('WHEN it is measured after the places were already asked for', () => {
      it('THEN it is taller and only the rows below it move', () => {
        const offsets = new RowOffsets(USUAL);
        layoutsOf(offsets);

        offsets.measure('b', 72);

        expect(layoutsOf(offsets)).toEqual([
          { index: 0, offset: 0, length: 50 },
          { index: 1, offset: 50, length: 72 },
          { index: 2, offset: 122, length: 50 },
          { index: 3, offset: 172, length: 50 },
        ]);
      });
    });

    describe('WHEN a search leaves it and the last row', () => {
      it('THEN it keeps its height at its new place', () => {
        const offsets = new RowOffsets(USUAL);
        offsets.measure('b', 72);
        layoutsOf(offsets);

        expect(layoutsOf(offsets, [{ value: 'b' }, { value: 'd' }])).toEqual([
          { index: 0, offset: 0, length: 72 },
          { index: 1, offset: 72, length: 50 },
        ]);
      });
    });
  });

  describe('GIVEN a row that does not exist', () => {
    describe('WHEN its place is asked for', () => {
      it('THEN it is one of the usual height', () => {
        expect(new RowOffsets(USUAL).layoutOf([], 0)).toEqual({ index: 0, offset: 0, length: 50 });
      });
    });
  });
});
