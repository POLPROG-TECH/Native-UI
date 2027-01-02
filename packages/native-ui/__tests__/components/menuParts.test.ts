import { firstEnabled, rowForKey } from '../../src/components/menu/menuKeys';
import { groupEntries } from '../../src/components/menu/menuSections';
import { TypedWord } from '../../src/components/menu/TypedWord';
import type { MenuItem } from '../../src/components/menu/types';

const RESET_MS = 600;

function item(label: string, disabled = false): MenuItem {
  return { id: label, label, disabled, onPress: () => {} };
}

describe('groupEntries', () => {
  describe('GIVEN single items around a section', () => {
    describe('WHEN they are grouped', () => {
      it('THEN neighbors share a group and every row knows its place in the whole menu', () => {
        const groups = groupEntries([
          item('Open'),
          item('Share'),
          { id: 'sort', title: 'Sort by', items: [item('Name'), item('Date')] },
          item('Delete'),
        ]);

        expect(
          groups.map(({ title, rows }) => [title, rows.map((row) => [row.item.label, row.index])]),
        ).toEqual([
          [
            undefined,
            [
              ['Open', 0],
              ['Share', 1],
            ],
          ],
          [
            'Sort by',
            [
              ['Name', 2],
              ['Date', 3],
            ],
          ],
          [undefined, [['Delete', 4]]],
        ]);
      });
    });
  });

  describe('GIVEN a section without items', () => {
    describe('WHEN the menu is grouped', () => {
      it('THEN the section is left out', () => {
        expect(groupEntries([{ id: 'empty', title: 'Empty', items: [] }])).toEqual([]);
      });
    });
  });
});

describe('rowForKey', () => {
  const rows = [item('A', true), item('B'), item('C', true), item('D')];

  describe('GIVEN a menu whose first and third row are disabled', () => {
    describe('WHEN a key is pressed', () => {
      it.each([
        { key: 'ArrowDown', current: null, next: 1 },
        { key: 'ArrowDown', current: 1, next: 3 },
        { key: 'ArrowDown', current: 3, next: 1 },
        { key: 'ArrowUp', current: null, next: 3 },
        { key: 'ArrowUp', current: 3, next: 1 },
        { key: 'ArrowUp', current: 1, next: 3 },
        { key: 'Home', current: 3, next: 1 },
        { key: 'End', current: 1, next: 3 },
        { key: 'F1', current: 1, next: null },
      ])('THEN $key goes from $current to $next', ({ key, current, next }) => {
        expect(rowForKey(key, rows, current)).toBe(next);
      });
    });
  });

  describe('GIVEN a menu with disabled rows only', () => {
    describe('WHEN the first row to use is asked for', () => {
      it('THEN there is none', () => {
        expect(firstEnabled([item('A', true)])).toBeNull();
        expect(rowForKey('ArrowDown', [item('A', true)], null)).toBeNull();
        expect(rowForKey('ArrowDown', [], null)).toBeNull();
      });
    });
  });
});

describe('TypedWord', () => {
  const rows = [
    item('Denmark'),
    item('Poland'),
    item('Portugal'),
    item('Peru', true),
    item('Łotwa'),
  ];

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('GIVEN letters typed one after the other', () => {
    describe('WHEN they belong to one word', () => {
      it('THEN the row that starts with the word is found', () => {
        const word = new TypedWord();

        word.add('p', RESET_MS);
        expect(word.find(rows, null)).toBe(1);

        word.add('o', RESET_MS);
        expect(word.find(rows, 1)).toBe(1);

        word.add('r', RESET_MS);
        expect(word.find(rows, 1)).toBe(2);
      });
    });

    describe('WHEN the same letter is repeated', () => {
      it('THEN it goes through the rows of that letter and steps over a disabled one', () => {
        const word = new TypedWord();

        word.add('p', RESET_MS);
        expect(word.find(rows, 1)).toBe(2);

        word.add('p', RESET_MS);
        expect(word.find(rows, 2)).toBe(1);
      });
    });

    describe('WHEN the user pauses', () => {
      it('THEN a new word begins', () => {
        const word = new TypedWord();

        word.add('p', RESET_MS);
        jest.advanceTimersByTime(RESET_MS + 1);
        word.add('d', RESET_MS);

        expect(word.find(rows, 1)).toBe(0);
      });
    });

    describe('WHEN the letter has no accent but the label does', () => {
      it('THEN the row is found', () => {
        const word = new TypedWord();

        word.add('l', RESET_MS);

        expect(word.find(rows, null)).toBe(4);
      });
    });

    describe('WHEN no row starts with the word', () => {
      it('THEN nothing is found', () => {
        const word = new TypedWord();

        word.add('x', RESET_MS);

        expect(word.find(rows, 0)).toBeNull();
        expect(word.find([], null)).toBeNull();
      });
    });
  });
});
