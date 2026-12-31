import { resolveInitials } from '../../src/components/avatar/initials';

describe('resolveInitials', () => {
  describe('GIVEN explicit initials and a name', () => {
    describe('WHEN initials are resolved', () => {
      it('THEN the explicit initials win, capped and uppercased', () => {
        expect(resolveInitials('abc', 'John Doe')).toBe('AB');
      });
    });
  });

  describe('GIVEN only a name with extra whitespace and three words', () => {
    describe('WHEN initials are resolved', () => {
      it('THEN the first letters of the first two words are used', () => {
        expect(resolveInitials(undefined, '  john   ronald doe ')).toBe('JR');
      });
    });
  });

  describe('GIVEN neither initials nor a name', () => {
    describe('WHEN initials are resolved', () => {
      it('THEN a placeholder is shown', () => {
        expect(resolveInitials(undefined, undefined)).toBe('?');
      });
    });
  });

  describe('GIVEN blank strings instead of a person', () => {
    describe('WHEN initials are resolved', () => {
      it('THEN the placeholder is shown, never an empty circle', () => {
        expect(resolveInitials(undefined, '   ')).toBe('?');
        expect(resolveInitials('', undefined)).toBe('?');
      });

      it('THEN blank initials give way to the name', () => {
        expect(resolveInitials(' ', 'Anna Nowak')).toBe('AN');
      });
    });
  });

  describe('GIVEN letters made of several UTF-16 units', () => {
    describe('WHEN initials are resolved', () => {
      it('THEN no letter is cut in half and accents survive', () => {
        const decomposed = 'E\u0301va S\u0301liwa';

        expect(resolveInitials(undefined, decomposed)).toBe('\u00c9\u015a');
        expect(resolveInitials(undefined, '𝒜da 🦊 fox')).toBe('𝒜🦊');
        expect(resolveInitials('🦊🐻🐼', undefined)).toBe('🦊🐻');
      });
    });
  });
});
