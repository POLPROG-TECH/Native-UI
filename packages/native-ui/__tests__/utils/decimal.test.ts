import {
  compareDecimals,
  decimalToMinorUnits,
  minorUnitsToDecimal,
  normalizeDecimal,
} from '../../src/utils/decimal';

describe('exact decimals', () => {
  describe('GIVEN different spellings of a number', () => {
    describe('WHEN they are normalized', () => {
      it.each([
        ['007.50', '7.5'],
        ['-0.00', '0'],
        ['0.10', '0.1'],
        ['1234567890123456789.01', '1234567890123456789.01'],
      ])('THEN %s becomes %s', (value, expected) => {
        expect(normalizeDecimal(value)).toBe(expected);
      });
    });
  });

  describe('GIVEN two numbers', () => {
    describe('WHEN they are compared', () => {
      it.each([
        ['9', '10', -1],
        ['-9', '-10', 1],
        ['-1', '1', -1],
        ['0', '-0', 0],
        ['1.5', '1.50', 0],
        ['1.05', '1.5', -1],
        ['9007199254740993', '9007199254740992', 1],
      ])('THEN %s against %s gives %i', (a, b, expected) => {
        expect(Math.sign(compareDecimals(a, b))).toBe(expected);
      });
    });
  });

  describe('GIVEN amounts in currencies with 0, 2 and 3 decimal places', () => {
    describe('WHEN they are converted to minor units and back', () => {
      it.each([
        ['1234.5', 2, 123450, '1234.50'],
        ['-0.05', 2, -5, '-0.05'],
        ['500', 0, 500, '500'],
        ['1.234', 3, 1234, '1.234'],
        ['0', 2, 0, '0.00'],
      ])('THEN %s with %i places is %i and reads %s', (value, digits, units, written) => {
        expect(decimalToMinorUnits(value, digits)).toBe(units);
        expect(minorUnitsToDecimal(units, digits)).toBe(written);
      });
    });
  });

  describe('GIVEN an amount without an exact value in minor units', () => {
    describe('WHEN it is converted', () => {
      it.each([
        ['too precise', '1.005', 2],
        ['too large', '99999999999999999', 2],
        ['not a number', '12abc', 2],
      ])('THEN %s throws instead of rounding', (_reason, value, digits) => {
        expect(() => decimalToMinorUnits(value, digits)).toThrow(RangeError);
      });

      it('THEN a fractional number of units is refused', () => {
        expect(() => minorUnitsToDecimal(0.5, 2)).toThrow(RangeError);
      });
    });
  });
});
