import { isOneOf } from '../../src/utils/isOneOf';

const SIZE = { sm: 'sm', lg: 'lg' } as const;

describe('isOneOf', () => {
  describe('GIVEN a closed set of values', () => {
    describe.each([
      ['a member', 'sm', true],
      ['another string', 'md', false],
      ['the name of an inherited property', 'toString', false],
      ['an empty string', '', false],
    ])('WHEN %s is checked', (_name, value, expected) => {
      it(`THEN the answer is ${String(expected)}`, () => {
        expect(isOneOf(SIZE, value)).toBe(expected);
      });
    });
  });
});
