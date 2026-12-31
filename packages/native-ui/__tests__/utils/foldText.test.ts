import { createTextMatcher, foldText } from '../../src/utils/foldText';

describe('foldText', () => {
  describe('GIVEN letters with diacritics', () => {
    describe('WHEN they are folded', () => {
      it.each([
        ['Zażółć gęślą jaźń', 'zazolc gesla jazn'],
        ['Übergröße', 'ubergrosse'],
        ['Æsir Øystein', 'aesir oystein'],
        ['ISTANBUL', 'istanbul'],
      ])('THEN "%s" becomes "%s"', (text, expected) => {
        expect(foldText(text)).toBe(expected);
      });
    });
  });
});

describe('createTextMatcher', () => {
  describe('GIVEN a query typed without diacritics', () => {
    describe('WHEN it is compared with labels', () => {
      it('THEN case, diacritics, spacing and the order of words do not matter', () => {
        const isMatch = createTextMatcher('  wielkopolski   gorzow ');

        expect(isMatch('Gorzów Wielkopolski')).toBe(true);
        expect(isMatch('Gorzów Śląski')).toBe(false);
      });
    });
  });

  describe('GIVEN a query of spaces only', () => {
    describe('WHEN it is compared with a label', () => {
      it('THEN everything matches', () => {
        expect(createTextMatcher('   ')('Anything')).toBe(true);
      });
    });
  });
});
