import {
  isEveryRowMeasured,
  mergeRows,
  placeRows,
  toRows,
} from '../../src/components/animatedList/listRows';
import { moveItem, nearestSlot, slotsFor } from '../../src/components/reorderableList/order';

const GAP = 10;
const rowsOf = (keys: string) => toRows(keys.split(''), (key) => key);
const keysOf = (rows: ReturnType<typeof rowsOf>) =>
  rows.map(({ key, isLeaving }) => (isLeaving ? `(${key})` : key)).join('');

describe('The rows of an animated list', () => {
  describe('GIVEN rows on the screen', () => {
    describe('WHEN some of them are gone from the data', () => {
      it('THEN each one stays behind the row it followed', () => {
        expect(keysOf(mergeRows(rowsOf('abcd'), rowsOf('ad')))).toBe('a(b)(c)d');
        expect(keysOf(mergeRows(rowsOf('abc'), rowsOf('bc')))).toBe('(a)bc');
        expect(keysOf(mergeRows(rowsOf('abc'), rowsOf('')))).toBe('(a)(b)(c)');
      });
    });

    describe('WHEN a row comes back while it leaves', () => {
      it('THEN it is there once and stays', () => {
        const leaving = mergeRows(rowsOf('abc'), rowsOf('ac'));

        expect(keysOf(mergeRows(leaving, rowsOf('abc')))).toBe('abc');
      });
    });

    describe('WHEN the data changes again before a row has left', () => {
      it('THEN the row keeps leaving', () => {
        const leaving = mergeRows(rowsOf('abc'), rowsOf('ac'));

        expect(keysOf(mergeRows(leaving, rowsOf('cax')))).toBe('ca(b)x');
      });
    });
  });

  describe('GIVEN measured rows', () => {
    const heights = new Map([
      ['a', 40],
      ['b', 60],
      ['c', 50],
    ]);

    describe('WHEN they are placed', () => {
      it('THEN they stand under each other with the gap between them', () => {
        const { tops, total } = placeRows(rowsOf('abc'), heights, GAP);

        expect([...tops.values()]).toEqual([0, 50, 120]);
        expect(total).toBe(170);
      });
    });

    describe('WHEN one of them leaves', () => {
      it('THEN it takes no room', () => {
        const { tops, total } = placeRows(mergeRows(rowsOf('abc'), rowsOf('ac')), heights, GAP);

        expect(tops.has('b')).toBe(false);
        expect(tops.get('c')).toBe(50);
        expect(total).toBe(100);
      });
    });

    describe('WHEN a new row is not measured yet', () => {
      it('THEN the others wait where they are', () => {
        const { tops, total } = placeRows(rowsOf('axb'), heights, GAP);

        expect(tops.get('b')).toBe(50);
        expect(total).toBe(110);
        expect(isEveryRowMeasured(rowsOf('axb'), heights)).toBe(false);
      });
    });

    describe('WHEN there are no rows', () => {
      it('THEN the list has no height', () => {
        expect(placeRows(rowsOf(''), heights, GAP).total).toBe(0);
      });
    });

    describe('WHEN a finger carries one of them', () => {
      it('THEN its places are counted without its own height', () => {
        const slots = slotsFor('a', { rows: rowsOf('abc'), heights, gap: GAP });

        expect(slots).toEqual([0, 70, 130]);
        expect(nearestSlot(34, slots)).toBe(0);
        expect(nearestSlot(36, slots)).toBe(1);
        expect(nearestSlot(900, slots)).toBe(2);
        expect(nearestSlot(-900, slots)).toBe(0);
      });
    });
  });

  describe('GIVEN a list of items', () => {
    describe('WHEN one of them moves', () => {
      it('THEN the others keep their order', () => {
        expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
        expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
      });
    });
  });
});
