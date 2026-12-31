import { formatDecimal, getNumberFormat, readDecimal } from '../../src/utils/numberFormat';

const NBSP = '\u00a0';
const NARROW_NBSP = '\u202f';

const SWISS_GROUP = new Intl.NumberFormat('de-CH').format(1234).charAt(1);

function read(text: string, locale: string) {
  return readDecimal(text, getNumberFormat(locale));
}

describe('readDecimal', () => {
  describe('GIVEN numbers written the way of their locale', () => {
    describe('WHEN they are read', () => {
      it.each([
        ['pl-PL', '1 234,56', '1234.56'],
        ['pl-PL', `1${NBSP}234,56`, '1234.56'],
        ['pl-PL', `1${NARROW_NBSP}234,56`, '1234.56'],
        ['pl-PL', '1234.56', '1234.56'],
        ['pl-PL', '-12,5', '-12.5'],
        ['pl-PL', '\u221212,5', '-12.5'],
        ['de-DE', '1.234,56', '1234.56'],
        ['de-DE', '1.234', '1234'],
        ['en-US', '1,234.56', '1234.56'],
        ['en-US', '1,234', '1234'],
        ['de-CH', "1'234.50", '1234.50'],
        ['de-CH', '1’234.50', '1234.50'],
        ['en-IN', '12,34,567.8', '1234567.8'],
        ['ar-EG', '١٬٢٣٤٫٥', '1234.5'],
        ['en-US', '12.', '12'],
        ['en-US', '.5', '0.5'],
        ['en-US', '0', '0'],
      ])('THEN %s "%s" is %s', (locale, text, expected) => {
        expect(read(text, locale)).toBe(expected);
      });
    });
  });

  describe('GIVEN text that only starts like a number', () => {
    describe('WHEN it is read', () => {
      it.each([
        ['pl-PL', '12,50 zł'],
        ['pl-PL', '12abc'],
        ['pl-PL', '1,2,3'],
        ['pl-PL', '1 23,5'],
        ['de-DE', '1.23'],
        ['de-DE', '1.234.56'],
        ['en-US', '1,23'],
        ['en-US', '1,234,56'],
        ['en-US', '1 234,567'],
        ['en-US', '1e5'],
        ['en-US', '0x10'],
        ['en-US', '--5'],
        ['en-US', '5-'],
        ['en-US', '-'],
        ['en-US', '.'],
        ['en-US', '0,125'],
        ['en-US', '00,500'],
        ['de-DE', '0.125'],
        ['es-ES', '0.250'],
        ['pl-PL', '0 125'],
      ])('THEN %s "%s" is refused as a whole', (locale, text) => {
        expect(read(text, locale)).toBeNull();
      });
    });
  });
});

describe('formatDecimal', () => {
  describe('GIVEN an exact decimal', () => {
    describe('WHEN it is written for a locale', () => {
      it.each([
        ['pl-PL', '1234.5', '1234,50'],
        ['pl-PL', '12345.5', `12${NBSP}345,50`],
        ['de-DE', '1234567.5', '1.234.567,50'],
        ['en-US', '-1234.5', '-1,234.50'],
        ['de-CH', '1234.5', `1${SWISS_GROUP}234.50`],
        ['en-IN', '1234567.5', '12,34,567.50'],
        ['bn-BD', '1234567.5', '12,34,567.50'],
        ['th-TH-u-nu-thai', '1234567.5', '1,234,567.50'],
      ])('THEN %s writes %s as %s', (locale, value, expected) => {
        expect(formatDecimal(value, { locale, minFractionDigits: 2 })).toBe(expected);
      });

      it('THEN digits beyond the precision of floating point numbers are kept', () => {
        expect(formatDecimal('9007199254740993.01', { locale: 'en-US' })).toBe(
          '9,007,199,254,740,993.01',
        );
      });
    });
  });

  describe('GIVEN locales of the label packs and locales with their own digits', () => {
    describe('WHEN a formatted number is read back', () => {
      it.each(['en-US', 'pl-PL', 'es-ES', 'de-DE', 'ar', 'ar-EG', 'fa', 'bn-BD', 'my-MM', 'dz-BT'])(
        'THEN %s gives the same',
        (locale) => {
          const written = formatDecimal('-1234567.89', { locale });

          expect(read(written, locale)).toBe('-1234567.89');
        },
      );
    });
  });

  describe('GIVEN a locale that Intl does not accept', () => {
    describe('WHEN a number is written', () => {
      it('THEN it is written in English instead of throwing', () => {
        expect(formatDecimal('1234.5', { locale: 'pl_PL' })).toBe('1,234.5');
      });
    });
  });

  describe('GIVEN text that is not an exact decimal', () => {
    describe('WHEN it is written', () => {
      it.each(['', '1,5', '1e21'])('THEN "%s" throws', (value) => {
        expect(() => formatDecimal(value, { locale: 'en-US' })).toThrow(RangeError);
      });
    });
  });
});
